
import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Prevent HTML injection in email content
function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };

    return entities[char];
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // These names MUST match your frontend
    const { name, email, phone, department, message } = body;

    // Validate submitted information
    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof phone !== 'string' ||
      typeof department !== 'string' ||
      typeof message !== 'string' ||
      !name.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !department.trim() ||
      !message.trim()
    ) {
      return NextResponse.json(
        { success: false, message: 'All fields are required.' },
        { status: 400 }
      );
    }

    if (
      name.length > 100 ||
      email.length > 254 ||
      phone.length > 20 ||
      message.length > 2000 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !/^[+()\d\s-]{7,20}$/.test(phone)
    ) {
      return NextResponse.json(
        { success: false, message: 'Invalid submitted details.' },
        { status: 400 }
      );
    }

    // Check Gmail credentials
    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;

    if (!emailUser || !emailPass) {
      console.error('Email credentials are missing.');

      return NextResponse.json(
        { success: false, message: 'Email service is not configured.' },
        { status: 500 }
      );
    }

    // Create Gmail transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    // Escape user-submitted content
    const safeName = escapeHtml(name.trim());
    const safeEmail = escapeHtml(email.trim());
    const safePhone = escapeHtml(phone.trim());
    const safeDepartment = escapeHtml(department.trim());
    const safeMessage = escapeHtml(message.trim()).replace(/\n/g, '<br>');

    // Send email
    await transporter.sendMail({
      from: emailUser,
      to: emailUser,
      replyTo: email.trim(),
      subject: `New Contact Inquiry - ${name.trim()}`,

      text: `
New Contact Inquiry

Name: ${name}
Email: ${email}
Phone: ${phone}
Department: ${department}

Message:
${message}
      `,

      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>New Contact Form Submission</h2>

          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Phone:</strong> ${safePhone}</p>
          <p><strong>Department:</strong> ${safeDepartment}</p>

          <p><strong>Message:</strong></p>
          <p>${safeMessage}</p>

          <hr />
          <p>Please contact the person regarding their inquiry.</p>
        </div>
      `,
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Message sent successfully!',
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Contact email failed:', error);

    return NextResponse.json(
      {
        success: false,
        message: 'Unable to send your message. Please try again.',
      },
      { status: 500 }
    );
  }
}
