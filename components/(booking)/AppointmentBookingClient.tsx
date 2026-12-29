'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Clock,
  CheckCircle2,
  Phone,
  User,
  Stethoscope,
  Sparkles,
  Sun,
  Sunset,
  ShieldCheck,
  AlertCircle,
  Printer,
  RotateCcw,
  ArrowRight,
  MapPin,
  Lock,
  HeartPulse,
  Search,
  Loader2,
  RefreshCw,
  ChevronDown,
  HelpCircle,
} from 'lucide-react';
import { doctorsData, type Doctor } from '@/data/doctors';
import { servicesData } from '@/data/servicesData';
import { trackDataLayerEvent } from '@/lib/analytics';

interface TimeSlot {
  time: string;
  period: 'morning' | 'evening';
  minutesFromMidnight: number;
}

interface DateOption {
  dateStr: string; // YYYY-MM-DD
  dayName: string; // Mon, Tue...
  dayNumber: string; // 16
  monthName: string; // Nov
  fullLabel: string; // Mon, 16 Nov 2026
  isToday: boolean;
  isSunday: boolean;
}

interface ConfirmedBooking {
  tokenNumber: string;
  doctor: Doctor;
  dateOption: DateOption;
  timeSlot: string;
  visitType: 'new' | 'followup';
  fee: number;
  patientName: string;
  patientPhone: string;
  patientAge: string;
  bookedAt: string;
}

// Helper: Parse "11:00 AM" -> minutes from midnight
function parseTimePartToMinutes(raw: string, forceEvening = false): number | null {
  const cleaned = raw.trim().toUpperCase();
  const match = cleaned.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/);
  if (!match) return null;

  let hours = parseInt(match[1], 10);
  const mins = parseInt(match[2], 10);
  let period = match[3];

  // Normalize typo in evening timing (e.g. "6:00 AM - 9:00 PM" -> 6:00 PM)
  if (forceEvening && period === 'AM' && hours >= 4 && hours <= 11) {
    period = 'PM';
  }

  if (period === 'PM' && hours < 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;

  return hours * 60 + mins;
}

// Helper: Format minutes from midnight -> "11:15 AM"
function formatMinutesTo12Hour(totalMinutes: number): string {
  const hours24 = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  const period = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return `${hours12.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')} ${period}`;
}

// Generate 2-hour interval range slots covering the entire doctor OPD schedule
function generateDoctorSlots(doctor: Doctor): TimeSlot[] {
  const slots: TimeSlot[] = [];
  const step = 120; // 2-hour intervals; final slot caps at shift end so no OPD time is dropped

  if (doctor.opdTimings?.morning) {
    const parts = doctor.opdTimings.morning.split('-');
    if (parts.length === 2) {
      const start = parseTimePartToMinutes(parts[0], false);
      const end = parseTimePartToMinutes(parts[1], false);
      if (start !== null && end !== null && end > start) {
        for (let m = start; m < end; m += step) {
          const slotEnd = Math.min(m + step, end);
          slots.push({
            time: `${formatMinutesTo12Hour(m)} – ${formatMinutesTo12Hour(slotEnd)}`,
            period: m < 14 * 60 ? 'morning' : 'evening',
            minutesFromMidnight: m,
          });
        }
      }
    }
  }

  if (doctor.opdTimings?.evening) {
    const parts = doctor.opdTimings.evening.split('-');
    if (parts.length === 2) {
      const start = parseTimePartToMinutes(parts[0], true);
      const end = parseTimePartToMinutes(parts[1], true);
      if (start !== null && end !== null && end > start) {
        for (let m = start; m < end; m += step) {
          const slotEnd = Math.min(m + step, end);
          slots.push({
            time: `${formatMinutesTo12Hour(m)} – ${formatMinutesTo12Hour(slotEnd)}`,
            period: 'evening',
            minutesFromMidnight: m,
          });
        }
      }
    }
  }

  return slots;
}

// Normalized display string for doctor's evening timing
function getNormalizedEveningDisplay(eveningStr?: string): string | null {
  if (!eveningStr) return null;
  return eveningStr.trim().replace(/^6:00\s*AM/i, '06:00 PM');
}

// Generate 7-day rolling schedule starting from today
function generateUpcomingDates(daysCount = 7): DateOption[] {
  const result: DateOption[] = [];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthNames = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];

  const now = new Date();

  for (let i = 0; i < daysCount; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);

    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const dateStr = `${yyyy}-${mm}-${dd}`;
    const dayOfWeek = d.getDay();

    result.push({
      dateStr,
      dayName: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : dayNames[dayOfWeek],
      dayNumber: dd,
      monthName: monthNames[d.getMonth()],
      fullLabel: `${dayNames[dayOfWeek]}, ${dd} ${monthNames[d.getMonth()]} ${yyyy}`,
      isToday: i === 0,
      isSunday: dayOfWeek === 0,
    });
  }

  return result;
}

const SPECIALTY_FILTERS = [
  { id: 'all', label: 'All Specialists', sub: `${doctorsData.length} Doctors`, slug: 'all' },
  { id: 'orthopaedics', label: 'Orthopaedics', sub: 'Bone & Joint', slug: 'orthopaedics' },
  { id: 'general-physician', label: 'General Medicine', sub: 'Fever, BP & Sugar', slug: 'general-physician' },
  { id: 'gynaecology', label: 'Gynaecology', sub: 'Pregnancy & Women', slug: 'gynaecology' },
  { id: 'paediatrics', label: 'Paediatrics', sub: 'Child & Newborn', slug: 'paediatrics' },
  { id: 'general-surgery', label: 'General Surgery', sub: 'Stone & Piles', slug: 'general-surgery' },
];

