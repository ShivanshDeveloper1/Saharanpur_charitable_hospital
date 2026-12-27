import React from 'react';
import type { Metadata } from 'next';
import { servicesData, getServiceBySlug } from '@/data/servicesData';
import { getDoctorBySlug, type Doctor } from '@/data/doctors';
import { proceduresData } from '@/data/procedure';
import { notFound, permanentRedirect } from 'next/navigation';
import SpecialtyPage, {
  type RelatedProcedureLink,
} from '@/components/(services)/EevrySubService';
import { SITE_URL } from '@/lib/site';

const BASE_URL = SITE_URL.replace(/\/+$/, "");
const GBP_URL = "https://share.google/UxFLqflDo4IQGqR4S";

interface PageProps {
  params: Promise<{ slug: string; category: string }>;
}

const ORTHOPAEDIC_CONDITION_TITLES: Record<string, string> = {
  "knee-pain-arthritis": "Knee Pain & Osteoarthritis Treatment in Saharanpur",
  "ligament-tears": "ACL, PCL Tears & Sports Injury Treatment in Saharanpur",
  "fractures-trauma": "Fracture & Orthopaedic Trauma Care in Saharanpur",
  "chronic-back-pain": "Back Pain & Sciatica Treatment in Saharanpur",
  "hip-shoulder-pain": "Hip & Shoulder Pain Treatment in Saharanpur",
};

const GENERAL_PHYSICIAN_CONDITION_TITLES: Record<string, string> = {
  "diabetes-blood-pressure": "Diabetes & Blood Pressure Care in Saharanpur",
  "fever-infections": "Fever, Dengue & Typhoid Treatment in Saharanpur",
  "routine-health-checkups": "Routine Health Checkup & Blood Tests in Saharanpur",
  "thyroid-cholesterol": "Thyroid & Cholesterol Treatment in Saharanpur",
  "respiratory-older-adult-care": "Respiratory & Older Adult Care in Saharanpur",
};

const GYNECOLOGY_CONDITION_TITLES: Record<string, string> = {
  "high-risk-pregnancy": "Antenatal & High-Risk Pregnancy Care in Saharanpur",
  "pcos-pcod": "PCOS & PCOD Treatment in Saharanpur",
  "fibroids-ovarian-cysts": "Uterine Fibroids & Ovarian Cysts Care in Saharanpur",
  "menstrual-menopausal-health": "Menstrual & Menopausal Health Care in Saharanpur",
};

const Paediatrics_CONDITION_TITLES: Record<string, string> = {
  "vaccination-schedules": "Child Immunisation & Vaccination in Saharanpur",
  "asthma-allergies": "Childhood Asthma & Allergy Treatment in Saharanpur",
  "newborn-health": "Newborn Baby Care & Jaundice Care in Saharanpur",
  "growth-monitoring": "Child Growth & Development Monitoring in Saharanpur",
  "fevers-diarrhoea": "Childhood Fevers & Diarrhoea Care in Saharanpur",
};

const GENERAL_SURGERY_CONDITION_TITLES: Record<string, string> = {
  "hernia-gallstones": "Hernia & Gallstone Surgery in Saharanpur",
  "piles-fissures": "Piles, Fissure & Fistula Treatment in Saharanpur",
  "appendicitis": "Appendicitis & Laparoscopic Surgery in Saharanpur",
  "surgical-emergencies-abdominal-pain": "Surgical Emergencies & Abdominal Pain in Saharanpur",
};

function getConditionTitle(serviceSlug: string, problemSlug: string, problemTitle: string) {
  if (serviceSlug === "orthopaedics") {
    return ORTHOPAEDIC_CONDITION_TITLES[problemSlug] ??
      `${problemTitle} Treatment in Saharanpur`;
  }
  if (serviceSlug === "general-physician") {
    return GENERAL_PHYSICIAN_CONDITION_TITLES[problemSlug] ??
      `${problemTitle} Care in Saharanpur`;
  }
  if (serviceSlug === "gynaecology") {
    return GYNECOLOGY_CONDITION_TITLES[problemSlug] ??
      `${problemTitle} Care in Saharanpur`;
  }
  if (serviceSlug === "paediatrics") {
    return Paediatrics_CONDITION_TITLES[problemSlug] ??
      `${problemTitle} Care in Saharanpur`;
  }
  if (serviceSlug === "general-surgery") {
    return GENERAL_SURGERY_CONDITION_TITLES[problemSlug] ??
      `${problemTitle} Surgery in Saharanpur`;
  }
  return `${problemTitle} Treatment in Saharanpur`;
}

