import { GoogleGenAI } from '@google/genai'
import { uploadToCloudinary } from '@/lib/cloudinary'
import { AUTO_BLOG_CONFIG } from './topics'

const IMAGE_STYLE =
  'Clean medical illustration, flat or soft 3D, bright calm colors, 16:9 composition, no text, no realistic faces, no fake doctors or patients. Use anatomy, joints, bones, or medical equipment as appropriate.'

export function createImagePromptFromTitle(title: string) {
  return `Create a hospital health education cover image for the article "${title}".`
}

export async function generateAndUploadCover(prompt: string) {
  if (!process.env.GEMINI_API_KEY) throw new Error('GEMINI_API_KEY is not configured.')

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
  const interaction = await ai.interactions.create({
    model: AUTO_BLOG_CONFIG.imageModel,
    input: `${prompt}\n${IMAGE_STYLE}\nAvoid text, lettering, realistic faces, real patients, fake doctors, gore, or graphic surgery.`,
    response_format: {
      type: 'image',
      mime_type: 'image/png',
      aspect_ratio: '16:9',
    },
  })

  const imageData = interaction.output_image?.data
  if (!imageData) throw new Error('Gemini image generation returned no image data.')

  const upload = await uploadToCloudinary(Buffer.from(imageData, 'base64'), {
    mimeType: 'image/png',
    transformation: [{ quality: 'auto', fetch_format: 'auto' }],
  })

  return upload.url
}
