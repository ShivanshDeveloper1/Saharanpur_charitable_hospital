import Image from "next/image";
import { MapPin } from "lucide-react";
import { Reveal } from "@/components/(notSure)/ServiceMotion";

interface HospitalIntroductionProps {
  serviceTitle: string;
  introDetails?: string;
  hindiSummary?: string;
}

export default function HospitalIntroduction({
  serviceTitle,
  introDetails,
  hindiSummary,
}: HospitalIntroductionProps) {
  if (!introDetails && !hindiSummary) return null;

  return (
    <section
      aria-labelledby="department-overview-heading"
      className="relative overflow-hidden bg-primary-darker text-white border-y border-white/10"
    >
      {/* Subtle architectural column hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-7xl px-5 sm:px-8"
      >
        <div className="grid h-full grid-cols-12 divide-x divide-white/[0.04]">
          <div className="col-span-4" />
          <div className="col-span-4" />
          <div className="col-span-4" />
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Hospital Campus Frame */}
          <Reveal className="lg:col-span-5" y={16}>
            <div className="group relative overflow-hidden rounded-2xl border border-white/15 bg-primary-dark shadow-2xl shadow-black/25">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src="/hospital_assets/charitable_hospital_saharanpur.avif"
                  alt="Saharanpur Charitable Hospital And Research Institute building at Jail Chungi, Dehradun Road"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-darker/90 via-primary-darker/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 text-xs font-medium text-white/95">
                  <MapPin className="h-3.5 w-3.5 text-accent-red shrink-0" />
                  <span>
                    Jail Chungi, Dehradun Road, Opposite District Jail,
                    Saharanpur
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Facilities & Hindi Overview (no repetition of Hero text or stats) */}
          <Reveal className="lg:col-span-7 space-y-6" delay={0.08} y={16}>
            <div className="flex items-center gap-2.5">
              <span className="h-[2px] w-6 bg-accent-red" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-medical-blue">
                Facilities &amp; Visit Details
              </span>
            </div>

            <h2
              id="department-overview-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight"
            >
              {serviceTitle} at SCHARI
            </h2>

            {introDetails && (
              <p className="pt-4 border-t border-white/15 text-sm sm:text-base text-medical-blue/90 leading-relaxed max-w-[65ch]">
                {introDetails}
              </p>
            )}

            {hindiSummary && (
              <div className="border-l-2 border-accent-red bg-white/[0.04] pl-4 pr-5 py-3.5 rounded-r-xl">
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-medical-blue/75 mb-1">
                  हिन्दी में जानकारी
                </span>
                <p
                  lang="hi"
                  style={{
                    fontFamily:
                      "'Noto Sans Devanagari', system-ui, -apple-system, sans-serif",
                  }}
                  className="text-sm text-white/90 leading-relaxed"
                >
                  {hindiSummary}
                </p>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
