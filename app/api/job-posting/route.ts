import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { connectDB } from '@/lib/db'
import Job from '@/models/Job'

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }
    return entities[char]
  })
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { fullName, phone, email, jobTitle, coverNote = '' } = body

    const cleanFullName = String(fullName || '').trim()
    const cleanPhone = String(phone || '').trim()
    const cleanEmail = String(email || '').trim().toLowerCase()
    const cleanJobTitle = String(jobTitle || '').trim()
    const cleanCoverNote = String(coverNote || '').trim()

    // 1. Basic field presence validation
    if (!cleanFullName || !cleanPhone || !cleanEmail || !cleanJobTitle) {
      return NextResponse.json(
        { message: 'Please fill in all required fields (Name, Phone, Email, Role).' },
        { status: 400 }
      )
    }

    const digitsOnlyPhone = cleanPhone.replace(/\D/g, '')
    if (digitsOnlyPhone.length < 10 || digitsOnlyPhone.length > 15) {
      return NextResponse.json(
        { message: 'Please provide a valid 10-digit mobile number.' },
        { status: 400 }
      )
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return NextResponse.json(
        { message: 'Please provide a valid email address.' },
        { status: 400 }
      )
    }

    // 2. Persist application in MongoDB
    await connectDB()

    const application = await Job.create({
      fullName: cleanFullName,
      phone: cleanPhone,
      email: cleanEmail,
      jobTitle: cleanJobTitle,
      coverNote: cleanCoverNote,
    })

    // 3. Dispatch Gmail alert to hospital administration via Nodemailer
    const emailUser = process.env.EMAIL_USER
    const emailPass = process.env.EMAIL_PASS

    if (emailUser && emailPass) {
      try {
        const transporter = nodemailer.createTransport({
          service: 'gmail',
          auth: {
            user: emailUser,
            pass: emailPass,
          },
        })

        const safeName = escapeHtml(cleanFullName)
        const safePhone = escapeHtml(cleanPhone)
        const safeEmail = escapeHtml(cleanEmail)
        const safeJobTitle = escapeHtml(cleanJobTitle)
        const safeCoverNote = escapeHtml(cleanCoverNote || 'None provided').replace(/\n/g, '<br>')
        const submissionDate = new Date().toLocaleString('en-IN', {
          timeZone: 'Asia/Kolkata',
          dateStyle: 'medium',
          timeStyle: 'short',
        })

        await transporter.sendMail({
          from: `"SCHARI Careers" <${emailUser}>`,
          to: emailUser,
          replyTo: cleanEmail,
          subject: `New Job Interest: ${cleanJobTitle} - ${cleanFullName}`,
          text: [
            `NEW HOSPITAL JOB APPLICATION / TALENT POOL SUBMISSION`,
            `Role: ${cleanJobTitle}`,
            `Applicant Name: ${cleanFullName}`,
            `Phone: ${cleanPhone}`,
            `Email: ${cleanEmail}`,
            `Date: ${submissionDate}`,
            `Message:`,
            cleanCoverNote || 'None provided',
          ].join('\n'),
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; color: #0f172a;">
              <div style="background-color: #090D16; color: #ffffff; padding: 20px; text-align: center;">
                <h2 style="margin: 0; font-size: 20px;">Saharanpur Charitable Hospital &amp; Research Institute</h2>
                <p style="margin: 4px 0 0 0; color: #94a3b8; font-size: 13px;">New Job Application / Talent Pool Submission</p>
              </div>

              <div style="padding: 24px; background-color: #ffffff;">
                <div style="background-color: #eff6ff; border: 1px solid #bfdbfe; border-radius: 8px; padding: 12px 16px; margin-bottom: 20px;">
                  <span style="font-size: 11px; text-transform: uppercase; color: #1d4ed8; font-weight: bold; letter-spacing: 0.5px;">Position of Interest</span>
                  <div style="font-size: 20px; font-weight: bold; color: #1e3a8a;">${safeJobTitle}</div>
                </div>

                <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
                  <tr>
                    <td style="padding: 8px 0; color: #64748b; width: 35%;">Applicant Name:</td>
                    <td style="padding: 8px 0; font-weight: bold;">${safeName}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #64748b;">Contact Mobile:</td>
                    <td style="padding: 8px 0; font-weight: bold;">
                      <a href="tel:${safePhone}" style="color: #0284c7; text-decoration: none;">${safePhone}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #64748b;">Email Address:</td>
                    <td style="padding: 8px 0; font-weight: bold;">
                      <a href="mailto:${safeEmail}" style="color: #0284c7; text-decoration: none;">${safeEmail}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #64748b;">Submitted At:</td>
                    <td style="padding: 8px 0; color: #334155;">${submissionDate}</td>
                  </tr>
                </table>

                <div style="margin-top: 20px; padding: 16px; background-color: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
                  <div style="font-size: 12px; font-weight: bold; text-transform: uppercase; color: #64748b; margin-bottom: 8px;">Applicant Message / Note:</div>
                  <div style="font-size: 14px; line-height: 1.6; color: #1e293b;">${safeCoverNote}</div>
                </div>

                <div style="margin-top: 24px; padding-top: 16px; border-top: 1px dashed #cbd5e1; font-size: 12px; color: #64748b; text-align: center;">
                  You can reply directly to this email to contact the applicant at <strong>${safeEmail}</strong>.
                </div>
              </div>
            </div>
          `,
        })
      } catch (mailError) {
        console.error('[Job posting email error]', mailError)
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Application submitted successfully.',
        applicationId: application._id,
      },
      { status: 201 }
    )
  } catch (error: any) {
    console.error('[Job posting error]', error)
    return NextResponse.json(
      {
        message: error?.message || 'Something went wrong while submitting the application.',
      },
      { status: 500 }
    )
  }
}
