import type { Metadata } from 'next';
import HospitalContact from '@/components/(contact)/HospitalContact';

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.schari.in').replace(/\/+$/, '');
const HOSPITAL_NAME = 'Saharanpur Charitable Hospital and Research Institute';
const GOOGLE_MAPS_LINK = 'https://share.google/UxFLqflDo4IQGqR4S';
const PHONE = '+91 89288 72030';
const EMAIL = 'saharanpurcharitablehospital@gmail.com';

export const metadata: Metadata = {
  title: 'Contact & Directions | Saharanpur Charitable Hospital',
  description:
    'Contact Saharanpur Charitable Hospital & Research Institute at Jail Chungi, Dehradun Road, Opposite District Jail, Saharanpur. 24/7 emergency phone (+91 89288 72030), transit directions, Google Maps, and visiting hours.',
  keywords: [
    'Contact Saharanpur Charitable Hospital',
    'Saharanpur Charitable Hospital address',
    'Saharanpur Charitable Hospital phone number',
    'Hospital directions Saharanpur',
    'Jail Chungi Dehradun Road hospital Saharanpur',
    'Hospital near Saharanpur railway station',
    '24/7 emergency hospital phone Saharanpur',
    'Beribagh hospital Saharanpur',
  ],
  alternates: {
    canonical: `${SITE}/contact`,
  },
  openGraph: {
    title: 'Contact & Directions | Saharanpur Charitable Hospital',
    description:
      'Hospital address, Google Maps driving directions, 24/7 emergency helpline (+91 89288 72030), and transit guidance at Jail Chungi, Dehradun Road, Saharanpur.',
    url: `${SITE}/contact`,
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
    title: 'Contact & Directions | Saharanpur Charitable Hospital',
    description:
      '24/7 emergency care, hospital address, and transit directions at Jail Chungi, Dehradun Road, Saharanpur. Call +91 89288 72030.',
    images: [`${SITE}/hospital_assets/charitable_hospital_saharanpur.avif`],
  },
};

export default function ContactPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ContactPage',
        '@id': `${SITE}/contact#webpage`,
        url: `${SITE}/contact`,
        name: 'Contact Saharanpur Charitable Hospital',
        description:
          'Contact, address, Google Maps driving directions, and 24/7 appointment booking for Saharanpur Charitable Hospital and Research Institute.',
        isPartOf: {
          '@type': 'WebSite',
          '@id': `${SITE}/#website`,
          name: HOSPITAL_NAME,
          url: SITE,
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
        department: [
          {
            '@type': 'MedicalSpecialty',
            name: 'Orthopedics & Joint Replacement',
            url: `${SITE}/services/orthopedics`,
          },
          {
            '@type': 'MedicalSpecialty',
            name: 'Gynaecology & Obstetrics',
            url: `${SITE}/services/gynaecology`,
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
            name: 'Contact Us',
            item: `${SITE}/contact`,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Where is Saharanpur Charitable Hospital located and what is the nearest landmark?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Saharanpur Charitable Hospital and Research Institute is located at Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur, Uttar Pradesh (PIN: 247001). The hospital is directly opposite the District Jail boundary and just off the Jail Chungi roundabout.',
            },
          },
          {
            '@type': 'Question',
            name: 'Is the hospital open 24 hours for emergency admissions and OPD consultations?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Saharanpur Charitable Hospital operates 24/7 across all 365 days for round-the-clock emergency admissions, casualty triage, ICU support, and OPD consultations.',
            },
          },
          {
            '@type': 'Question',
            name: 'How can I book an appointment with a specialist doctor at Saharanpur Charitable Hospital?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'You can request an appointment online via our website contact form, consult directly via WhatsApp at +91 89288 72030, or call our 24/7 hospital helpline at +91 89288 72030.',
            },
          },
          {
            '@type': 'Question',
            name: 'How do I reach Saharanpur Charitable Hospital from Saharanpur Railway Station or Bus Stand?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'From Saharanpur Railway Junction (approx. 3.5 km) or the Main Bus Stand (approx. 3 km), you can take an auto-rickshaw or taxi heading towards Jail Chungi on Dehradun Road. The travel time is approximately 10 to 15 minutes.',
            },
          },
          {
            '@type': 'Question',
            name: 'What is the OPD consultation fee at Saharanpur Charitable Hospital?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'As a charitable healthcare institution, Saharanpur Charitable Hospital maintains an affordable, subsidized OPD consultation fee of just ₹100 for all doctor consultations.',
            },
          },
          {
            '@type': 'Question',
            name: 'Which surrounding areas and tehsils does Saharanpur Charitable Hospital serve?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Our hospital regularly serves patients from throughout Saharanpur city as well as neighboring towns and tehsils, including Deoband, Behat, Nakur, Gangoh, Rampur Maniharan, Chhutmalpur, and Roorkee.',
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
      <HospitalContact />
    </>
  );
}
