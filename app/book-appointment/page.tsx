import type { Metadata } from 'next';
import AppointmentBookingClient from '@/components/(booking)/AppointmentBookingClient';

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.schari.in').replace(/\/+$/, '');
const HOSPITAL_NAME = 'Saharanpur Charitable Hospital and Research Institute';
const GOOGLE_MAPS_LINK = 'https://share.google/UxFLqflDo4IQGqR4S';
const PHONE = '+91 89288 72030';
const EMAIL = 'saharanpurcharitablehospital@gmail.com';

export const metadata: Metadata = {
  title: 'Online Doctor & Hospital Appointment Booking in Saharanpur | SCHARI',
  description:
    'Book an OPD doctor appointment online in Saharanpur at SCHARI (Jail Chungi, Dehradun Road). Choose 2-hour OPD slots across Orthopedics, General Medicine, Gynaecology, Pediatrics & General Surgery. ₹100 first visit, ₹50 follow-up within 7 days.',
  keywords: [
    'online doctor appointment booking Saharanpur',
    'hospital appointment booking in Saharanpur',
    'book doctor appointment online Saharanpur',
    'OPD appointment booking Saharanpur Uttar Pradesh',
    'online OPD slot booking Saharanpur Charitable Hospital',
    'orthopedic gynaecology pediatrics appointment Saharanpur',
    'general physician surgery OPD booking Saharanpur',
    'SCHARI hospital appointment Saharanpur',
    'doctor appointment',
  ],
  alternates: {
    canonical: `${SITE}/book-appointment`,
  },
  openGraph: {
    title: 'Online Doctor & Hospital Appointment Booking in Saharanpur | SCHARI',
    description:
      'Book an online OPD appointment at Saharanpur Charitable Hospital, Jail Chungi, Dehradun Road, Saharanpur. 2-hour OPD slots across 5 medical departments. ₹100 First Visit, ₹50 Follow-Up within 7 Days.',
    url: `${SITE}/book-appointment`,
    type: 'website',
    siteName: HOSPITAL_NAME,
    locale: 'en_IN',
    images: [
      {
        url: `${SITE}/hospital_assets/charitable_hospital_saharanpur.avif`,
        width: 1200,
        height: 630,
        alt: 'Online Doctor and Hospital Appointment Booking at Saharanpur Charitable Hospital',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Online Doctor & Hospital Appointment Booking in Saharanpur | SCHARI',
    description:
      'Book a 2-hour OPD appointment slot online in Saharanpur across Orthopedics, General Medicine, Gynaecology, Pediatrics & General Surgery. ₹100 First Visit, ₹50 Follow-Up within 7 Days.',
    images: [`${SITE}/hospital_assets/charitable_hospital_saharanpur.avif`],
  },
};

export default function BookAppointmentPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': `${SITE}/book-appointment#webpage`,
        url: `${SITE}/book-appointment`,
        name: 'Book Doctor Appointment Online in Saharanpur – Saharanpur Charitable Hospital',
        description:
          'Official online OPD appointment booking portal for Saharanpur Charitable Hospital and Research Institute, Jail Chungi, Dehradun Road, Saharanpur.',
        isPartOf: {
          '@type': 'WebSite',
          '@id': `${SITE}/#website`,
          name: HOSPITAL_NAME,
          url: SITE,
        },
        about: {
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
        email: EMAIL,
        priceRange: '₹50 - ₹100',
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
        potentialAction: {
          '@type': 'ReserveAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${SITE}/book-appointment`,
            actionPlatform: [
              'http://schema.org/DesktopWebPlatform',
              'http://schema.org/MobileWebPlatform',
            ],
          },
          result: {
            '@type': 'Reservation',
            name: 'Doctor OPD Appointment',
          },
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '09:00',
            closes: '21:00',
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Sunday'],
            opens: '00:00',
            closes: '23:59',
            description: 'Emergency Services 24/7',
          },
        ],
        areaServed: [
          'Saharanpur',
          'Deoband',
          'Nakur',
          'Gangoh',
          'Behat',
          'Rampur Maniharan',
          'Roorkee',
          'Chhutmalpur',
        ],
        medicalSpecialty: [
          'Orthopedic',
          'InternalMedicine',
          'Gynecologic',
          'Pediatric',
          'Surgical',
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
            name: 'Book Appointment',
            item: `${SITE}/book-appointment`,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Can I book an OPD doctor appointment online at Saharanpur Charitable Hospital?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Saharanpur Charitable Hospital provides a direct online OPD appointment booking portal in Saharanpur. Patients can choose their department and specialist doctor, select a convenient 2-hour OPD time slot, and receive an instant digital appointment slip with a token number without requiring an email address or advance online payment.',
            },
          },
          {
            '@type': 'Question',
            name: 'Which hospital departments can I book an online OPD appointment for in Saharanpur?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'You can book online OPD appointments at Saharanpur Charitable Hospital across five departments: Orthopedics & Joint Replacement, General Medicine, Gynaecology & Obstetrics, Paediatrics, and General & Laparoscopic Surgery.',
            },
          },
          {
            '@type': 'Question',
            name: 'What are the doctor consultation fees at Saharanpur Charitable Hospital?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'The OPD consultation fee is ₹100 for a first visit and ₹50 for a follow-up visit only if the patient returns within 7 days of the first visit. Fees are payable directly at the hospital reception upon arrival. Cash, UPI, cashless insurance, and Ayushman Bharat PM-JAY are accepted.',
            },
          },
          {
            '@type': 'Question',
            name: 'Where is Saharanpur Charitable Hospital located and what are the OPD timings?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Saharanpur Charitable Hospital is located at Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur, Uttar Pradesh (PIN: 247001). Routine OPD consultations operate Monday through Saturday during morning and evening shifts. Emergency services and trauma care are open 24/7 every day.',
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
      <AppointmentBookingClient />
    </>
  );
}
