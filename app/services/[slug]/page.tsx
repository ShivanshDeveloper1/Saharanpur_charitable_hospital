import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowRight, Phone } from "lucide-react";
import { servicesData, getServiceBySlug } from "@/data/servicesData";
import { getDoctorBySlug, type Doctor } from "@/data/doctors";
import { getProcedureBySlug, type Procedure } from "@/data/procedure";
import HospitalIntroduction from "@/components/(notSure)/HospitalIntroduction";
import DoctorSpecialist from "@/components/(notSure)/DoctorSpecialist";
import ProblemsWeTreat from "@/components/(notSure)/ProblemsWeTreat";
import FrequesntlyAskedQuestion from "@/components/(notSure)/FrequesntlyAskedQuestion";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/(notSure)/ServiceMotion";
import { SITE_URL } from "@/lib/site";

const BASE_URL = SITE_URL.replace(/\/+$/, "");
const FALLBACK_HERO_IMAGE = "/hospital_assets/charitable_hospital_saharanpur.avif";

const DOT_GRID = (color: string) => ({
  backgroundImage: `radial-gradient(${color} 1.5px, transparent 1.5px)`,
  backgroundSize: "20px 20px",
});

const FEATURED_ORTHOPAEDIC_PROCEDURE_SLUGS = [
  "total-knee-replacement",
  "partial-knee-replacement",
  "total-hip-replacement",
  "partial-hip-replacement",
  "above-knee-full-plaster",
  "operative-arthroscopy",
];

const MON_TO_SAT = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

