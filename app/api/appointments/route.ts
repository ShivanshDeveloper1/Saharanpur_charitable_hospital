import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { connectDB } from '@/lib/db';
import Appointment from '@/models/Appointment';
import { doctorsData } from '@/data/doctors';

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

let legacyUniqueIndexChecked = false;

async function dropLegacyUniqueSlotIndex() {
  if (legacyUniqueIndexChecked) return;
  try {
    const indexes = await Appointment.collection.indexes();
    const legacyUnique = indexes.find(
      (idx) =>
        idx.unique &&
        idx.key &&
        idx.key.doctorSlug === 1 &&
        idx.key.date === 1 &&
        idx.key.timeSlot === 1
    );
    if (legacyUnique?.name) {
      await Appointment.collection.dropIndex(legacyUnique.name);
    }
  } catch (idxErr: any) {
    // Ignore "IndexNotFound" or "NamespaceNotFound" (fresh collection)
    if (idxErr?.code !== 26 && idxErr?.code !== 27) {
      console.warn('Could not inspect/drop legacy unique slot index:', idxErr);
    }
  } finally {
    legacyUniqueIndexChecked = true;
  }
}

// GET: Retrieve booked slots for a specific doctor on a specific date
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const doctorSlug = searchParams.get('doctorSlug');
    const date = searchParams.get('date');

    if (!doctorSlug || !date) {
      return NextResponse.json(
        { success: false, message: 'doctorSlug and date are required.' },
        { status: 400 }
      );
    }

    await connectDB();

    const appointments = await Appointment.find({
      doctorSlug,
      date,
      status: 'confirmed',
    })
      .select('timeSlot -_id')
      .lean();

    const bookedSlots = appointments.map((a: { timeSlot: string }) => a.timeSlot);

    return NextResponse.json({
      success: true,
      bookedSlots,
    });
  } catch (error) {
    console.error('Error fetching booked slots:', error);
    // Return empty list on error so client can still render gracefully
    return NextResponse.json({
      success: true,
      bookedSlots: [],
      error: 'Unable to query live slots.',
    });
  }
}

