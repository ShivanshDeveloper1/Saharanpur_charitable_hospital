import Image from "next/image";
import Link from "next/link";
import { Poppins, Playfair_Display } from "next/font/google";
import { servicesData, getServiceBySlug } from "@/data/servicesData";
import ProblemsWeTreat from "@/components/(notSure)/ProblemsWeTreat";
import HospitalIntroduction from "@/components/(notSure)/HospitalIntroduction";
import DoctorSpecialist from "@/components/(notSure)/DoctorSpecialist";
import FrequesntlyAskedQuestion from "@/components/(notSure)/FrequesntlyAskedQuestion";

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDoctorBySlug } from "@/data/doctors";
import { SITE_URL } from "@/lib/site";

const sans = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "800"],
});

const serif = Playfair_Display({
  subsets: ["latin"],
  style: "italic",
  weight: "600",
});

// Dot grid with CSS only
const dots = (color: string) => ({
  backgroundImage: `radial-gradient(${color} 2px, transparent 2.5px)`,
  backgroundSize: "24px 24px",
});

const BASE_URL = SITE_URL.replace(/\/+$/, "");

const SERVICE_TITLES: Record<string, string> = {
  orthopedics: "Orthopedic Hospital in Saharanpur | SCHARI",
  gynaecology: "Gynaecology & Maternity Care in Saharanpur | SCHARI",
  pediatrics: "Pediatrics & Child Care Hospital in Saharanpur | SCHARI",
  "general-physician":
    "General Physician Hospital in Saharanpur | SCHARI",
  "general-surgery": "General & Laparoscopic Surgery in Saharanpur | SCHARI",
};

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
  const service = getServiceBySlug(slug);

  if (!service) {
    return { title: "Service Not Found | Saharanpur Charitable Hospital" };
  }

  const url = `${BASE_URL}/services/${service.slug}`;
  const title =
    SERVICE_TITLES[service.slug] ||
    `${service.title} Specialist in Saharanpur | SCHARI Hospital`;
  const description = service.metaDescription || service.description;
  const rawImage =
    service.images?.[0] || "/hospital_assets/charitable_hospital_saharanpur.avif";
  const absoluteImage = rawImage.startsWith("http")
    ? rawImage
    : `${BASE_URL}${rawImage.startsWith("/") ? "" : "/"}${rawImage}`;

  return {
    title,
    description,
    ...(service.keywords?.length ? { keywords: service.keywords } : {}),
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
  const service = getServiceBySlug(slug);

  if (!service) notFound();

  const doctor = getDoctorBySlug(service.doctorSlug);
  const otherServices = Object.values(servicesData).filter(
    (s) => s.slug !== service.slug
  );

  const pageUrl = `${BASE_URL}/services/${service.slug}`;
  const pageTitle =
    SERVICE_TITLES[service.slug] ||
    `${service.title} in Saharanpur | SCHARI Hospital`;
  const rawImage =
    service.images?.[0] || "/hospital_assets/charitable_hospital_saharanpur.avif";
  const absoluteImage = rawImage.startsWith("http")
    ? rawImage
    : `${BASE_URL}${rawImage.startsWith("/") ? "" : "/"}${rawImage}`;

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
          name: "Saharanpur Charitable Hospital and Research Institute",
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
        hasMap: "https://share.google/UxFLqflDo4IQGqR4S",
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
        ...(service.slug === "general-physician"
          ? {
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                  ],
                  opens: "11:00",
                  closes: "14:00",
                },
              ],
            }
          : service.slug === "orthopedics"
            ? {
                openingHoursSpecification: [
                  {
                    "@type": "OpeningHoursSpecification",
                    opens: "11:00",
                    closes: "14:00",
                  },
                  {
                    "@type": "OpeningHoursSpecification",
                    opens: "18:00",
                    closes: "21:00",
                  },
                ],
              }
            : service.slug === "gynaecology"
              ? {
                  openingHoursSpecification: [
                    {
                      "@type": "OpeningHoursSpecification",
                      dayOfWeek: [
                        "Monday",
                        "Tuesday",
                        "Wednesday",
                        "Thursday",
                        "Friday",
                        "Saturday",
                        "Sunday",
                      ],
                      opens: "11:00",
                      closes: "18:00",
                    },
                  ],
                }
              : service.slug === "pediatrics"
                ? {
                    openingHoursSpecification: [
                      {
                        "@type": "OpeningHoursSpecification",
                        dayOfWeek: [
                          "Monday",
                          "Tuesday",
                          "Wednesday",
                          "Thursday",
                          "Friday",
                          "Saturday",
                        ],
                        opens: "10:00",
                        closes: "13:00",
                      },
                      {
                        "@type": "OpeningHoursSpecification",
                        dayOfWeek: [
                          "Monday",
                          "Tuesday",
                          "Wednesday",
                          "Thursday",
                          "Friday",
                          "Saturday",
                        ],
                        opens: "18:00",
                        closes: "19:00",
                      },
                    ],
                  }
                : service.slug === "general-surgery"
                  ? {
                      openingHoursSpecification: [
                        {
                          "@type": "OpeningHoursSpecification",
                          dayOfWeek: [
                            "Monday",
                            "Tuesday",
                            "Wednesday",
                            "Thursday",
                            "Friday",
                            "Saturday",
                          ],
                          opens: "16:00",
                          closes: "18:00",
                        },
                      ],
                    }
                  : {}),
        availableService: service.problems.map((p) => ({
          "@type": "MedicalProcedure",
          name: p.title,
          url: `${pageUrl}/${p.slug}`,
        })),
        ...(doctor
          ? {
              medicalSpecialty: service.title,
              physician: {
                "@type": "Physician",
                "@id": `${BASE_URL}/doctor/${doctor.slug}#physician`,
                name: doctor.name,
                jobTitle: doctor.specialty,
                url: `${BASE_URL}/doctor/${doctor.slug}`,
              },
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
            item: `${BASE_URL}/#services-section`,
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
      <main
        className={`${sans.className} min-h-screen overflow-x-hidden bg-medical-blue text-foreground`}
      >
        <section className="mx-auto grid max-w-8xl items-start gap-10 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:p-0 lg:pt-6">
          {/* LEFT */}
          <div className="relative mb-6 mr-0 lg:mb-12 lg:mr-10">
            {/* Offset frame line - hidden on mobile to prevent clipping, visible on lg+ */}
            <div className="absolute inset-0 hidden lg:block translate-x-8 translate-y-9 border border-primary-dark/40" />

            <div className="relative bg-surface p-6 sm:p-8 lg:p-16 shadow-sm lg:shadow-none">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-text-muted">
                {service.subtitle}
              </p>

              <h1 className="mt-4 sm:mt-6 text-4xl sm:text-6xl font-extrabold uppercase leading-[1.05] sm:leading-[0.95] text-primary-dark lg:text-7xl">
                {service.slug === "orthopedics" ? (
                  <>
                    Orthopedic Hospital
                    <span
                      className={`${serif.className} block text-5xl sm:text-7xl font-semibold normal-case lg:text-8xl`}
                    >
                      in Saharanpur
                    </span>
                  </>
                ) : service.slug === "gynaecology" ? (
                  <>
                    Gynaecology & Maternity
                    <span
                      className={`${serif.className} block text-5xl sm:text-7xl font-semibold normal-case lg:text-8xl`}
                    >
                      Care in Saharanpur
                    </span>
                  </>
                ) : service.slug === "general-physician" ? (
                  <>
                    General Physician
                    <span
                      className={`${serif.className} block text-5xl sm:text-7xl font-semibold normal-case lg:text-8xl`}
                    >
                      Hospital in Saharanpur
                    </span>
                  </>
                ) : service.slug === "pediatrics" ? (
                  <>
                    Pediatrics & Child Care
                    <span
                      className={`${serif.className} block text-5xl sm:text-7xl font-semibold normal-case lg:text-8xl`}
                    >
                      in Saharanpur
                    </span>
                  </>
                ) : service.slug === "general-surgery" ? (
                  <>
                    General Surgery
                    <span
                      className={`${serif.className} block text-5xl sm:text-7xl font-semibold normal-case lg:text-8xl`}
                    >
                      in Saharanpur
                    </span>
                  </>
                ) : (
                  <>
                    ADVANCED
                    <span
                      className={`${serif.className} block text-5xl sm:text-7xl font-semibold normal-case lg:text-8xl`}
                    >
                      {service.title}
                    </span>
                    CARE
                  </>
                )}
              </h1>

              <p className="mt-6 sm:mt-10 max-w-md text-sm sm:text-base leading-6 sm:leading-7 text-text-muted">
                {service.description}
              </p>

              <div className="mt-8 sm:mt-12 flex flex-wrap items-center gap-4 sm:gap-0">
                <Link
                  href={"/book-appointment"}
                  className="bg-accent-red px-4 py-4 sm:py-5 text-sm sm:text-base font-semibold text-text-light transition hover:bg-accent-red/90 w-full sm:w-auto text-center"
                >
                  Book appointment
                </Link>

                <span className="hidden sm:inline-block h-px w-20 bg-primary-dark/40" />

                <span className="hidden sm:grid h-10 w-10 place-items-center rounded-full border border-primary-dark/40">
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>

              {/* Red dots */}
              <div
                className="absolute bottom-3 right-3 hidden h-36 w-48 sm:block"
                style={dots("#E11D48")}
              />
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-[839/750]">
            {/* L-shaped background panels - responsive adjustments */}
            <div className="absolute right-0 top-0 h-full w-[24%] bg-background hidden sm:block" />
            <div className="absolute bottom-0 right-0 h-[27%] w-[52%] bg-background hidden sm:block" />

            {/* Dot patterns */}
            <div
              className="absolute right-0 top-[17%] h-[20%] w-[20%] hidden sm:block"
              style={dots("#E11D48")}
            />

            <div
              className="absolute bottom-[2%] left-[26%] h-[19%] w-[17%] hidden sm:block"
              style={dots("#CBD5E1")}
            />

            {/* Photo */}
            <div className="relative h-full w-full sm:h-[73%] sm:w-[76%]">
              <Image
                src={
                  service.images[0] ||
                  "https://images.unsplash.com/photo-1624716472114-a7c5f18ac832"
                }
                alt={service.title}
                fill
                priority
                sizes="(min-width:1024px) 40vw, 90vw"
                className="object-cover rounded-lg sm:rounded-none"
              />
            </div>

            {/* Offer frame */}
            {service.discount && (
              <div className="absolute bottom-4 right-4 sm:bottom-[8%] sm:right-[13%] grid h-12 px-4 sm:h-[12%] sm:px-6 place-items-center border border-primary-dark/40 bg-surface shadow-md sm:shadow-none">
                <span className="text-xl sm:text-2xl font-extrabold text-accent-red lg:text-3xl whitespace-nowrap">
                  {service.discount}
                </span>
              </div>
            )}
          </div>
        </section>

        {/* DOCTOR SECTION DYNAMIC MAPPING */}

        {/* Hospital Sub-components */}
        <main className="min-h-screen bg-primary-dark">
          <HospitalIntroduction
            serviceTitle={service.title}
            serviceSlug={service.slug}
            subtitle={service.subtitle}
            description={service.description}
            hindiSummary={service.hindiSummary}
          />
          <DoctorSpecialist
            doctor={doctor}
            serviceTitle={service.title}
            serviceSlug={service.slug}
          />
          <ProblemsWeTreat
            problems={service.problems}
            serviceTitle={service.title}
            serviceSlug={service.slug}
          />

          {/* Peer Service Navigation Strip */}
          <section className="bg-primary-dark/95 border-t border-b border-white/10 py-10 px-5 sm:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold block mb-1">
                    CHARITABLE CLINICAL DEPARTMENTS
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white uppercase tracking-tight">
                    Explore Other Medical Specialties at SCHARI
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 max-w-md">
                  {service.slug === "orthopedics"
                    ? "Explore the hospital's other departments and contact each team to confirm its services and appointment details."
                    : service.slug === "gynaecology"
                      ? "Dr. Javeria Fatimah's gynaecology OPD is open daily from 11 AM to 6 PM. Contact the hospital to confirm appointment availability."
                    : "All departments feature ₹100 OPD consultations, 24/7 emergency admission, and Ayushman Bharat PM-JAY / cashless insurance support in Saharanpur."}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                {otherServices.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/services/${other.slug}`}
                    className="group p-4 bg-slate-900/70 border border-slate-800 rounded-lg hover:border-cyan-500/50 hover:bg-slate-900 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[10px] font-mono text-cyan-400 block mb-1">
                        OPD ₹100
                      </span>
                      <h4 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors uppercase">
                        {other.title}
                      </h4>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                        {other.subtitle}
                      </p>
                    </div>
                    <span className="mt-3 text-[11px] font-semibold text-accent-red group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                      Department Details &rarr;
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          <FrequesntlyAskedQuestion
            faqs={service.faqs}
            serviceTitle={service.title}
          />
        </main>
      </main>
    </>
  );
}
