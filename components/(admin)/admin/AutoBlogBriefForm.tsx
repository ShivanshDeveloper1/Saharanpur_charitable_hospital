'use client'

import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { LoaderCircle, Mic, Square, Sparkles } from 'lucide-react'

interface AutoBlogBriefFormProps {
  generating: boolean
  onGenerate: (brief: string) => Promise<void>
}

const MAX_AUDIO_BYTES = 2 * 1024 * 1024
const MAX_RECORDING_MS = 20_000
const RECORDING_MIME_TYPES = [
  'audio/webm;codecs=opus',
  'audio/mp4',
  'audio/webm',
  'audio/ogg;codecs=opus',
]

function getRecordingExtension(mimeType: string) {
  if (mimeType.startsWith('audio/mp4')) return 'mp4'
  if (mimeType.startsWith('audio/ogg')) return 'ogg'
  return 'webm'
}

export default function AutoBlogBriefForm({ generating, onGenerate }: AutoBlogBriefFormProps) {
  const [brief, setBrief] = useState('')
  const [recording, setRecording] = useState(false)
  const [transcribing, setTranscribing] = useState(false)
  const [recordingSeconds, setRecordingSeconds] = useState(0)
  const [message, setMessage] = useState<{ type: 'error' | 'info'; text: string } | null>(null)
  const recorderRef = useRef<MediaRecorder | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const chunksRef = useRef<Blob[]>([])
  const startedAtRef = useRef(0)
  const stopTimerRef = useRef<number | null>(null)
  const elapsedTimerRef = useRef<number | null>(null)
  const transcriptionControllerRef = useRef<AbortController | null>(null)
  const recordingFailedRef = useRef(false)

  function clearRecordingResources() {
    if (stopTimerRef.current !== null) window.clearTimeout(stopTimerRef.current)
    if (elapsedTimerRef.current !== null) window.clearInterval(elapsedTimerRef.current)
    stopTimerRef.current = null
    elapsedTimerRef.current = null
    streamRef.current?.getTracks().forEach((track) => track.stop())
    streamRef.current = null
  }

  useEffect(() => () => {
    clearRecordingResources()
    transcriptionControllerRef.current?.abort()
    const recorder = recorderRef.current
    if (recorder?.state === 'recording') {
      recorder.ondataavailable = null
      recorder.onstop = null
      recorder.stop()
    }
  }, [])

  async function transcribe(blob: Blob, durationMs: number, mimeType: string) {
    if (blob.size === 0) {
      setMessage({ type: 'error', text: 'No audio was captured. Check your microphone and try again.' })
      return
    }
    if (blob.size > MAX_AUDIO_BYTES) {
      setMessage({ type: 'error', text: 'Recording exceeds the 2 MB upload limit. Try a shorter recording.' })
      return
    }

    setTranscribing(true)
    setMessage({ type: 'info', text: 'Transcribing your recording…' })
    const controller = new AbortController()
    transcriptionControllerRef.current = controller
    try {
      const formData = new FormData()
      formData.append('audio', blob, `auto-blog-recording.${getRecordingExtension(mimeType)}`)
      formData.append('durationMs', String(durationMs))

      const response = await fetch('/api/admin/auto-blog/transcribe', {
        method: 'POST',
        body: formData,
        signal: controller.signal,
      })
      let result: { text?: string; error?: string }
      try {
        result = await response.json()
      } catch {
        throw new Error('The transcription service returned an unreadable response.')
      }
      if (!response.ok) throw new Error(result.error || 'Could not transcribe the recording.')
      if (!result.text?.trim()) throw new Error('No speech was detected. Try recording again.')

      const transcript = result.text.trim()
      setBrief((current) => current.trim()
        ? `${current.trim()}\n\n${transcript}`
        : transcript)
      setMessage({ type: 'info', text: 'Transcript added. Review and edit it before generating the blog.' })
    } catch (error) {
      if (controller.signal.aborted) return
      setMessage({
        type: 'error',
        text: error instanceof Error ? error.message : 'Could not transcribe the recording.',
      })
    } finally {
      if (transcriptionControllerRef.current === controller) transcriptionControllerRef.current = null
      setTranscribing(false)
    }
  }

  async function startRecording() {
    setMessage(null)
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setMessage({ type: 'error', text: 'Audio recording is not supported in this browser.' })
      return
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      streamRef.current = stream
      const mimeType = RECORDING_MIME_TYPES.find((type) => MediaRecorder.isTypeSupported(type))
      const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined)
      const capturedChunks: Blob[] = []
      chunksRef.current = capturedChunks
      recorderRef.current = recorder
      recordingFailedRef.current = false
      startedAtRef.current = performance.now()

      recorder.ondataavailable = (event) => {
        if (event.data.size) capturedChunks.push(event.data)
      }
      recorder.onerror = () => {
        recordingFailedRef.current = true
        clearRecordingResources()
        setRecording(false)
        setMessage({ type: 'error', text: 'The browser could not record audio. Try again or type your brief.' })
      }
      recorder.onstop = () => {
        if (recordingFailedRef.current) return
        const durationMs = Math.ceil(performance.now() - startedAtRef.current)
        const recordingType = recorder.mimeType || capturedChunks[0]?.type || 'audio/webm'
        const blob = new Blob(capturedChunks, { type: recordingType })
        clearRecordingResources()
        setRecording(false)
        setRecordingSeconds(0)
        if (durationMs > MAX_RECORDING_MS) {
          setMessage({ type: 'error', text: 'Recording must be no longer than 20 seconds. Please record a shorter clip.' })
          return
        }
        void transcribe(blob, durationMs, recordingType.toLowerCase().split(';')[0])
      }

      recorder.start(250)
      setRecording(true)
      setRecordingSeconds(0)
      elapsedTimerRef.current = window.setInterval(() => {
        setRecordingSeconds(Math.min(20, Math.floor((performance.now() - startedAtRef.current) / 1000)))
      }, 250)
      stopTimerRef.current = window.setTimeout(() => {
        if (recorder.state === 'recording') recorder.stop()
      }, MAX_RECORDING_MS - 500)
    } catch {
      clearRecordingResources()
      setMessage({ type: 'error', text: 'Microphone access was denied or unavailable. You can type your brief instead.' })
    }
  }

  function stopRecording() {
    if (recorderRef.current?.state === 'recording') recorderRef.current.stop()
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!brief.trim() || generating || recording || transcribing) return
    void onGenerate(brief.trim())
  }

  return (
    <section aria-labelledby="brief-heading" className="border-y border-slate-200 py-7">
      <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
        <form onSubmit={handleSubmit}>
          <div className="max-w-2xl">
            <h2 id="brief-heading" className="text-xl font-semibold tracking-tight text-slate-950">
              Start with your blog brief
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Speak or type the topic, doctor, and details you want covered. Review the text before generating.
            </p>
          </div>

          <label htmlFor="auto-blog-brief" className="sr-only">Blog topic and instructions</label>
          <textarea
            id="auto-blog-brief"
            value={brief}
            onChange={(event) => setBrief(event.target.value)}
            maxLength={5000}
            rows={6}
            placeholder="For example: Write an article about knee replacement and include Dr. Saamarthya Gupta. Explain when it may be considered and link to the relevant orthopedic service."
            disabled={recording || transcribing || generating}
            className="mt-5 min-h-40 w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm leading-6 text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50"
          />

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {!recording ? (
                <button
                  type="button"
                  onClick={() => void startRecording()}
                  disabled={recording || transcribing || generating}
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-blue-300 px-4 text-sm font-semibold text-blue-900 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {transcribing ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Mic className="h-4 w-4" />}
                  {transcribing ? 'Transcribing…' : 'Record a brief'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={stopRecording}
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-red-300 px-4 text-sm font-semibold text-red-800 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
                >
                  <Square className="h-3.5 w-3.5 fill-current" />
                  Stop recording
                </button>
              )}
              {recording && (
                <span role="status" className="text-sm tabular-nums text-slate-600">
                  Recording · 0:{String(recordingSeconds).padStart(2, '0')} / 0:20
                </span>
              )}
            </div>
            <span className="text-xs text-slate-500">{brief.length.toLocaleString()} / 5,000</span>
          </div>

          {message && (
            <p
              role={message.type === 'error' ? 'alert' : 'status'}
              className={`mt-3 text-sm ${message.type === 'error' ? 'text-red-700' : 'text-slate-600'}`}
            >
              {message.text}
            </p>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
            <p className="max-w-xl text-xs leading-5 text-slate-500">
              Your transcript stays editable. Nothing is generated until you choose Generate Blog.
            </p>
            <button
              type="submit"
              disabled={!brief.trim() || generating || recording || transcribing}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-blue-800 px-5 text-sm font-semibold text-white hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {generating ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              {generating ? 'Generating blog…' : 'Generate Blog'}
            </button>
          </div>
        </form>

        <aside className="border-l-2 border-blue-800 pl-4 text-sm leading-6 text-slate-600 lg:mt-1">
          <p className="font-semibold text-slate-900">A note before you generate</p>
          <p className="mt-2">
            Check doctor names and medical details in the brief. The generated article is saved as a draft for your review.
          </p>
          <p className="mt-3 text-xs leading-5 text-slate-500">
            Audio is sent for transcription only and is not saved by Auto Blog.
          </p>
        </aside>
      </div>
    </section>
  )
}
