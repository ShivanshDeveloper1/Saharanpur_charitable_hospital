import { NextResponse } from 'next/server'
import { parseBuffer } from 'music-metadata'
import { connectDB } from '@/lib/db'
import {
  acquireAutoBlogLock,
  AutoBlogLockBusyError,
  releaseAutoBlogLock,
} from '@/models/AutoBlogGenerationLock'

export const runtime = 'nodejs'
export const maxDuration = 60

const MAX_AUDIO_BYTES = 2 * 1024 * 1024
const MAX_REQUEST_BYTES = MAX_AUDIO_BYTES + 128 * 1024
const MAX_DURATION_MS = 20_000
const GROQ_TIMEOUT_MS = 45_000
const TRANSCRIPTION_LOCK_KEY = 'auto-blog-transcription'
const TRANSCRIPTION_LOCK_LEASE_MS = 55_000
const GROQ_MODELS = new Set(['whisper-large-v3-turbo', 'whisper-large-v3'])
const AUDIO_EXTENSIONS: Record<string, string> = {
  'audio/webm': 'webm',
  'audio/mp4': 'mp4',
  'audio/ogg': 'ogg',
}

function isSupportedAudioSignature(type: string, bytes: Uint8Array) {
  if (type === 'audio/webm') {
    return bytes[0] === 0x1a && bytes[1] === 0x45 && bytes[2] === 0xdf && bytes[3] === 0xa3
  }
  if (type === 'audio/ogg') {
    return String.fromCharCode(...bytes.slice(0, 4)) === 'OggS'
  }
  if (type === 'audio/mp4') {
    return String.fromCharCode(...bytes.slice(4, 8)) === 'ftyp'
  }
  return false
}

function getTranscriptionDuration(payload: Record<string, unknown>) {
  if (typeof payload.duration === 'number' && Number.isFinite(payload.duration)) {
    return payload.duration
  }
  if (Array.isArray(payload.segments)) {
    const ends = payload.segments
      .map((segment) => segment && typeof segment === 'object' && 'end' in segment
        ? Number(segment.end)
        : NaN)
      .filter(Number.isFinite)
    if (ends.length) return Math.max(...ends)
  }
  return null
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get('content-length') || 0)
  if (contentLength > MAX_REQUEST_BYTES) {
    return NextResponse.json({ error: 'Recording exceeds the 2 MB upload limit.' }, { status: 413 })
  }

  let formData: FormData
  try {
    formData = await request.formData()
  } catch {
    return NextResponse.json({ error: 'Upload a supported audio recording.' }, { status: 400 })
  }

  const audio = formData.get('audio')
  if (!(audio instanceof File) || audio.size === 0) {
    return NextResponse.json({ error: 'No audio recording was received.' }, { status: 400 })
  }
  if (audio.size > MAX_AUDIO_BYTES) {
    return NextResponse.json({ error: 'Recording exceeds the 2 MB upload limit.' }, { status: 413 })
  }

  const declaredDuration = Number(formData.get('durationMs'))
  if (!Number.isFinite(declaredDuration) || declaredDuration <= 0 || declaredDuration > MAX_DURATION_MS) {
    return NextResponse.json({ error: 'Recording must be no longer than 20 seconds.' }, { status: 400 })
  }

  const contentType = audio.type.toLowerCase().split(';')[0]
  const extension = AUDIO_EXTENSIONS[contentType]
  if (!extension) {
    return NextResponse.json({ error: 'Use a WebM, MP4, or Ogg audio recording.' }, { status: 415 })
  }

  const audioBytes = new Uint8Array(await audio.arrayBuffer())
  const signature = audioBytes.slice(0, 12)
  if (!isSupportedAudioSignature(contentType, signature)) {
    return NextResponse.json({ error: 'The uploaded file does not match a supported audio format.' }, { status: 415 })
  }

  let actualDuration: number | undefined
  try {
    const metadata = await parseBuffer(
      audioBytes,
      { mimeType: contentType, size: audio.size },
      { duration: true, skipCovers: true }
    )
    actualDuration = metadata.format.duration
  } catch {
    return NextResponse.json({ error: 'The audio duration could not be verified.' }, { status: 415 })
  }
  if (
    typeof actualDuration !== 'number' ||
    !Number.isFinite(actualDuration) ||
    actualDuration <= 0 ||
    actualDuration > MAX_DURATION_MS / 1000
  ) {
    return NextResponse.json({ error: 'Recording must be no longer than 20 seconds.' }, { status: 400 })
  }

  const apiKey = process.env.GROQ_API_KEY
  if (!apiKey) {
    return NextResponse.json({ error: 'Speech transcription is not configured on the server.' }, { status: 503 })
  }

  const model = process.env.GROQ_STT_MODEL?.trim() || 'whisper-large-v3-turbo'
  if (!GROQ_MODELS.has(model)) {
    return NextResponse.json({ error: 'The configured speech transcription model is unsupported.' }, { status: 500 })
  }

  let lockToken: string
  try {
    await connectDB()
    lockToken = await acquireAutoBlogLock(TRANSCRIPTION_LOCK_KEY, TRANSCRIPTION_LOCK_LEASE_MS)
  } catch (error) {
    if (error instanceof AutoBlogLockBusyError) {
      return NextResponse.json({ error: error.message }, { status: 409 })
    }
    console.error('[AutoBlog Transcription] Could not acquire request lock.')
    return NextResponse.json({ error: 'Transcription is temporarily unavailable.' }, { status: 503 })
  }

  try {
    const groqForm = new FormData()
    groqForm.append('file', audio, `auto-blog-recording.${extension}`)
    groqForm.append('model', model)
    groqForm.append('response_format', 'verbose_json')
    groqForm.append('temperature', '0')

    let response: Response
    try {
      response = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', {
        method: 'POST',
        headers: { Authorization: `Bearer ${apiKey}` },
        body: groqForm,
        signal: AbortSignal.any([request.signal, AbortSignal.timeout(GROQ_TIMEOUT_MS)]),
        cache: 'no-store',
      })
    } catch (error) {
      if (error instanceof Error && error.name === 'TimeoutError') {
        return NextResponse.json({ error: 'Transcription took too long. Record a shorter clip and try again.' }, { status: 504 })
      }
      if (request.signal.aborted) return new Response(null, { status: 499 })
      console.error('[AutoBlog Transcription] Groq endpoint is unavailable.')
      return NextResponse.json({ error: 'Speech transcription is temporarily unavailable.' }, { status: 502 })
    }

    if (!response.ok) {
      console.error(`[AutoBlog Transcription] Groq request failed with status ${response.status}.`)
      if (response.status === 401 || response.status === 403) {
        return NextResponse.json({ error: 'Speech transcription is not configured correctly on the server.' }, { status: 503 })
      }
      if (response.status === 429) {
        return NextResponse.json({ error: 'Transcription is rate limited. Wait a moment before trying again.' }, { status: 429 })
      }
      if (response.status === 413) {
        return NextResponse.json({ error: 'Groq rejected the audio file as too large.' }, { status: 413 })
      }
      if (response.status >= 500) {
        return NextResponse.json({ error: 'Speech transcription is temporarily unavailable.' }, { status: 502 })
      }
      return NextResponse.json({ error: 'Groq could not transcribe this audio. Try recording it again.' }, { status: 400 })
    }

    let result: unknown
    try {
      result = await response.json()
    } catch {
      return NextResponse.json({ error: 'Speech transcription returned an invalid response.' }, { status: 502 })
    }
    if (!isRecord(result) || typeof result.text !== 'string') {
      return NextResponse.json({ error: 'Speech transcription returned no text.' }, { status: 502 })
    }

    const duration = getTranscriptionDuration(result)
    if (duration === null || duration > MAX_DURATION_MS / 1000) {
      return NextResponse.json({ error: 'Recording must be no longer than 20 seconds.' }, { status: 400 })
    }

    const text = result.text.trim()
    if (!text) {
      return NextResponse.json({ error: 'No speech was detected. Try recording again.' }, { status: 422 })
    }
    return NextResponse.json({ text })
  } finally {
    await releaseAutoBlogLock(TRANSCRIPTION_LOCK_KEY, lockToken)
  }
}
