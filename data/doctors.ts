export interface DoctorFaqItem {
  question: string;
  answer: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  image: string;
  Experience?: string;
  Qualification?: string;
  consultationFee?: string;
  doctorType?: string;
  videoUrl?: string;
  slug: string;
  opdTimings?: {
    morning?: string;
    evening?: string;
  };
  email?: string;
  location?: string;
  about?: string;
  socials: {
    twitter?: string;
    facebook?: string;
    instagram?: string;
    linkedin?: string;
  };
  faqs?: DoctorFaqItem[];
  registrationNumber?: string | null;
  departmentSlug: string;
  departmentName: string;
  conditionsTreated?: string[];
  proceduresOffered?: string[];
  languagesSpoken?: string[];
  medicalCollege?: string;
}

export const doctorsData: Doctor[] = [
  {
    id: "1",
    name: "Dr. Saamarthya Gupta",
    slug: "dr-saamarthya-gupta",
    specialty: "Orthopedics / Joint Replacement",
    image: "/doctors/samarthya_gupta_orthopedic_surgen.jpeg",
    Experience: "10 years +",
    Qualification: "MBBS, MS, FIJR (Fellowship in Joint Replacement), Gold Medallist",
    consultationFee: "₹100",
    opdTimings: { morning: "11:00 AM - 02:00 PM" , evening:"6:00 PM - 9:00 PM" },
    email: "saharanpurcharitablehospital@gmail.com",
    location: "Saharanpur Charitable Hospital and Research Institute, Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur, Uttar Pradesh, India - 247001",
    about: "Gold Medallist in Orthopedics with over 10 years of experience and a Fellowship in Joint Replacement. Specializing in advanced joint surgeries, trauma care, and rehabilitation.",
    socials: { twitter: "", facebook: "", instagram: "", linkedin: "" },
    registrationNumber: null,
    departmentSlug: "orthopedics",
    departmentName: "Orthopedics & Joint Replacement",
    conditionsTreated: [
      "Osteoarthritis",
      "Knee & Hip Joint Pain",
      "Ligament Tears (ACL / PCL)",
      "Bone Fractures & Complex Trauma",
      "Spine & Sciatic Back Pain",
      "Joint Stiffness & Bursitis",
    ],
    proceduresOffered: [
      "Total & Partial Knee Replacement",
      "Hip Replacement Surgery",
      "Arthroscopic Joint Surgery",
      "Trauma & Fracture Fixation",
      "Joint Injections & PRP Therapy",
      "Post-Surgical Rehabilitation",
    ],
    languagesSpoken: ["Hindi", "English"],
    faqs: [
      {
        question: "Who is the best and most famous orthopedic doctor in Saharanpur?",
        answer: "Dr. Saamarthya Gupta is one of the well-known orthopedic doctors in Saharanpur, holding an MS in Orthopedics as a Gold Medallist and a Fellowship in Joint Replacement (FIJR) with over 10 years of surgical experience.",
      },
      {
        question: "Which orthopedic doctor in Saharanpur should I consult for severe knee or joint pain?",
        answer: "Dr. Saamarthya Gupta is an experienced orthopedic specialist and Gold Medallist with 10+ years of practice and a specialized Fellowship in Joint Replacement (FIJR). He regularly evaluates patients suffering from osteoarthritis, chronic knee stiffness, ligament injuries, and hip joint pain at Saharanpur Charitable Hospital on Dehradun Road, Saharanpur.",
      },
      {
        question: "Does Dr. Saamarthya Gupta perform joint replacement surgery and treat complex fractures?",
        answer: "Yes, Dr. Saamarthya Gupta specializes in total and partial knee replacement, hip replacement surgery, arthroscopic procedures, and surgical fixation of complex trauma and accidental fractures. He treats patients from Saharanpur as well as nearby areas such as Roorkee, Deoband, Nakur, and Gangoh.",
      },
      {
        question: "What are Dr. Saamarthya Gupta's OPD timings and consultation fee in Saharanpur?",
        answer: "Dr. Saamarthya Gupta is available for regular morning OPD consultations from 10:00 AM to 01:00 PM at Saharanpur Charitable Hospital. To make advanced orthopedic care accessible to all patients, the hospital maintains a subsidized consultation fee of ₹100.",
      },
      {
        question: "When should I visit an orthopedic surgeon instead of managing pain with routine painkillers?",
        answer: "You should schedule a consultation if you have joint swelling, difficulty walking or climbing stairs, joint instability or 'giving way', stiffness lasting several weeks, pain following a sports injury or fall, or knee pain that disturbs your sleep. Timely medical assessment helps prevent further cartilage erosion and joint deformity.",
      },
      {
        question: "What medical reports should I bring for my consultation with Dr. Saamarthya Gupta?",
        answer: "Please bring all recent X-rays, MRI scans, CT scans, bone mineral density (DEXA) reports, and relevant blood test results (such as uric acid, calcium, vitamin D, and rheumatoid factor). Also carry your existing prescriptions or medication list so the doctor has a complete clinical history.",
      },
      {
        question: "How can I book an appointment with Dr. Saamarthya Gupta at Saharanpur Charitable Hospital?",
        answer: "You can request an appointment online through the appointment form on this website or visit the registration counter at Saharanpur Charitable Hospital, located at Jail Chungi, Dehradun Road, Opposite District Jail, Saharanpur. The hospital's emergency trauma stabilization services operate 24/7.",
      },
    ],
  },
  {
    id: "2",
    name: "Dr. Rajendran Pillai",
    slug: "dr-rajendran-pillai",
    specialty: "General Physician",
    image: "/doctors/rajendra_pillai_General Medicine.jpeg",
    Experience: "40 years +",
    Qualification: "MBBS, MD (General Medicine)",
    consultationFee: "₹100",
    opdTimings: { morning: "11:00 AM - 02:00 PM" },
    email: "saharanpurcharitablehospital@gmail.com",
    location: "Saharanpur Charitable Hospital and Research Institute, Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur, Uttar Pradesh, India - 247001",
    about: "Experienced General Medicine consultant with over 40 years of expertise in chronic disease management, infectious diseases, and comprehensive diagnostic evaluations.",
    socials: { twitter: "", facebook: "", instagram: "", linkedin: "" },
    registrationNumber: null,
    departmentSlug: "general-physician",
    departmentName: "General Medicine & Internal Care",
    conditionsTreated: [
      "Type 2 Diabetes Mellitus",
      "Hypertension (High Blood Pressure)",
      "Infectious Fevers (Dengue, Typhoid, Malaria)",
      "Respiratory & Chest Infections",
      "Thyroid & Metabolic Imbalances",
      "High Cholesterol & Lipid Disorders",
    ],
    proceduresOffered: [
      "Comprehensive Annual Health Checks",
      "Chronic Disease Management",
      "Preventive Medical Screening",
      "ECG & Diagnostic Lab Analysis",
      "Personalized Diabetic Diet Guidance",
      "Senior Citizen Preventive Care",
    ],
    languagesSpoken: ["Hindi", "English"],
    faqs: [
      {
        question: "Which general physician in Saharanpur should I consult for long-term diabetes and blood pressure control?",
        answer: "Dr. Rajendran Pillai is a senior General Medicine specialist (MBBS, MD) with over 40 years of clinical experience. He provides personalized, evidence-based management for type 2 diabetes, high blood pressure (hypertension), cholesterol disorders, and metabolic health at Saharanpur Charitable Hospital.",
      },
      {
        question: "What medical conditions does Dr. Rajendran Pillai treat at Saharanpur Charitable Hospital?",
        answer: "Dr. Pillai manages a wide range of adult illnesses, including persistent fevers (dengue, malaria, typhoid), seasonal viral infections, chest and respiratory infections, gastrointestinal upset, unexplained fatigue, thyroid disorders, and age-related chronic health conditions.",
      },
      {
        question: "What are Dr. Rajendran Pillai's OPD hours and consultation fee in Saharanpur?",
        answer: "Dr. Rajendran Pillai conducts morning OPD consultations from 11:00 AM to 02:00 PM at Saharanpur Charitable Hospital, Jail Chungi, Dehradun Road, Saharanpur. The consultation fee is ₹100, ensuring high-level medical guidance remains affordable.",
      },
      {
        question: "When is it necessary to see a physician for high fever or recurring weakness?",
        answer: "You should see a doctor if a fever exceeds 101°F, lasts longer than 3 days, or is accompanied by chills, vomiting, breathlessness, skin rashes, severe headache, or dizziness. Self-medicating with over-the-counter antibiotics can mask critical symptoms and should be avoided.",
      },
      {
        question: "Does Dr. Pillai provide comprehensive preventive health checkups and lab test reviews?",
        answer: "Yes. Dr. Pillai conducts thorough clinical evaluations for routine and annual health checkups. He interprets complete blood counts, liver and kidney panels, HbA1c, lipid profiles, and ECG reports to guide necessary lifestyle adjustments and safe medication dosing.",
      },
      {
        question: "How can patients from Saharanpur and nearby tehsils schedule a visit with Dr. Pillai?",
        answer: "Patients from Saharanpur, Deoband, Behat, and nearby villages can book an appointment through the hospital website or walk into the hospital OPD registration desk between 11:00 AM and 02:00 PM at Jail Chungi, Dehradun Road.",
      },
    ],
  },
  {
    id: "3",
    name: "Dr. Ratnakar",
    slug: "dr-ratnakar",
    specialty: "General Surgery",
    image: "/doctors/dr_ratnakar_general_surgery.jpeg",
    Experience: "10 years +",
    Qualification: "MBBS, MS (General Surgery)",
    consultationFee: "₹100",
    opdTimings: { evening: "04:00 PM - 06:00 PM" },
    email: "saharanpurcharitablehospital@gmail.com",
    location: "Saharanpur Charitable Hospital and Research Institute, Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur, Uttar Pradesh, India - 247001",
    about: "Expert general surgeon specializing in laparoscopic procedures, emergency trauma management, and soft-tissue surgeries with a patient-first focus.",
    socials: { twitter: "", facebook: "", instagram: "", linkedin: "" },
    registrationNumber: null,
    departmentSlug: "general-surgery",
    departmentName: "General & Laparoscopic Surgery",
    conditionsTreated: [
      "Inguinal & Umbilical Hernia",
      "Gallstones (Cholelithiasis)",
      "Acute & Chronic Appendicitis",
      "Piles (Hemorrhoids) & Anal Fissures",
      "Anal Fistula & Perianal Abscess",
      "Soft Tissue Lipomas & Cysts",
    ],
    proceduresOffered: [
      "Laparoscopic Gallbladder Surgery",
      "Laparoscopic Hernia Repair (Mesh)",
      "Laparoscopic Appendectomy",
      "Anorectal Surgeries (Piles/Fissure)",
      "Minor Surgical Excisions & Biopsies",
      "Trauma & Emergency Surgical Care",
    ],
    languagesSpoken: ["Hindi", "English"],
    faqs: [
      {
        question: "Which general surgeon in Saharanpur handles laparoscopic hernia and gallbladder surgery?",
        answer: "Dr. Ratnakar (MBBS, MS in General Surgery) has over 10 years of surgical experience specializing in minimally invasive laparoscopic surgery for gallstones (cholecystectomy), inguinal and umbilical hernias, and appendicitis at Saharanpur Charitable Hospital.",
      },
      {
        question: "Does Dr. Ratnakar treat piles, fissures, and fistula in Saharanpur?",
        answer: "Yes. Dr. Ratnakar provides specialized assessment and treatment for anorectal conditions including piles (hemorrhoids), anal fissures, perianal abscesses, and fistula. Depending on the stage, he recommends non-surgical management, dietary guidance, or surgical correction.",
      },
      {
        question: "What are Dr. Ratnakar's OPD timings and consultation charges?",
        answer: "Dr. Ratnakar is available for evening consultations from 04:00 PM to 07:00 PM at Saharanpur Charitable Hospital on Dehradun Road. The OPD consultation fee is ₹100. Emergency surgical triage and trauma support are available round-the-clock.",
      },
      {
        question: "What symptoms of appendicitis or gallstones mean you should see a surgeon immediately?",
        answer: "Sharp or escalating pain in the lower right abdomen (potential appendicitis), or intense pain in the upper right abdomen radiating toward the shoulder after fatty meals (potential gallstones), especially with nausea, vomiting, or fever, requires prompt surgical evaluation to prevent rupture or acute infection.",
      },
      {
        question: "What are the advantages of laparoscopic keyhole surgery over traditional open surgery?",
        answer: "Laparoscopic surgery involves small keyhole incisions, a high-resolution camera, and precision instruments. Patients experience significantly reduced postoperative pain, minimal scarring, minimal blood loss, shorter hospital stays, and a much faster return to regular work.",
      },
      {
        question: "How do I book a consultation with Dr. Ratnakar at Saharanpur Charitable Hospital?",
        answer: "You can book an evening slot via the hospital website or register in person between 04:00 PM and 07:00 PM at the hospital reception, Jail Chungi, Dehradun Road, Saharanpur.",
      },
    ],
  },
  {
    id: "4",
    name: "Dr. Javeria Fatimah",
    slug: "dr-jaaveria-fatimah",
    specialty: "Gynaecology & Obstetrics",
    image: "/doctors/Javeria_Fatimah_ gynecologist.jpeg",
    Experience: "8 years +",
    Qualification: "MBBS, DGO (Gynaecology)",
    consultationFee: "₹100",
    opdTimings: { morning: "11:00 AM - 06:00 PM" },
    email: "saharanpurcharitablehospital@gmail.com",
    location: "Saharanpur Charitable Hospital and Research Institute, Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur, Uttar Pradesh, India - 247001",
    about: "Compassionate gynaecologist specializing in maternal care, high-risk pregnancies, adolescent health, and laparoscopic gynaecological procedures.",
    socials: { twitter: "", facebook: "", instagram: "", linkedin: "" },
    // registrationNumber: "75259",
    departmentSlug: "gynecology",
    departmentName: "Gynecology & Obstetrics",
    conditionsTreated: [
      "High-Risk Pregnancy",
      "PCOS / PCOD & Hormonal Disorders",
      "Menstrual Irregularities & Heavy Bleeding",
      "Uterine Fibroids & Ovarian Cysts",
      "Pelvic Pain & Reproductive Infections",
      "Adolescent Puberty Healthcare",
    ],
    proceduresOffered: [
      "Antenatal Care & Fetal Monitoring",
      "Normal Delivery & Cesarean Section (C-Section)",
      "Gynecological Laparoscopic Procedures",
      "Cervical Cancer Screening (Pap Smears)",
      "Infertility Counseling & Evaluation",
      "Postnatal Recovery & Lactation Guidance",
    ],
    languagesSpoken: ["Hindi", "English", "Urdu"],
    faqs: [
      {
        question: "Where can I consult an experienced female gynecologist in Saharanpur for pregnancy care?",
        answer: "Dr. Javeria Fatimah (MBBS, DGO in Gynaecology) is a compassionate gynecologist and obstetrician with 8+ years of clinical practice. She consults at Saharanpur Charitable Hospital, Jail Chungi, Dehradun Road, Saharanpur, providing antenatal checkups, delivery care, and comprehensive women's health services.",
      },
      {
        question: "Does Dr. Javeria Fatimah treat PCOS, irregular periods, and ovarian cysts?",
        answer: "Yes, Dr. Javeria Fatimah provides structured diagnosis and management for polycystic ovarian syndrome (PCOS/PCOD), menstrual irregularities, pelvic pain, ovarian cysts, uterine fibroids, and adolescent reproductive health issues through medical therapy and lifestyle counseling.",
      },
      {
        question: "What specialized care is offered for high-risk pregnancies at Saharanpur Charitable Hospital?",
        answer: "Dr. Javeria Fatimah handles high-risk pregnancies involving gestational diabetes, hypertension (preeclampsia), thyroid imbalance, previous cesarean deliveries, and twin gestations, supported by regular ultrasound surveillance and continuous fetal monitoring.",
      },
      {
        question: "What are Dr. Javeria Fatimah's OPD hours and consultation fee in Saharanpur?",
        answer: "Dr. Javeria Fatimah conducts morning OPD sessions from 09:00 AM to 01:00 PM at Saharanpur Charitable Hospital. The consultation fee is kept at ₹100 to ensure quality maternal and gynecological care is accessible to all families in Saharanpur and surrounding districts.",
      },
      {
        question: "When should a woman seek immediate gynecological medical advice?",
        answer: "Immediate medical consultation is recommended for severe pelvic or lower abdominal cramps, sudden heavy vaginal bleeding, reduced baby movements during late pregnancy, high fever with pelvic discomfort, or continuous watery discharge.",
      },
      {
        question: "How can I book an appointment with Dr. Javeria Fatimah at Saharanpur Charitable Hospital?",
        answer: "You can book an appointment online using the website booking portal or visit the hospital registration desk between 09:00 AM and 01:00 PM at Jail Chungi, Dehradun Road, Opposite District Jail, Saharanpur.",
      },
    ],
  },
  {
    id: "5",
    name: "Dr. Surekha Meena",
    slug: "dr-surekha-meena",
    specialty: "Paediatrics",
    image: "/doctors/surekha_meena_paediatrics.jpeg",
    Experience: "10 years +",
    Qualification: "MBBS, DCH, DNB (Paediatrics)",
    consultationFee: "₹100",
    opdTimings: { morning: "10:00 AM - 01:00 PM", evening:"6:00 PM - 7:00 PM " },
    email: "saharanpurcharitablehospital@gmail.com",
    location: "Saharanpur Charitable Hospital and Research Institute, Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur, Uttar Pradesh, India - 247001",
    about: "Dedicated Paediatrician with over 10 years of experience in newborn care, childhood growth and development, immunizations, and paediatric emergency management.",
    socials: { twitter: "", facebook: "", instagram: "", linkedin: "" },
    registrationNumber: null,
    departmentSlug: "pediatrics",
    departmentName: "Pediatrics & Child Care",
    videoUrl: "https://res.cloudinary.com/dwyiwzh2b/video/upload/v1795853340/real_introducation_surekha_meena_paedratics_sahran_zrmuki.mp4",
    conditionsTreated: [
      "Childhood Viral Fevers & Infections",
      "Pediatric Asthma & Allergic Cough",
      "Newborn Jaundice & Infant Colic",
      "Childhood Diarrhea & Dehydration",
      "Nutritional Deficiencies & Underweight Issues",
      "Developmental Delays & Milestone Issues",
    ],
    proceduresOffered: [
      "Full Childhood Vaccination (IAP Schedule)",
      "Newborn Physical & Clinical Screening",
      "Growth & Milestone Development Tracking",
      "Pediatric Emergency Triage",
      "Infant Nutritional & Feeding Guidance",
      "Child Preventive Health Checkups",
    ],
    languagesSpoken: ["Hindi", "English"],
    faqs: [
      {
        question: "Which child specialist in Saharanpur should I visit for newborn health and infant care?",
        answer: "Dr. Surekha Meena is a qualified pediatrician (MBBS, DCH, DNB in Paediatrics) with over 10 years of specialized experience in child health, newborn care, infant feeding support, and developmental milestone tracking at Saharanpur Charitable Hospital on Dehradun Road, Saharanpur.",
      },
      {
        question: "Does Dr. Surekha Meena administer complete childhood vaccination schedules in Saharanpur?",
        answer: "Yes, Dr. Surekha Meena administers all national and IAP-recommended childhood vaccines, including BCG, Hepatitis B, Polio, Rotavirus, DPT, MMR, Typhoid, and Pneumococcal vaccines, maintaining complete immunization records and catch-up schedules for missed doses.",
      },
      {
        question: "What childhood conditions does Dr. Surekha Meena treat at Saharanpur Charitable Hospital?",
        answer: "She treats common and acute pediatric conditions such as viral fevers, childhood asthma, persistent cough, allergic bronchitis, diarrhea, dehydration, infant colic, neonatal jaundice, poor weight gain, and nutritional deficiencies.",
      },
      {
        question: "What are Dr. Surekha Meena's OPD timings and consultation fee?",
        answer: "Dr. Surekha Meena is available for morning pediatric consultations from 10:00 AM to 01:00 PM at Saharanpur Charitable Hospital, Jail Chungi, Dehradun Road, Saharanpur. The consultation fee is ₹100, providing accessible healthcare for infants and children.",
      },
      {
        question: "What danger signs in an infant require urgent pediatric consultation?",
        answer: "You should seek emergency pediatric attention if a baby has a high fever, fast or labored breathing, bluish lips, persistent refusal to feed, excessive sleepiness, vomiting all liquids, sunken eyes with dry tongue, or prolonged unexplained crying.",
      },
      {
        question: "How can parents book a consultation with Dr. Surekha Meena in Saharanpur?",
        answer: "Parents can book an OPD slot via the hospital website booking form or register in person between 10:00 AM and 01:00 PM at Saharanpur Charitable Hospital, opposite District Jail on Dehradun Road, Saharanpur.",
      },
    ],
  },

{
  id: "6",
  name: "Dr. Himanshu Verma",
  slug: "dr-himanshu-verma",
  specialty: "Orthopedics / Joint Replacement",
  image: "/doctors/himanshu_verma__saharanpur_charitable_hospital.png",
  Experience: "5 years +",
  Qualification: "MBBS, MS (Orthopaedics)",
  consultationFee: "₹100",
  opdTimings: { evening: "05:00 PM - 07:00 PM" },
  doctorType: "Visiting Consultant",
  email: "saharanpurcharitablehospital@gmail.com",
  location: "Saharanpur Charitable Hospital and Research Institute, Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur, Uttar Pradesh, India - 247001",
  about: "Dr. Himanshu Verma is an MS Orthopaedics specialist with expertise in trauma care, joint replacement, arthroscopy, deformity correction, and pelvic & acetabular surgery. He is committed to evidence-based treatment and patient-centric care to improve mobility and quality of life.",
  socials: { twitter: "", facebook: "", instagram: "", linkedin: "" },
  registrationNumber: null,
  departmentSlug: "orthopedics",
  departmentName: "Orthopedics & Joint Replacement",
  conditionsTreated: [
    "Bone Fractures & Complex Trauma",
    "Knee & Hip Joint Pain",
    "Joint Stiffness & Mobility Problems",
    "Shoulder & Wrist Conditions",
    "Spine-Related Conditions",
    "Orthopaedic Deformities",
    "Pelvic & Acetabular Injuries",
  ],
  proceduresOffered: [
    "Total & Partial Knee Replacement",
    "Hip Replacement Surgery",
    "Joint Replacement Surgery",
    "Arthroscopic Joint Surgery",
    "Hand & Wrist Surgery",
    "Shoulder Replacement Surgery",
    "Pelvic & Acetabular Surgery",
    "Trauma & Fracture Management",
    "Spine Surgery",
  ],
  languagesSpoken: ["Hindi", "English"],
  faqs: [
    {
      question: "Which orthopedic doctor in Saharanpur should I consult for joint pain and fractures?",
      answer: "Dr. Himanshu Verma (MBBS, MS Orthopaedics) is an orthopedic specialist with expertise in trauma care, joint replacement, arthroscopy, and deformity correction at Saharanpur Charitable Hospital, Dehradun Road, Saharanpur.",
    },
    {
      question: "Does Dr. Himanshu Verma perform knee and hip replacement surgery?",
      answer: "Dr. Himanshu Verma has expertise in joint replacement procedures, including knee replacement, hip replacement, and shoulder replacement surgery.",
    },
    {
      question: "What are Dr. Himanshu Verma's OPD timings and consultation fees?",
      answer: "Dr. Himanshu Verma is available for evening OPD consultations from 05:00 PM to 07:00 PM at Saharanpur Charitable Hospital. The consultation fee is ₹100.",
    },
    {
      question: "What orthopedic conditions does Dr. Himanshu Verma treat?",
      answer: "His areas of expertise include hand and wrist conditions, hip and knee joint problems, shoulder conditions, spine-related problems, orthopaedic trauma, and deformity correction.",
    },
    {
      question: "How can I book an appointment with Dr. Himanshu Verma?",
      answer: "Patients can request an appointment through the hospital website or visit the registration counter at Saharanpur Charitable Hospital, Jail Chungi, Dehradun Road, Saharanpur.",
    },
  ],
},

];

export function getDoctorBySlug(slug?: string): Doctor | undefined {
  if (!slug) return undefined;
  return doctorsData.find((d) => d.slug === slug)   ;
}
