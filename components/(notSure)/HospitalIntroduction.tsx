"use client";
import React from 'react';

interface FeatureHighlight {
  unit: string;
  title: string;
}

interface HospitalIntroductionProps {
  serviceTitle?: string;
  serviceSlug?: string;
  subtitle?: string;
  description?: string;
  hindiSummary?: string;
  highlights?: FeatureHighlight[];
}

export default function HospitalIntroduction({
  serviceTitle = "Orthopedics",
  serviceSlug = "orthopedics",
  subtitle = "Excellence in Care",
  description,
  hindiSummary,
  highlights,
}: HospitalIntroductionProps) {
  const defaultHighlights: FeatureHighlight[] = highlights || (
    serviceSlug === "orthopedics"
      ? [
          { unit: "UNIT 01", title: "₹100 First Visit" },
          { unit: "UNIT 02", title: "₹50 Follow-up within 7 Days" },
          { unit: "UNIT 03", title: "Morning OPD: 11 AM–2 PM" },
          { unit: "UNIT 04", title: "In-House Digital X-Ray" },
        ]
      : serviceSlug === "gynaecology"
        ? [
            { unit: "UNIT 01", title: "₹100 First Visit" },
            { unit: "UNIT 02", title: "₹50 Follow-up within 7 Days" },
            { unit: "UNIT 03", title: "Daily OPD: 11 AM–6 PM" },
            { unit: "UNIT 04", title: "MBBS, DGO (Gynaecology)" },
          ]
      : [
          { unit: "UNIT 01", title: "₹100 OPD Fee" },
          { unit: "UNIT 02", title: "24/7 ICU & Emergency" },
          { unit: "UNIT 03", title: "Ayushman & Cashless" },
          {
            unit: "UNIT 04",
            title:
              serviceSlug === "pediatrics"
                ? "24/7 NICU & Newborn Care"
                : serviceSlug === "general-physician"
                ? "Diagnostics"
                : serviceSlug === "general-surgery"
                ? "Laparoscopic  OT"
                : " OT &  X-Ray",
          },
        ]
  );
  return (
    <section className="relative bg-primary-darker text-white border-t border-b border-primary-border/80 overflow-hidden">
      {/* Background Subtle Grid Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <div className="max-w-7xl h-full mx-auto grid grid-cols-12 divide-x divide-slate-700/20">
          <div className="col-span-4"></div>
          <div className="col-span-4"></div>
          <div className="col-span-4"></div>
        </div>
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        
        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Hospital Image Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-xl overflow-hidden border border-primary-border bg-primary-dark shadow-2xl group">
              
              {/* Hospital Image */}
              <div className="relative h-72 sm:h-80 w-full overflow-hidden">
                <img 
                  src="/hospital_assets/charitable_hospital_saharanpur.avif" 
                  alt="Saharanpur Charitable Hospital Building" 
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  onError={(e: any) => {
                    e.target.onerror = null;
                    e.target.src = "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?q=80&w=1000&auto=format&fit=crop";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-darker via-transparent to-transparent"></div>
              </div>
              {/* Card Footer Badge */}
              <div className="p-4 bg-primary-dark/90 border-t border-primary-border flex items-center justify-between text-xs font-mono">
                <span className="text-cyan-400 font-medium">SAHARANPUR CAMPUS</span>
                {serviceSlug === "orthopedics" ? (
                  <span className="text-slate-400">ORTHOPEDICS</span>
                ) : serviceSlug === "gynaecology" ? (
                  <span className="text-slate-400">DAILY OPD: 11 AM–6 PM</span>
                ) : (
                  <span className="flex items-center gap-1.5 text-slate-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    OPEN 24/7
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Content & Details */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Sub-heading & Location Badge */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center space-x-2">
                <span className="w-3 h-0.5 bg-red-500"></span>
                <span className="text-xs font-mono tracking-wider text-cyan-400 uppercase font-semibold">
                  EXCELLENCE IN {serviceTitle.toUpperCase()}
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary-surface/80 border border-primary-border rounded-md text-xs font-mono text-slate-200 self-start">
                <svg className="w-3.5 h-3.5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                <span>Saharanpur, Uttar Pradesh</span>
              </div>
            </div>

            {/* Main Heading */}
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white uppercase leading-snug">
              {serviceSlug === "orthopedics" ? (
                "Orthopedic Department at SCHARI"
              ) : serviceSlug === "gynaecology" ? (
                "Gynaecology and Maternity Care at SCHARI"
              ) : (
                <>
                  Dedicated Care & Advanced <br className="hidden sm:inline" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-cyan-200">
                    {serviceTitle} Precision.
                  </span>
                </>
              )}
            </h2>

            {/* Description Paragraphs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-primary-border/80 text-sm text-slate-200 leading-relaxed">
              <div>
                <p>
                  {description ||
                    (serviceSlug === "orthopedics"
                      ? "Orthopedic consultations are available at Saharanpur Charitable Hospital, Jail Chungi, Saharanpur."
                      : serviceSlug === "gynaecology"
                        ? "Gynaecology and maternity consultations are available at Saharanpur Charitable Hospital in Saharanpur."
                      : `A trusted charitable healthcare institution in Saharanpur providing advanced medical care, 24/7 emergency response, and modern clinical facilities tailored to our community.`)}
                </p>
              </div>
              <div>
                <p>
                  {serviceSlug === "orthopedics"
                    ? "Dr. Saamarthya Gupta is the orthopedic surgeon associated with this department. View his profile for qualifications and appointment details."
                    : serviceSlug === "gynaecology"
                      ? "Dr. Javeria Fatimah (MBBS, DGO) consults daily from 11 AM to 6 PM. Her listed clinical focus includes pregnancy care, PCOS/PCOD, menstrual concerns, fibroids, and ovarian cysts."
                    : `Specialized in comprehensive ${serviceTitle.toLowerCase()} care, delivering expert diagnostics, transparent ₹100 OPD consultations, and patient-first clinical recovery across Saharanpur and nearby regions.`}
                </p>
              </div>
            </div>

            {hindiSummary && (
              <p
                lang="hi"
                style={{ fontFamily: "'Noto Sans Devanagari', system-ui, -apple-system, sans-serif" }}
                className="text-sm text-slate-200 leading-relaxed bg-primary-dark/70 border border-primary-border/80 rounded-lg p-4"
              >
                {hindiSummary}
              </p>
            )}

            {/* Quick Feature Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {defaultHighlights.map((feat) => (
                <div
                  key={feat.unit}
                  className="p-3 bg-primary-dark/80 border border-primary-border rounded-lg hover:bg-primary-surface hover:border-white/25 transition-colors"
                >
                  <span className="text-[10px] font-mono text-cyan-400 block font-semibold">
                    {feat.unit}
                  </span>
                  <p className="text-xs font-bold text-white mt-1 leading-snug">
                    {feat.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}