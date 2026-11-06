import { NextResponse } from 'next/server'
import mongoose from 'mongoose'
import Job from '../../../models/Job'
import { uploadToCloudinary } from '../../../lib/cloudinary'

const MONGODB_URI = process.env.MONGODB_URI
const MAX_RESUME_SIZE = 5 * 1024 * 1024

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const fullName = String(formData.get('fullName') || '').trim()
    const phone = String(formData.get('phone') || '').trim()
    const email = String(formData.get('email') || '').trim()
    const jobTitle = String(formData.get('jobTitle') || '').trim()
    const coverNote = String(formData.get('coverNote') || '').trim()
    const resumeFile = formData.get('resume')

    if (!fullName || !phone || !email || !jobTitle || !(resumeFile instanceof File)) {
      return NextResponse.json(
        { message: 'Please fill in all required fields and upload a resume.' },
        { status: 400 }
      )
    }

    if (resumeFile.size > MAX_RESUME_SIZE) {
      return NextResponse.json(
        { message: 'Please upload a resume smaller than 5 MB.' },
        { status: 400 }
      )
    }

    if (!MONGODB_URI) {
      return NextResponse.json(
        { message: 'MongoDB connection string is missing.' },
        { status: 500 }
      )
    }

    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(MONGODB_URI)
    }

    const resumeBuffer = Buffer.from(await resumeFile.arrayBuffer())
    const uploadResult = await uploadToCloudinary(resumeBuffer, {
      folder: 'job-applications',
      mimeType: resumeFile.type || 'application/pdf',
    })

    const application = await Job.create({
      fullName,
      phone,
      email,
      jobTitle,
      coverNote,
      resumeUrl: uploadResult.url,
      resumePublicId: uploadResult.publicId,
    })

    return NextResponse.json(
      {
        message: 'Application submitted successfully.',
        application,
      },
      { status: 201 }
    )
  } catch (error: any) {
    console.error('[Job posting]', error)
    return NextResponse.json(
      {
        message: error?.message || 'Something went wrong while submitting the application.',
      },
      { status: 500 }
    )
  }
}
