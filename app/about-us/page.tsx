import type { Metadata } from 'next';
import AboutHospital from '@/components/(about)/AboutHospital';
import { SITE_URL } from '@/lib/site';

const SITE = SITE_URL.replace(/\/+$/, '');
const HOSPITAL_NAME = 'Saharanpur Charitable Hospital and Research Institute';
const GOOGLE_MAPS_LINK = 'https://share.google/UxFLqflDo4IQGqR4S';

export const metadata: Metadata = {
  title: 'About Saharanpur Charitable Hospital | Jail Chungi',
  description:
    'Run by Shivatmay Public Charitable Trust in Saharanpur. 24/7 emergency, ₹100 OPD, Ayushman Bharat PM-JAY & free meals for admitted patients.',
  keywords: [
    'About Saharanpur Charitable Hospital',
    'Saharanpur Charitable Hospital & Research Institute',
    'Dr Saamarthya Gupta hospital Saharanpur',
    'Saharanpur Charitable Hospital leadership',
    'Hospital founders Saharanpur',
    'Affordable healthcare hospital Saharanpur',
    'Ayushman Bharat hospital Saharanpur',
    'Ethical healthcare in Saharanpur',
  ],
  alternates: {
    canonical: `${SITE}/about-us`,
  },
  openGraph: {
    title: 'About Saharanpur Charitable Hospital | Jail Chungi',
    description:
      'Run by Shivatmay Public Charitable Trust in Saharanpur. 24/7 emergency, ₹100 OPD, Ayushman Bharat PM-JAY & free meals for admitted patients.',
    url: `${SITE}/about-us`,
    type: 'website',
    siteName: HOSPITAL_NAME,
    locale: 'en_IN',
    images: [
      {
        url: `${SITE}/hospital_assets/charitable_hospital_saharanpur.avif`,
        width: 1200,
        height: 630,
        alt: 'Saharanpur Charitable Hospital And Research Institute Building at Jail Chungi Saharanpur',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Saharanpur Charitable Hospital | Jail Chungi',
    description:
      'Run by Shivatmay Public Charitable Trust in Saharanpur. 24/7 emergency, ₹100 OPD, Ayushman Bharat PM-JAY & free meals for admitted patients.',
    images: [`${SITE}/hospital_assets/charitable_hospital_saharanpur.avif`],
  },
};

export default function AboutPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': `${SITE}/about-us#webpage`,
        url: `${SITE}/about-us`,
        name: 'About Saharanpur Charitable Hospital & Research Institute',
        description:
          'Institutional story, mission, leadership, specialist doctors, and multi-specialty healthcare services of Saharanpur Charitable Hospital and Research Institute.',
        isPartOf: {
          '@type': 'WebSite',
          '@id': `${SITE}/#website`,
          name: HOSPITAL_NAME,
          url: SITE,
        },
        mainEntity: {
          '@id': `${SITE}/#hospital`,
        },
      },
      {
        '@type': ['Hospital', 'MedicalOrganization', 'EmergencyService'],
        '@id': `${SITE}/#hospital`,
        name: HOSPITAL_NAME,
        alternateName: ['SCHARI', 'Saharanpur Charitable Hospital'],
        foundingDate: '2024',
        slogan: 'Care that treats you like family — where no patient is ever wronged.',
        url: SITE,
        logo: `${SITE}/saharanpur_charitable_logo.jpg`,
        image: [
          `${SITE}/hospital_assets/charitable_hospital_saharanpur.avif`,
          `${SITE}/hospital_assets/ahranpur_chraitable_hospital_ICU.webp`,
          `${SITE}/hospital_assets/nicu_room_saharanpur_charitable_hospital.jpg`,
        ],
        telephone: '+918928872030',
        email: 'saharanpurcharitablehospital@gmail.com',
        priceRange: '₹100',
        paymentAccepted: ['Cash', 'Cashless Health Insurance', 'Ayushman Bharat PM-JAY'],
        hasMap: GOOGLE_MAPS_LINK,
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 29.9651914,
          longitude: 77.5644512,
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh',
          addressLocality: 'Saharanpur',
          addressRegion: 'Uttar Pradesh',
          postalCode: '247001',
          addressCountry: 'IN',
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
              'Sunday',
            ],
            opens: '00:00',
            closes: '23:59',
          },
        ],
        founder: [
          {
            '@type': 'Person',
            name: 'Dr. Saamarthya Gupta',
            jobTitle: 'Founder & Orthopaedic Surgeon',
            url: `${SITE}/doctor/dr-saamarthya-gupta`,
          },
          {
            '@type': 'Person',
            name: 'Mrs. Nupur Gupta',
            jobTitle: 'Chief Operating Officer (COO)',
          },
        ],
        employee: [
          {
            '@type': 'Physician',
            name: 'Dr. Saamarthya Gupta',
            medicalSpecialty: 'https://schema.org/Orthopedic',
            url: `${SITE}/doctor/dr-saamarthya-gupta`,
          },
          {
            '@type': 'Physician',
            name: 'Dr. Himanshu Verma',
            medicalSpecialty: 'https://schema.org/Orthopedic',
            url: `${SITE}/doctor/dr-himanshu-verma`,
          },
          {
            '@type': 'Physician',
            name: 'Dr. Rajendran Pillai',
            medicalSpecialty: 'https://schema.org/GeneralPractice',
            url: `${SITE}/doctor/dr-rajendran-pillai`,
          },
          {
            '@type': 'Physician',
            name: 'Dr. Ratnakar',
            medicalSpecialty: 'https://schema.org/Surgical',
            url: `${SITE}/doctor/dr-ratnakar`,
          },
          {
            '@type': 'Physician',
            name: 'Dr. Javeria Fatimah',
            medicalSpecialty: 'https://schema.org/Gynecologic',
            url: `${SITE}/doctor/dr-javeria-fatimah`,
          },
          {
            '@type': 'Physician',
            name: 'Dr. Surekha Meena',
            medicalSpecialty: 'https://schema.org/Pediatric',
            url: `${SITE}/doctor/dr-surekha-meena`,
          },
        ],
        areaServed: [
          'Saharanpur',
          'Beri Bagh',
          'Jail Chungi',
          'Numaish Camp',
          'Behat',
          'Chhutmalpur',
          'Gagalheri',
          'Deoband',
          'Nakur',
          'Gangoh',
          'Roorkee',
          'Haridwar',
          'Rishikesh',
          'Shamli',
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'About Us',
            item: `${SITE}/about-us`,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Why do families in Saharanpur choose Saharanpur Charitable Hospital for multi-speciality care?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Saharanpur Charitable Hospital and Research Institute provides five clinical departments, operating theatres, 24/7 ICU and NICU care, and in-house diagnostics at Jail Chungi, Dehradun Road. Families can consult experienced specialists locally without out-of-town travel stress.',
            },
          },
          {
            '@type': 'Question',
            name: 'What are the OPD consultation fees at Saharanpur Charitable Hospital?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'First-time OPD consultation is ₹100, and a follow-up OPD consultation is ₹50 if the patient returns within 7 days of the first visit.',
            },
          },
          {
            '@type': 'Question',
            name: 'Is cashless treatment available under Ayushman Bharat PM-JAY and health insurance?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. We are empanelled under Ayushman Bharat PM-JAY for eligible beneficiaries (bring your Ayushman card and a photo identity document) and with major health insurance companies and third-party administrators for cashless treatment, subject to your policy terms. Please inform the admission desk before admission.',
            },
          },
          {
            '@type': 'Question',
            name: 'Are meals provided for admitted patients?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Every admitted patient receives three meals a day, at no charge. This applies to all our patients, regardless of what they are being treated for or how they are paying. Please tell the ward sister if a particular diet has been advised.',
            },
          },
          {
            '@type': 'Question',
            name: 'Are pathology, X-ray, ECG, and ultrasound available in-house?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Pathology, X-ray, ECG, and ultrasound are available in-house. Most reports are issued the same day.',
            },
          },
          {
            '@type': 'Question',
            name: 'Does the hospital provide 24/7 emergency, ICU, and surgical services?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Hospital, emergency, ICU, NICU, surgical, and ambulance services operate 24 hours a day, 7 days a week. OPD consultations run Monday to Saturday and are closed on Sunday.',
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <AboutHospital />
    </>
  );
}