// POST: Create a new confirmed appointment slot
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      doctorSlug,
      date,
      timeSlot,
      visitType = 'new',
      patientName,
      patientPhone,
      patientAge = '',
      problem = '',
    } = body;

    // 1. Basic type & presence checks
    if (!doctorSlug || !date || !timeSlot || !patientName || !patientPhone) {
      return NextResponse.json(
        { success: false, message: 'Please provide all required fields.' },
        { status: 400 }
      );
    }

    // 2. Validate doctor
    const doctor = doctorsData.find((d) => d.slug === doctorSlug);
    if (!doctor) {
      return NextResponse.json(
        { success: false, message: 'Selected doctor was not found.' },
        { status: 400 }
      );
    }

    // 3. Validate date format (YYYY-MM-DD) and check Sunday
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return NextResponse.json(
        { success: false, message: 'Invalid appointment date format.' },
        { status: 400 }
      );
    }

    const [year, month, day] = date.split('-').map(Number);
    const dateObj = new Date(year, month - 1, day);
    if (dateObj.getDay() === 0) {
      return NextResponse.json(
        {
          success: false,
          message:
            'Regular OPD is closed on Sundays. Please call our 24/7 Emergency line at +91 89288 72030.',
        },
        { status: 400 }
      );
    }

    // 4. Validate patient details
    const cleanName = String(patientName).trim();
    const cleanPhone = String(patientPhone).replace(/\D/g, '');

    if (cleanName.length < 2 || cleanName.length > 100) {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid patient full name.' },
        { status: 400 }
      );
    }

    if (cleanPhone.length < 10 || cleanPhone.length > 15) {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid 10-digit mobile number.' },
        { status: 400 }
      );
    }

    const cleanVisitType = visitType === 'followup' ? 'followup' : 'new';
    const fee = cleanVisitType === 'new' ? 100 : 50;

    await connectDB();
    await dropLegacyUniqueSlotIndex();

    // 5. Generate daily token number (e.g. SCH-1116-001)
    const countToday = await Appointment.countDocuments({ date });
    const dateCode = date.replace(/-/g, '').slice(4); // "1116"
    const tokenNumber = `SCH-${dateCode}-${String(countToday + 1).padStart(3, '0')}`;

    // 6. Save appointment in MongoDB (multiple bookings allowed per 2-hour slot)
    const newAppointment = await Appointment.create({
      tokenNumber,
      doctorSlug,
      doctorName: doctor.name,
      specialty: doctor.specialty,
      date,
      timeSlot: String(timeSlot).trim(),
      visitType: cleanVisitType,
      fee,
      patientName: cleanName,
      patientPhone: cleanPhone,
      patientAge: String(patientAge).trim(),
      problem: String(problem).trim(),
      status: 'confirmed',
    });

    // 7. Dispatch Gmail alert to hospital administration via Nodemailer
    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;

    if (emailUser && emailPass) {
      try {
        const transporter = nodemailer.createTransport({
          service: 'gmail',
          auth: {
            user: emailUser,
            pass: emailPass,
          },
        });

        const safeDoctor = escapeHtml(doctor.name);
        const safeSpecialty = escapeHtml(doctor.specialty);
        const safePatient = escapeHtml(cleanName);
        const safePhone = escapeHtml(cleanPhone);
        const safeSlot = escapeHtml(timeSlot);
        const safeDate = escapeHtml(date);
        const safeProblem = escapeHtml(String(problem || 'None stated'));
        const safeAge = escapeHtml(String(patientAge || 'Not specified'));

        await transporter.sendMail({
          from: `"SCHARI Appointments" <${emailUser}>`,
          to: emailUser,
          subject: `New OPD Appointment [${tokenNumber}] - ${doctor.name} - ${date} at ${timeSlot}`,
          text: [
            `NEW OPD APPOINTMENT CONFIRMED [Token: ${tokenNumber}]`,
            `Doctor: ${doctor.name} (${doctor.specialty})`,
            `Date: ${date}`,
            `Time Slot: ${timeSlot}`,
            `Patient Name: ${cleanName}`,
            `Phone: ${cleanPhone}`,
            `Age: ${patientAge || 'N/A'}`,
            `Visit Type: ${cleanVisitType === 'new' ? 'First Visit (₹100)' : '7-Day Follow-Up (₹50)'}`,
            `Problem: ${problem || 'N/A'}`,
          ].join('\n'),
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; color: #0f172a;">
              <div style="background-color: #090D16; color: #ffffff; padding: 20px; text-align: center;">
                <h2 style="margin: 0; font-size: 20px;">Saharanpur Charitable Hospital &amp; Research Institute</h2>
                <p style="margin: 4px 0 0 0; color: #94a3b8; font-size: 13px;">New OPD Booking Notification</p>
              </div>

              <div style="padding: 24px; background-color: #ffffff;">
                <div style="background-color: #ecfdf5; border: 1px solid #a7f3d0; border-radius: 8px; padding: 12px 16px; margin-bottom: 20px;">
                  <span style="font-size: 11px; text-transform: uppercase; color: #047857; font-weight: bold; letter-spacing: 0.5px;">Confirmed Token</span>
                  <div style="font-size: 22px; font-weight: bold; color: #065f46;">#${tokenNumber}</div>
                </div>

                <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
                  <tr>
                    <td style="padding: 8px 0; color: #64748b; width: 40%;">Doctor:</td>
                    <td style="padding: 8px 0; font-weight: bold;">${safeDoctor}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #64748b;">Specialty:</td>
                    <td style="padding: 8px 0; color: #e11d48; font-weight: bold;">${safeSpecialty}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #64748b;">Appointment Date:</td>
                    <td style="padding: 8px 0; font-weight: bold;">${safeDate}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #64748b;">OPD Time Slot:</td>
                    <td style="padding: 8px 0; font-weight: bold; color: #047857;">${safeSlot}</td>
                  </tr>
                  <tr style="border-top: 1px solid #f1f5f9;">
                    <td style="padding: 10px 0 8px 0; color: #64748b;">Patient Name:</td>
                    <td style="padding: 10px 0 8px 0; font-weight: bold;">${safePatient}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #64748b;">Contact Mobile:</td>
                    <td style="padding: 8px 0; font-weight: bold;"><a href="tel:${safePhone}" style="color: #0284c7; text-decoration: none;">+91 ${safePhone}</a></td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #64748b;">Patient Age:</td>
                    <td style="padding: 8px 0;">${safeAge}</td>
                  </tr>
                  <tr>
                    <td style="padding: 8px 0; color: #64748b;">Stated Concern:</td>
                    <td style="padding: 8px 0;">${safeProblem}</td>
                  </tr>
                  <tr style="border-top: 1px solid #f1f5f9;">
                    <td style="padding: 10px 0 8px 0; color: #64748b;">Visit Type / Fee:</td>
                    <td style="padding: 10px 0 8px 0; font-weight: bold;">₹${fee} (${cleanVisitType === 'new' ? 'First-Time OPD' : 'Follow-Up within 7 Days'})</td>
                  </tr>
                </table>

                <div style="margin-top: 24px; padding-top: 16px; border-top: 1px dashed #cbd5e1; font-size: 12px; color: #64748b; text-align: center;">
                  Patient instructed to arrive 10 minutes prior at Jail Chungi, Dehradun Road, Saharanpur. Payment payable at reception counter.
                </div>
              </div>
            </div>
          `,
        });
      } catch (mailError) {
        console.error('Failed to send appointment notification email:', mailError);
        // Do not fail the booking if email send has an issue
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Appointment booked successfully!',
        appointment: {
          tokenNumber: newAppointment.tokenNumber,
          doctorSlug: newAppointment.doctorSlug,
          doctorName: newAppointment.doctorName,
          specialty: newAppointment.specialty,
          date: newAppointment.date,
          timeSlot: newAppointment.timeSlot,
          visitType: newAppointment.visitType,
          fee: newAppointment.fee,
          patientName: newAppointment.patientName,
          patientPhone: newAppointment.patientPhone,
          patientAge: newAppointment.patientAge,
          problem: newAppointment.problem,
          createdAt: newAppointment.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Appointment booking error:', error);
    return NextResponse.json(
      {
        success: false,
        message: error.message || 'Unable to book appointment at this time.',
      },
      { status: 500 }
    );
  }
}
