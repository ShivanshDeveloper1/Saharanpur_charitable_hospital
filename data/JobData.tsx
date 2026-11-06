export type JobOpening = {
  id: string
  slug: string
  title: string
  department: string
  employmentType: string
  location: string
  postedDate: string
  summary: string
  description: string
  responsibilities: string[]
  qualifications: string[]
  eligibility: string[]
  experience: string
  applicationInstructions: string
  seoTitle: string
  metaDescription: string
  keywords: string[]
}

export const jobOpenings: JobOpening[] = [
  {
    id: 'staff-nurse',
    slug: 'staff-nurse',
    title: 'Staff Nurse',
    department: 'Nursing',
    employmentType: 'Full-time',
    location: 'Saharanpur, Uttar Pradesh',
    postedDate: 'Posted 28 Oct 2026',
    summary:
      'We are currently looking for a compassionate staff nurse to support patient care, clinical routines and nursing services at Saharanpur Charitable Hospital.',
    description:
      'The Staff Nurse role at Saharanpur Charitable Hospital supports patient care, monitoring, treatment assistance and general nursing services in a busy hospital environment. This opportunity is suitable for candidates looking for nursing jobs in Saharanpur and healthcare roles in a charitable hospital setting.',
    responsibilities: [
      'Provide direct patient care and monitor patient well-being during routine clinical activities.',
      'Assist with medication support, bedside care and nursing documentation as guided by clinical teams.',
      'Maintain cleanliness, safety and patient comfort in assigned areas of the hospital.',
      'Coordinate with doctors, support staff and departments to ensure smooth patient care services.'
    ],
    qualifications: [
      'Degree or diploma in nursing from a recognised institution.',
      'Strong patient-care, communication and teamwork skills.',
      'Ability to work in a fast-paced clinical environment and follow medical protocols.'
    ],
    eligibility: [
      'Candidates should be eligible to work in a hospital environment and support patient care routines.',
      'Willingness to work in shifts and assist wherever required in the clinical setting.',
      'Good communication and empathy for patient support and family interaction.'
    ],
    experience: 'Previous hospital or clinical experience is preferred, though aspiring nursing professionals may also be considered based on suitability.',
    applicationInstructions:
      'Send your updated CV and relevant details to the hospital recruitment contact, or submit your application through our online careers form. Please include your nursing qualifications and experience in your application.',
    seoTitle: 'Staff Nurse Jobs in Saharanpur | Saharanpur Charitable Hospital',
    metaDescription:
      'Explore staff nurse vacancy in Saharanpur at Saharanpur Charitable Hospital. View job responsibilities, eligibility, and apply for nursing jobs in Saharanpur today.',
    keywords: [
      'Jobs in Saharanpur',
      'Nursing jobs in Saharanpur',
      'Staff Nurse vacancy in Saharanpur',
      'Hospital jobs in Saharanpur',
      'Healthcare jobs in Saharanpur'
    ]
  },
  {
    id: 'lab-technician',
    slug: 'lab-technician',
    title: 'Lab Technician',
    department: 'Diagnostics',
    employmentType: 'Full-time',
    location: 'Saharanpur, Uttar Pradesh',
    postedDate: 'Posted 28 Oct 2026',
    summary:
      'The Lab Technician role supports diagnostic testing and sample processing, helping the hospital maintain accurate and timely clinical reporting.',
    description:
      'This laboratory role is part of our healthcare hiring opportunities in Saharanpur and supports accurate sample handling, diagnostic support and efficient laboratory operations in a hospital setting.',
    responsibilities: [
      'Handle laboratory specimens and maintain proper processing and lab safety procedures.',
      'Support routine diagnostic tasks and preparation of samples for testing.',
      'Maintain accurate records and communicate results clearly with the supervising clinical team.',
      'Help maintain clean, safe and well-organised laboratory work areas.'
    ],
    qualifications: [
      'Diploma or degree in laboratory technology or a relevant healthcare field.',
      'Ability to work carefully with diagnostic equipment and samples.',
      'Good attention to detail and adherence to hygiene and safety practices.'
    ],
    eligibility: [
      'Applicants should be familiar with hospital or clinical laboratory processes and documentation practices.',
      'Candidates should demonstrate reliability, discipline and teamwork in a healthcare setting.',
      'Willingness to support routine analysis and quality standards in the lab environment.'
    ],
    experience: 'Prior laboratory or healthcare experience is preferred and will be considered during the selection process.',
    applicationInstructions:
      'Apply by sharing your CV, laboratory qualifications and relevant experience. Please mention the role you are applying for and any diagnostic or healthcare experience you hold.',
    seoTitle: 'Lab Technician Jobs in Saharanpur | Saharanpur Charitable Hospital',
    metaDescription:
      'Find latest lab technician jobs in Saharanpur at Saharanpur Charitable Hospital. Apply for healthcare and medical jobs in Saharanpur today.',
    keywords: [
      'Lab Technician jobs in Saharanpur',
      'Medical jobs in Saharanpur',
      'Healthcare jobs in Saharanpur',
      'Hospital jobs in Saharanpur',
      'Latest jobs in Saharanpur'
    ]
  },
  {
    id: 'receptionist',
    slug: 'receptionist',
    title: 'Receptionist',
    department: 'Front Office',
    employmentType: 'Full-time',
    location: 'Saharanpur, Uttar Pradesh',
    postedDate: 'Posted 28 Oct 2026',
    summary:
      'We are looking for a professional and patient-focused receptionist to support front desk operations and visitor assistance at the hospital.',
    description:
      'The Receptionist position helps the hospital create a warm and organised first impression for patients, visitors and staff. This is an important support role for hospital jobs in Saharanpur and healthcare administration roles.',
    responsibilities: [
      'Welcome patients and visitors and guide them to the right departments or support services.',
      'Handle inbound enquiries, appointment coordination and front-desk communication in an organised way.',
      'Maintain records and support administrative routines for patient information and office operations.',
      'Provide courteous service while supporting hospital staff with daily front-office needs.'
    ],
    qualifications: [
      'Good communication skills and a professional, courteous manner.',
      'Comfortable handling front-desk interactions in a busy hospital environment.',
      'Basic administrative and computer skills for daily record management.'
    ],
    eligibility: [
      'Candidates should be able to support patient-facing communication in a respectful and efficient manner.',
      'Strong organisational ability and a calm approach in a busy healthcare environment.',
      'Willingness to follow hospital procedures and assist front-office operations.'
    ],
    experience: 'Experience in front desk support, customer service or hospital administration is preferred.',
    applicationInstructions:
      'Share your CV and your interest in the receptionist role. Include any administrative or customer-service experience that may support your application.',
    seoTitle: 'Receptionist Jobs in Saharanpur | Saharanpur Charitable Hospital',
    metaDescription:
      'View receptionist jobs in Saharanpur and apply for hospital administration jobs in Saharanpur at Saharanpur Charitable Hospital.',
    keywords: [
      'Receptionist jobs in Saharanpur',
      'Hospital jobs in Saharanpur',
      'Private hospital jobs in Saharanpur',
      'Healthcare jobs in Saharanpur',
      'Jobs in Saharanpur'
    ]
  },
  {
    id: 'pharmacist',
    slug: 'pharmacist',
    title: 'Pharmacist',
    department: 'Pharmacy',
    employmentType: 'Full-time',
    location: 'Saharanpur, Uttar Pradesh',
    postedDate: 'Posted 28 Oct 2026',
    summary:
      'Join our pharmacy team to support medication dispensing, patient guidance and safe pharmaceutical care at a modern charitable hospital in Saharanpur.',
    description:
      'The Pharmacist role is a key part of hospital care services, helping maintain safe dispensing practices and efficient pharmaceutical support for patients and clinical teams in Saharanpur.',
    responsibilities: [
      'Support accurate dispensing and safe handling of medicines in line with hospital procedures.',
      'Provide patient guidance and communicate medication-related information clearly and professionally.',
      'Coordinate with clinical teams to maintain orderly pharmaceutical records and supply routines.',
      'Assist in maintaining a safe and well-managed pharmacy environment for clinical care.'
    ],
    qualifications: [
      'Degree or diploma in pharmacy from a recognised institution.',
      'Knowledge of pharmacy procedures, medication safety and patient communication.',
      'Ability to work in a healthcare setting with professionalism and attention to detail.'
    ],
    eligibility: [
      'Candidates should be compliant with professional requirements and prepared to support clinical pharmacy workflows.',
      'Strong communication and patient support skills are essential in a hospital setting.',
      'A disciplined approach to medication safety, recordkeeping and teamwork is expected.'
    ],
    experience: 'Prior healthcare or pharmacy experience is preferred and will strengthen the application.',
    applicationInstructions:
      'Please send your CV along with your pharmacy qualifications and any clinical or hospital experience relevant to the role.',
    seoTitle: 'Pharmacist Jobs in Saharanpur | Saharanpur Charitable Hospital',
    metaDescription:
      'Apply for pharmacist jobs in Saharanpur at Saharanpur Charitable Hospital. Explore healthcare jobs and hospital vacancies in Saharanpur today.',
    keywords: [
      'Pharmacist jobs in Saharanpur',
      'Healthcare jobs in Saharanpur',
      'Hospital jobs in Saharanpur',
      'Medical jobs in Saharanpur',
      'Latest jobs in Saharanpur'
    ]
  },
  {
    id: 'cleaning-person',
    slug: 'cleaning-person',
    title: 'Cleaning Person',
    department: 'Housekeeping',
    employmentType: 'Full-time',
    location: 'Saharanpur, Uttar Pradesh',
    postedDate: 'Posted 28 Oct 2026',
    summary:
      'We are looking for a diligent cleaning person to help maintain hygiene, cleanliness and a safe hospital environment for patients and staff.',
    description:
      'The Cleaning Person role plays a vital part in maintaining hospital hygiene, patient safety and clean clinical spaces. This position supports clean hospital operations and is an important part of healthcare jobs in Saharanpur.',
    responsibilities: [
      'Clean and disinfect hospital rooms, corridors and assigned areas according to hygiene protocols.',
      'Support the upkeep of patient care areas and common spaces with attention to cleanliness and safety.',
      'Report maintenance or hygiene concerns promptly to the relevant hospital team.',
      'Contribute to a respectful and clean environment for patients, staff and visitors.'
    ],
    qualifications: [
      'Sound understanding of cleanliness, hygiene and safe cleaning practices.',
      'Ability to work responsibly in a hospital environment with attention to detail.',
      'Strong work ethic and willingness to support hospital operations and patient safety.'
    ],
    eligibility: [
      'Candidates should understand the importance of cleanliness in healthcare settings and maintain professional conduct.',
      'Ability to perform routine cleaning duties in a disciplined and consistent manner.',
      'Willingness to support hospital housekeeping teams and assigned responsibilities.'
    ],
    experience: 'Experience in housekeeping or cleaning roles is preferred, especially in healthcare or institutional settings.',
    applicationInstructions:
      'Apply by sending your CV and a brief note about your cleaning or housekeeping experience. Mention any healthcare or institutional cleaning exposure if applicable.',
    seoTitle: 'Cleaning Staff Jobs in Saharanpur | Saharanpur Charitable Hospital',
    metaDescription:
      'Apply for cleaning staff jobs in Saharanpur at Saharanpur Charitable Hospital. Explore hospital housekeeping jobs and healthcare vacancies in Saharanpur.',
    keywords: [
      'Cleaning staff jobs in Saharanpur',
      'Hospital housekeeping jobs in Saharanpur',
      'Healthcare jobs in Saharanpur',
      'Hospital jobs in Saharanpur',
      'Jobs in Saharanpur'
    ]
  }
]
