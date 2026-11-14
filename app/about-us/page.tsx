import type { Metadata } from 'next';
import AboutHospital from '@/components/(about)/AboutHospital';

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.schari.in').replace(/\/+$/, '');
const HOSPITAL_NAME = 'Saharanpur Charitable Hospital and Research Institute';
const GOOGLE_MAPS_LINK = 'https://share.google/UxFLqflDo4IQGqR4S';

export const metadata: Metadata = {
  title: 'About Saharanpur Charitable Hospital | Multi-Specialty Hospital in Saharanpur',
  description:
    'Learn about Saharanpur Charitable Hospital & Research Institute (SCHARI) at Jail Chungi, Dehradun Road, Saharanpur. Trusted 24/7 multi-specialty hospital with ICU, NICU, 95% joint replacement success, and ₹100 OPD.',
  keywords: [
    'Saharanpur Charitable Hospital',
    'Saharanpur Charitable Hospital & Research Institute',
    'About Saharanpur Charitable Hospital',
    'Multi-specialty hospital in Saharanpur',
    'Healthcare services in Saharanpur',
    'Trusted hospital in Saharanpur',
    'Hospital in Jail Chungi Saharanpur',
    'Best orthopedic and joint replacement hospital Saharanpur',
    '24/7 ICU and emergency hospital Saharanpur',
  ],
  alternates: {
    canonical: `${SITE}/about-us`,
  },
  openGraph: {
    title: 'About Saharanpur Charitable Hospital & Research Institute | SCHARI',
    description:
      'Discover why families across Saharanpur trust SCHARI at Jail Chungi, Dehradun Road for 24/7 emergency & ICU care, joint replacement, maternity, pediatrics, and honest fixed pricing.',
    url: `${SITE}/about-us`,
    type: 'website',
    siteName: HOSPITAL_NAME,
    locale: 'en_IN',
    images: [
      {
        url: `${SITE}/hospital_assets/charitable_hospital_saharanpur.avif`,
        width: 1200,
        height: 630,
        alt: 'Saharanpur Charitable Hospital and Research Institute Building at Jail Chungi Saharanpur',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Saharanpur Charitable Hospital | Multi-Specialty Hospital in Saharanpur',
    description:
      'Trusted 24/7 multi-specialty hospital at Jail Chungi, Dehradun Road, Saharanpur. Senior specialists, 24/7 ICU & NICU, and fixed ₹100 OPD fee.',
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
            jobTitle: 'Founder & Chief Orthopedic Surgeon',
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
            url: `${SITE}/doctor/dr-jaaveria-fatimah`,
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
            name: 'Why should families in Saharanpur choose Saharanpur Charitable Hospital instead of traveling to Dehradun or AIIMS?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Saharanpur Charitable Hospital & Research Institute provides tertiary-level multi-specialty services right at Jail Chungi, Dehradun Road—led by a Gold Medallist orthopedic surgeon, a physician with 40+ years of experience, and 24/7 ICU/NICU support—saving families travel stress, critical emergency time, and heavy out-of-town expenses.',
            },
          },
          {
            '@type': 'Question',
            name: 'What are the OPD consultation fees at Saharanpur Charitable Hospital?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'To keep specialist healthcare accessible to every household in Saharanpur, our first-time OPD consultation fee is ₹100, and a repeat follow-up OPD consultation is ₹50.',
            },
          },
          {
            '@type': 'Question',
            name: 'Does the hospital provide 24/7 emergency, ICU, and ambulance services?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Our emergency casualty unit, Intensive Care Unit (ICU), Neonatal ICU (NICU), trauma operation theater, in-house diagnostic lab, pharmacy, and ambulance services operate 24 hours a day, 7 days a week.',
            },
          },
          {
            '@type': 'Question',
            name: 'Which payment modes and health insurance options are accepted?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'We maintain fixed, transparent pricing and cater to cash patients, private cashless mediclaim insurance holders, and Ayushman Bharat (PM-JAY) beneficiaries.',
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