const BOOKING_FAQS = [
  {
    question: 'Can I book an OPD doctor appointment online at Saharanpur Charitable Hospital?',
    answer:
      'Yes. Saharanpur Charitable Hospital provides a direct online OPD appointment booking portal in Saharanpur. Patients can choose their department and specialist doctor, select a convenient 2-hour OPD time slot, and receive an instant digital appointment slip with a token number without requiring an email address or advance online payment.',
  },
  {
    question: 'Which hospital departments can I book an online OPD appointment for in Saharanpur?',
    answer:
      'You can book online OPD appointments at Saharanpur Charitable Hospital across five departments: Orthopaedics & Joint Replacement, General Medicine, Gynaecology & Obstetrics, Paediatrics, and General & Laparoscopic Surgery.',
  },
  {
    question: 'What are the doctor consultation fees at Saharanpur Charitable Hospital?',
    answer:
      'The OPD consultation fee is ₹100 for a first visit and ₹50 for a follow-up visit only if the patient returns within 7 days of the first visit. Fees are payable directly at the hospital reception upon arrival. Cash, UPI, cashless insurance, and Ayushman Bharat PM-JAY are accepted.',
  },
  {
    question: 'Where is Saharanpur Charitable Hospital located and what are the OPD timings?',
    answer:
      'Saharanpur Charitable Hospital is located at Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur, Uttar Pradesh (PIN: 247001). Hospital, emergency, and surgical services are open 24/7. Regular OPDs run Monday to Saturday (closed on Sunday): Orthopaedics 11:00–14:00 and 17:00–19:00, Gynaecology 11:00–18:00, Paediatrics 11:00–13:00 and 18:00–19:00, General Medicine 11:00–14:00, and General Surgery 16:00–18:00.',
  },
];

