"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Clock, Plus } from "lucide-react";
import type {
  ServiceItem as Service,
  ProblemItem as Problem,
  ProblemContent,
} from "@/data/servicesData";
import type { Doctor } from "@/data/doctors";
import { Reveal } from "@/components/(notSure)/ServiceMotion";

export interface RelatedProcedureLink {
  slug: string;
  title: string;
  shortDescription: string;
}

interface SpecialtyPageProps {
  service: Service;
  problem: Problem;
  doctors?: Doctor[];
  relatedProcedures?: RelatedProcedureLink[];
}

const ACCORDION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const FALLBACK_HERO = "/hospital_assets/charitable_hospital_saharanpur.avif";

function getPreferredTimesForService(slug: string): string[] {
  switch (slug) {
    case "orthopaedics":
      return ["11:00 AM", "12:30 PM", "05:00 PM", "06:00 PM"];
    case "gynaecology":
      return ["11:00 AM", "02:00 PM", "05:00 PM"];
    case "paediatrics":
      return ["11:00 AM", "12:00 PM", "06:00 PM"];
    case "general-physician":
      return ["11:00 AM", "12:30 PM", "01:30 PM"];
    case "general-surgery":
      return ["04:00 PM", "05:00 PM", "05:30 PM"];
    default:
      return ["11:00 AM", "02:00 PM", "05:00 PM"];
  }
}

function getOpdNoteForService(slug: string): string {
  switch (slug) {
    case "orthopaedics":
      return "Morning OPD: 11 AM–2 PM with one doctor · Evening OPD: 5 PM–7 PM with a different doctor (Mon–Sat).";
    case "gynaecology":
      return "OPD: 11 AM–6 PM (Mon–Sat). The hospital will confirm your slot.";
    case "paediatrics":
      return "Paediatrics OPD (Surekha ma'am): 11 AM–1 PM and 6 PM–7 PM (Mon–Sat).";
    case "general-physician":
      return "Morning OPD only: 11 AM–2 PM (Mon–Sat).";
    case "general-surgery":
      return "General Surgery OPD: 4 PM–6 PM (Mon–Sat). Surgical and emergency services are available 24/7.";
    default:
      return "The hospital desk will confirm your requested time.";
  }
}

function formatDoctorTimings(timings?: Doctor["opdTimings"]): string {
  if (!timings) return "";
  return [
    timings.morning ? `Morning ${timings.morning}` : null,
    timings.evening ? `Evening ${timings.evening}` : null,
  ]
    .filter(Boolean)
    .join(" · ");
}

