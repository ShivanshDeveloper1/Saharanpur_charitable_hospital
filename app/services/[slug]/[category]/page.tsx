import React from 'react';
import type { Metadata } from 'next';
import { servicesData, getServiceBySlug } from '@/data/servicesData';
import { getDoctorBySlug } from '@/data/doctors';
import { notFound } from 'next/navigation';
import SpecialtyPage from '@/components/(services)/EevrySubService';
import { SITE_URL } from '@/lib/site';

const BASE_URL = SITE_URL.replace(/\/+$/, "");

interface PageProps {
  params: Promise<{ slug: string; category: string }>;
}

const ORTHOPEDIC_CONDITION_TITLES: Record<string, string> = {
  "knee-pain-arthritis": "Knee Pain Treatment in Saharanpur | SCHARI",
  "ligament-tears": "ACL & PCL Tear Treatment in Saharanpur | SCHARI",
  "sports-injury-arthritis-saharanpur": "Sports Injury Treatment in Saharanpur | SCHARI",
  "chronic-back-pain": "Back Pain Treatment in Saharanpur | SCHARI",
  "hip-shoulder-pain": "Hip & Shoulder Pain Treatment in Saharanpur | SCHARI",
};

const GENERAL_PHYSICIAN_CONDITION_TITLES: Record<string, string> = {
  "diabetes-blood-pressure": "Diabetes & BP Care in Saharanpur | SCHARI",
  "fever-infections": "Fever & Dengue Care in Saharanpur | SCHARI",
  "routine-health-checkups": "Routine Health Checkup in Saharanpur | SCHARI",
  "thyroid-cholesterol": "Thyroid & Cholesterol Care in Saharanpur | SCHARI",
};

const GYNECOLOGY_CONDITION_TITLES: Record<string, string> = {
  "high-risk-pregnancy": "High-Risk Pregnancy Care in Saharanpur | SCHARI",
  "pcos-pcod": "PCOS & PCOD Treatment in Saharanpur | SCHARI",
  "fibroids-ovarian-cysts": "Fibroids & Ovarian Cysts Care in Saharanpur | SCHARI",
  "pregnancy-care": "Pregnancy & Antenatal Care in Saharanpur | SCHARI",
};

const PEDIATRICS_CONDITION_TITLES: Record<string, string> = {
  "vaccination-schedules": "Child Vaccination in Saharanpur | SCHARI",
  "asthma-allergies": "Child Asthma & Allergy Care in Saharanpur | SCHARI",
  "newborn-health": "Newborn Baby Care in Saharanpur | SCHARI",
  "growth-monitoring": "Child Growth Monitoring in Saharanpur | SCHARI",
};

const GENERAL_SURGERY_CONDITION_TITLES: Record<string, string> = {
  "hernia-gallstones": "Hernia & Gallstone Surgery in Saharanpur | SCHARI",
  "piles-fissures": "Piles & Fissure Treatment in Saharanpur | SCHARI",
  "appendicitis": "Appendicitis Surgery in Saharanpur | SCHARI",
  "gallbladder-surgery": "Gallbladder Stone Surgery in Saharanpur | SCHARI",
};

function getConditionTitle(serviceSlug: string, problemSlug: string, problemTitle: string) {
  if (serviceSlug === "orthopedics") {
    return ORTHOPEDIC_CONDITION_TITLES[problemSlug] ??
      `${problemTitle} Treatment in Saharanpur | SCHARI`;
  }
  if (serviceSlug === "general-physician") {
    return GENERAL_PHYSICIAN_CONDITION_TITLES[problemSlug] ??
      `${problemTitle} Care in Saharanpur | SCHARI`;
  }
  if (serviceSlug === "gynaecology") {
    return GYNECOLOGY_CONDITION_TITLES[problemSlug] ??
      `${problemTitle} in Saharanpur | SCHARI`;
  }
  if (serviceSlug === "pediatrics") {
    return PEDIATRICS_CONDITION_TITLES[problemSlug] ??
      `${problemTitle} in Saharanpur | SCHARI`;
  }
  if (serviceSlug === "general-surgery") {
    return GENERAL_SURGERY_CONDITION_TITLES[problemSlug] ??
      `${problemTitle} in Saharanpur | SCHARI`;
  }
  return `${problemTitle} Treatment in Saharanpur | SCHARI Hospital`;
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

  const service = getServiceBySlug(slug) || servicesData.find((s) => s.slug === slug);
  const problem = service?.problems.find((p) => p.slug === category);

  if (!service || !problem) {
    return { title: "Page Not Found | SCHARI Hospital" };
  }

  const url = `${BASE_URL}/services/${service.slug}/${problem.slug}`;
  const title = getConditionTitle(service.slug, problem.slug, problem.title);
  const description =
    problem.metaDescription ||
    problem.description ||
    (service.slug === "orthopedics"
      ? `Information about ${problem.title.toLowerCase()} and orthopedic assessment at Saharanpur Charitable Hospital.`
      : `Consultation and care for ${problem.title} at Saharanpur Charitable Hospital, Saharanpur. ₹100 OPD.`);

  const rawImage = problem.img || service.images?.[0] || "/hospital_assets/charitable_hospital_saharanpur.avif";
  const absoluteImage = rawImage.startsWith("http")
    ? rawImage
    : `${BASE_URL}${rawImage.startsWith("/") ? "" : "/"}${rawImage}`;

  const keywords = Array.from(
    new Set([
      ...(problem.keywords ?? []),
      ...(service.slug === "orthopedics"
        ? []
        : [
            `${problem.title.toLowerCase()} saharanpur`,
            `${problem.title.toLowerCase()} treatment saharanpur`,
            `${problem.title.toLowerCase()} hospital saharanpur`,
          ]),
    ])
  );

  return {
    title,
    description,
    ...(keywords.length ? { keywords } : {}),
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

  const doctor = service.doctorSlug ? getDoctorBySlug(service.doctorSlug) : undefined;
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
          name: "Saharanpur Charitable Hospital and Research Institute",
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
            name: "Saharanpur Charitable Hospital and Research Institute",
            telephone: "+918928872030",
            priceRange: "₹50 - ₹100",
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
        ...(doctor
          ? {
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SpecialtyPage
        service={serviceData}
        problem={problem}
      />
    </>
  );
}