function getOpeningHoursForService(slug: string) {
  switch (slug) {
    case "orthopaedics":
      return [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: MON_TO_SAT,
          opens: "11:00",
          closes: "14:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: MON_TO_SAT,
          opens: "17:00",
          closes: "19:00",
        },
      ];
    case "gynaecology":
      return [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: MON_TO_SAT,
          opens: "11:00",
          closes: "18:00",
        },
      ];
    case "paediatrics":
      return [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: MON_TO_SAT,
          opens: "11:00",
          closes: "13:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: MON_TO_SAT,
          opens: "18:00",
          closes: "19:00",
        },
      ];
    case "general-physician":
      return [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: MON_TO_SAT,
          opens: "11:00",
          closes: "14:00",
        },
      ];
    case "general-surgery":
      return [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: MON_TO_SAT,
          opens: "16:00",
          closes: "18:00",
        },
      ];
    default:
      return [];
  }
}

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (slug !== slug.toLowerCase()) {
    const lowerSlug = slug.toLowerCase();
    if (getServiceBySlug(lowerSlug)) {
      permanentRedirect(`/services/${lowerSlug}`);
    }
  }
  const service = getServiceBySlug(slug);

  if (!service) {
    return { title: "Service Not Found | Saharanpur Charitable Hospital" };
  }

  const url = `${BASE_URL}/services/${service.slug}`;
  const title = service.seoTitle;
  const description = service.metaDescription || service.description;
  const rawImage = service.images?.[0] || FALLBACK_HERO_IMAGE;
  const absoluteImage = rawImage.startsWith("http")
    ? rawImage
    : `${BASE_URL}${rawImage.startsWith("/") ? "" : "/"}${rawImage}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Saharanpur Charitable Hospital",
      type: "website",
      locale: "en_IN",
      images: [
        {
          url: absoluteImage,
          width: 1200,
          height: 630,
          alt: `${service.title} at Saharanpur Charitable Hospital`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteImage],
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug !== slug.toLowerCase()) {
    const lowerSlug = slug.toLowerCase();
    if (getServiceBySlug(lowerSlug)) {
      permanentRedirect(`/services/${lowerSlug}`);
    }
  }
  const service = getServiceBySlug(slug);

  if (!service) notFound();

  const doctors: Doctor[] = service.doctorSlugs
    .map((docSlug) => getDoctorBySlug(docSlug))
    .filter((d): d is Doctor => Boolean(d));

  const otherServices = servicesData.filter((s) => s.slug !== service.slug);

  const featuredProcedures: Procedure[] =
    service.slug === "orthopaedics"
      ? FEATURED_ORTHOPAEDIC_PROCEDURE_SLUGS.map((procSlug) =>
          getProcedureBySlug(procSlug)
        ).filter((p): p is Procedure => Boolean(p))
      : [];

  const pageUrl = `${BASE_URL}/services/${service.slug}`;
  const pageTitle = service.seoTitle;
  const rawImage = service.images?.[0] || FALLBACK_HERO_IMAGE;
  const absoluteImage = rawImage.startsWith("http")
    ? rawImage
    : `${BASE_URL}${rawImage.startsWith("/") ? "" : "/"}${rawImage}`;

  const openingHoursSpecification = getOpeningHoursForService(service.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: pageTitle,
        description: service.metaDescription || service.description,
        isPartOf: {
          "@type": "WebSite",
          "@id": `${BASE_URL}/#website`,
          name: "Saharanpur Charitable Hospital And Research Institute",
          url: BASE_URL,
        },
        about: {
          "@id": `${pageUrl}#department`,
        },
      },
      {
        "@type": ["Hospital", "MedicalClinic"],
        "@id": `${pageUrl}#department`,
        name: `${service.title} Department – Saharanpur Charitable Hospital`,
        alternateName: [
          `SCHARI ${service.title}`,
          `${service.title} Department Saharanpur`,
        ],
        url: pageUrl,
        image: absoluteImage,
        telephone: "+918928872030",
        priceRange: "₹50 - ₹100",
        hasMap: "https://share.google/GcdPnas8o8GYJB6Xt",
        geo: {
          "@type": "GeoCoordinates",
          latitude: 29.9651914,
          longitude: 77.5644512,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh",
          addressLocality: "Saharanpur",
          addressRegion: "Uttar Pradesh",
          postalCode: "247001",
          addressCountry: "IN",
        },
        areaServed: [
          "Saharanpur",
          "Deoband",
          "Behat",
          "Nakur",
          "Gangoh",
          "Rampur Maniharan",
          "Chhutmalpur",
          "Roorkee",
        ],
        ...(openingHoursSpecification.length > 0
          ? { openingHoursSpecification }
          : {}),
        availableService: service.problems.map((p) => ({
          "@type": "MedicalCondition",
          name: p.title,
          url: `${pageUrl}/${p.slug}`,
        })),
        medicalSpecialty: service.title,
        ...(doctors.length > 0
          ? {
              physician: doctors.map((doc) => ({
                "@type": "Physician",
                "@id": `${BASE_URL}/doctor/${doc.slug}#physician`,
                name: doc.name,
                jobTitle: doc.doctorType || doc.specialty,
                url: `${BASE_URL}/doctor/${doc.slug}`,
                ...(doc.registrationNumber
                  ? { identifier: doc.registrationNumber }
                  : {}),
              })),
            }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: BASE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${BASE_URL}/services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.title,
            item: pageUrl,
          },
        ],
      },
      ...(service.faqs?.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: service.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="overflow-x-hidden bg-background text-foreground">
        {/* ARCHITECTURAL HERO SECTION */}
        <section className="relative bg-medical-blue/55 border-b border-medical-line/20 overflow-hidden">
          {/* Subtle Architectural Dot Accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 h-56 w-56 opacity-25 hidden lg:block"
            style={DOT_GRID("#355775")}
          />

          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 py-10 sm:py-12 lg:py-16">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-text-muted"
            >
              <Link href="/" className="hover:text-primary-dark transition-colors">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href="/services"
                className="hover:text-primary-dark transition-colors"
              >
                Services
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-primary-dark font-semibold">
                {service.title}
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left: Offset Framed Editorial Card */}
              <Reveal immediate y={12} className="lg:col-span-7 relative">
                {/* Architectural offset border */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 hidden lg:block translate-x-3 translate-y-3 rounded-2xl border border-primary-dark/20"
                />

                <div className="relative rounded-2xl border border-medical-line/20 bg-surface p-6 sm:p-8 lg:p-10 shadow-sm space-y-5">
                  <div className="flex items-center gap-2.5">
                    <span className="h-[2px] w-6 bg-accent-red" />
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-red">
                      {service.subtitle}
                    </p>
                  </div>

                  <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.12] text-primary-dark">
                    {service.h1}
                  </h1>

                  <p className="max-w-xl text-sm sm:text-base leading-relaxed text-text-muted">
                    {service.description}
                  </p>

                  {/* Clean Hairline Key Facts */}
                  <dl className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-medical-line/15 rounded-xl border border-medical-line/15 bg-background">
                    {service.highlights.map((item) => (
                      <div key={item.label} className="px-3.5 py-3">
                        <dt className="text-[11px] font-medium text-text-muted">
                          {item.label}
                        </dt>
                        <dd className="mt-0.5 text-xs sm:text-sm font-bold text-primary-dark leading-snug">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {/* Primary & Secondary CTAs */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                    <Link
                      href="/book-appointment"
                      className="group inline-flex items-center justify-center gap-2 rounded-lg bg-accent-red hover:bg-accent-red/90 px-6 py-3.5 text-sm font-semibold text-white transition-all text-center shadow-sm"
                    >
                      <span>Book Appointment</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </Link>
                    <a
                      href="tel:+918928872030"
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary-dark/25 bg-background hover:bg-primary-dark hover:text-white px-6 py-3.5 text-sm font-semibold text-primary-dark transition-all text-center"
                    >
                      <Phone className="h-4 w-4" />
                      <span>Call +91 89288 72030</span>
                    </a>
                  </div>
                </div>
              </Reveal>

              {/* Right: Clean Framed Department Photo */}
              <Reveal immediate delay={0.08} y={14} className="lg:col-span-5">
                <div className="relative">
                  {/* Subtle decorative backdrop block */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-3 -right-3 hidden sm:block h-2/3 w-2/3 rounded-2xl bg-primary-dark/10"
                  />

                  <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-medical-line/20 bg-primary-dark shadow-lg">
                    <Image
                      src={rawImage}
                      alt={`${service.title} department at Saharanpur Charitable Hospital`}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* DEPARTMENT OVERVIEW */}
        <HospitalIntroduction
          serviceTitle={service.title}
          introDetails={service.introDetails}
          hindiSummary={service.hindiSummary}
        />

        {/* DEPARTMENT DOCTORS */}
        <DoctorSpecialist doctors={doctors} serviceTitle={service.title} />

        {/* CONDITIONS TREATED */}
        <ProblemsWeTreat
          problems={service.problems}
          serviceTitle={service.title}
          serviceSlug={service.slug}
        />

        {/* FEATURED PROCEDURES (ORTHOPAEDICS) */}
        {featuredProcedures.length > 0 && (
          <section
            aria-labelledby="featured-procedures-heading"
            className="bg-surface text-foreground border-b border-medical-line/15"
          >
            <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 lg:py-20">
              <Reveal className="mb-8">
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="h-[2px] w-6 bg-accent-red" />
                  <span className="type-label text-accent-red">
                    Procedure Guides
                  </span>
                </div>
                <h2
                  id="featured-procedures-heading"
                  className="type-h2 text-primary-dark"
                >
                  Joint Replacement &amp; Key Orthopaedic Procedures
                </h2>
                <p className="type-body text-text-muted mt-2 max-w-[65ch]">
                  Explore factual procedure guides for knee replacement, hip
                  replacement, plaster immobilisation, and arthroscopy at
                  Saharanpur Charitable Hospital.
                </p>
              </Reveal>

              <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {featuredProcedures.map((proc) => (
                  <StaggerItem key={proc.slug} className="flex">
                    <Link
                      href={`/procedure/${proc.slug}`}
                      className="group flex w-full flex-col justify-between gap-4 rounded-2xl border border-medical-line/20 bg-background p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-dark/40 hover:shadow-md"
                    >
                      <div className="space-y-2">
                        <h3 className="type-h3 text-primary-dark transition-colors group-hover:text-accent-red">
                          {proc.heading}
                        </h3>
                        <p className="type-small text-text-muted line-clamp-2">
                          {proc.shortDescription}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-red">
                        <span>Read Procedure Guide</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                      </span>
                    </Link>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>
          </section>
        )}

        {/* FACILITIES & VISIT PLANNING (FROM SERVICE DATA) */}
        {(service.why || service.steps) && (
          <section
            aria-labelledby="department-facilities-heading"
            className="bg-background text-foreground border-b border-medical-line/15"
          >
            <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 lg:py-20 space-y-12">
              {service.why && (
                <div>
                  <Reveal className="mb-8">
                    <div className="flex items-center gap-2.5 mb-2">
                      <span className="h-[2px] w-6 bg-accent-red" />
                      <span className="type-label text-accent-red">
                        Hospital Support
                      </span>
                    </div>
                    <h2
                      id="department-facilities-heading"
                      className="type-h2 text-primary-dark"
                    >
                      {service.why.title}
                    </h2>
                    <p className="type-body text-text-muted mt-1.5 max-w-[65ch]">
                      {service.why.subtitle}
                    </p>
                  </Reveal>

                  <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {service.why.points.map((point, idx) => (
                      <StaggerItem key={point} className="flex">
                        <div className="flex w-full flex-col gap-2 rounded-2xl border border-medical-line/20 bg-surface p-5 shadow-sm">
                          <span className="type-label text-accent-red">
                            0{idx + 1}
                          </span>
                          <p className="type-small text-text-dark">{point}</p>
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerGrid>
                </div>
              )}

              {service.steps && (
                <div className="pt-8 border-t border-medical-line/15">
                  <Reveal className="mb-6">
                    <h3 className="type-h2 text-primary-dark">
                      {service.steps.title}
                    </h3>
                  </Reveal>
                  <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {service.steps.items.map((step, idx) => (
                      <StaggerItem key={step.title} className="flex">
                        <div className="flex w-full gap-4 rounded-2xl border border-medical-line/20 bg-surface p-5 shadow-sm">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-dark text-sm font-bold text-white">
                            {idx + 1}
                          </div>
                          <div className="space-y-1">
                            <h4 className="type-h3 text-primary-dark">
                              {step.title}
                            </h4>
                            <p className="type-small text-text-muted">
                              {step.description}
                            </p>
                          </div>
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerGrid>
                </div>
              )}
            </div>
          </section>
        )}

        {/* PEER DEPARTMENTS STRIP */}
        <section
          aria-labelledby="other-departments-heading"
          className="bg-primary-dark text-white border-b border-white/10"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14 lg:py-20">
            <Reveal className="mb-8">
              <div className="flex items-center gap-2.5 mb-2">
                <span className="h-[2px] w-6 bg-accent-red" />
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-medical-blue">
                  Other Departments
                </span>
              </div>
              <h2
                id="other-departments-heading"
                className="text-2xl sm:text-3xl font-bold text-white tracking-tight"
              >
                Explore Other Specialties at Charitable Hospital
              </h2>
            </Reveal>

            <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {otherServices.map((other) => (
                <StaggerItem key={other.slug} className="flex">
                  <Link
                    href={`/services/${other.slug}`}
                    className="group flex w-full flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-medical-blue/40 hover:bg-white/[0.08]"
                  >
                    <div>
                      <h3 className="text-base font-bold text-white transition-colors group-hover:text-medical-blue">
                        {other.title}
                      </h3>
                      <p className="text-xs text-white/70 mt-1.5 line-clamp-2 leading-relaxed">
                        {other.subtitle}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-red">
                      <span>Department Details</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>

        {/* DEPARTMENT FAQs */}
        <FrequesntlyAskedQuestion
          faqs={service.faqs}
          serviceTitle={service.title}
        />
      </div>
    </>
  );
}