export async function generateStaticParams() {
  return servicesData.flatMap((service) =>
    service.problems.map((problem) => ({
      slug: service.slug,
      category: problem.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug, category } = await params;

  if (slug !== slug.toLowerCase() || category !== category.toLowerCase()) {
    const lowerSlug = slug.toLowerCase();
    const lowerCategory = category.toLowerCase();
    const lowerService = getServiceBySlug(lowerSlug);
    if (lowerService?.problems.some((p) => p.slug === lowerCategory)) {
      permanentRedirect(`/services/${lowerSlug}/${lowerCategory}`);
    }
  }

  const service = getServiceBySlug(slug) || servicesData.find((s) => s.slug === slug);
  const problem = service?.problems.find((p) => p.slug === category);

  if (!service || !problem) {
    return { title: "Page Not Found | Saharanpur Charitable Hospital" };
  }

  const url = `${BASE_URL}/services/${service.slug}/${problem.slug}`;
  const title = getConditionTitle(service.slug, problem.slug, problem.title);
  const description =
    problem.metaDescription ||
    problem.description ||
    (service.slug === "orthopaedics"
      ? `Information about ${problem.title.toLowerCase()} and orthopaedic assessment at Saharanpur Charitable Hospital.`
      : `Consultation and care for ${problem.title} at Saharanpur Charitable Hospital, Saharanpur. ₹100 OPD.`);

  const rawImage = problem.img || service.images?.[0] || "/hospital_assets/charitable_hospital_saharanpur.avif";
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
      type: "article",
      images: [
        {
          url: absoluteImage,
          width: 1200,
          height: 630,
          alt: `${problem.title} Care at Saharanpur Charitable Hospital`,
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

export default async function ServiceCategoryPage({ params }: PageProps) {
  const { slug, category } = await params;

  if (slug !== slug.toLowerCase() || category !== category.toLowerCase()) {
    const lowerSlug = slug.toLowerCase();
    const lowerCategory = category.toLowerCase();
    const lowerService = getServiceBySlug(lowerSlug);
    if (lowerService?.problems.some((p) => p.slug === lowerCategory)) {
      permanentRedirect(`/services/${lowerSlug}/${lowerCategory}`);
    }
  }

  // Find the matching service
  const service = getServiceBySlug(slug) || servicesData.find((s) => s.slug === slug);
  if (!service) {
    notFound();
  }

  // Find the matching problem/category
  const problem = service.problems.find(
    (p) => p.slug === category
  );

  if (!problem) {
    notFound();
  }

  const doctors: Doctor[] = service.doctorSlugs
    .map((docSlug) => getDoctorBySlug(docSlug))
    .filter((d): d is Doctor => Boolean(d));

  const relatedProcedures: RelatedProcedureLink[] = (
    problem.relatedProcedureSlugs ?? []
  )
    .map((procSlug) => proceduresData.find((p) => p.slug === procSlug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .map((p) => ({
      slug: p.slug,
      title: p.originalName || p.heading,
      shortDescription: p.shortDescription,
    }));

  const effectiveFaqs = problem.faqs?.length ? problem.faqs : (service.faqs ?? []);
  const pageUrl = `${BASE_URL}/services/${service.slug}/${problem.slug}`;
  const rawImage = problem.img || service.images?.[0] || "/hospital_assets/charitable_hospital_saharanpur.avif";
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
        name: getConditionTitle(service.slug, problem.slug, problem.title),
        description: problem.metaDescription || problem.description,
        isPartOf: {
          "@type": "WebSite",
          "@id": `${BASE_URL}/#website`,
          name: "Saharanpur Charitable Hospital And Research Institute",
          url: BASE_URL,
        },
        about: {
          "@id": `${pageUrl}#condition`,
        },
      },
      {
        "@type": "MedicalCondition",
        "@id": `${pageUrl}#condition`,
        name: problem.title,
        description: problem.description,
        possibleTreatment: {
          "@type": "MedicalTherapy",
          name: `${problem.title} Clinical Consultation & Care Pathway`,
          provider: {
            "@type": ["Hospital", "MedicalClinic"],
            "@id": `${BASE_URL}/#hospital`,
            name: "Saharanpur Charitable Hospital And Research Institute",
            telephone: "+918928872030",
            priceRange: "₹50 - ₹100",
            hasMap: GBP_URL,
            image: absoluteImage,
            address: {
              "@type": "PostalAddress",
              streetAddress: "Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh",
              addressLocality: "Saharanpur",
              addressRegion: "Uttar Pradesh",
              postalCode: "247001",
              addressCountry: "IN",
            },
          },
        },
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
            item: `${BASE_URL}/services/${service.slug}`,
          },
          {
            "@type": "ListItem",
            position: 4,
            name: problem.title,
            item: pageUrl,
          },
        ],
      },
      ...(effectiveFaqs.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: effectiveFaqs.map((faq) => ({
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

  const { icon, ...serviceData } = service;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <SpecialtyPage
        service={serviceData}
        problem={problem}
        doctors={doctors}
        relatedProcedures={relatedProcedures}
      />
    </>
  );
}
