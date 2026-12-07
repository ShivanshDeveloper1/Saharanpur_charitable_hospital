import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { doctorsData } from "@/data/doctors";
import DoctorProfileClient from "@/components/(doctors)/DoctorDisclaimer";
import DoctorFaq from "@/components/(doctors)/DoctorFaq";
import { SITE_URL } from "@/lib/site";

const HOSPITAL = "Saharanpur Charitable Hospital and Research Institute";

const DOCTOR_ROLES: Record<string, string> = {
  "dr-saamarthya-gupta": "Orthopedic Surgeon",
  "dr-rajendran-pillai": "Senior General Physician",
  "dr-ratnakar": "Surgeon",
  "dr-javeria-fatimah": "Gynecologist",
  "dr-surekha-meena": "Pediatrician",
  "dr-himanshu-verma": "Orthopedist",
};

const DOCTOR_META_DESCRIPTIONS: Record<string, string> = {
  "dr-saamarthya-gupta": "Consult Dr. Saamarthya Gupta, orthopedic surgeon in Saharanpur. MBBS, MS, FIJR, Gold Medallist; 10+ years of surgical experience. View OPD hours.",
  "dr-rajendran-pillai": "Consult Dr. Rajendran Pillai (MBBS, MD General Medicine), senior general physician in Saharanpur with 40+ years experience. Morning OPD 11 AM–2 PM at SCHARI; ₹100 fee, ₹50 follow-up within 7 days.",
  "dr-ratnakar": "Consult Dr. Ratnakar (MBBS, MS General Surgery) in Saharanpur for laparoscopic gallbladder, hernia, appendicitis & piles care. 10+ years experience; ₹100 OPD.",
  "dr-javeria-fatimah": "Consult Dr. Javeria Fatimah (MBBS, DGO), gynecologist and obstetrician in Saharanpur. She has 8+ years of experience. Daily OPD: 11 AM–6 PM; ₹100 first visit, ₹50 follow-up within one year.",
  "dr-surekha-meena": "Consult Dr. Surekha Meena (MBBS, DCH, DNB Paediatrics) in Saharanpur with 10+ years experience in newborn care, IAP vaccination & child health. ₹100 OPD.",
  "dr-himanshu-verma": "Consult Dr. Himanshu Verma (MBBS, MS Orthopaedics) in Saharanpur for trauma, joint replacement & arthroscopy. Evening OPD 5–7 PM at SCHARI; ₹100 fee.",
};

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return doctorsData.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const doctor = doctorsData.find((d) => d.slug === slug);
  if (!doctor) {
    return {
      title: `Doctor Not Found | ${HOSPITAL}`,
      robots: { index: false },
    };
  }

  const cleanName = doctor.name.replace(/^Dr\.\s*/i, "");
  const title =
    doctor.slug === "dr-rajendran-pillai"
      ? `Dr. ${cleanName} | Senior General Physician Saharanpur`
      : doctor.slug === "dr-saamarthya-gupta"
        ? `Dr. ${cleanName} | Orthopedic Surgeon Saharanpur`
        : doctor.slug === "dr-ratnakar"
          ? `Dr. ${cleanName} | General & Laparoscopic Surgeon Saharanpur`
          : `Dr. ${cleanName} | ${DOCTOR_ROLES[doctor.slug] || doctor.specialty} in Saharanpur | SCHARI`;
  const description =
    DOCTOR_META_DESCRIPTIONS[doctor.slug] ||
    `Consult ${doctor.name}, ${doctor.specialty} specialist in Saharanpur. View qualifications, clinical expertise, OPD availability, and appointment options.`;
  const url = `${SITE_URL}/doctor/${doctor.slug}`;
  const ogImage = doctor.image.startsWith("http")
    ? doctor.image
    : `${SITE_URL}${doctor.image.startsWith("/") ? "" : "/"}${doctor.image}`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "profile",
      siteName: HOSPITAL,
      images: [
        {
          url: ogImage,
          width: 800,
          height: 800,
          alt: doctor.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

function parseTimeTo24Hour(timeStr?: string): string {
  if (!timeStr) return "09:00";
  const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return timeStr.trim();
  let hours = parseInt(match[1], 10);
  const minutes = match[2];
  const period = match[3].toUpperCase();
  if (period === "PM" && hours < 12) hours += 12;
  if (period === "AM" && hours === 12) hours = 0;
  return `${hours.toString().padStart(2, "0")}:${minutes}`;
}

const SPECIALTY_SCHEMA_MAP: Record<string, string> = {
  "dr-saamarthya-gupta": "https://schema.org/Orthopedic",
  "dr-rajendran-pillai": "https://schema.org/GeneralPractice",
  "dr-ratnakar": "https://schema.org/Surgical",
  "dr-javeria-fatimah": "https://schema.org/Gynecologic",
  "dr-surekha-meena": "https://schema.org/Pediatric",
  "dr-himanshu-verma": "https://schema.org/Orthopedic",
};

const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default async function DoctorProfilePage({ params }: Props) {
  const { slug } = await params;
  const doctor = doctorsData.find((d) => d.slug === slug);
  if (!doctor) notFound();

  const canonicalUrl = `${SITE_URL}/doctor/${doctor.slug}`;
  const ogImage = doctor.image.startsWith("http")
    ? doctor.image
    : `${SITE_URL}${doctor.image.startsWith("/") ? "" : "/"}${doctor.image}`;

  const opdDays =
    doctor.slug === "dr-javeria-fatimah"
      ? [...WEEKDAYS, "Sunday"]
      : doctor.slug !== "dr-saamarthya-gupta"
        ? WEEKDAYS
        : undefined;

  const openingHours: Record<string, string | string[]>[] = [];
  if (doctor.opdTimings?.morning) {
    const parts = doctor.opdTimings.morning.split("-");
    if (parts.length === 2) {
      const hours: Record<string, string | string[]> = {
        "@type": "OpeningHoursSpecification",
        opens: parseTimeTo24Hour(parts[0]),
        closes: parseTimeTo24Hour(parts[1]),
      };
      if (opdDays) hours.dayOfWeek = opdDays;
      openingHours.push(hours);
    }
  }
  if (doctor.opdTimings?.evening) {
    const parts = doctor.opdTimings.evening.split("-");
    if (parts.length === 2) {
      const hours: Record<string, string | string[]> = {
        "@type": "OpeningHoursSpecification",
        opens: parseTimeTo24Hour(parts[0]),
        closes: parseTimeTo24Hour(parts[1]),
      };
      if (opdDays) hours.dayOfWeek = opdDays;
      openingHours.push(hours);
    }
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Physician",
        "@id": `${canonicalUrl}#physician`,
        name: doctor.name,
        url: canonicalUrl,
        image: ogImage,
        medicalSpecialty: SPECIALTY_SCHEMA_MAP[doctor.slug] || doctor.specialty,
        description: doctor.about,
        ...(doctor.registrationNumber
          ? {
              identifier: {
                "@type": "PropertyValue",
                propertyID: "Medical registration number",
                value: doctor.registrationNumber,
              },
            }
          : {}),
        telephone: "+918928872030",
        priceRange:
          doctor.slug === "dr-saamarthya-gupta" ||
          doctor.slug === "dr-javeria-fatimah" ||
          doctor.slug === "dr-rajendran-pillai"
            ? "₹50–₹100"
            : doctor.consultationFee || "₹100",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh",
          addressLocality: "Saharanpur",
          addressRegion: "Uttar Pradesh",
          postalCode: "247001",
          addressCountry: "IN",
        },
          worksFor: {
          "@type": "Hospital",
          "@id": `${SITE_URL}/#hospital`,
          name: HOSPITAL,
          url: SITE_URL,
          telephone: "+918928872030",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh",
            addressLocality: "Saharanpur",
            addressRegion: "Uttar Pradesh",
            postalCode: "247001",
            addressCountry: "IN",
          },
        },
        areaServed: [
          "Saharanpur",
          "Deoband",
          "Nakur",
          "Gangoh",
          "Roorkee",
          "Behat",
        ],
        ...(openingHours.length > 0 ? { openingHoursSpecification: openingHours } : {}),
        knowsAbout: [
          ...(doctor.conditionsTreated || []),
          ...(doctor.proceduresOffered || []),
        ],
        availableService: {
          "@type": "MedicalBusiness",
          name: doctor.departmentName,
          url: `${SITE_URL}/services/${doctor.departmentSlug}`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Doctors",
            item: `${SITE_URL}/#doctors-section`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: doctor.name,
            item: canonicalUrl,
          },
        ],
      },
      ...(doctor.faqs && doctor.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: doctor.faqs.map((faq) => ({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <DoctorProfileClient doctor={doctor} />
      <DoctorFaq doctor={doctor} />
    </>
  );
}
