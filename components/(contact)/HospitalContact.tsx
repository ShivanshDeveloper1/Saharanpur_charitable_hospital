'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Mail,
  Clock,
  Phone,
  Send,
  CheckCircle2,
  Loader2,
  MapPin,
  MessageCircle,
  Play,
  Navigation,
  ArrowRight,
  ShieldCheck,
  ChevronDown,
  Building2,
  Stethoscope,
  Activity,
  Heart,
  Baby,
} from 'lucide-react';

function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const DEPARTMENTS = [
  'Orthopaedics & Joint Replacement',
  'Gynaecology ',
  'Paediatrics',
  'General Medicine',
  'General Surgery',
  'Emergency & Trauma Care',
];

const SPECIALTY_LINKS = [
  {
    title: 'Orthopaedics & Joint Replacement',
    description: 'Expert knee replacement, arthroscopy, fracture fixation, and joint pain care.',
    href: '/services/orthopaedics',
    icon: Stethoscope,
    badge: 'Gold Medallist Surgeon',
  },
  {
    title: 'Gynaecology',
    description: 'Antenatal checkups, safe delivery, PCOS management, and women’s health.',
    href: '/services/gynaecology',
    icon: Heart,
    badge: 'Maternity Care',
  },
  {
    title: 'Paediatrics & Child Care',
    description: 'Comprehensive infant care, IAP vaccination schedules, and newborn health.',
    href: '/services/paediatrics',
    icon: Baby,
    badge: 'Child Specialist',
  },
  {
    title: 'General Medicine',
    description: 'Diabetes, hypertension, chronic lifestyle illnesses, and fever management.',
    href: '/services/general-physician',
    icon: Activity,
    badge: 'Senior Consultant',
  },
  

];

const FAQ_ITEMS = [
  {
    q: 'Where is Saharanpur Charitable Hospital located and what is the nearest landmark?',
    a: 'Saharanpur Charitable Hospital And Research Institute is conveniently located at Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur, Uttar Pradesh (PIN: 247001). The hospital is directly opposite the District Jail boundary and just off the Jail Chungi roundabout.',
  },
  {
    q: 'Is the hospital open 24 hours for emergency admissions and OPD consultations?',
    a: 'Yes. Saharanpur Charitable Hospital operates 24/7 across all 365 days for round-the-clock emergency admissions, casualty triage, ICU support, and OPD consultations. Our medical staff, resident doctors, and on-call surgeons are always available.',
  },
  {
    q: 'How can I book an appointment with a specialist doctor at Saharanpur Charitable Hospital?',
    a: 'You can request an appointment online using the contact form on this page, consult directly via WhatsApp at +91 89288 72030, or call our 24/7 helpline at +91 89288 72030. Walk-in registrations at the hospital reception counter are also accepted around the clock.',
  },
  {
    q: 'How do I reach Saharanpur Charitable Hospital from Saharanpur Railway Station or Bus Stand?',
    a: 'From Saharanpur Railway Junction (approx. 3.5 km) or the Main Bus Stand (approx. 3 km), you can easily take an auto-rickshaw or taxi heading towards Jail Chungi on Dehradun Road. The travel time is approximately 10 to 15 minutes under normal traffic conditions.',
  },
  {
    q: 'What is the OPD consultation fee at Saharanpur Charitable Hospital?',
    a: 'As a dedicated charitable healthcare institution, Saharanpur Charitable Hospital maintains an affordable,  OPD consultation fee of just ₹100, ensuring high-quality multi-specialty medical care remains accessible to everyone in Saharanpur and surrounding districts.',
  },
  {
    q: 'Which surrounding areas and tehsils does Saharanpur Charitable Hospital serve?',
    a: 'Our hospital regularly serves patients from throughout Saharanpur city as well as neighboring towns and tehsils, including Deoband, Behat, Nakur, Gangoh, Rampur Maniharan, Chhutmalpur, and Roorkee, providing rapid trauma response and multi-specialty care.',
  },
];

