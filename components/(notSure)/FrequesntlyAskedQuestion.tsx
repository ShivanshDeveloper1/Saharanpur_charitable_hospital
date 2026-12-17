"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

interface FrequesntlyAskedQuestionProps {
  faqs?: FAQItem[];
  serviceTitle?: string;
}

const defaultFaqs: FAQItem[] = [
  {
    question: "Do I need an appointment before visiting?",
    answer:
      "You can walk in to the OPD desk during consulting hours, call +91 89288 72030, or book an appointment online.",
  },
  {
    question: "What is the OPD consultation fee?",
    answer:
      "The consultation fee is ₹100 for a first visit and ₹50 for a follow-up visit only if returning within 7 days of the first visit.",
  },
  {
    question: "What should I bring to my consultation?",
    answer:
      "Please bring a photo identity document, any previous medical reports, scans, prescriptions, and your Ayushman Bharat or health insurance card if applicable.",
  },
];

const ACCORDION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const FrequesntlyAskedQuestion = ({
  faqs = defaultFaqs,
  serviceTitle,
}: FrequesntlyAskedQuestionProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const activeFaqs = faqs && faqs.length > 0 ? faqs : defaultFaqs;

  const toggleItem = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      aria-labelledby="service-faq-heading"
      className="bg-surface py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        {/* Sticky Left Heading */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="flex items-center gap-2.5 mb-2.5">
            <span className="h-[2px] w-6 bg-accent-red" />
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-red">
              Patient Support
            </span>
          </div>

          <h2
            id="service-faq-heading"
            className="max-w-md text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-primary-dark"
          >
            Frequently Asked Questions
          </h2>

          <p className="mt-4 max-w-md text-sm sm:text-base leading-relaxed text-text-muted">
            Common questions about{" "}
            {serviceTitle
              ? `${serviceTitle.toLowerCase()} consultations and facilities at SCHARI, Saharanpur`
              : "visiting Saharanpur Charitable Hospital"}
            .
          </p>
        </div>

        {/* Right Smooth Framer Motion Accordion */}
        <div className="divide-y divide-medical-line/15 border-y border-medical-line/20">
          {activeFaqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  className="group flex w-full items-center justify-between gap-5 py-5 text-left"
                >
                  <span
                    className={`text-base font-semibold leading-snug transition-colors sm:text-lg ${
                      isOpen
                        ? "text-primary-dark"
                        : "text-text-dark group-hover:text-medical-line"
                    }`}
                  >
                    {faq.question}
                  </span>

                  <span
                    className={`flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                      isOpen
                        ? "border-primary-dark bg-primary-dark text-white"
                        : "border-medical-line/25 bg-background text-primary-dark group-hover:border-primary-dark"
                    }`}
                  >
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.22, ease: ACCORDION_EASE }}
                      className="flex items-center justify-center"
                    >
                      <Plus size={17} />
                    </motion.span>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.26, ease: ACCORDION_EASE }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-10 max-w-2xl text-sm leading-relaxed text-text-muted sm:text-base">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FrequesntlyAskedQuestion;
