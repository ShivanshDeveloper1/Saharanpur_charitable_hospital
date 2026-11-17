import type { Metadata } from 'next';
import Hero from '@/components/(Homepage)/Hero';
import PatientStories from '../components/(Homepage)/PatientStories';
import ServicesGrid from '@/components/(Homepage)/ServicesGrid';
import DoctorsSection from '@/components/(Homepage)/DoctorsSection';
import ValueWeProvide from '@/components/(Homepage)/ValueWeProvide';
import TreatmentResults from '@/components/(Homepage)/TreatmentResult';
import BookingSection from '@/components/(Homepage)/BookAppointment';
import PatientTestimonials from '@/components/(Homepage)/Reviews';

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.schari.in').replace(/\/+$/, '');
const HOSPITAL_NAME = 'Saharanpur Charitable Hospital and Research Institute';
const GOOGLE_MAPS_LINK = 'https://share.google/UxFLqflDo4IQGqR4S';

export const metadata: Metadata = {
  title: 'Saharanpur Charitable Hospital | 24/7 Multi-Specialty Hospital in Saharanpur',
  description:
    'Saharanpur Charitable Hospital (SCHARI) is a leading 24/7 multi-specialty hospital at Jail Chungi, Dehradun Road, Saharanpur. Affordable expert care in Orthopedics, Gynecology, Pediatrics, Medicine & Surgery.',
  keywords: [
    'Saharanpur Charitable Hospital',
    'Multi-specialty hospital in Saharanpur',
    'Best hospital in Saharanpur',
    '24/7 hospital in Saharanpur',
    'Charitable hospital in Saharanpur',
    'SCHARI Saharanpur',
    'Hospital in Jail Chungi Saharanpur',
    'Top hospital in Saharanpur',
  ],
  alternates: {
    canonical: SITE,
  },
  openGraph: {
    title: 'Saharanpur Charitable Hospital | 24/7 Multi-Specialty Healthcare',
    description:
      '24/7 Multi-specialty hospital at Jail Chungi, Dehradun Road, Saharanpur. Senior specialists in Orthopedics, Gynecology, Pediatrics, Medicine & Surgery.',
    url: SITE,
    type: 'website',
    siteName: HOSPITAL_NAME,
    locale: 'en_IN',
    images: [
      {
        url: `${SITE}/hospital_assets/charitable_hospital_saharanpur.avif`,
        width: 1200,
        height: 630,
        alt: 'Saharanpur Charitable Hospital and Research Institute Building',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Saharanpur Charitable Hospital | 24/7 Multi-Specialty Healthcare',
    description:
      '24/7 Multi-specialty hospital at Jail Chungi, Dehradun Road, Saharanpur. ₹100 OPD consultation.',
    images: [`${SITE}/hospital_assets/charitable_hospital_saharanpur.avif`],
  },
};

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE}/#website`,
        url: SITE,
        name: HOSPITAL_NAME,
        alternateName: ['SCHARI', 'Saharanpur Charitable Hospital'],
        publisher: {
          '@id': `${SITE}/#hospital`,
        },
      },
      {
        '@type': ['Hospital', 'EmergencyService'],
        '@id': `${SITE}/#hospital`,
        name: HOSPITAL_NAME,
        alternateName: ['SCHARI', 'Saharanpur Charitable Hospital'],
        url: SITE,
        logo: `${SITE}/saharanpur_charitable_logo.jpg`,
        image: `${SITE}/hospital_assets/charitable_hospital_saharanpur.avif`,
        telephone: '+918928872030',
        email: 'saharanpurcharitablehospital@gmail.com',
        priceRange: '₹100',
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
        department: [
          {
            '@type': 'MedicalSpecialty',
            name: 'Orthopedics & Joint Replacement',
            url: `${SITE}/services/orthopedics`,
          },
          {
            '@type': 'MedicalSpecialty',
            name: 'Gynecology & Obstetrics',
            url: `${SITE}/services/gynecology`,
          },
          {
            '@type': 'MedicalSpecialty',
            name: 'Pediatrics & Child Care',
            url: `${SITE}/services/pediatrics`,
          },
          {
            '@type': 'MedicalSpecialty',
            name: 'General Medicine',
            url: `${SITE}/services/general-physician`,
          },
          {
            '@type': 'MedicalSpecialty',
            name: 'General & Laparoscopic Surgery',
            url: `${SITE}/services/general-surgery`,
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
      <Hero />
      <PatientStories />
      <ServicesGrid />
      <TreatmentResults />
      <PatientTestimonials />
      <ValueWeProvide />
      <DoctorsSection />
      {/* <ContactSection /> */}
      <BookingSection />
    </>
  );
}
