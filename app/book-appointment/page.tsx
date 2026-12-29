import type { Metadata } from 'next';
import AppointmentBookingClient from '@/components/(booking)/AppointmentBookingClient';

const RAW_SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.schari.in')
  .trim()
  .replace(/\/+$/, '');
const SITE =
  process.env.NODE_ENV === 'production' && /localhost|127\.0\.0\.1/i.test(RAW_SITE_URL)
    ? 'https://www.schari.in'
    : RAW_SITE_URL;
const HOSPITAL_NAME = 'Saharanpur Charitable Hospital And Research Institute';
const GOOGLE_MAPS_LINK = 'https://share.google/7fMJH3nHPoza07jYj';
const PHONE = '+91 89288 72030';
const EMAIL = 'saharanpurcharitablehospital@gmail.com';

export const metadata: Metadata = {
  title: 'Book Doctor OPD Appointment Online in Saharanpur – ₹100 OPD',
  description:
    'Book an OPD slot online at Saharanpur Charitable Hospital, Jail Chungi, Dehradun Road. 5 departments, ₹100 first visit, ₹50 follow-up within 7 days.',
  keywords: [
    'book doctor appointment online Saharanpur',
    'hospital OPD appointment booking Saharanpur',
    'orthopaedic gynaecology paediatrics appointment Saharanpur',
    'SCHARI hospital appointment Saharanpur',
  ],
  alternates: {
    canonical: `${SITE}/book-appointment`,
  },
  openGraph: {
    title: 'Book Doctor OPD Appointment Online in Saharanpur – ₹100 OPD',
    description:
      'Book an OPD slot online at Saharanpur Charitable Hospital, Jail Chungi, Dehradun Road. 5 departments, ₹100 first visit, ₹50 follow-up within 7 days.',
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
    title: 'Book Doctor OPD Appointment Online in Saharanpur – ₹100 OPD',
    description:
      'Book an OPD slot online at Saharanpur Charitable Hospital, Jail Chungi, Dehradun Road. 5 departments, ₹100 first visit, ₹50 follow-up within 7 days.',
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
          'Official online OPD appointment booking portal for Saharanpur Charitable Hospital And Research Institute, Jail Chungi, Dehradun Road, Saharanpur.',
        isPartOf: {
          '@type': 'WebSite',
          '@id': `${SITE}/#website`,
          name: HOSPITAL_NAME,
          url: SITE,
        },
        about: {
          '@id': `${SITE}/#hospital`,
        },
        breadcrumb: {
          '@id': `${SITE}/book-appointment#breadcrumb`,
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
        sameAs: [GOOGLE_MAPS_LINK],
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
            description: 'Hospital, emergency, and surgical services open 24/7',
          },
        ],
        department: [
          {
            '@type': 'MedicalClinic',
            name: 'Orthopaedics OPD',
            url: `${SITE}/services/orthopaedics`,
            medicalSpecialty: 'Orthopedic',
            openingHoursSpecification: [
              {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                opens: '11:00',
                closes: '14:00',
              },
              {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                opens: '17:00',
                closes: '19:00',
              },
            ],
          },
          {
            '@type': 'MedicalClinic',
            name: 'Gynaecology OPD',
            url: `${SITE}/services/gynaecology`,
            medicalSpecialty: 'Gynecologic',
            openingHoursSpecification: [
              {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                opens: '11:00',
                closes: '18:00',
              },
            ],
          },
          {
            '@type': 'MedicalClinic',
            name: 'Paediatrics OPD',
            url: `${SITE}/services/paediatrics`,
            medicalSpecialty: 'Pediatric',
            openingHoursSpecification: [
              {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                opens: '11:00',
                closes: '13:00',
              },
              {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                opens: '18:00',
                closes: '19:00',
              },
            ],
          },
          {
            '@type': 'MedicalClinic',
            name: 'General Medicine OPD',
            url: `${SITE}/services/general-physician`,
            medicalSpecialty: 'InternalMedicine',
            openingHoursSpecification: [
              {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                opens: '11:00',
                closes: '14:00',
              },
            ],
          },
          {
            '@type': 'MedicalClinic',
            name: 'General Surgery OPD',
            url: `${SITE}/services/general-surgery`,
            medicalSpecialty: 'Surgical',
            openingHoursSpecification: [
              {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                opens: '16:00',
                closes: '18:00',
              },
            ],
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
        '@id': `${SITE}/book-appointment#breadcrumb`,
        name: 'Book Appointment Breadcrumb',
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
              text: 'You can book online OPD appointments at Saharanpur Charitable Hospital across five departments: Orthopaedics & Joint Replacement, General Medicine, Gynaecology & Obstetrics, Paediatrics, and General & Laparoscopic Surgery.',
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
              text: 'Saharanpur Charitable Hospital is located at Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur, Uttar Pradesh (PIN: 247001). Hospital, emergency, and surgical services are open 24/7. Regular OPDs run Monday to Saturday (closed on Sunday): Orthopaedics 11:00–14:00 and 17:00–19:00, Gynaecology 11:00–18:00, Paediatrics 11:00–13:00 and 18:00–19:00, General Medicine 11:00–14:00, and General Surgery 16:00–18:00.',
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
