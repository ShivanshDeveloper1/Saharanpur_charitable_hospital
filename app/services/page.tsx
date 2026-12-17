import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Phone } from "lucide-react";
import { servicesData } from "@/data/servicesData";
import { getDoctorBySlug } from "@/data/doctors";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/(notSure)/ServiceMotion";
import { SITE_URL } from "@/lib/site";

const BASE_URL = SITE_URL.replace(/\/+$/, "");
const FALLBACK_IMAGE = "/hospital_assets/charitable_hospital_saharanpur.avif";

export const metadata: Metadata = {
  title: "Medical Departments & Services in Saharanpur",
  description:
    "Explore clinical departments at Saharanpur Charitable Hospital (SCHARI): Orthopaedics, Gynaecology & Obstetrics, Paediatrics, General Medicine, and General Surgery. ₹100 first OPD visit.",
  alternates: {
    canonical: `${BASE_URL}/services`,
  },
};

export default function ServicesIndexPage() {
  return (
    <div className="bg-background text-foreground">
      {/* HERO HEADER */}
      <section className="bg-medical-blue/55 border-b border-medical-line/20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12 lg:py-16">
          <Reveal immediate y={12} className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="h-[2px] w-6 bg-accent-red" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-red">
                Clinical Departments · Saharanpur
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-primary-dark leading-[1.12]">
              Hospital Departments &amp; Services
            </h1>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed">
              Saharanpur Charitable Hospital (SCHARI), Jail Chungi, Dehradun
              Road, provides specialist OPD consultations (₹100 first visit, ₹50
              follow-up within 7 days), in-house diagnostics, and 24-hour
              emergency care.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/book-appointment"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-accent-red hover:bg-accent-red/90 px-5 py-3 text-sm font-semibold text-white transition-all"
              >
                <span>Book Appointment</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <a
                href="tel:+918928872030"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary-dark/25 bg-surface hover:bg-primary-dark hover:text-white px-5 py-3 text-sm font-semibold text-primary-dark transition-all"
              >
                <Phone className="h-4 w-4" />
                <span>+91 89288 72030</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* DEPARTMENTS GRID */}
      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 lg:py-24">
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {servicesData.map((service, index) => {
              const doctors = service.doctorSlugs
                .map((slug) => getDoctorBySlug(slug))
                .filter(Boolean);
              const cardImage = service.images?.[0] || FALLBACK_IMAGE;
              const spanClass = index >= 3 ? "lg:col-span-3" : "lg:col-span-2";

              return (
                <StaggerItem key={service.slug} className={`${spanClass} flex`}>
                  <article className="group flex w-full flex-col overflow-hidden rounded-2xl border border-medical-line/20 bg-background shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-medical-line/40 hover:shadow-lg">
                    <Link
                      href={`/services/${service.slug}`}
                      className="relative aspect-[16/10] w-full overflow-hidden bg-primary-dark/10"
                    >
                      <Image
                        src={cardImage}
                        alt={`${service.title} at Saharanpur Charitable Hospital`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary-darker/70 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-3 rounded-full border border-white/15 bg-primary-darker/80 backdrop-blur-md px-3 py-1 text-[11px] font-medium text-white">
                        {service.subtitle}
                      </span>
                    </Link>

                    <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                      <div className="space-y-3">
                        <h2 className="text-xl font-bold text-primary-dark leading-snug">
                          <Link
                            href={`/services/${service.slug}`}
                            className="transition-colors group-hover:text-accent-red"
                          >
                            {service.title}
                          </Link>
                        </h2>
                        <p className="text-sm text-text-muted leading-relaxed">
                          {service.description}
                        </p>
                        {doctors.length > 0 && (
                          <p className="text-xs font-medium text-primary-dark pt-1">
                            Consultants:{" "}
                            {doctors.map((d) => d?.name).join(", ")}
                          </p>
                        )}
                      </div>

                      <div className="pt-4 border-t border-medical-line/15 flex items-center justify-end">
                        <Link
                          href={`/services/${service.slug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent-red"
                        >
                          <span>View Department</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>
    </div>
  );
}