export default function AppointmentBookingClient() {
  const dates = useMemo(() => generateUpcomingDates(7), []);
  // Pick first non-Sunday date as default selected date
  const defaultDate = useMemo(
    () => dates.find((d) => !d.isSunday) || dates[0],
    [dates]
  );

  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');
  const [selectedSymptom, setSelectedSymptom] = useState<string | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor>(doctorsData[0]);
  const [selectedDate, setSelectedDate] = useState<DateOption>(defaultDate);
  const [visitType, setVisitType] = useState<'new' | 'followup'>('new');
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  // Patient form fields
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientAge, setPatientAge] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submissionInFlightRef = useRef(false);

  const [confirmedBooking, setConfirmedBooking] = useState<ConfirmedBooking | null>(null);

  const bookingPanelRef = useRef<HTMLDivElement>(null);
  const confirmationRef = useRef<HTMLDivElement>(null);

  // Current time in minutes from midnight (for graying out past slots on Today)
  const currentMinutesFromMidnight = useMemo(() => {
    const now = new Date();
    return now.getHours() * 60 + now.getMinutes();
  }, []);

  // Extract real symptom chips from servicesData.ts paired with doctorSlug
  const symptomChips = useMemo(() => {
    const chips: { title: string; departmentSlug: string; doctorSlug: string }[] = [];
    servicesData.forEach((service) => {
      if (!service.doctorSlug) return;
      service.problems.slice(0, 2).forEach((prob) => {
        chips.push({
          title: prob.title,
          departmentSlug: service.slug,
          doctorSlug: service.doctorSlug as string,
        });
      });
    });
    return chips;
  }, []);

  // Filtered doctors based on selected specialty
  const filteredDoctors = useMemo(() => {
    if (selectedDepartment === 'all') return doctorsData;
    return doctorsData.filter((d) => d.departmentSlug === selectedDepartment);
  }, [selectedDepartment]);

  // Slots for the currently selected doctor
  const currentDoctorSlots = useMemo(
    () => generateDoctorSlots(selectedDoctor),
    [selectedDoctor]
  );

  const morningSlots = useMemo(
    () => currentDoctorSlots.filter((s) => s.period === 'morning'),
    [currentDoctorSlots]
  );
  const eveningSlots = useMemo(
    () => currentDoctorSlots.filter((s) => s.period === 'evening'),
    [currentDoctorSlots]
  );

  // Check if a slot is disabled (starting time has passed on Today; unlimited bookings allowed per slot)
  function checkSlotStatus(slot: TimeSlot): { isUnavailable: boolean; reason: 'past' | null } {
    if (selectedDate.isToday && slot.minutesFromMidnight <= currentMinutesFromMidnight) {
      return { isUnavailable: true, reason: 'past' };
    }
    return { isUnavailable: false, reason: null };
  }

  // Handle selecting a doctor card
  function handleSelectDoctor(doc: Doctor) {
    setSelectedDoctor(doc);
    setSelectedSlot(null);
    setFormError(null);
    setTimeout(() => {
      bookingPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  }

  // Handle tapping a symptom chip
  function handleSymptomClick(chip: { title: string; departmentSlug: string; doctorSlug: string }) {
    setSelectedSymptom(chip.title);
    setSelectedDepartment(chip.departmentSlug);
    const matchedDoc = doctorsData.find((d) => d.slug === chip.doctorSlug);
    if (matchedDoc) {
      setSelectedDoctor(matchedDoc);
      setSelectedSlot(null);
      setTimeout(() => {
        bookingPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  }

  // Handle form submission with real MongoDB API + Gmail Notification
  async function handleBookingSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submissionInFlightRef.current) return;
    setFormError(null);

    if (selectedDate.isSunday) {
      setFormError('Regular OPD is closed on Sundays. Please select Monday to Saturday.');
      return;
    }

    if (!selectedSlot) {
      setFormError('Please tap and select an available appointment time slot first.');
      return;
    }

    const slotObj = currentDoctorSlots.find((s) => s.time === selectedSlot);
    const { isUnavailable } = slotObj
      ? checkSlotStatus(slotObj)
      : { isUnavailable: false };

    if (isUnavailable) {
      setFormError('This time slot has already passed for today. Please pick an upcoming slot.');
      return;
    }

    const trimmedName = patientName.trim();
    const digitsOnlyPhone = patientPhone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setFormError('Please enter the patient’s full name.');
      return;
    }

    if (!/^[6-9]\d{9}$/.test(digitsOnlyPhone)) {
      setFormError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    submissionInFlightRef.current = true;
    setIsSubmitting(true);
    trackDataLayerEvent('appointment_form_submit');

    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          doctorSlug: selectedDoctor.slug,
          date: selectedDate.dateStr,
          timeSlot: selectedSlot,
          visitType,
          patientName: trimmedName,
          patientPhone: digitsOnlyPhone,
          patientAge: patientAge.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to complete appointment booking.');
      }

      const serverAppt = result.appointment;
      trackDataLayerEvent('appointment_booking_success');

      const bookingRecord: ConfirmedBooking = {
        tokenNumber: serverAppt?.tokenNumber || `SCH-${Math.floor(100 + Math.random() * 900)}`,
        doctor: selectedDoctor,
        dateOption: selectedDate,
        timeSlot: selectedSlot,
        visitType,
        fee: serverAppt?.fee || (visitType === 'new' ? 100 : 50),
        patientName: trimmedName,
        patientPhone: digitsOnlyPhone,
        patientAge: patientAge.trim(),
        bookedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setConfirmedBooking(bookingRecord);
      setSelectedSlot(null);

      setTimeout(() => {
        confirmationRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    } catch (err: unknown) {
      setFormError(
        err instanceof Error ? err.message : 'Network error. Please try again.'
      );
    } finally {
      submissionInFlightRef.current = false;
      setIsSubmitting(false);
    }
  }

  function handleResetBooking() {
    setConfirmedBooking(null);
    setPatientName('');
    setPatientPhone('');
    setPatientAge('');
    setSelectedSlot(null);
    setFormError(null);
  }

  return (
    <div className="min-h-screen bg-background text-foreground pb-20">
      {/* 1. COMPACT, HIGH-CLARITY HERO BANNER */}
      <section className="relative bg-primary-dark text-text-light pt-10 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-primary-border">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary-border bg-primary-surface px-3.5 py-1 type-label text-medical-blue">
                <Sparkles className="h-3.5 w-3.5 text-accent-red shrink-0" />
                <span>Instant Online OPD Slot Booking • Jail Chungi, Saharanpur</span>
              </div>
              <h1 className="type-h1 text-text-light">
                Book Doctor Appointment Online in Saharanpur
              </h1>
              <p className="type-body text-text-light/85">
                Online OPD appointment booking with specialists at Saharanpur Charitable Hospital across Orthopaedics, General Medicine, Gynaecology, Paediatrics, and General Surgery. Select your doctor, choose a convenient 2-hour OPD slot, and receive your digital appointment slip instantly. Pay ₹100 at the hospital reception.
              </p>
            </div>

            {/* Key Fee & Emergency Pill Box */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
              <div className="rounded-2xl border border-primary-border bg-primary-surface px-4 py-3">
                <span className="block type-label text-medical-blue">
                  First Visit OPD
                </span>
                <span className="type-h2 text-text-light">₹100</span>
              </div>
              <div className="rounded-2xl border border-primary-border bg-primary-surface px-4 py-3">
                <span className="block type-label text-medical-blue">
                  7-Day Follow-Up
                </span>
                <span className="type-h2 text-text-light">₹50</span>
              </div>
              <a
                href="tel:+918928872030"
                className="rounded-2xl bg-accent-red hover:bg-accent-red/90 transition px-4 py-3 text-text-light shadow-lg flex items-center gap-2.5"
              >
                <Phone className="h-5 w-5 shrink-0" />
                <div>
                  <span className="block type-label text-text-light/90">
                    24/7 Emergency
                  </span>
                  <span className="type-small font-bold text-text-light">+91 89288 72030</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTAINER */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-8 relative z-10 space-y-10">
        {/* 2. FILTER BAR: SPECIALTY TABS */}
        <div className="rounded-2xl border border-medical-line/20 bg-surface p-5 sm:p-6 shadow-lg space-y-5">
          {/* Specialty Filter Row */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="type-label text-text-muted flex items-center gap-1.5">
                <Stethoscope className="h-3.5 w-3.5 text-accent-red shrink-0" />
                <span>Step 1: Filter by Medical Department</span>
              </span>
              {selectedDepartment !== 'all' && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDepartment('all');
                    setSelectedSymptom(null);
                  }}
                  className="type-small font-semibold text-accent-red hover:underline cursor-pointer"
                >
                  Show All {doctorsData.length} Doctors
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {SPECIALTY_FILTERS.map((item) => {
                const isActive = selectedDepartment === item.slug;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSelectedDepartment(item.slug);
                      setSelectedSymptom(null);
                      if (item.slug !== 'all') {
                        const match = doctorsData.find((d) => d.departmentSlug === item.slug);
                        if (match) setSelectedDoctor(match);
                      }
                    }}
                    className={`flex flex-col items-start rounded-xl border p-3 text-left transition cursor-pointer ${
                      isActive
                        ? 'border-accent-red bg-primary-dark text-text-light shadow-md'
                        : 'border-medical-line/20 bg-background text-text-dark hover:border-medical-line/40 hover:bg-medical-blue/30'
                    }`}
                  >
                    <span className="type-small font-bold leading-tight">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3. BENTO DOCTOR GRID */}
        <section aria-labelledby="doctors-bento-heading" className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2
                id="doctors-bento-heading"
                className="type-h2 text-text-dark"
              >
                Choose Your Specialist Doctor
              </h2>
              <p className="type-small text-text-muted">
                Tap any doctor card below to view their 2-hour OPD time slots (Monday – Saturday).
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 type-small font-semibold text-medical-line bg-medical-blue/60 border border-medical-line/25 px-3 py-1.5 rounded-full self-start sm:self-auto">
              <span className="h-2 w-2 rounded-full bg-accent-red animate-pulse" />
              <span>Showing {filteredDoctors.length} Available Specialist(s)</span>
            </span>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
            {filteredDoctors.map((doc, idx) => {
              const isSelected = selectedDoctor.slug === doc.slug;

              const colSpanClass =
                filteredDoctors.length === 1
                  ? 'lg:col-span-12'
                  : idx < 2
                  ? 'lg:col-span-6'
                  : 'lg:col-span-4';

              return (
                <motion.div
                  key={doc.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  onClick={() => handleSelectDoctor(doc)}
                  className={`${colSpanClass} group relative rounded-2xl border-2 p-5 sm:p-6 transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'border-accent-red bg-surface shadow-xl ring-4 ring-accent-red/10'
                      : 'border-medical-line/20 bg-surface hover:border-medical-line/40 hover:shadow-md'
                  }`}
                >
                  <div>
                    {/* Top Status & Fee Header */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 type-label ${
                          isSelected
                            ? 'bg-accent-red text-text-light'
                            : 'bg-background text-text-dark border border-medical-line/15'
                        }`}
                      >
                        {isSelected ? '✓ Selected Doctor' : doc.departmentName}
                      </span>
                      <span className="type-small font-bold text-medical-line bg-medical-blue/50 px-2.5 py-1 rounded-lg">
                        OPD: {doc.consultationFee || '₹100'}
                      </span>
                    </div>

                    {/* Doctor Avatar & Core Info */}
                    <div className="flex items-start gap-4">
                      <div className="relative h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-medical-line/15 shadow-xs bg-background">
                        <Image
                          src={doc.image}
                          alt={`${doc.name}, ${doc.specialty} at Saharanpur Charitable Hospital`}
                          fill
                          sizes="96px"
                          className="object-cover object-top"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="type-h3 text-text-dark truncate group-hover:text-accent-red transition">
                          {doc.name}
                        </h3>
                        <p className="type-small font-semibold text-accent-red">
                          {doc.specialty}
                        </p>
                        <p className="mt-1 type-small text-text-muted line-clamp-2">
                          {doc.Qualification}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-2">
                          <span className="inline-block rounded-md bg-background border border-medical-line/15 px-2 py-0.5 type-label text-text-dark">
                            {doc.Experience} Exp.
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Select Action Button */}
                  <div className="mt-5 pt-3 border-t border-medical-line/15 flex items-center justify-between gap-3">
                    <Link
                      href={`/doctor/${doc.slug}`}
                      onClick={(e) => e.stopPropagation()}
                      className="type-small font-semibold text-text-muted hover:text-text-dark hover:underline"
                    >
                      View Profile
                    </Link>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectDoctor(doc);
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 type-small font-bold transition cursor-pointer ${
                        isSelected
                          ? 'bg-accent-red text-text-light shadow-sm'
                          : 'bg-primary-dark text-text-light hover:bg-accent-red'
                      }`}
                    >
                      <span>{isSelected ? 'Viewing Time Slots Below' : 'Select & Pick Time'}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* 4. CONFIRMED APPOINTMENT SLIP (SHOWN WHEN BOOKED) */}
        <AnimatePresence>
          {confirmedBooking && (
            <motion.section
              ref={confirmationRef}
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="rounded-3xl border-2 border-primary-dark bg-surface p-6 sm:p-10 shadow-2xl"
            >
              <div className="max-w-3xl mx-auto">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-medical-line/20 pb-6">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-medical-blue text-primary-dark">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <div>
                      <span className="inline-block rounded-full bg-medical-blue px-3 py-0.5 type-label text-primary-dark">
                        Appointment Confirmed
                      </span>
                      <h2 className="mt-1 type-h2 text-text-dark">
                        OPD Booking Confirmed!
                      </h2>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-primary-dark text-text-light px-5 py-3 text-center sm:text-right">
                    <span className="block type-label text-text-light/80">
                      OPD Token Number
                    </span>
                    <span className="type-h2 text-medical-blue">
                      #{confirmedBooking.tokenNumber}
                    </span>
                  </div>
                </div>

                {/* Slip Details Grid */}
                <div className="my-6 grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl bg-background p-5 border border-medical-line/20">
                  <div>
                    <p className="type-label text-text-muted">Patient Details</p>
                    <p className="mt-1 type-body font-bold text-text-dark">
                      {confirmedBooking.patientName}
                    </p>
                    <p className="type-small font-semibold text-text-muted">
                      Phone: +91 {confirmedBooking.patientPhone}
                      {confirmedBooking.patientAge ? ` • Age: ${confirmedBooking.patientAge} Yrs` : ''}
                    </p>
                  </div>

                  <div>
                    <p className="type-label text-text-muted">Doctor &amp; Department</p>
                    <p className="mt-1 type-body font-bold text-text-dark">
                      {confirmedBooking.doctor.name}
                    </p>
                    <p className="type-small font-semibold text-accent-red">
                      {confirmedBooking.doctor.specialty}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-medical-line/20">
                    <p className="type-label text-text-muted">Date &amp; Time Slot</p>
                    <p className="mt-1 type-body font-bold text-text-dark">
                      {confirmedBooking.dateOption.fullLabel}
                    </p>
                    <p className="type-small font-bold text-primary-dark">
                      Time Slot: {confirmedBooking.timeSlot}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-medical-line/20">
                    <p className="type-label text-text-muted">Consultation Fee</p>
                    <p className="mt-1 type-h3 text-text-dark">
                      ₹{confirmedBooking.fee}{' '}
                      <span className="type-small font-normal text-text-muted">
                        ({confirmedBooking.visitType === 'new' ? 'First Visit' : 'Follow-Up within 7 Days'})
                      </span>
                    </p>
                    <p className="type-small text-text-muted">Payable at Hospital Reception Counter</p>
                  </div>
                </div>

                <div className="rounded-xl bg-medical-blue/40 border border-medical-line/25 p-4 type-small text-text-dark flex items-start gap-2.5 mb-6">
                  <MapPin className="h-4 w-4 text-accent-red shrink-0 mt-0.5" />
                  <div>
                    <strong>Hospital Address:</strong> Saharanpur Charitable Hospital &amp; Research Institute, Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur. Please arrive 10 minutes prior to your selected slot.
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 rounded-xl bg-primary-dark px-5 py-3 type-small font-bold text-text-light hover:bg-primary-darker transition cursor-pointer"
                  >
                    <Printer className="h-4 w-4" />
                    <span>Print / Save Appointment Slip</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleResetBooking}
                    className="inline-flex items-center gap-2 rounded-xl border border-medical-line/30 bg-surface px-5 py-3 type-small font-bold text-text-dark hover:border-accent-red hover:text-accent-red transition cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Book Another Appointment</span>
                  </button>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* 5. INTERACTIVE SLOT PICKER & 3-FIELD PATIENT FORM */}
        <section
          ref={bookingPanelRef}
          aria-labelledby="slot-selection-heading"
          className="scroll-mt-6 rounded-3xl border border-medical-line/20 bg-surface shadow-xl overflow-hidden"
        >
          {/* Selected Doctor Banner Header */}
          <div className="bg-primary-dark text-text-light p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16 sm:h-20 sm:w-20 shrink-0 overflow-hidden rounded-2xl border-2 border-primary-border">
                <Image
                  src={selectedDoctor.image}
                  alt={`${selectedDoctor.name}, ${selectedDoctor.specialty} at Saharanpur Charitable Hospital`}
                  fill
                  sizes="80px"
                  className="object-cover object-top"
                />
              </div>
              <div>
                <span className="inline-block rounded-full bg-primary-surface px-3 py-0.5 type-label text-medical-blue">
                  Step 2 &amp; 3: Pick Slot &amp; Confirm Details
                </span>
                <h2
                  id="slot-selection-heading"
                  className="mt-1 type-h2 text-text-light"
                >
                  Booking with {selectedDoctor.name}
                </h2>
                <p className="type-small text-text-light/80">
                  {selectedDoctor.specialty} • {selectedDoctor.Qualification}
                </p>
              </div>
            </div>

            {/* Consultation Type Selector (New ₹100 vs Repeat ₹50) */}
            <div className="bg-primary-surface border border-primary-border rounded-2xl p-2 flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setVisitType('new')}
                className={`rounded-xl px-4 py-2.5 text-left transition cursor-pointer ${
                  visitType === 'new'
                    ? 'bg-accent-red text-text-light shadow-sm'
                    : 'text-text-light/80 hover:bg-primary-darker/50'
                }`}
              >
                <span className="block type-label opacity-90">
                  First-Time Visit
                </span>
                <span className="type-body font-bold">New OPD • ₹100</span>
              </button>

              <button
                type="button"
                onClick={() => setVisitType('followup')}
                className={`rounded-xl px-4 py-2.5 text-left transition cursor-pointer ${
                  visitType === 'followup'
                    ? 'bg-accent-red text-text-light shadow-sm'
                    : 'text-text-light/80 hover:bg-primary-darker/50'
                }`}
              >
                <span className="block type-label opacity-90">
                  Only Within 7 Days
                </span>
                <span className="type-body font-bold">7-Day Follow-Up • ₹50</span>
              </button>
            </div>
          </div>

          {/* Main 2-Column Booking Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-medical-line/20">
            {/* LEFT 7 COLS: DATE SELECTOR & 2-HOUR TIME SLOTS */}
            <div className="lg:col-span-7 p-6 sm:p-8 space-y-8">
              {/* A. 7-Day Date Strip */}
              <div>
                <div className="flex items-center justify-between mb-3 p-1">
                  <h3 className="type-h3 text-text-dark flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-accent-red shrink-0" />
                    <span>1. Choose Appointment Date</span>
                  </h3>
                  <span className="type-small text-text-muted font-medium">
                    Mon – Sat Regular OPD
                  </span>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-7 gap-2">
                  {dates.map((d) => {
                    const isSelected = selectedDate.dateStr === d.dateStr;
                    return (
                      <button
                        key={d.dateStr}
                        type="button"
                        onClick={() => {
                          setSelectedDate(d);
                          setSelectedSlot(null);
                          setFormError(null);
                        }}
                        className={`flex flex-col items-center justify-center rounded-xl border p-2.5 text-center transition cursor-pointer ${
                          isSelected
                            ? 'border-accent-red bg-primary-dark text-text-light shadow-md'
                            : d.isSunday
                            ? 'border-accent-red/30 bg-accent-red/5 text-text-dark hover:border-accent-red/50'
                            : 'border-medical-line/20 bg-background text-text-dark hover:border-medical-line/40'
                        }`}
                      >
                        <span
                          className={`type-label ${
                            isSelected
                              ? 'text-medical-blue'
                              : d.isSunday
                              ? 'text-accent-red'
                              : 'text-text-muted'
                          }`}
                        >
                          {d.dayName}
                        </span>
                        <span className="type-h3 leading-tight my-0.5">
                          {d.dayNumber}
                        </span>
                        <span
                          className={`type-small ${
                            isSelected ? 'text-text-light/80' : 'text-text-muted'
                          }`}
                        >
                          {d.isSunday ? '24/7 ER' : d.monthName}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* B. Time Slots Grid (or Sunday Emergency Notice) */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <h3 className="type-h3 text-text-dark flex items-center gap-2">
                    <Clock className="h-4 w-4 text-accent-red shrink-0" />
                    <span>2. Select 2-Hour OPD Time Slot ({selectedDate.fullLabel})</span>
                  </h3>

                  {/* Legend */}
                  <div className="flex items-center gap-3 type-small font-semibold">
                    <span className="flex items-center gap-1 text-text-dark">
                      <span className="h-2.5 w-2.5 rounded-xs border border-medical-line/30 bg-surface inline-block" />
                      Available
                    </span>
                    <span className="flex items-center gap-1 text-accent-red">
                      <span className="h-2.5 w-2.5 rounded-xs bg-accent-red inline-block" />
                      Selected
                    </span>
                    <span className="flex items-center gap-1 text-text-muted">
                      <span className="h-2.5 w-2.5 rounded-xs bg-medical-blue/60 inline-block" />
                      Past
                    </span>
                  </div>
                </div>

                {selectedDate.isSunday ? (
                  <div className="rounded-2xl border-2 border-accent-red/25 bg-accent-red/5 p-6 text-center space-y-3">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent-red/10 text-accent-red">
                      <HeartPulse className="h-6 w-6" />
                    </div>
                    <h4 className="type-h3 text-text-dark">
                      Regular OPD is Closed on Sundays
                    </h4>
                    <p className="type-small text-text-muted max-w-md mx-auto">
                      Routine specialist OPD consultations run Monday through Saturday. However, our <strong className="text-text-dark">24/7 Emergency, Trauma &amp; Critical Care Unit</strong> is open all day on Sunday.
                    </p>
                    <div className="pt-2 flex flex-wrap justify-center gap-3">
                      <a
                        href="tel:+918928872030"
                        className="inline-flex items-center gap-2 rounded-xl bg-accent-red px-5 py-2.5 type-small font-bold text-text-light shadow-sm hover:bg-accent-red/90 transition"
                      >
                        <Phone className="h-4 w-4" />
                        <span>Call 24/7 Emergency: +91 89288 72030</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          const nextWeekday = dates.find((d) => !d.isSunday);
                          if (nextWeekday) setSelectedDate(nextWeekday);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-primary-dark/30 bg-surface px-4 py-2.5 type-small font-bold text-primary-dark hover:bg-medical-blue/40 transition cursor-pointer"
                      >
                        <span>Switch to Next Working Day</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Morning Slots */}
                    {morningSlots.length > 0 && (
                      <div className="rounded-2xl border border-medical-line/20 bg-background p-4 sm:p-5">
                        <div className="flex items-center gap-2 type-label text-text-dark mb-3">
                          <Sun className="h-4 w-4 text-accent-red shrink-0" />
                          <span>Morning / Daytime OPD ({selectedDoctor.opdTimings?.morning})</span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {morningSlots.map((slot) => {
                            const { isUnavailable } = checkSlotStatus(slot);
                            const isSelected = selectedSlot === slot.time;
                            return (
                              <button
                                key={slot.time}
                                type="button"
                                disabled={isUnavailable}
                                onClick={() => {
                                  setSelectedSlot(slot.time);
                                  setFormError(null);
                                }}
                                className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 px-2 type-small font-bold transition ${
                                  isUnavailable
                                    ? 'border-medical-line/15 bg-medical-blue/25 text-text-muted line-through cursor-not-allowed'
                                    : isSelected
                                    ? 'border-accent-red bg-accent-red text-text-light shadow-md scale-[1.02] cursor-pointer'
                                    : 'border-medical-line/20 bg-surface text-text-dark hover:border-accent-red hover:text-accent-red cursor-pointer'
                                }`}
                              >
                                {isUnavailable && (
                                  <Lock className="h-3 w-3 shrink-0" />
                                )}
                                <span>{slot.time}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Evening Slots */}
                    {eveningSlots.length > 0 && (
                      <div className="rounded-2xl border border-medical-line/20 bg-background p-4 sm:p-5">
                        <div className="flex items-center gap-2 type-label text-text-dark mb-3">
                          <Sunset className="h-4 w-4 text-accent-red shrink-0" />
                          <span>
                            Afternoon / Evening OPD (
                            {getNormalizedEveningDisplay(selectedDoctor.opdTimings?.evening) ||
                              selectedDoctor.opdTimings?.morning}
                            )
                          </span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {eveningSlots.map((slot) => {
                            const { isUnavailable } = checkSlotStatus(slot);
                            const isSelected = selectedSlot === slot.time;
                            return (
                              <button
                                key={slot.time}
                                type="button"
                                disabled={isUnavailable}
                                onClick={() => {
                                  setSelectedSlot(slot.time);
                                  setFormError(null);
                                }}
                                className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 px-2 type-small font-bold transition ${
                                  isUnavailable
                                    ? 'border-medical-line/15 bg-medical-blue/25 text-text-muted line-through cursor-not-allowed'
                                    : isSelected
                                    ? 'border-accent-red bg-accent-red text-text-light shadow-md scale-[1.02] cursor-pointer'
                                    : 'border-medical-line/20 bg-surface text-text-dark hover:border-accent-red hover:text-accent-red cursor-pointer'
                                }`}
                              >
                                {isUnavailable && (
                                  <Lock className="h-3 w-3 shrink-0" />
                                )}
                                <span>{slot.time}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT 5 COLS: 3-FIELD PATIENT FORM & SUMMARY */}
            <div className="lg:col-span-5 p-6 sm:p-8 bg-background/70 flex flex-col justify-between">
              <form onSubmit={handleBookingSubmit} className="space-y-5">
                <div>
                  <h3 className="type-h3 text-text-dark flex items-center gap-2">
                    <User className="h-4 w-4 text-accent-red shrink-0" />
                    <span>3. Enter Patient Details</span>
                  </h3>
                  <p className="type-small text-text-muted mt-0.5">
                    Simple 3-step details — no email address needed.
                  </p>
                </div>

                {/* Live Selection Pill */}
                <div className="rounded-2xl border border-medical-line/25 bg-medical-blue/40 p-4 space-y-1.5 type-small">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-text-muted font-medium">Selected Doctor:</span>
                    <span className="font-bold text-text-dark">{selectedDoctor.name}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-text-muted font-medium">Selected Date:</span>
                    <span className="font-bold text-text-dark">{selectedDate.fullLabel}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-text-muted font-medium">Selected Time Slot:</span>
                    <span
                      className={`font-bold ${
                        selectedSlot ? 'text-accent-red' : 'text-primary-dark'
                      }`}
                    >
                      {selectedSlot || '← Tap a time slot'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-1 border-t border-medical-line/20">
                    <span className="text-text-muted font-medium">OPD Fee (Pay at Hospital):</span>
                    <span className="type-body font-bold text-text-dark">
                      ₹{visitType === 'new' ? 100 : 50}{' '}
                      <span className="type-small font-normal text-text-muted">
                        ({visitType === 'new' ? 'First Visit' : 'Follow-Up within 7 Days'})
                      </span>
                    </span>
                  </div>
                </div>

                {/* Field 1: Full Name */}
                <div>
                  <label htmlFor="booking-name" className="label">
                    Patient Full Name *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Enter patient name (e.g. Rajesh Sharma)"
                    className="field"
                  />
                </div>

                {/* Field 2: 10-Digit Mobile Number */}
                <div>
                  <label htmlFor="booking-phone" className="label">
                    10-Digit Mobile Number *
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    required
                    maxLength={10}
                    value={patientPhone}
                    onChange={(e) => {
                      const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
                      setPatientPhone(digits);
                      setFormError(null);
                    }}
                    placeholder="e.g. 8928872030"
                    className="field"
                    aria-invalid={!!formError && patientPhone.length !== 10}
                    aria-describedby="booking-phone-error"
                  />
                  {patientPhone.length > 0 && patientPhone.length !== 10 && (
                    <p id="booking-phone-error" className="type-small text-accent-red mt-1" role="alert">
                      Please enter exactly 10 digits. {10 - patientPhone.length} digits remaining.
                    </p>
                  )}
                </div>

                {/* Field 3: Optional Age */}
                <div>
                  <label htmlFor="booking-age" className="label">
                    Age (Yrs)
                  </label>
                  <input
                    id="booking-age"
                    type="number"
                    min={0}
                    max={120}
                    value={patientAge}
                    onChange={(e) => setPatientAge(e.target.value)}
                    placeholder="e.g. 45"
                    className="field"
                  />
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-accent-red/30 bg-accent-red/10 p-3 type-small font-semibold text-accent-red"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>{formError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={selectedDate.isSunday || isSubmitting}
                  className="w-full h-12 rounded-xl bg-accent-red hover:bg-accent-red/90 disabled:opacity-50 text-text-light font-bold type-small shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Confirming Appointment...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      <span>
                        {selectedSlot
                          ? `Confirm Slot (${selectedSlot}) • ₹${visitType === 'new' ? 100 : 50}`
                          : 'Confirm OPD Appointment'}
                      </span>
                    </>
                  )}
                </button>

                <p className="type-small text-center text-text-muted flex items-center justify-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-primary-dark shrink-0" />
                  <span>No advance online payment required. Pay ₹{visitType === 'new' ? 100 : 50} at hospital reception.</span>
                </p>
              </form>
            </div>
          </div>
        </section>

        {/* 4. LOCAL TRUST & HOSPITAL OVERVIEW (SEO & PATIENT GUIDANCE) */}
        <section aria-labelledby="hospital-guidance-heading" className="pt-2">
          <h2 id="hospital-guidance-heading" className="sr-only">
            Hospital Information and Patient Guidance
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-medical-line/20 bg-surface p-5 shadow-xs">
              <div className="flex items-center gap-3 mb-2">
                <div className="h-9 w-9 rounded-xl bg-medical-blue/60 text-primary-dark flex items-center justify-center shrink-0">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="type-h3 text-text-dark">Transparent Charitable OPD</h3>
              </div>
              <p className="type-small text-text-muted">
                Doctor consultation fee is ₹100 for a first visit and ₹50 for a follow-up visit only within 7 days of the first visit. Pay at reception with cash, UPI, or Ayushman Bharat PM-JAY.
              </p>
            </div>

            <div className="rounded-2xl border border-medical-line/20 bg-surface p-5 shadow-xs">
              <div className="flex items-center gap-3 mb-2">
                <div className="h-9 w-9 rounded-xl bg-medical-blue/60 text-primary-dark flex items-center justify-center shrink-0">
                  <Stethoscope className="h-5 w-5" />
                </div>
                <h3 className="type-h3 text-text-dark">Specialists in Saharanpur</h3>
              </div>
              <p className="type-small text-text-muted">
                Direct OPD consultations with experienced specialists across{' '}
                <Link href="/services/orthopaedics" className="font-semibold text-primary-dark hover:text-accent-red underline underline-offset-2">
                  Orthopaedics &amp; Joint Replacement
                </Link>
                ,{' '}
                <Link href="/services/gynaecology" className="font-semibold text-primary-dark hover:text-accent-red underline underline-offset-2">
                  Gynaecology
                </Link>
                ,{' '}
                <Link href="/services/paediatrics" className="font-semibold text-primary-dark hover:text-accent-red underline underline-offset-2">
                  Paediatrics
                </Link>
                ,{' '}
                <Link href="/services/general-physician" className="font-semibold text-primary-dark hover:text-accent-red underline underline-offset-2">
                  General Medicine
                </Link>
                , and{' '}
                <Link href="/services/general-surgery" className="font-semibold text-primary-dark hover:text-accent-red underline underline-offset-2">
                  General Surgery
                </Link>
                .
              </p>
            </div>

            <div className="rounded-2xl border border-medical-line/20 bg-surface p-5 shadow-xs">
              <div className="flex items-center gap-3 mb-2">
                <div className="h-9 w-9 rounded-xl bg-accent-red/10 text-accent-red flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <h3 className="type-h3 text-text-dark">Centrally Located in Saharanpur</h3>
              </div>
              <p className="type-small text-text-muted">
                Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur. 10 minutes from Saharanpur Railway Station. 24/7 Emergency support.
              </p>
            </div>
          </div>
        </section>

        {/* 4B. BEFORE YOUR VISIT — WHAT TO BRING & ADMISSION */}
        <section
          aria-labelledby="before-visit-heading"
          className="rounded-2xl border border-medical-line/20 bg-surface p-6 sm:p-8 shadow-xs"
        >
          <h2
            id="before-visit-heading"
            className="type-h2 text-primary-dark"
          >
            Before Your Visit: What to Bring &amp; Admission
          </h2>
          <div className="mt-4 grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="type-h3 text-primary-dark">
                What to bring to your OPD appointment
              </h3>
              <ul className="mt-2 space-y-1.5 type-small text-text-muted list-disc pl-5">
                <li>A photo identity document</li>
                <li>Previous prescriptions and diagnostic reports</li>
                <li>The medicines you are taking now</li>
                <li>Your Ayushman Bharat card or health insurance policy card</li>
              </ul>
            </div>
            <div className="space-y-2 type-small text-text-muted">
              <h3 className="type-h3 text-primary-dark">
                Admission &amp; Inpatient Support
              </h3>
              <p>
                Planned admissions are arranged through the OPD. Emergency
                admission is available 24/7 through the casualty department.
              </p>
              <p>
                Every admitted patient receives three meals a day, at no charge.
                Tell the admission desk beforehand if you plan to use Ayushman
                Bharat PM-JAY or cashless health insurance.
              </p>
            </div>
          </div>
        </section>

        {/* 5. COMPACT PATIENT & AI CITATION FAQ ACCORDION */}
        <section aria-labelledby="faq-heading" className="rounded-2xl border border-medical-line/20 bg-surface p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-2.5 mb-4">
            <HelpCircle className="h-5 w-5 text-accent-red shrink-0" />
            <h2 id="faq-heading" className="type-h2 text-text-dark">
              Frequently Asked Questions About OPD Appointments
            </h2>
          </div>
          <div className="divide-y divide-medical-line/15">
            {BOOKING_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question} className="py-3.5 first:pt-1 last:pb-1">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left type-body font-semibold text-text-dark hover:text-accent-red transition cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-text-muted transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-accent-red' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 type-small text-text-muted pr-6">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
