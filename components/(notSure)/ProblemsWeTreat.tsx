import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProblemItem } from "@/data/servicesData";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/(notSure)/ServiceMotion";

interface ProblemsWeTreatProps {
  problems?: ProblemItem[];
  serviceTitle?: string;
  serviceSlug?: string;
}

const FALLBACK_IMAGE = "/hospital_assets/charitable_hospital_saharanpur.avif";

export default function ProblemsWeTreat({
  problems = [],
  serviceTitle = "Department",
  serviceSlug = "services",
}: ProblemsWeTreatProps) {
  if (problems.length === 0) return null;

  const isFourItems = problems.length === 4;
  const isFiveItems = problems.length === 5;

  return (
    <section
      aria-labelledby="problems-we-treat-heading"
      className="bg-background text-foreground border-b border-medical-line/15"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 lg:py-24">
        {/* Section Header */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-medical-line/20">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2.5 mb-2.5">
              <span className="h-[2px] w-6 bg-accent-red" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-red">
                Conditions &amp; Care
              </span>
            </div>
            <h2
              id="problems-we-treat-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-primary-dark"
            >
              Conditions We Treat in {serviceTitle}
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm sm:text-base leading-relaxed text-text-muted">
              Select a condition to review symptoms, diagnostic steps, and
              treatment options at Saharanpur Charitable Hospital.
            </p>
          </div>
        </Reveal>

        {/* Balanced Responsive Grid (no orphan trailing gaps for 4 or 5 items) */}
        <StaggerGrid
          className={`mt-10 grid gap-6 ${
            isFourItems
              ? "grid-cols-1 md:grid-cols-2"
              : "grid-cols-1 md:grid-cols-2 lg:grid-cols-6"
          }`}
        >
          {problems.map((item, index) => {
            const cardImage = item.img || FALLBACK_IMAGE;
            const destinationUrl = `/services/${serviceSlug}/${item.slug}`;

            // For 5-item departments: 3 cards on row 1 (col-span-2) + 2 balanced cards on row 2 (col-span-3)
            const spanClass = isFourItems
              ? ""
              : isFiveItems && index >= 3
                ? "lg:col-span-3"
                : "lg:col-span-2";

            return (
              <StaggerItem key={item.id} className={`${spanClass} flex`}>
                <article className="group flex w-full flex-col overflow-hidden rounded-2xl border border-medical-line/20 bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-medical-line/40 hover:shadow-lg">
                  <Link
                    href={destinationUrl}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-primary-dark/10"
                  >
                    <Image
                      src={cardImage}
                      alt={`${item.title} care at Saharanpur Charitable Hospital`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-darker/60 via-transparent to-transparent opacity-80" />
                    <span className="absolute bottom-3 left-3 rounded-full border border-white/15 bg-primary-darker/80 backdrop-blur-md px-3 py-1 text-[11px] font-medium text-white">
                      {item.track}
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-primary-dark leading-snug mb-2">
                        <Link
                          href={destinationUrl}
                          className="transition-colors group-hover:text-accent-red"
                        >
                          {item.title}
                        </Link>
                      </h3>
                      <p className="text-sm leading-relaxed text-text-muted">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-medical-line/15 flex items-center justify-between gap-3">
                      <Link
                        href={destinationUrl}
                        className="text-xs font-semibold uppercase tracking-wider text-primary-dark transition-colors group-hover:text-accent-red"
                      >
                        Symptoms &amp; Care
                      </Link>
                      <Link
                        href={destinationUrl}
                        aria-label={`Read about ${item.title}`}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-medical-line/25 text-primary-dark transition-all duration-300 group-hover:border-accent-red group-hover:bg-accent-red group-hover:text-white"
                      >
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        {/* Cross-Department Coordination Strip */}
        <Reveal delay={0.1}>
          <div className="mt-10 rounded-2xl border border-medical-line/20 bg-medical-blue/35 px-5 py-4 sm:px-6 sm:py-5 flex items-start sm:items-center gap-3 text-sm text-text-muted">
            <span className="mt-1.5 sm:mt-0 h-2 w-2 rounded-full bg-accent-red shrink-0" />
            <span>
              {serviceSlug === "orthopaedics" && (
                <>
                  Pre-surgical diabetes and blood pressure checks are
                  coordinated with our{" "}
                  <Link
                    href="/services/general-physician"
                    className="font-semibold text-primary-dark hover:text-accent-red underline underline-offset-2"
                  >
                    General Medicine Department
                  </Link>
                  .
                </>
              )}
              {serviceSlug === "gynaecology" && (
                <>
                  Newborn review before discharge and neonatal support are
                  coordinated with our{" "}
                  <Link
                    href="/services/paediatrics"
                    className="font-semibold text-primary-dark hover:text-accent-red underline underline-offset-2"
                  >
                    Paediatrics &amp; 24/7 NICU Unit
                  </Link>
                  .
                </>
              )}
              {serviceSlug === "paediatrics" && (
                <>
                  Antenatal care and newborn follow-up after delivery are
                  coordinated with our{" "}
                  <Link
                    href="/services/gynaecology"
                    className="font-semibold text-primary-dark hover:text-accent-red underline underline-offset-2"
                  >
                    Gynaecology &amp; Obstetrics Department
                  </Link>
                  .
                </>
              )}
              {serviceSlug === "general-physician" && (
                <>
                  Conditions requiring surgical evaluation such as gallstones,
                  hernia, or appendicitis are referred to our{" "}
                  <Link
                    href="/services/general-surgery"
                    className="font-semibold text-primary-dark hover:text-accent-red underline underline-offset-2"
                  >
                    General &amp; Laparoscopic Surgery Department
                  </Link>
                  .
                </>
              )}
              {serviceSlug === "general-surgery" && (
                <>
                  Bone fractures and orthopaedic trauma are coordinated with our{" "}
                  <Link
                    href="/services/orthopaedics"
                    className="font-semibold text-primary-dark hover:text-accent-red underline underline-offset-2"
                  >
                    Orthopaedics Department
                  </Link>
                  .
                </>
              )}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
