"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
} from "lucide-react";

export default function BookingSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    date: "",
    service: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Something went wrong.");
      }

      setSubmitted(true);

      setFormData({
        fullName: "",
        phone: "",
        date: "",
        service: "",
        message: "",
      });

      setTimeout(() => setSubmitted(false), 5000);
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Unable to submit your request."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="Book_appointment"
      aria-labelledby="book-appointment-heading"
      className="bg-background py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 font-sans"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mx-auto mb-10 sm:mb-12 max-w-2xl text-center">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-accent-red/20 bg-accent-red/5 px-4 py-1.5 text-xs sm:text-sm font-semibold text-accent-red">
            <span className="h-2 w-2 rounded-full bg-accent-red" />
            Appointments &amp; Enquiries
          </span>
          <h2
            id="book-appointment-heading"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-primary-dark"
          >
            Book Your OPD Visit or Reach Us
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-text-muted">
            Saharanpur Charitable Hospital, Jail Chungi, Dehradun Road — ₹100
            first OPD visit and ₹50 follow-up within 7 days. Hospital, emergency
            and surgical services operate 24/7.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Column: Contact, Confirmed Hours & Map */}
          <div className="lg:col-span-6 min-w-0 bg-surface rounded-2xl p-5 sm:p-8 shadow-sm border border-medical-line/15 flex flex-col justify-between gap-6">
            <div>
              {/* Phone & Address */}
              <div className="pb-5 border-b border-medical-line/15">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <a
                    href="tel:+918928872030"
                    className="inline-flex items-center gap-2.5 text-xl sm:text-2xl font-bold text-primary-dark hover:text-accent-red transition-colors"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-red/10 text-accent-red">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span>(+91) 89288 72030</span>
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary-dark hover:text-accent-red underline decoration-accent-red/40 underline-offset-4 transition-colors"
                  >
                    <span>Directions &amp; contact</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <p className="mt-3 flex items-start gap-2 text-sm text-text-muted">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-red"
                    aria-hidden="true"
                  />
                  <span>
                    Jail Chungi, Dehradun Road, Opposite District Jail,
                    Beribagh, Saharanpur, 247001
                  </span>
                </p>
              </div>

              {/* Hospital & OPD Hours */}
              <div className="mt-6">
                <h3 className="mb-3 flex items-center gap-2 text-lg font-bold text-primary-dark">
                  <Clock
                    className="h-5 w-5 shrink-0 text-accent-red"
                    aria-hidden="true"
                  />
                  <span>Hospital and OPD Hours</span>
                </h3>

                {/* 24/7 Emergency Banner (Separate from OPD Hours) */}
                <div className="mb-5 rounded-xl bg-primary-dark p-4 text-text-light">
                  <p className="text-sm sm:text-base font-semibold">
                    Hospital, emergency and surgical services — 24/7
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-text-light/80">
                    Open 24 hours a day, every day, including Sundays.
                  </p>
                </div>

                <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-sm sm:text-base font-semibold text-text-dark">
                    Outpatient Department (OPD)
                  </h4>
                  <span className="rounded-full bg-medical-blue/60 px-3 py-0.5 text-xs font-medium text-primary-dark">
                    Mon–Sat · Closed Sunday
                  </span>
                </div>

                <dl className="divide-y divide-medical-line/15 text-sm">
                  <div className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                    <dt className="shrink-0">
                      <Link
                        href="/services/Orthopaedics"
                        className="font-semibold text-primary-dark underline decoration-accent-red/40 underline-offset-2 hover:text-accent-red transition-colors"
                      >
                        Orthopaedics OPD
                      </Link>
                    </dt>
                    <dd className="text-text-dark sm:text-right">
                      <span className="font-medium">
                        11:00–14:00 &amp; 17:00–19:00
                      </span>
                      <span className="block text-xs text-text-muted">
                        Different doctors cover each session.
                      </span>
                    </dd>
                  </div>

                  <div className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                    <dt className="shrink-0">
                      <Link
                        href="/services/gynaecology"
                        className="font-semibold text-primary-dark underline decoration-accent-red/40 underline-offset-2 hover:text-accent-red transition-colors"
                      >
                        Gynaecology OPD
                      </Link>
                    </dt>
                    <dd className="font-medium text-text-dark sm:text-right">
                      11:00–18:00
                    </dd>
                  </div>

                  <div className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                    <dt className="shrink-0">
                      <Link
                        href="/services/Paediatrics"
                        className="font-semibold text-primary-dark underline decoration-accent-red/40 underline-offset-2 hover:text-accent-red transition-colors"
                      >
                        Paediatrics OPD
                      </Link>
                    </dt>
                    <dd className="text-text-dark sm:text-right">
                      <span className="font-medium">
                        11:00–13:00 &amp; 18:00–19:00
                      </span>
                      <span className="block text-xs text-text-muted">
                        With{" "}
                        <Link
                          href="/doctor/dr-surekha-meena"
                          className="font-medium text-primary-dark hover:text-accent-red underline decoration-medical-line/40 underline-offset-2 transition-colors"
                        >
                          Surekha ma’am
                        </Link>
                        .
                      </span>
                    </dd>
                  </div>

                  <div className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                    <dt className="shrink-0">
                      <Link
                        href="/services/general-physician"
                        className="font-semibold text-primary-dark underline decoration-accent-red/40 underline-offset-2 hover:text-accent-red transition-colors"
                      >
                        General Medicine OPD
                      </Link>
                    </dt>
                    <dd className="text-text-dark sm:text-right">
                      <span className="font-medium">11:00–14:00</span>
                      <span className="block text-xs text-text-muted">
                        Morning session only.
                      </span>
                    </dd>
                  </div>

                  <div className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                    <dt className="shrink-0">
                      <Link
                        href="/services/general-surgery"
                        className="font-semibold text-primary-dark underline decoration-accent-red/40 underline-offset-2 hover:text-accent-red transition-colors"
                      >
                        General Surgery OPD
                      </Link>
                    </dt>
                    <dd className="text-text-dark sm:text-right">
                      <span className="font-medium">16:00–18:00</span>
                      <span className="block text-xs text-text-muted">
                        With{" "}
                        <Link
                          href="/doctor/dr-ratnakar"
                          className="font-medium text-primary-dark hover:text-accent-red underline decoration-medical-line/40 underline-offset-2 transition-colors"
                        >
                          Ratnakar
                        </Link>
                        .
                      </span>
                    </dd>
                  </div>
                </dl>

                <div className="mt-3 pt-2 border-t border-medical-line/15">
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary-dark hover:text-accent-red transition-colors"
                  >
                    <span>Explore all departments &amp; services</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Clean Google Maps Embed */}
            <div className="relative rounded-xl overflow-hidden border border-medical-line/20 bg-medical-blue/30 h-52 sm:h-60">
              <iframe
                title="Saharanpur Charitable Hospital Location at Jail Chungi, Dehradun Road"
                src="https://www.google.com/maps?q=Saharanpur%20Charitable%20Hospital,%20Jail%20Chungi,%20Dehradun%20Road,%20Saharanpur,%20Uttar%20Pradesh%20247001&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />

              <a
                href="https://www.google.com/maps/search/?api=1&query=Saharanpur+Charitable+Hospital+Jail+Chungi+Dehradun+Road+Saharanpur"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-lg border border-medical-line/20 bg-surface px-3.5 py-2 text-xs sm:text-sm font-semibold text-primary-dark shadow-md transition-colors hover:bg-primary-dark hover:text-text-light"
              >
                <span>Open in Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Appointment Request Form */}
          <div className="lg:col-span-6 min-w-0 bg-surface rounded-2xl p-5 sm:p-8 shadow-sm border border-medical-line/15 flex flex-col justify-between">
            <div>
              <div className="mb-6 pb-5 border-b border-medical-line/15">
                <h3 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-primary-dark">
                  <Calendar
                    className="h-5 w-5 shrink-0 text-accent-red"
                    aria-hidden="true"
                  />
                  <span>Request an OPD Appointment</span>
                </h3>
                <p className="mt-1.5 text-sm text-text-muted">
                  Share your details below and our reception desk will call you
                  to confirm your OPD visit.
                </p>
                <Link
                  href="/book-appointment"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-accent-red hover:text-primary-dark transition-colors"
                >
                  <span>
                    Prefer to pick a specific 2-hour OPD slot? Use full online
                    booking
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </Link>
              </div>

              {submitted ? (
                <div className="rounded-xl border border-medical-line/20 bg-medical-blue/35 px-6 py-12 text-center space-y-3">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary-dark text-text-light">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h4 className="text-xl font-bold text-primary-dark">
                    Appointment Requested
                  </h4>
                  <p className="mx-auto max-w-sm text-sm text-text-muted">
                    Thank you for booking with Saharanpur Charitable Hospital.
                    Our reception team will contact you shortly to confirm your
                    OPD slot.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="booking-fullName" className="label">
                        Full Name *
                      </label>
                      <input
                        id="booking-fullName"
                        type="text"
                        name="fullName"
                        required
                        autoComplete="name"
                        placeholder="Enter your full name"
                        value={formData.fullName}
                        onChange={handleChange}
                        className="field"
                      />
                    </div>
                    <div>
                      <label htmlFor="booking-phone" className="label">
                        Phone Number *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        name="phone"
                        required
                        autoComplete="tel"
                        placeholder="Enter your phone number"
                        value={formData.phone}
                        onChange={handleChange}
                        className="field"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="booking-date" className="label">
                        Preferred Date *
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        name="date"
                        required
                        value={formData.date}
                        onChange={handleChange}
                        className="field"
                      />
                    </div>
                    <div>
                      <label htmlFor="booking-service" className="label">
                        Select Department *
                      </label>
                      <select
                        id="booking-service"
                        name="service"
                        required
                        value={formData.service}
                        onChange={handleChange}
                        className="field cursor-pointer"
                      >
                        <option value="" disabled>
                          Select a department...
                        </option>
                        <option value="Orthopedic">Orthopaedics</option>
                        <option value="General Medicine">
                          General Medicine
                        </option>
                        <option value="General Surgery">General Surgery</option>
                        <option value="Gynaecology & Obstetrics">
                          Gynaecology &amp; Obstetrics
                        </option>
                        <option value="Paediatrics">Paediatrics</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="booking-message" className="label">
                      Symptoms or Message *
                    </label>
                    <textarea
                      id="booking-message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Briefly describe your symptoms or enquiry"
                      value={formData.message}
                      onChange={handleChange}
                      className="field h-32 py-3 resize-none"
                    />
                  </div>

                  {error && (
                    <p
                      className="rounded-lg border border-accent-red/25 bg-accent-red/10 px-4 py-2.5 text-sm font-medium text-accent-red"
                      role="alert"
                    >
                      {error}
                    </p>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full sm:w-auto inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-accent-red px-8 font-semibold text-text-light shadow-sm transition-colors hover:bg-primary-dark disabled:opacity-60 cursor-pointer"
                    >
                      <span>
                        {loading ? "Submitting..." : "Book Appointment"}
                      </span>
                      {!loading && (
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                    <p className="text-xs text-text-muted">
                      For urgent care, call{" "}
                      <a
                        href="tel:+918928872030"
                        className="font-semibold text-primary-dark hover:text-accent-red transition-colors"
                      >
                        +91 89288 72030
                      </a>{" "}
                      (24/7).
                    </p>
                  </div>
                </form>
              )}
            </div>

            {/* Bottom Helpful Internal Links */}
            <div className="mt-6 pt-5 border-t border-medical-line/15 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-text-muted">
              <Link
                href="/about-us"
                className="font-medium text-primary-dark hover:text-accent-red transition-colors"
              >
                About Charitable Hospital
              </Link>
              <Link
                href="/services"
                className="font-medium text-primary-dark hover:text-accent-red transition-colors"
              >
                All Departments
              </Link>
              <Link
                href="/contact"
                className="font-medium text-primary-dark hover:text-accent-red transition-colors"
              >
                Hospital Directions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