function renderBodyWithLinks(
  body: string,
  inlineLinks?: ProblemContent["inlineLinks"]
): React.ReactNode {
  if (!inlineLinks || inlineLinks.length === 0) return body;

  const escaped = inlineLinks
    .map((link) => link.text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .filter(Boolean);
  if (escaped.length === 0) return body;

  const pattern = new RegExp(`(${escaped.join("|")})`, "g");
  const linkMap = new Map(inlineLinks.map((link) => [link.text, link.href]));

  return body.split(pattern).map((part, idx) => {
    const href = linkMap.get(part);
    if (!href) return <React.Fragment key={idx}>{part}</React.Fragment>;
    return (
      <Link
        key={idx}
        href={href}
        className="font-semibold text-medical-line underline decoration-medical-line/60 underline-offset-2 transition-colors hover:text-primary-dark hover:decoration-primary-dark"
      >
        {part}
      </Link>
    );
  });
}

export default function SpecialtyPage({
  service,
  problem,
  doctors = [],
  relatedProcedures = [],
}: SpecialtyPageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    date: "",
    time: "",
    service: problem.title,
    message: "",
  });

  const why = service.why;
  const steps = service.steps;
  const faqs = problem.faqs?.length ? problem.faqs : service.faqs ?? [];
  const content = problem.content ?? [];
  const symptoms = problem.symptoms ?? [];
  const preferredTimes = getPreferredTimesForService(service.slug);
  const opdNote = getOpdNoteForService(service.slug);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const selectedService =
      formData.service || problem.title || service.problems?.[0]?.title || "";

    const messageWithTime = formData.time
      ? `Preferred Time: ${formData.time}\n\n${formData.message}`
      : formData.message;

    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: formData.fullName,
          phone: formData.phone,
          date: formData.date,
          service: selectedService,
          message: messageWithTime,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        alert(data.message || "Unable to submit your request.");
        return;
      }

      alert(data.message || "Appointment request sent successfully!");
    } catch (error) {
      console.error("Booking submission error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  const heroImage = problem.img || service.images?.[0] || FALLBACK_HERO;

  return (
    <div className="w-full min-h-screen bg-background text-text-dark">
      {/* FULL-WIDTH HERO BANNER (preserves existing architecture; safe padding prevents navbar overlap) */}
      <section className="relative w-full min-h-[320px] md:min-h-[420px] flex items-end pt-12 pb-10 md:pt-16 md:pb-12 overflow-hidden bg-primary-darker">
        <Image
          src={heroImage}
          alt={`${problem.title} care at Saharanpur Charitable Hospital`}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-darker/95 via-primary-dark/70 to-primary-darker/40" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8">
          {/* SEO-Friendly Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-medical-blue/85"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/services"
              className="hover:text-white transition-colors"
            >
              Services
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href={`/services/${service.slug}`}
              className="hover:text-white transition-colors"
            >
              {service.title}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-white font-semibold">{problem.title}</span>
          </nav>

          <Reveal
            immediate
            y={10}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <div className="md:max-w-xl">
              <div className="flex items-center gap-2.5 mb-2.5">
                <span className="h-[2px] w-5 bg-accent-red" />
                <p className="text-xs sm:text-sm text-medical-blue font-semibold uppercase tracking-[0.16em]">
                  {problem.track} / {service.title}
                </p>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.12]">
                {problem.title}
              </h1>
            </div>
            <div className="md:max-w-md">
              <p className="text-medical-blue/95 text-sm sm:text-base md:text-lg leading-relaxed">
                {problem.description}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MAIN TWO-COLUMN CONTENT + STICKY FORM */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-7 space-y-12">
            {/* SIBLING CONDITION PILLS */}
            <nav aria-label={`${service.title} conditions`} className="flex flex-wrap gap-2">
              {service.problems.map((p) => (
                <Link
                  key={p.id}
                  href={`/services/${service.slug}/${p.slug}`}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors ${
                    p.id === problem.id
                      ? "bg-primary-dark text-white border-primary-dark"
                      : "bg-surface text-text-muted border-medical-line/20 hover:border-primary-dark hover:text-primary-dark"
                  }`}
                >
                  {p.title}
                </Link>
              ))}
            </nav>

            {/* HINDI SUMMARY (Local Saharanpur accessibility) */}
            {problem.hindiSummary && (
              <Reveal>
                <div className="rounded-r-2xl border-l-4 border-accent-red bg-medical-blue/40 px-5 py-4">
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-primary-dark/80 mb-1">
                    हिन्दी में संक्षिप्त जानकारी
                  </span>
                  <p
                    lang="hi"
                    style={{
                      fontFamily:
                        "'Noto Sans Devanagari', system-ui, -apple-system, sans-serif",
                    }}
                    className="text-sm sm:text-[15px] text-text-dark leading-relaxed"
                  >
                    {problem.hindiSummary}
                  </p>
                </div>
              </Reveal>
            )}

            {/* ALL GUIDE SECTIONS VISIBLE IN HTML (No JS Read More hiding) */}
            {content.length > 0 && (
              <section className="space-y-6">
                <div className="pb-4 border-b border-medical-line/20">
                  <h2 className="text-2xl md:text-3xl font-bold text-primary-dark tracking-tight">
                    About {problem.title} in Saharanpur
                  </h2>
                </div>

                <div className="divide-y divide-medical-line/15">
                  {content.map((section, index) => (
                    <div
                      key={section.heading}
                      className="flex gap-4 py-5 first:pt-1 last:pb-0"
                    >
                      <div className="shrink-0 w-9 h-9 rounded-full bg-medical-blue text-primary-dark text-sm font-bold flex items-center justify-center">
                        {index + 1}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-lg sm:text-xl font-semibold text-primary-dark mb-1.5">
                          {section.heading}
                        </h3>
                        <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                          {renderBodyWithLinks(section.body, section.inlineLinks)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* SYMPTOMS */}
            {symptoms.length > 0 && (
              <Reveal>
                <section className="bg-surface rounded-2xl p-6 md:p-8 border border-medical-line/20 shadow-sm">
                  <h2 className="text-xl sm:text-2xl font-bold text-primary-dark mb-5">
                    Symptoms of {problem.title}
                  </h2>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {symptoms.map((symptom) => (
                      <li
                        key={symptom}
                        className="flex items-start gap-3 bg-background rounded-xl border border-medical-line/10 px-4 py-3 text-text-dark"
                      >
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent-red" />
                        <span className="text-sm leading-relaxed">
                          {symptom}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>
            )}

            {/* RELATED PROCEDURES INTERNAL LINKS */}
            {relatedProcedures.length > 0 && (
              <Reveal>
                <section className="space-y-4">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-primary-dark">
                      Related Procedures at SCHARI
                    </h2>
                    <p className="text-sm text-text-muted mt-1">
                      Explore procedure guides relevant to {problem.title.toLowerCase()}.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {relatedProcedures.map((proc) => (
                      <Link
                        key={proc.slug}
                        href={`/procedure/${proc.slug}`}
                        className="group flex flex-col justify-between gap-3 rounded-2xl border border-medical-line/20 bg-surface p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-dark/40 hover:shadow-md"
                      >
                        <div>
                          <h3 className="text-base font-bold text-primary-dark group-hover:text-accent-red transition-colors">
                            {proc.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-text-muted mt-1.5 line-clamp-2 leading-relaxed">
                            {proc.shortDescription}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-red">
                          <span>Read Procedure Guide</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                        </span>
                      </Link>
                    ))}
                  </div>
                </section>
              </Reveal>
            )}

            {/* DEPARTMENT FACILITIES (WHY) */}
            {why && (
              <Reveal>
                <section>
                  <h2 className="text-xl sm:text-2xl font-bold text-primary-dark">
                    {why.title}
                  </h2>
                  <p className="text-sm sm:text-base text-text-muted mt-1.5 mb-5">
                    {why.subtitle}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {why.points.map((point, i) => (
                      <div
                        key={point}
                        className="bg-surface rounded-2xl p-5 border border-medical-line/20 shadow-sm"
                      >
                        <div className="text-accent-red font-bold text-xs tracking-wider mb-2">
                          0{i + 1}
                        </div>
                        <p className="text-text-dark text-sm leading-relaxed">
                          {point}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              </Reveal>
            )}

            {/* HOW TO PLAN YOUR VISIT (STEPS) */}
            {steps && (
              <Reveal>
                <section>
                  <h2 className="text-xl sm:text-2xl font-bold text-primary-dark mb-5">
                    {steps.title}
                  </h2>
                  <ol className="space-y-3.5">
                    {steps.items.map((step, i) => (
                      <li
                        key={step.title}
                        className="flex gap-4 bg-surface rounded-2xl p-5 border border-medical-line/20 shadow-sm"
                      >
                        <div className="shrink-0 w-10 h-10 rounded-xl bg-primary-dark text-white font-bold text-sm flex items-center justify-center">
                          {i + 1}
                        </div>
                        <div>
                          <h3 className="font-semibold text-primary-dark">
                            {step.title}
                          </h3>
                          <p className="text-text-muted text-sm mt-1 leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </section>
              </Reveal>
            )}

            {/* SMOOTH FRAMER MOTION FAQ ACCORDION */}
            {faqs.length > 0 && (
              <Reveal>
                <section>
                  <h2 className="text-xl sm:text-2xl font-bold text-primary-dark mb-5">
                    Frequently Asked Questions
                  </h2>
                  <div className="divide-y divide-medical-line/15 border-y border-medical-line/20 bg-surface rounded-2xl px-5">
                    {faqs.map((faq, index) => {
                      const isOpen = openFaqIndex === index;
                      return (
                        <div key={faq.question}>
                          <button
                            type="button"
                            onClick={() =>
                              setOpenFaqIndex((cur) =>
                                cur === index ? null : index
                              )
                            }
                            aria-expanded={isOpen}
                            aria-controls={`subservice-faq-${index}`}
                            className="group flex w-full items-center justify-between gap-4 py-4 text-left"
                          >
                            <span className="text-sm sm:text-base font-semibold text-primary-dark group-hover:text-medical-line transition-colors">
                              {faq.question}
                            </span>
                            <span
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                                isOpen
                                  ? "border-primary-dark bg-primary-dark text-white"
                                  : "border-medical-line/25 bg-background text-primary-dark"
                              }`}
                            >
                              <motion.span
                                animate={{ rotate: isOpen ? 45 : 0 }}
                                transition={{
                                  duration: 0.2,
                                  ease: ACCORDION_EASE,
                                }}
                                className="flex items-center justify-center"
                              >
                                <Plus size={15} />
                              </motion.span>
                            </span>
                          </button>
                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                id={`subservice-faq-${index}`}
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{
                                  duration: 0.24,
                                  ease: ACCORDION_EASE,
                                }}
                                className="overflow-hidden"
                              >
                                <p className="pb-4 pr-8 text-sm text-text-muted leading-relaxed">
                                  {faq.answer}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </Reveal>
            )}

            {/* SPECIALIST(S) */}
            {doctors.length > 0 && (
              <Reveal>
                <section className="pt-8 border-t border-medical-line/20 space-y-4">
                  <h2 className="text-xl sm:text-2xl font-bold text-primary-dark">
                    {doctors.length > 1
                      ? `Consultants in ${service.title}`
                      : "Meet Your Specialist"}
                  </h2>
                  <div className="space-y-4">
                    {doctors.map((doc) => {
                      const timingStr = formatDoctorTimings(doc.opdTimings);
                      return (
                        <div
                          key={doc.slug}
                          className="flex flex-col sm:flex-row items-start gap-5 bg-surface rounded-2xl p-6 border border-medical-line/20 shadow-sm"
                        >
                          <div className="relative w-24 h-28 rounded-xl overflow-hidden bg-primary-dark shrink-0">
                            <Image
                              src={doc.image}
                              alt={`${doc.name}, ${doc.doctorType || doc.specialty} at SCHARI`}
                              fill
                              sizes="96px"
                              className="object-cover object-top"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <h3 className="text-lg font-bold text-primary-dark">
                              {doc.name}
                            </h3>
                            <p className="text-sm font-medium text-medical-line mt-0.5">
                              {doc.doctorType || doc.specialty}
                            </p>
                            {(doc.Qualification || doc.Experience) && (
                              <p className="text-xs sm:text-sm text-text-muted mt-1">
                                {[doc.Qualification, doc.Experience]
                                  .filter(Boolean)
                                  .join(" · ")}
                              </p>
                            )}
                            {timingStr && (
                              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-primary-dark bg-medical-blue/55 rounded-lg px-2.5 py-1 mt-2">
                                <Clock className="h-3.5 w-3.5 text-accent-red shrink-0" />
                                <span>OPD: {timingStr}</span>
                              </p>
                            )}
                            {doc.about && (
                              <p className="text-sm text-text-muted mt-3 leading-relaxed">
                                {doc.about}
                              </p>
                            )}

                            <div className="mt-4 flex flex-wrap items-center gap-4">
                              <Link
                                href={`/doctor/${doc.slug}`}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent-red hover:underline group"
                              >
                                <span>View Full Profile</span>
                                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                              </Link>
                              <Link
                                href={`/services/${service.slug}`}
                                className="text-xs font-semibold text-primary-dark hover:text-accent-red transition-colors"
                              >
                                Back to {service.title}
                              </Link>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </Reveal>
            )}

            {/* Single Medical Information Note */}
            <p className="text-xs text-text-muted border-t border-medical-line/15 pt-5 leading-relaxed">
              Medical note: The information on this page is for general patient
              education and does not replace an in-person clinical evaluation by
              a qualified doctor. For urgent symptoms, visit our 24-hour
              emergency department at Jail Chungi, Dehradun Road, Saharanpur.
            </p>
          </div>

          {/* RIGHT: STICKY APPOINTMENT FORM (Architecture preserved, brand colors applied) */}
          <div className="lg:col-span-5 lg:sticky lg:top-8">
            <div className="bg-surface rounded-2xl p-6 md:p-8 shadow-lg shadow-primary-dark/5 border border-medical-line/20">
              <div className="flex items-center gap-2 mb-2">
                <span className="h-[2px] w-5 bg-accent-red" />
                <span className="text-xs font-semibold uppercase tracking-wider text-accent-red">
                  OPD Consultation · ₹100 First Visit
                </span>
              </div>
              <h2 className="text-xl font-bold text-primary-dark mb-1.5">
                Book an Appointment
              </h2>
              <p className="text-sm text-text-muted mb-6">
                Request a consultation for {problem.title} at SCHARI,
                Saharanpur.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-text-dark mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      placeholder="Your full name"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full bg-background border border-medical-line/25 rounded-xl px-3.5 py-2.5 text-sm text-text-dark focus:outline-none focus:border-primary-dark focus:ring-2 focus:ring-primary-dark/15"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-text-dark mb-1">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="+91 8928872030"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-background border border-medical-line/25 rounded-xl px-3.5 py-2.5 text-sm text-text-dark focus:outline-none focus:border-primary-dark focus:ring-2 focus:ring-primary-dark/15"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-text-dark mb-1">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      name="date"
                      required
                      min={new Date().toLocaleDateString("en-CA")}
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full bg-background border border-medical-line/25 rounded-xl px-3.5 py-2.5 text-sm text-text-dark focus:outline-none focus:border-primary-dark focus:ring-2 focus:ring-primary-dark/15"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-text-dark mb-1">
                      Preferred Time *
                    </label>
                    <select
                      name="time"
                      required
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full bg-background border border-medical-line/25 rounded-xl px-3.5 py-2.5 text-sm text-text-dark focus:outline-none focus:border-primary-dark focus:ring-2 focus:ring-primary-dark/15"
                    >
                      <option value="">Select OPD slot</option>
                      {preferredTimes.map((time) => (
                        <option key={time} value={time}>
                          {time}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <p className="text-xs text-text-muted">{opdNote}</p>

                <div>
                  <label className="block text-xs font-medium text-text-dark mb-1">
                    Treatment / Condition *
                  </label>
                  <select
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full bg-background border border-medical-line/25 rounded-xl px-3.5 py-2.5 text-sm text-text-dark focus:outline-none focus:border-primary-dark focus:ring-2 focus:ring-primary-dark/15"
                  >
                    {service.problems.map((item) => (
                      <option key={item.id} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-text-dark mb-1">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder="Briefly describe your symptoms or question"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-background border border-medical-line/25 rounded-xl px-3.5 py-2.5 text-sm text-text-dark resize-none focus:outline-none focus:border-primary-dark focus:ring-2 focus:ring-primary-dark/15"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-accent-red hover:bg-accent-red/90 text-white font-semibold py-3.5 px-6 rounded-xl shadow-sm transition-all duration-200 text-sm cursor-pointer"
                >
                  Send Appointment Request
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Standard Medical Disclaimer & Statutory PCPNDT Notice */}
        <div className="mt-10 space-y-3 border-t border-medical-line/15 pt-6 text-xs text-text-muted leading-relaxed">
          {service.slug === "gynaecology" && (
            <p className="rounded-xl border border-medical-line/20 bg-medical-blue/35 px-4 py-3 font-medium text-primary-dark">
              <strong>PCPNDT Act Notice:</strong> Our ultrasound unit is
              registered under the PCPNDT Act. Determination of the sex of a
              foetus is a criminal offence and is never carried out here.
            </p>
          )}
          <p>
            <strong className="text-text-dark">Medical Disclaimer:</strong> The
            information on this page is general and is not medical advice. It is
            not a substitute for consultation, diagnosis or treatment by a
            qualified doctor. Please speak to a doctor about your own condition.
          </p>
        </div>
      </div>
    </div>
  );
}