export default function HospitalContact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'error'>('idle');
  const [sent, setSent] = useState<{ name: string; email: string } | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [isReelPlaying, setIsReelPlaying] = useState<boolean>(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;

    setStatus('sending');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Failed to send message.');
      }

      setSent({
        name: data.name.split(' ')[0],
        email: data.email,
      });

      form.reset();
      setStatus('idle');
    } catch (error) {
      console.error('Contact form error:', error);
      setStatus('error');
    }
  }

  const whatsappMessage = encodeURIComponent(
    'Hello, I would like to inquire about appointments and healthcare services at Saharanpur Charitable Hospital.'
  );

  return (
    <div className="bg-background text-foreground">
      {/* 1. HERO SECTION with authentic hospital exterior */}
      <section className="relative min-h-[380px] w-full overflow-hidden bg-primary-dark py-16 sm:py-20">
        <Image
          src="/hospital_assets/Saharanpur_Charitable_Hospital_Entrance.png"
          alt="Saharanpur Charitable Hospital And Research Institute Building at Jail Chungi Dehradun Road Saharanpur"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/30 via-primary-dark/1 to-primary-dark/60" />

        <div className="relative z-10 mx-auto max-w-5xl px-4 text-center text-text-light sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-medical-blue)]">
            <ShieldCheck className="h-4 w-4 text-accent-red" />
            <span>24/7 Multi-Specialty Healthcare in Saharanpur</span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
            Saharanpur Charitable Hospital – Contact and  Appointments
          </h1>

          <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base md:text-lg">
            Looking for a trusted hospital near you in Saharanpur? Contact Saharanpur Charitable Hospital And Research Institute for 24/7 emergency trauma care, multi-specialty doctor consultations, and affordable surgery at Jail Chungi, Dehradun Road, Saharanpur.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm">
            <span className="rounded-lg bg-white/10 px-3.5 py-1.5 font-medium text-white">
              📍 Jail Chungi, Dehradun Road
            </span>
            <span className="rounded-lg bg-white/10 px-3.5 py-1.5 font-medium text-white">
              🕒 24/7 Emergency & OPD Open
            </span>
            <span className="rounded-lg bg-white/10 px-3.5 py-1.5 font-medium text-white">
              💳  OPD Fee: ₹100
            </span>
          </div>
        </div>
      </section>

      {/* 2. QUICK CONTACT & CONVERSION CHANNELS */}
      <section className="relative z-20 mx-auto -mt-10 max-w-6xl px-4 sm:px-6">
        <h2 className="sr-only">Hospital Contact Channels & Immediate Help</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Card 1: Address */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-100 bg-surface p-6 shadow-lg transition hover:shadow-xl">
            <div>
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-primary-dark">
                <MapPin className="h-6 w-6 text-accent-red" />
              </div>
              <h3 className="text-base font-bold text-text-dark">Hospital Address</h3>
              <p className="mt-1.5 text-xs text-text-muted leading-relaxed">
                Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur, UP - 247001
              </p>
            </div>
            <a
              href="https://share.google/UxFLqflDo4IQGqR4S"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-accent-red hover:underline"
            >
              <span>Open Google Maps</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Card 2: 24/7 Phone */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-100 bg-surface p-6 shadow-lg transition hover:shadow-xl">
            <div>
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-accent-red">
                <Phone className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-text-dark">24/7 Hospital Helpline</h3>
              <p className="mt-1.5 text-xs text-text-muted">
                Immediate emergency response, trauma triage & appointment desk:
              </p>
              <p className="mt-2 text-base font-bold text-text-dark">+91 89288 72030</p>
            </div>
            <a
              href="tel:+918928872030"
              className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-lg bg-accent-red px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-rose-700"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Call +91 89288 72030</span>
            </a>
          </div>

          {/* Card 3: WhatsApp Consultation */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-100 bg-surface p-6 shadow-lg transition hover:shadow-xl">
            <div>
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <MessageCircle className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-text-dark">WhatsApp Chat</h3>
              <p className="mt-1.5 text-xs text-text-muted">
                Chat directly for quick OPD schedule inquiries & appointment support:
              </p>
              <p className="mt-2 text-sm font-semibold text-emerald-700">Online 24/7</p>
            </div>
            <a
              href={`https://wa.me/918928872030?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Consult on WhatsApp</span>
            </a>
          </div>

          {/* Card 4: Hours & Email */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-100 bg-surface p-6 shadow-lg transition hover:shadow-xl">
            <div>
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-primary-dark">
                <Clock className="h-6 w-6 text-accent-red" />
              </div>
              <h3 className="text-base font-bold text-text-dark">Hours & Email</h3>
              <p className="mt-1.5 text-xs font-semibold text-text-dark">
                OPD & Emergency: 24/7 Open
              </p>
              <p className="mt-1 text-xs text-text-muted">
                Mon – Sun (All 365 Days)
              </p>
              <p className="mt-2 truncate text-xs text-text-muted">
                saharanpurcharitablehospital@gmail.com
              </p>
            </div>
            <a
              href="mailto:saharanpurcharitablehospital@gmail.com"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-text-dark hover:text-accent-red hover:underline"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Email Hospital</span>
            </a>
          </div>
        </div>
      </section>

      {/* 3. APPOINTMENT BOOKING FORM & DIRECT CONTACT */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Column: Context & Patient Reassurance */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-accent-red">
                Appointment & Patient Guidance
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-text-dark sm:text-3xl">
                Book a Consultation at Saharanpur Charitable Hospital
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-text-muted">
                Whether you need to consult Dr. Saamarthya Gupta for joint replacement surgery, an expert Gynaecologist, a paediatrician for your newborn, or emergency surgical evaluation, our team is ready to assist you.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-surface p-6 space-y-4">
              <h3 className="text-sm font-bold text-text-dark uppercase tracking-wider">
                Why Patients Choose SCHARI:
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-text-muted">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                  <span><strong>Healthcare:</strong> OPD fee of only ₹100 for all doctor consultations.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                  <span><strong>24/7 Emergency & Trauma:</strong> On-call surgeons, 24/7 ICU, oxygen backup, and pharmacy.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                  <span><strong>Complete Care:</strong> In-house  X-ray, and modern operation theaters.</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-[var(--color-medical-blue)]/50 border border-blue-200 p-6">
              <h3 className="text-sm font-bold text-text-dark">Emergency or Immediate Ambulance?</h3>
              <p className="mt-1 text-xs text-text-muted">
                If you are facing acute trauma, accident injuries, severe chest pain, or sudden delivery complications, do not wait for an online form reply:
              </p>
              <a
                href="tel:+918928872030"
                className="mt-3 inline-flex items-center gap-2 font-bold text-accent-red hover:underline text-sm"
              >
                <Phone className="h-4 w-4" />
                <span>Call Emergency Immediately: +91 89288 72030</span>
              </a>
            </div>
          </div>

          {/* Right Column: The Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-surface p-6 shadow-xl sm:p-8">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-10 text-center"
                  role="status"
                >
                  <CheckCircle2 className="mx-auto h-16 w-16 text-emerald-600" />
                  <h3 className="mt-4 text-2xl font-bold text-text-dark">Thank you, {sent.name}!</h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm text-text-muted">
                    We have received your appointment request. Our reception desk will contact you at <b className="break-all">{sent.email}</b> or by phone within one business hour.
                  </p>
                  <button
                    onClick={() => setSent(null)}
                    className="mt-6 h-11 rounded-lg border border-slate-200 px-5 text-sm font-medium hover:border-accent-red hover:text-accent-red"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <h3 className="text-lg font-bold text-text-dark">Send Message & Request Appointment</h3>
                    <p className="text-xs text-text-muted mt-1">
                      Fill out your details below and our patient care team will get back to you promptly.
                    </p>
                  </div>

                  <div>
                    <label htmlFor="name" className="label">Full Name *</label>
                    <input
                      id="name"
                      name="name"
                      required
                      minLength={2}
                      autoComplete="name"
                      placeholder="e.g. Ramesh Kumar"
                      className="field"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="label">Phone Number *</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      pattern="[0-9+\s()\-]{7,18}"
                      autoComplete="tel"
                      placeholder="+91 89288 72030"
                      className="field"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="label">Email Address *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="ramesh@example.com"
                      className="field"
                    />
                  </div>

                  <div>
                    <label htmlFor="department" className="label">Select Department *</label>
                    <select
                      id="department"
                      name="department"
                      required
                      defaultValue=""
                      className="field"
                    >
                      <option value="" disabled>Choose a specialty...</option>
                      {DEPARTMENTS.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="label">Message / Reason for Visit *</label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      minLength={10}
                      rows={4}
                      placeholder="Please describe your health query, preferred appointment date, or specific symptoms..."
                      className="field h-auto resize-none py-3"
                    />
                  </div>

                  {status === 'error' && (
                    <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-accent-red sm:col-span-2">
                      Could not send your message. Please call +91 89288 72030 or try again.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="flex h-12 items-center justify-center gap-2 rounded-lg bg-primary-dark font-semibold text-text-light transition hover:bg-accent-red disabled:opacity-70 sm:col-span-2 cursor-pointer shadow-md"
                  >
                    {status === 'sending' ? (
                      <><Loader2 className="h-5 w-5 animate-spin" /> Submitting Request…</>
                    ) : (
                      <><Send className="h-4 w-4" /> Submit Appointment Request</>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOSPITAL TOUR REEL (LAZY LOADED FACADE) */}
      <section className="bg-slate-50 py-16 px-4 sm:px-6 border-y border-slate-200">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
            {/* Context Text */}
            <div className="max-w-xl space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-accent-red">
                <InstagramIcon className="h-3.5 w-3.5" />
                <span>Virtual Hospital Tour</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-dark">
                Take a Video Tour of Saharanpur Charitable Hospital
              </h2>
              <p className="text-sm leading-relaxed text-text-muted">
                Experience our modern healthcare environment before your visit. Watch our facility tour highlighting the clean patient wards, 24/7 ICU & NICU setups, advanced operation theater, and compassionate staff at Jail Chungi, Dehradun Road, Saharanpur.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="https://www.instagram.com/schari.hospital/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-text-dark hover:border-accent-red hover:text-accent-red transition shadow-xs"
                >
                  <InstagramIcon className="h-4 w-4 text-accent-red" />
                  <span>Follow @schari.hospital on Instagram</span>
                </a>
              </div>
            </div>

            {/* 9:16 Vertical Video Card (Lazy Facade) */}
            <div className="w-full max-w-[320px] shrink-0">
              <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl border-4 border-white shadow-2xl bg-black">
                {!isReelPlaying ? (
                  <div className="relative h-full w-full">
                    <Image
                      src="/hospital_assets/scha_interior.jpg"
                      alt="Saharanpur Charitable Hospital Interior & Facilities Tour"
                      fill
                      sizes="320px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/40" />

                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white">
                      <button
                        type="button"
                        onClick={() => setIsReelPlaying(true)}
                        className="group flex h-16 w-16 items-center justify-center rounded-full bg-accent-red text-white shadow-xl transition-transform hover:scale-110 cursor-pointer"
                        aria-label="Play Hospital Tour Video Reel"
                      >
                        <Play className="h-8 w-8 ml-1 fill-white" />
                      </button>
                      <p className="mt-4 text-sm font-bold">Watch Hospital Tour Reel</p>
                      <p className="mt-1 text-xs text-slate-300">Tap to load video (9:16 preview)</p>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 text-left">
                      <p className="text-xs font-semibold text-white/90">@schari.hospital</p>
                      <p className="text-[11px] text-slate-300">Official Facility Tour • Saharanpur</p>
                    </div>
                  </div>
                ) : (
                  <iframe
                    src="https://www.instagram.com/p/DID1hatp6Wm/embed/"
                    title="Saharanpur Charitable Hospital Tour Instagram Reel"
                    className="h-full w-full border-0"
                    allowFullScreen
                    scrolling="no"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HOW TO REACH & "HOSPITAL NEAR ME" DIRECTIONS */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-accent-red">
            Locality & Catchment Guide
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-text-dark">
            How to Reach Saharanpur Charitable Hospital
          </h2>
          <p className="mt-3 text-sm text-text-muted">
            If you are searching for a &quot;hospital near me&quot; in Saharanpur or arriving from neighboring tehsils, our location at Jail Chungi provides convenient road access from all sides of the city.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 mb-10">
          <div className="rounded-2xl border border-slate-200 bg-surface p-6 shadow-xs">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-9 w-9 rounded-lg bg-blue-50 flex items-center justify-center text-primary-dark">
                <Navigation className="h-5 w-5 text-accent-red" />
              </div>
              <h3 className="font-bold text-text-dark text-sm sm:text-base">From Railway Station</h3>
            </div>
            <p className="text-xs text-text-muted leading-relaxed">
              Approximately <strong>3.5 km</strong> from Saharanpur Railway Junction. Direct auto-rickshaws and cabs via Dehradun Road reach Jail Chungi within 10–12 minutes.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-surface p-6 shadow-xs">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-9 w-9 rounded-lg bg-blue-50 flex items-center justify-center text-primary-dark">
                <Navigation className="h-5 w-5 text-accent-red" />
              </div>
              <h3 className="font-bold text-text-dark text-sm sm:text-base">From Main Bus Stand</h3>
            </div>
            <p className="text-xs text-text-muted leading-relaxed">
              Approximately <strong>3.0 km</strong> from Saharanpur Inter-State Bus Stand. Head along Court Road to Jail Chungi; reachable in approximately 10 minutes.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-surface p-6 shadow-xs">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-9 w-9 rounded-lg bg-blue-50 flex items-center justify-center text-primary-dark">
                <Navigation className="h-5 w-5 text-accent-red" />
              </div>
              <h3 className="font-bold text-text-dark text-sm sm:text-base">From Neighboring Tehsils</h3>
            </div>
            <p className="text-xs text-text-muted leading-relaxed">
              Direct highway connectivity from <strong>Deoband, Behat, Nakur, Gangoh, Rampur Maniharan, Chhutmalpur, and Roorkee</strong>, with hassle-free patient drop-off and parking.
            </p>
          </div>
        </div>

        {/* Google Map Section */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-surface shadow-md">
          <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-text-dark">Live Location & GPS Navigation</h3>
              <p className="text-xs text-text-muted">
                Saharanpur Charitable Hospital And Research Institute, Jail Chungi, Dehradun Road, Saharanpur
              </p>
            </div>
            <a
              href="https://share.google/UxFLqflDo4IQGqR4S"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-primary-dark px-4 py-2 text-xs font-semibold text-white hover:bg-accent-red transition shadow-xs shrink-0"
            >
              <Navigation className="h-3.5 w-3.5" />
              <span>Get Driving Directions on Google Maps</span>
            </a>
          </div>

          <iframe
            title="Saharanpur Charitable Hospital Location Map"
            src="https://www.google.com/maps?q=Saharanpur+Charitable+Hospital,+Jail+Chungi,+Dehradun+Road,+Saharanpur,+Uttar+Pradesh+247001&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[340px] w-full border-0 md:h-[420px]"
          />
        </div>
      </section>

      {/* 6. INTERNAL LINKING TO CORE MEDICAL SPECIALTIES */}
      <section className="bg-slate-50 py-16 px-4 sm:px-6 border-t border-slate-200">
        <div className="mx-auto max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-red">
              Specialist Consultations
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-text-dark">
              Explore Our Healthcare Services & Departments
            </h2>
            <p className="mt-3 text-sm text-text-muted">
              Learn about our medical departments, treatment technologies, and doctor profiles available at Saharanpur Charitable Hospital:
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SPECIALTY_LINKS.map((dept) => {
              const Icon = dept.icon;
              return (
                <Link
                  key={dept.href}
                  href={dept.href}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-accent-red hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="h-10 w-10 rounded-xl bg-blue-50 flex items-center justify-center text-primary-dark group-hover:bg-red-50 group-hover:text-accent-red transition">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-[11px] font-semibold text-accent-red bg-red-50 px-2.5 py-1 rounded-full">
                        {dept.badge}
                      </span>
                    </div>
                    <h3 className="font-bold text-text-dark text-base group-hover:text-accent-red transition">
                      {dept.title}
                    </h3>
                    <p className="mt-2 text-xs text-text-muted leading-relaxed">
                      {dept.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-accent-red group-hover:translate-x-1 transition-transform">
                    <span>View Department Details</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              );
            })}

            {/* Card for About Us */}
            <Link
              href="/about-us"
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-accent-red hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="h-10 w-10 rounded-xl bg-blue-50 flex items-center justify-center text-primary-dark group-hover:bg-red-50 group-hover:text-accent-red transition">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <span className="text-[11px] font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-full">
                    About SCHARI
                  </span>
                </div>
                <h3 className="font-bold text-text-dark text-base group-hover:text-accent-red transition">
                  About Our Hospital & Leadership
                </h3>
                <p className="mt-2 text-xs text-text-muted leading-relaxed">
                  Discover our founding vision, healthcare ethics, leadership team, and patient-first medical mission.
                </p>
              </div>

              <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-accent-red group-hover:translate-x-1 transition-transform">
                <span>Read About Us</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 6B. EMERGENCY WARNING SIGNS & WHAT TO BRING */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* When to Come to Emergency */}
          <div className="rounded-2xl border border-accent-red/25 bg-surface p-6 sm:p-8 shadow-sm">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent-red/20 bg-accent-red/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent-red">
              24-Hour Casualty · No Appointment Needed
            </span>
            <h2 className="mt-3 text-xl sm:text-2xl font-bold text-primary-dark">
              When to Come to the Emergency Department
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-text-muted leading-relaxed">
              Come directly to the casualty department at Jail Chungi, Dehradun
              Road at any hour for urgent medical or surgical symptoms:
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-text-dark">
              {[
                'Chest pain or breathlessness',
                'Severe or sudden abdominal pain',
                'An injury, fall or road accident',
                'High fever that is not settling',
                'A child who is drowsy, not feeding, or breathing fast',
                'Heavy bleeding in pregnancy',
              ].map((sign) => (
                <li key={sign} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-red" />
                  <span>{sign}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Admission & What to Bring */}
          <div className="rounded-2xl border border-medical-line/20 bg-surface p-6 sm:p-8 shadow-sm flex flex-col justify-between gap-5">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-medical-line/20 bg-medical-blue/50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-dark">
                Patient Information
              </span>
              <h2 className="mt-3 text-xl sm:text-2xl font-bold text-primary-dark">
                What to Bring &amp; Hospital Admission
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-text-muted leading-relaxed">
                Planned admissions are arranged through the OPD. Emergency
                admission is available at any hour through the casualty
                department.
              </p>
              <h3 className="mt-4 text-sm font-bold text-primary-dark">
                Please bring with you:
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm text-text-dark">
                {[
                  'A photo identity document',
                  'Previous prescriptions and medical reports',
                  'The medicines you are taking now',
                  'Your Ayushman card or health insurance policy card (if applicable)',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary-dark" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="rounded-xl bg-medical-blue/40 border border-medical-line/15 p-3.5 text-xs sm:text-sm text-primary-dark">
              Every admitted patient receives three meals a day, at no charge.
              Please tell the ward sister if a particular diet has been advised.
            </p>
          </div>
        </div>
      </section>

      {/* 7. CONTACT & LOCAL SEO FAQ ACCORDION */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-accent-red">
            Patient Support & Information
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-text-dark">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-sm text-text-muted">
            Quick answers regarding hospital location, visiting hours, appointment booking, and emergency admissions in Saharanpur.
          </p>
        </div>

        <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-surface shadow-xs">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={idx} className="p-5 sm:p-6">
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between text-left text-sm sm:text-base font-semibold text-text-dark hover:text-accent-red transition cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="pr-4">{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-text-muted transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-accent-red' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-xs sm:text-sm text-text-muted leading-relaxed pr-6">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
