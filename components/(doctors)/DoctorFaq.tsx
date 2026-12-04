"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Minus, HelpCircle, Calendar, Clock, MapPin } from "lucide-react";
import type { Doctor } from "@/data/doctors";

interface DoctorFaqProps {
  doctor: Doctor;
}

export default function DoctorFaq({ doctor }: DoctorFaqProps) {
  const faqs = doctor?.faqs ?? [];
  const isJaveriaFatimah = doctor.slug === "dr-javeria-fatimah";
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  if (!faqs.length) return null;

  const toggleFaq = (index: number) => {
    setOpenIndices((current) =>
      current.includes(index)
        ? current.filter((i) => i !== index)
        : [...current, index]
    );
  };

  return (
    <section
      aria-labelledby="doctor-faq-heading"
      className="bg-[var(--background)] pb-16 px-4 sm:px-6 lg:px-8 text-[var(--foreground)] -mt-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="bg-[var(--surface)] rounded-2xl shadow-xl overflow-hidden border border-slate-100">

          {/* Section Header */}
          <div className="bg-[var(--color-primary-dark)] text-white p-6 sm:p-8 md:p-10 border-b border-white/10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 bg-white/10 px-3.5 py-1.5 rounded-full text-xs font-medium text-[var(--color-medical-blue)] mb-3">
                  <HelpCircle className="w-3.5 h-3.5 text-[var(--color-accent-red)]" />
                  <span>Patient Guidance & Consultation FAQs</span>
                </div>
                <h2
                  id="doctor-faq-heading"
                  className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white font-heading"
                >
                  Frequently Asked Questions
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                  Key answers regarding appointments, treatment expertise, consultation fees, and visiting{" "}
                  <strong className="text-white font-medium">{doctor.name}</strong> ({doctor.specialty}) at Saharanpur Charitable Hospital.
                </p>
              </div>

              {/* Quick Info Capsule */}
              <div className="bg-white/5 border border-white/10 rounded-xl p-4 sm:p-5 lg:min-w-[280px] shrink-0 space-y-2">
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2.5">
                  <span className="text-xs font-semibold text-[var(--color-accent-red)] uppercase tracking-wider">
                    Consultation Fee
                  </span>
                  <span className="text-xl font-bold text-white">
                    {doctor.slug === "dr-saamarthya-gupta"
                      ? "₹100 first visit / ₹50 follow-up"
                      : isJaveriaFatimah
                        ? "₹100 first visit / ₹50 follow-up within one year"
                      : doctor.consultationFee || "₹100"}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <Clock className="w-3.5 h-3.5 text-[var(--color-accent-red)] shrink-0" />
                  <span>
                    {isJaveriaFatimah
                      ? "Daily OPD: 11:00 AM–6:00 PM"
                      : "OPD timings are shown in the profile above"}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <MapPin className="w-3.5 h-3.5 text-[var(--color-accent-red)] shrink-0" />
                  <span className="truncate">Jail Chungi, Dehradun Road</span>
                </div>
              </div>
            </div>
          </div>

          {/* Accordion Questions */}
          <div className="p-6 sm:p-8 lg:p-10 divide-y divide-slate-100">
            {faqs.map((faq, index) => {
              const isOpen = openIndices.includes(index);
              const answerId = `faq-answer-${doctor.slug}-${index}`;
              const questionId = `faq-question-${doctor.slug}-${index}`;

              return (
                <div key={index} className="py-4 first:pt-0 last:pb-0">
                  <h3>
                    <button
                      type="button"
                      id={questionId}
                      onClick={() => toggleFaq(index)}
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      className="group flex w-full items-start justify-between gap-4 py-3 text-left cursor-pointer transition-colors"
                    >
                      <span className="flex items-start gap-3 sm:gap-4 pr-2">
                        <span className="shrink-0 mt-0.5 font-mono text-xs sm:text-sm font-semibold text-[var(--color-medical-line)] bg-[var(--color-medical-blue)]/60 px-2.5 py-1 rounded-md border border-[var(--color-medical-line)]/15">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={`text-base sm:text-lg font-semibold leading-snug transition-colors ${
                            isOpen
                              ? "text-[var(--color-accent-red)]"
                              : "text-[var(--color-text-dark)] group-hover:text-[var(--color-accent-red)]"
                          }`}
                        >
                          {faq.question}
                        </span>
                      </span>

                      <span
                        className={`shrink-0 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg border transition-all duration-200 ${
                          isOpen
                            ? "bg-[var(--color-accent-red)] text-white border-[var(--color-accent-red)] shadow-sm"
                            : "bg-[var(--background)] text-[var(--color-text-muted)] border-slate-200 group-hover:border-[var(--color-accent-red)] group-hover:text-[var(--color-accent-red)]"
                        }`}
                        aria-hidden="true"
                      >
                        {isOpen ? (
                          <Minus className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-200" />
                        ) : (
                          <Plus className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-200" />
                        )}
                      </span>
                    </button>
                  </h3>

                  <div
                    id={answerId}
                    role="region"
                    aria-labelledby={questionId}
                    hidden={!isOpen}
                    className={`transition-all duration-200 ease-in-out ${
                      isOpen ? "block pt-2 pb-3 pl-11 sm:pl-14 pr-2 sm:pr-8" : "hidden"
                    }`}
                  >
                    <p className="text-sm sm:text-base leading-relaxed text-[var(--color-text-muted)]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action Footer */}
          <div className="bg-[var(--background)] px-6 py-5 sm:px-8 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
              Need assistance or want to confirm OPD availability today? Call our hospital helpline at{" "}
              <strong className="text-[var(--color-text-dark)] font-semibold">+91 98370 45239</strong>.
            </div>
            <Link
              href="/book-appointment"
              className="inline-flex items-center justify-center gap-2 shrink-0 bg-[var(--color-accent-red)] hover:bg-rose-700 text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-xl shadow transition duration-200 text-center"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
