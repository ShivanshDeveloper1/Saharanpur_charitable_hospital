"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  ArrowRight,
  CheckCircle2,
  Building2,
  Languages,
  FileText,
  ShieldCheck,
  Stethoscope,
  ExternalLink,
} from "lucide-react";
import type { Doctor } from "@/data/doctors";
import { getGroupedProceduresForDoctor, getProceduresForDoctor } from "@/data/procedure";

interface DoctorProfileClientProps {
  doctor: Doctor;
}

export default function DoctorProfileClient({
  doctor,
}: DoctorProfileClientProps) {
  const router = useRouter();

  if (!doctor) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--background)] text-[var(--foreground)] px-4">
        <h1 className="text-2xl font-bold mb-2">Doctor Not Found</h1>
        <p className="text-[var(--color-text-muted)] mb-4 text-center">
          The doctor profile you are looking for does not exist.
        </p>
        <Link
          href="/#doctors-section"
          className="text-[var(--color-accent-red)] hover:underline font-medium"
        >
          &larr; Back to View All Doctors
        </Link>
      </div>
    );
  }

  const cleanName = doctor.name.replace(/^Dr\.\s*/i, "");
  const isSaamarthyaGupta = doctor.slug === "dr-saamarthya-gupta";
  const isJaveriaFatimah = doctor.slug === "dr-javeria-fatimah";
  const doctorProcedures = getProceduresForDoctor(doctor.slug);
  const groupedProcedures = getGroupedProceduresForDoctor(doctor.slug);
  const whatsappMessage = encodeURIComponent(
    `Hello, I would like to consult Dr. ${cleanName} (${doctor.specialty}) at Saharanpur Charitable Hospital.`
  );

  return (
    <div className="min-h-screen bg-[var(--background)] py-10 sm:py-12 px-4 sm:px-6 lg:px-8 text-[var(--foreground)]">
      <div className="max-w-7xl mx-auto bg-[var(--surface)] rounded-2xl shadow-xl overflow-hidden border border-slate-100">

        {/* Top Header Card */}
        <div className="bg-[var(--color-primary-dark)] text-white p-6 sm:p-8 md:p-10 border-b border-white/10">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8">
            <img
              src={doctor.image}
              alt={doctor.name}
              className="w-36 h-36 sm:w-44 sm:h-44 rounded-full object-cover object-top border-4 border-white/20 shadow-lg shrink-0"
            />
            <div className="text-center md:text-left flex-1">
              <div className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full text-xs font-semibold text-[var(--color-medical-blue)] mb-2">
                <Stethoscope className="w-3.5 h-3.5 text-[var(--color-accent-red)]" />
              <span>
                {doctor.doctorType ||
                  (isSaamarthyaGupta
                    ? "Orthopaedic Surgeon"
                    : "Consultant")}
              </span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
                {doctor.name}
              </h1>
              <p className="text-blue-200 text-base sm:text-lg mt-1 font-medium">
                {isJaveriaFatimah
                  ? "Gynaecologist & Obstetrician in Saharanpur"
                  : `${doctor.specialty} in Saharanpur`}
              </p>

              {/* Badges row */}
              <div className="mt-4 flex flex-wrap items-center justify-center md:justify-start gap-2.5">
                <span className="inline-flex items-center gap-1.5 bg-white/10 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium">
                  <Clock className="w-3.5 h-3.5 text-[var(--color-accent-red)]" />
                  <span>
                    {isSaamarthyaGupta
                      ? doctor.Experience
                      : isJaveriaFatimah
                        ? `${doctor.Experience} of clinical experience`
                        : `${doctor.Experience || "10+ years"} Experience`}
                  </span>
                </span>

                {doctor.languagesSpoken && doctor.languagesSpoken.length > 0 && (
                  <span className="inline-flex items-center gap-1.5 bg-white/10 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium">
                    <Languages className="w-3.5 h-3.5 text-[var(--color-accent-red)]" />
                    <span>Speaks: {doctor.languagesSpoken.join(", ")}</span>
                  </span>
                )}

                {doctor.registrationNumber && (
                  <span className="inline-flex items-center gap-1.5 bg-white/10 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Reg. No: {doctor.registrationNumber}</span>
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-6 sm:p-8 lg:p-10">

          {/* Main Content Columns (2 cols) */}
          <div className="lg:col-span-2 space-y-8">

            {/* About Section */}
            <section aria-labelledby="doctor-about-heading">
              <h2
                id="doctor-about-heading"
                className="text-xl sm:text-2xl font-bold text-[var(--color-text-dark)] mb-3"
              >
                About {doctor.name}
              </h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed text-sm sm:text-base">
                {doctor.about ||
                  "Senior medical consultant at Saharanpur Charitable Hospital And Research Institute, providing evidence-based patient diagnosis, comprehensive treatment plans, and continuous clinical care."}
              </p>
              {doctor.aboutHindi && (
                <p
                  lang="hi"
                  className="mt-3 type-body-hi text-[var(--color-text-muted)] bg-[var(--background)] border border-slate-200 rounded-lg p-4"
                >
                  {doctor.aboutHindi}
                </p>
              )}
            </section>

            {/* Qualifications & Professional Background */}
            <section aria-labelledby="doctor-qualifications-heading">
              <h2
                id="doctor-qualifications-heading"
                className="text-xl sm:text-2xl font-bold text-[var(--color-text-dark)] mb-3"
              >
                Qualifications & Clinical Experience
              </h2>
              <div className="bg-[var(--background)] rounded-xl p-5 sm:p-6 border border-slate-200 space-y-4">
                <div>
                  <h3 className="text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-wider mb-1">
                    Degrees & Certifications
                  </h3>
                  <p className="text-[var(--color-text-dark)] font-semibold text-sm sm:text-base">
                    {doctor.Qualification || "MBBS, MD"}
                  </p>
                </div>
                <hr className="border-slate-200" />
                <div>
                  <h3 className="text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-wider mb-1">
                    {isSaamarthyaGupta ? "Surgical Experience" : "Clinical Practice Experience"}
                  </h3>
                  <p className="text-[var(--color-text-dark)] font-semibold text-sm sm:text-base">
                    {isSaamarthyaGupta
                      ? doctor.Experience
                      : `${doctor.Experience || "Over a decade"} of dedicated medical practice`}
                  </p>
                </div>
                <hr className="border-slate-200" />
                <div>
                  <h3 className="text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-wider mb-1">
                    Department & Specialisation
                  </h3>
                  <p className="text-[var(--color-text-dark)] font-semibold text-sm sm:text-base">
                    {doctor.specialty}
                  </p>
                </div>
                {doctor.registrationNumber && (
                  <>
                    <hr className="border-slate-200" />
                    <div>
                      <h3 className="text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-wider mb-1">
                        Medical Council Registration
                      </h3>
                      <p className="text-[var(--color-text-dark)] font-semibold text-sm sm:text-base">
                        {doctor.registrationNumber}
                      </p>
                    </div>
                  </>
                )}
              </div>
            </section>

            {/* Conditions Treated */}
            {doctor.conditionsTreated && doctor.conditionsTreated.length > 0 && (
              <section aria-labelledby="doctor-conditions-heading">
                <h2
                  id="doctor-conditions-heading"
                  className="text-xl sm:text-2xl font-bold text-[var(--color-text-dark)] mb-3"
                >
                  Conditions Treated & Clinical Focus
                </h2>
                <div className="bg-[var(--background)] rounded-xl p-5 sm:p-6 border border-slate-200">
                  <p className="text-xs text-[var(--color-text-muted)] mb-3">
                    Patients regularly consult Dr. {cleanName} for diagnosis and management of:
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {doctor.conditionsTreated.map((condition, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1.5 bg-white border border-slate-200 text-[var(--color-text-dark)] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium shadow-2xs"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{condition}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* Procedures & Treatments Offered */}
            {doctorProcedures.length > 0 ? (
              <section aria-labelledby="doctor-procedures-heading">
                <h2
                  id="doctor-procedures-heading"
                  className="text-xl sm:text-2xl font-bold text-[var(--color-text-dark)] mb-3"
                >
                  Procedures & Clinical Services
                </h2>
                <div className="bg-[var(--background)] rounded-xl p-5 sm:p-6 border border-slate-200 space-y-5">
                  {doctor.proceduresOffered && doctor.proceduresOffered.length > 0 && (
                    <div className="flex flex-wrap gap-2.5">
                      {doctor.proceduresOffered.map((procedure, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1.5 bg-[var(--color-medical-blue)]/40 border border-blue-200 text-[var(--color-medical-line)] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold"
                        >
                          <Stethoscope className="w-3.5 h-3.5 text-[var(--color-accent-red)] shrink-0" />
                          <span>{procedure}</span>
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="space-y-6">
                    <p className="text-xs text-[var(--color-text-muted)]">
                      Detailed procedure guides available at Saharanpur Charitable Hospital And Research Institute:
                    </p>
                    {groupedProcedures.map((group) => (
                      <div key={group.title || "default"} className="space-y-3">
                        {group.title && (
                          <h3 className="type-label text-[var(--color-primary-dark)] border-b border-slate-200 pb-2">
                            {group.title}
                          </h3>
                        )}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {group.procedures.map((procedure) => (
                            <Link
                              key={procedure.slug}
                              href={`/procedure/${procedure.slug}`}
                              className="group rounded-lg border border-slate-200 bg-white p-4 transition hover:border-[var(--color-medical-line)] hover:shadow-sm"
                            >
                              <span className="flex items-start gap-2">
                                <Stethoscope className="w-4 h-4 mt-0.5 text-[var(--color-accent-red)] shrink-0" />
                                <span className="text-sm font-bold text-[var(--color-text-dark)] group-hover:text-[var(--color-medical-line)]">
                                  {procedure.heading}
                                </span>
                              </span>
                              <span className="mt-3 inline-flex items-center gap-1 pl-6 text-xs font-bold text-[var(--color-medical-line)]">
                                View procedure
                                <ArrowRight className="w-3.5 h-3.5" />
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            ) : doctor.proceduresOffered && doctor.proceduresOffered.length > 0 ? (
              <section aria-labelledby="doctor-procedures-heading">
                <h2
                  id="doctor-procedures-heading"
                  className="text-xl sm:text-2xl font-bold text-[var(--color-text-dark)] mb-3"
                >
                  Procedures & Clinical Services
                </h2>
                <div className="bg-[var(--background)] rounded-xl p-5 sm:p-6 border border-slate-200">
                  <p className="text-xs text-[var(--color-text-muted)] mb-3">
                    {isJaveriaFatimah
                      ? "Dr. Javeria's listed gynaecology and obstetric services include:"
                      : "Available procedures and therapies conducted with hospital facilities:"}
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {doctor.proceduresOffered.map((procedure, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1.5 bg-[var(--color-medical-blue)]/40 border border-blue-200 text-[var(--color-medical-line)] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold"
                      >
                        <Stethoscope className="w-3.5 h-3.5 text-[var(--color-accent-red)] shrink-0" />
                        <span>{procedure}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </section>
            ) : null}

            {/* Department Internal Link Banner */}
          
{doctor.departmentSlug && doctor.departmentName && (
  <section aria-labelledby="doctor-department-heading">
    <div className="bg-gradient-to-r from-primary-dark to-primary-darker text-white rounded-xl p-5 sm:p-6 lg:p-7 shadow-md border border-primary-border flex flex-col md:flex-row md:items-center justify-between gap-4 lg:gap-6">

      <div className="space-y-1.5 flex-1 min-w-0">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-medical-blue)] uppercase tracking-wider">
          <Building2 className="w-3.5 h-3.5 shrink-0 text-[var(--color-accent-red)]" />
          <span>Associated Hospital Specialty</span>
        </div>

        <h3
          id="doctor-department-heading"
          className="text-lg sm:text-xl font-bold text-white"
        >
          Department of {doctor.departmentName}
        </h3>

        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          {isJaveriaFatimah
            ? "View the gynaecology department's listed care areas, appointment details, and location."
            : "Discover complete specialty treatments, diagnostic technologies, and patient recovery facilities available at Saharanpur Charitable Hospital."}
        </p>
      </div>

      <Link
        href={`/services/${doctor.departmentSlug}`}
        className="inline-flex w-full md:w-auto md:max-w-[260px] items-center justify-center gap-2 bg-[var(--color-accent-red)] hover:bg-rose-700 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-lg shadow transition shrink-0 text-center"
      >
        <span>{`View ${doctor.departmentName} services in Saharanpur`}</span>
        <ArrowRight className="w-4 h-4 shrink-0" />
      </Link>

    </div>
  </section>
)}


            {/* Contact Information */}
            <section aria-labelledby="doctor-contact-heading">
              <h2
                id="doctor-contact-heading"
                className="text-xl sm:text-2xl font-bold text-[var(--color-text-dark)] mb-3"
              >
                Hospital & OPD Location
              </h2>
              <div className="bg-[var(--background)] rounded-xl p-5 sm:p-6 border border-slate-200 space-y-4">
                <div>
                  <h3 className="text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-wider mb-1">
                    Hospital Name
                  </h3>
                  <p className="text-[var(--color-text-dark)] font-semibold text-sm sm:text-base">
                    Saharanpur Charitable Hospital And Research Institute
                  </p>
                </div>
                <hr className="border-slate-200" />
                <div>
                  <h3 className="text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-wider mb-1">
                    Address & Landmark
                  </h3>
                  <p className="text-[var(--color-text-dark)] font-medium text-sm sm:text-base">
                    Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur, Uttar Pradesh, PIN - 247001
                  </p>
                </div>
                <hr className="border-slate-200" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-wider mb-1">
                      Official Email
                    </h3>
                    <a
                      href="mailto:saharanpurcharitablehospital@gmail.com"
                      className="text-[var(--color-accent-red)] hover:underline font-medium text-sm"
                    >
                      saharanpurcharitablehospital@gmail.com
                    </a>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-wider mb-1">
                      {isSaamarthyaGupta || isJaveriaFatimah
                        ? "Hospital Contact"
                        : "OPD & Emergency Helpline"}
                    </h3>
                    <a
                      href="tel:+918928872030"
                      className="text-[var(--color-text-dark)] hover:text-[var(--color-accent-red)] font-semibold text-sm"
                    >
                      +91 89288 72030
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar Booking & Conversion Card (1 col) */}
          <div className="space-y-6">
            <div className="bg-[var(--color-medical-blue)]/50 border border-blue-100 rounded-2xl p-6 shadow-sm sticky top-6">
              <div className="text-center mb-5">
                <span className="text-xs font-bold text-[var(--color-medical-line)] uppercase tracking-wider">
                  OPD Consultation Fee
                </span>
                <div className="text-3xl sm:text-4xl font-extrabold text-[var(--color-text-dark)] mt-1">
                  {doctor.consultationFee || "₹100"}
                </div>
                <p className="text-xs text-[var(--color-text-muted)] mt-1">
                  First visit ₹100; follow-up ₹50 (only within 7 days of first visit).
                </p>
              </div>

              {/* Timings */}
              <div className="border-t border-blue-200 pt-4 mb-5">
                <h3 className="text-sm font-bold text-[var(--color-text-dark)] mb-2 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[var(--color-accent-red)]" />
                  <span>OPD Consultation Hours</span>
                </h3>
                {doctor.opdTimings?.morning && (
                  <div className="text-xs text-[var(--color-text-muted)] mb-1.5">
                    <span className="font-semibold text-[var(--color-text-dark)]">
                      {isJaveriaFatimah ? "OPD (Mon–Sat):" : "Morning:"}
                    </span>{" "}
                    {doctor.opdTimings.morning}
                  </div>
                )}
                {doctor.opdTimings?.evening && (
                  <div className="text-xs text-[var(--color-text-muted)]">
                    <span className="font-semibold text-[var(--color-text-dark)]">
                      Evening:
                    </span>{" "}
                    {doctor.opdTimings.evening}
                  </div>
                )}
                {!doctor.opdTimings?.morning && !doctor.opdTimings?.evening && (
                  <div className="text-xs text-[var(--color-text-muted)]">
                    Available as per hospital OPD schedule.
                  </div>
                )}
              </div>

              {/* Conversion CTAs */}
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => router.push("/book-appointment")}
                  className="w-full bg-[var(--color-accent-red)] hover:bg-rose-700 text-white font-semibold py-3 px-4 rounded-xl shadow transition duration-200 text-center block cursor-pointer text-sm"
                >
                  Book OPD Appointment
                </button>

                <a
                  href="tel:+918928872030"
                  className="w-full bg-white hover:bg-slate-50 text-[var(--color-text-dark)] border border-slate-300 font-semibold py-2.5 px-4 rounded-xl shadow-2xs transition duration-200 text-center flex items-center justify-center gap-2 text-sm"
                >
                  <Phone className="w-4 h-4 text-[var(--color-accent-red)]" />
                  <span>Call +91 89288 72030</span>
                </a>

                <a
                  href={`https://wa.me/918928872030?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 px-4 rounded-xl shadow-2xs transition duration-200 text-center flex items-center justify-center gap-2 text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Consult via WhatsApp</span>
                </a>

                <a
                  href="https://maps.google.com/?q=Saharanpur+Charitable+Hospital+Jail+Chungi+Dehradun+Road+Saharanpur"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-slate-100 hover:bg-slate-200 text-[var(--color-text-dark)] font-medium py-2.5 px-4 rounded-xl transition duration-200 text-center flex items-center justify-center gap-2 text-xs"
                >
                  <MapPin className="w-3.5 h-3.5 text-[var(--color-accent-red)]" />
                  <span>Get Directions (Dehradun Rd)</span>
                </a>
              </div>

              {/* Back Link */}
              <div className="text-center mt-5 pt-4 border-t border-blue-200">
                <Link
                  href="/#doctors-section"
                  className="inline-block text-xs font-semibold text-[var(--color-accent-red)] hover:underline"
                >
                  &larr; View All Doctors & Specialists
                </Link>
              </div>



            </div>

              {doctor.videoUrl && (
              <section aria-label={`Video of ${doctor.name}`}>
                <div className="mx-auto w-full max-w-[320px] sm:max-w-[360px] rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-black">
                  <video
                    src={doctor.videoUrl}
                    poster={doctor.videoPoster || doctor.image}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full aspect-[9/16] object-cover"
                  />
                </div>
              </section>
            )}
          </div>
        </div>

        {/* Footer disclaimer */}
        <div className="bg-[var(--background)] p-6 text-xs text-[var(--color-text-muted)] border-t border-slate-200 text-center space-y-1.5">
          <p>
            Medical information on this page is for patient guidance and general awareness. It does not replace an in-person clinical examination. Medical decisions should be made with a qualified doctor at Saharanpur Charitable Hospital And Research Institute.
          </p>
          <p>
            {isJaveriaFatimah
              ? "For hospital assistance, call "
              : "For emergency trauma or urgent surgical triage, call "}
            <strong className="text-[var(--color-text-dark)]">
              +91 89288 72030
            </strong>{" "}
            {isJaveriaFatimah
              ? "or visit Saharanpur Charitable Hospital at Jail Chungi, Dehradun Road, Saharanpur."
              : "or visit the hospital emergency unit at Jail Chungi, Dehradun Road, Saharanpur (available 24/7)."}
          </p>
        </div>
      </div>
    </div>
  );
}
