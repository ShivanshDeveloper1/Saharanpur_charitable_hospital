"use client";

import { motion, useReducedMotion } from "framer-motion";

/* ------------------------------------------------------------------ */
/* Content – replace with real patient reviews (with their consent)    */
/* ------------------------------------------------------------------ */
const BOOKING_HREF = "/#Book_appointment"; // <- your booking page
const PHONE_NUMBER = "+918928872030"; // <- your hospital number (tel: format)

const TESTIMONIALS = [
  {
    name: "Rahul Sharma",
    care: "Orthopaedic care",
    quote:
      "My father's knee surgery was handled with so much care. The doctors explained every step to us, and he was walking again within days.",
  },
  {
    name: "Priya Verma",
    care: "Maternity care",
    quote:
      "From my first scan to the day we went home, the nurses never made me feel rushed. They answered every question, even the small ones.",
  },
{
  name: "Amit Kumar",
  care: "General Physician",
  quote:
    "I visited the hospital for a general health check-up. The doctor listened carefully to my concerns, explained everything in simple language, and guided me with the right treatment. Overall, it was a good experience.",
},
  {
    name: "Neha Gupta",
    care: "Emergency care",
    quote:
      "We reached late at night with my mother in severe pain. The emergency team acted fast and kept us informed the whole time.",
  },
];

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */
function Star({ className = "" }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={className} fill="currentColor">
      <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1.1 5.9L10 14.9 4.7 17.7l1.1-5.9L1.5 7.7l5.9-.8L10 1.5z" />
    </svg>
  );
}

function Rating() {
  return (
    <div className="flex items-center gap-2" role="img" aria-label="Rated 5 out of 5 stars">
      <div className="flex gap-0.5 text-amber-400">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4" />
        ))}
      </div>
      <span className="text-xs font-medium text-text-muted">5.0 Rating</span>
    </div>
  );
}

function Avatar({ name }) {
  return (
    <div
      aria-hidden="true"
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-medical-line font-heading text-lg font-semibold text-text-light ring-4 ring-white"
    >
      {name.trim().charAt(0).toUpperCase()}
    </div>
  );
}

function TestimonialCard({ name, care, quote, variants, reduceMotion }) {
  return (
    <motion.figure
      variants={variants}
      whileHover={reduceMotion ? undefined : { y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="group flex h-full flex-col rounded-[28px] bg-medical-blue/50 p-1.5 ring-1 ring-medical-line/10 transition-shadow duration-300 hover:shadow-[0_18px_40px_-18px_rgba(53,87,117,0.35)]"
    >
      {/* White review card */}
      <div className="flex flex-1 flex-col justify-between gap-8 rounded-[22px] bg-surface p-5 shadow-sm sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <Rating />
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="h-7 w-7 shrink-0 text-medical-blue"
            fill="currentColor"
          >
            <path d="M9.5 6C6.5 7 4 9.8 4 13.5V18h6v-6H7c.1-2 1.3-3.4 3-4l-.5-2zm10 0c-3 1-5.5 3.8-5.5 7.500V18h6v-6h-3c.1-2 1.3-3.400 3-4l-.5-2z" />
          </svg>
        </div>

        <blockquote className="text-[15px] leading-relaxed text-text-dark sm:text-base">
          “{quote}”
        </blockquote>
      </div>

      {/* Patient tab */}
      <figcaption className="flex items-center gap-3 px-4 pb-3 pt-4">
        <Avatar name={name} />
        <div className="min-w-0">
          <p className="truncate font-heading text-sm font-semibold text-text-dark">{name}</p>
          <p className="truncate text-sm text-text-muted">{care}</p>
        </div>
      </figcaption>
    </motion.figure>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */
export default function PatientTestimonials() {
  const reduceMotion = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1];

  const grid = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  };

  const card = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 28 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
  };

  const intro = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
  };

  return (
    <section
      aria-labelledby="patient-testimonials-heading"
      className="bg-bg-light py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left: heading + CTAs */}
        <motion.div
          variants={intro}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="lg:col-span-5"
        >
          <span className="inline-flex items-center rounded-full bg-medical-blue px-3.5 py-1.5 text-sm font-medium text-medical-line">
            Patient Stories
          </span>

          <h2
            id="patient-testimonials-heading"
            className="mt-5 text-4xl leading-[1.1] text-text-dark sm:text-5xl"
          >
            Trusted by Patients
          </h2>

          <p className="mt-5 max-w-md text-base leading-relaxed text-text-dark sm:text-lg">
            Families trust us with their health every day.{" "}
            <span className="text-text-muted">
              Their words reflect the compassionate care, clear communication and
              expert treatment you can expect at every visit.
            </span>
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <motion.a
              href={BOOKING_HREF}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-red px-6 py-3.5 text-[15px] font-medium text-text-light shadow-lg shadow-accent-red/25 transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent-red/30"
            >
              <CalendarIcon />
              Book Appointment
            </motion.a>

            <motion.a
              href={`tel:${PHONE_NUMBER}`}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-medical-line/25 bg-surface px-6 py-3.5 text-[15px] font-medium text-medical-line transition hover:border-medical-line/50 hover:bg-medical-blue/50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-medical-line/15"
            >
              <PhoneIcon />
              Call Now
            </motion.a>
          </div>
        </motion.div>

        {/* Right: four testimonial cards, second column offset on larger screens */}
        <motion.ul
          variants={grid}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid list-none gap-5 sm:grid-cols-2 sm:pb-12 lg:col-span-7"
        >
          {TESTIMONIALS.map((t, i) => (
            // The offset lives on this wrapper so it never fights Framer's transforms
            <li key={t.name} className={i % 2 === 1 ? "sm:translate-y-12" : ""}>
              <TestimonialCard {...t} variants={card} reduceMotion={reduceMotion} />
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}