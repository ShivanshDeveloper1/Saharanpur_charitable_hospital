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
  aboutHindi?: string;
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
    Experience: "10+ years of surgical experience",
    Qualification: "MBBS, MS, FIJR (Fellowship in Joint Replacement), Gold Medallist",
    consultationFee: "₹100",
    opdTimings: { morning: "11:00 AM - 02:00 PM" , evening:"6:00 PM - 9:00 PM" },
    email: "saharanpurcharitablehospital@gmail.com",
        videoUrl: "https://res.cloudinary.com/dwyiwzh2b/video/upload/v1796126320/saamarthya_upload_czrvde.mp4",
    location: "Saharanpur Charitable Hospital and Research Institute, Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur, Uttar Pradesh, India - 247001",
    about: "Dr. Saamarthya Gupta is an orthopedic surgeon with MBBS, MS, and FIJR (Fellowship in Joint Replacement). He is a Gold Medallist and has 10+ years of surgical experience.",
    aboutHindi: "डॉ. सामर्थ्य गुप्ता (MBBS, MS, FIJR – जॉइंट रिप्लेसमेंट फेलोशिप, गोल्ड मेडलिस्ट) सहारनपुर चैरिटेबल हॉस्पिटल में ऑर्थोपेडिक सर्जन हैं और उन्हें 10+ वर्षों का सर्जिकल अनुभव है। OPD समय: सुबह 11:00 से 2:00 और शाम 6:00 से 9:00 बजे तक। पहली विजिट फीस ₹100 और 1 वर्ष के भीतर फॉलो-अप ₹50 है।",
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
        question: "What qualifications does Dr. Saamarthya Gupta have?",
        answer: "Dr. Saamarthya Gupta has MBBS, MS, and FIJR (Fellowship in Joint Replacement) qualifications and is a Gold Medallist. He has 10+ years of surgical experience.",
      },
      {
        question: "Which orthopedic doctor in Saharanpur should I consult for severe knee or joint pain?",
        answer: "Dr. Saamarthya Gupta is the orthopedic surgeon at Saharanpur Charitable Hospital. His qualifications include MBBS, MS, FIJR (Fellowship in Joint Replacement), and Gold Medallist. Patients can request a consultation for orthopedic concerns in Saharanpur.",
      },
      {
        question: "Does Dr. Saamarthya Gupta perform joint replacement surgery and treat complex fractures?",
        answer: "Dr. Saamarthya Gupta's listed procedures include total and partial knee replacement, hip replacement, arthroscopic joint surgery, and trauma and fracture fixation. Whether a procedure is appropriate depends on an individual assessment.",
      },
      {
        question: "What are Dr. Saamarthya Gupta's OPD timings and consultation fee in Saharanpur?",
        answer: "OPD hours are 11:00 AM–2:00 PM and 6:00 PM–9:00 PM. The fee is ₹100 for a first visit and ₹50 for a follow-up within one year. Please contact the hospital to confirm the schedule for the day you plan to visit.",
      },
      {
        question: "When should I visit an orthopedic surgeon instead of managing pain with routine painkillers?",
        answer: "Consider arranging an orthopedic assessment for persistent joint swelling, difficulty walking, instability, ongoing stiffness, or pain after a sports injury or fall. A clinician can assess the cause and discuss appropriate next steps.",
      },
      {
        question: "What medical reports should I bring for my consultation with Dr. Saamarthya Gupta?",
        answer: "Bring any previous X-rays, MRI or CT scans, prescriptions, and relevant medical reports if available. A list of current medicines can also help the doctor review your history.",
      },
      {
        question: "How can I book an appointment with Dr. Saamarthya Gupta at Saharanpur Charitable Hospital?",
        answer: "You can request an appointment through the form on this website or contact the hospital before visiting. The hospital is at Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur.",
      },
    ],
  },
  {
    id: "2",
    name: "Dr. Rajendran Pillai",
    slug: "dr-rajendran-pillai",
    specialty: "General Physician",
    image: "/doctors/rajendra_pillai_General Medicine.jpeg",
    Experience: "40+ years",
    Qualification: "MBBS, MD (General Medicine)",
    consultationFee: "₹100 (₹50 follow-up within 7 days)",
    doctorType: "Senior General Physician (MD Medicine)",
    opdTimings: { morning: "11:00 AM - 02:00 PM" },
    email: "saharanpurcharitablehospital@gmail.com",
    location: "Saharanpur Charitable Hospital and Research Institute, Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur, Uttar Pradesh, India - 247001",
    about: "Dr. Rajendran Pillai (MBBS, MD – General Medicine) is a Senior General Physician in Saharanpur with over 40 years of clinical experience in internal medicine and primary adult healthcare. At Saharanpur Charitable Hospital (Jail Chungi, Dehradun Road), he provides thorough clinical evaluations and structured follow-up care for Type 2 diabetes, hypertension, thyroid and cholesterol disorders, respiratory infections, and acute fevers such as dengue, typhoid, and malaria. He conducts morning OPD consultations from 11:00 AM to 2:00 PM at a charitable consultation fee of ₹100 (₹50 follow-up within 7 days).",
    aboutHindi: "डॉ. राजेंद्रन पिल्लई (MBBS, MD – जनरल मेडिसिन) सहारनपुर के एक वरिष्ठ जनरल फिजिशियन हैं, जिन्हें आंतरिक चिकित्सा में 40 से अधिक वर्षों का अनुभव है। वे सहारनपुर चैरिटेबल हॉस्पिटल (जेल चुंगी, देहरादून रोड) में प्रतिदिन सुबह 11:00 बजे से दोपहर 2:00 बजे तक OPD में परामर्श देते हैं। उनकी परामर्श फीस ₹100 (7 दिनों के भीतर फॉलो-अप ₹50) है।",
       videoUrl: "https://res.cloudinary.com/dwyiwzh2b/video/upload/v1796126359/Pillai_nilae_1__use_thise_one_xopqsk.mp4",
    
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
        question: "What are Dr. Rajendran Pillai's qualifications and experience?",
        answer: "Dr. Rajendran Pillai holds MBBS and MD (General Medicine) qualifications and brings over 40 years of clinical practice in diagnosing and managing adult medical conditions.",
      },
      {
        question: "What are Dr. Rajendran Pillai's OPD timings and consultation fee in Saharanpur?",
        answer: "Dr. Rajendran Pillai conducts morning OPD consultations from 11:00 AM to 2:00 PM at Saharanpur Charitable Hospital, Jail Chungi, Dehradun Road, Saharanpur. The consultation fee is ₹100 for a new visit and ₹50 for a follow-up visit within 7 days.",
      },
      {
        question: "Which medical conditions does Dr. Rajendran Pillai treat?",
        answer: "Dr. Pillai evaluates and manages Type 2 diabetes, high blood pressure (hypertension), persistent fevers (dengue, malaria, typhoid), seasonal viral infections, respiratory and chest infections, thyroid and cholesterol imbalances, and senior citizen health concerns.",
      },
      {
        question: "Does Dr. Pillai review routine health checkup and lab reports?",
        answer: "Yes. Dr. Pillai reviews complete blood counts (CBC), HbA1c, lipid profiles, liver and kidney panels, thyroid tests, and ECG reports to guide ongoing care and lifestyle adjustments.",
      },
      {
        question: "How can patients from Saharanpur and nearby tehsils consult Dr. Pillai?",
        answer: "Patients from Saharanpur, Deoband, Behat, Nakur, and Gangoh can book an appointment online or walk in at the SCHARI OPD registration desk between 11:00 AM and 2:00 PM at Jail Chungi, Dehradun Road.",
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
    about: "Expert general surgeon specializing in laparoscopic procedures, emergency trauma management, and soft-tissue surgeries with a patient-first focus. Dr. Ratnakar (MBBS, MS General Surgery) has 10+ years of surgical experience and consults at Saharanpur Charitable Hospital, Jail Chungi, Dehradun Road, Saharanpur. His listed areas include laparoscopic gallbladder surgery, hernia repair, appendectomy, and treatment of piles, fissures, and fistula.",
    aboutHindi: "डॉ. रत्नाकर (MBBS, MS – जनरल सर्जरी) सहारनपुर चैरिटेबल हॉस्पिटल में जनरल एवं लेप्रोस्कोपिक सर्जन हैं और उन्हें 10+ वर्षों का सर्जिकल अनुभव है। वे हर्निया, पित्त की पथरी, अपेंडिक्स, बवासीर (पाइल्स), फिशर और फिस्टुला जैसी समस्याओं में परामर्श देते हैं। OPD परामर्श फीस ₹100 है।",
    socials: { twitter: "", facebook: "", instagram: "", linkedin: "" },
      videoUrl: "https://res.cloudinary.com/dwyiwzh2b/video/upload/v1796627065/ratnakar_saharanpur_charitable_hospital_v5icps.mp4",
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
        answer: "Dr. Ratnakar is available for evening consultations from 04:00 PM to 06:00 PM at Saharanpur Charitable Hospital on Dehradun Road. The OPD consultation fee is ₹100. Emergency surgical triage and trauma support are available round-the-clock.",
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
    slug: "dr-javeria-fatimah",
    specialty: "Gynaecology & Obstetrics",
    image: "/doctors/Javeria_Fatimah_ gynecologist.jpeg",
    Experience: "8+ years",
    Qualification: "MBBS, DGO (Gynaecology)",
    consultationFee: "₹100",
    opdTimings: { morning: "11:00 AM - 06:00 PM" },
    email: "saharanpurcharitablehospital@gmail.com",
    location: "Saharanpur Charitable Hospital and Research Institute, Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur, Uttar Pradesh, India - 247001",
    about: "Dr. Javeria Fatimah holds an MBBS and DGO in Gynaecology and has more than 8 years of clinical experience. Her listed clinical focus includes antenatal and high-risk pregnancy care, PCOS/PCOD, menstrual irregularities, uterine fibroids, ovarian cysts, adolescent health, and postnatal care. She speaks Hindi, English, and Urdu and consults at Saharanpur Charitable Hospital daily from 11:00 AM to 6:00 PM.",
    aboutHindi: "डॉ. जवेरिया फ़ातिमा (MBBS, DGO – स्त्री रोग) सहारनपुर चैरिटेबल हॉस्पिटल में स्त्री रोग एवं प्रसूति विशेषज्ञ हैं और उन्हें 8+ वर्षों का क्लिनिकल अनुभव है। वे गर्भावस्था देखभाल, हाई-रिस्क प्रेगनेंसी, PCOS/PCOD, पीरियड्स की समस्या, फाइब्रॉइड और ओवेरियन सिस्ट में परामर्श देती हैं। OPD प्रतिदिन सुबह 11:00 से शाम 6:00 बजे तक; पहली फीस ₹100 और 1 वर्ष के भीतर फॉलो-अप ₹50। वे हिंदी, अंग्रेज़ी और उर्दू बोलती हैं।",
    socials: { twitter: "", facebook: "", instagram: "", linkedin: "" },
    registrationNumber: "75259",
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
        question: "Where can I consult Dr. Javeria Fatimah, a gynecologist and obstetrician in Saharanpur?",
        answer: "Dr. Javeria Fatimah consults at Saharanpur Charitable Hospital and Research Institute, Jail Chungi, Dehradun Road, opposite District Jail, Beribagh, Saharanpur.",
      },
      {
        question: "What qualifications and experience does Dr. Javeria Fatimah have?",
        answer: "Dr. Javeria Fatimah holds an MBBS and DGO in Gynaecology and has more than 8 years of clinical experience. She speaks Hindi, English, and Urdu.",
      } ,
      {
        question: "What women's health concerns can I discuss with Dr. Javeria Fatimah?",
        answer: "Her listed areas of clinical focus include pregnancy care, high-risk pregnancy, PCOS/PCOD and hormonal concerns, menstrual irregularities, uterine fibroids, ovarian cysts, pelvic pain, reproductive infections, and adolescent health.",
      },
      {
        question: "What pregnancy and maternity care does Dr. Javeria Fatimah provide?",
        answer: "Her listed services include antenatal care and fetal monitoring, care related to normal delivery and cesarean section, and postnatal recovery and lactation guidance. The appropriate care plan depends on each patient's clinical assessment.",
      },
      {
        question: "What are Dr. Javeria Fatimah's OPD hours and consultation fees?",
        answer: "Dr. Javeria Fatimah's OPD is open every day from 11:00 AM to 6:00 PM. The first consultation is ₹100. A follow-up visit within one year is ₹50.",
      },
      {
        question: "How can I book an appointment with Dr. Javeria Fatimah at Saharanpur Charitable Hospital?",
        answer: "Use the Book Appointment option on the hospital website or call the hospital to confirm appointment availability. The hospital is at Jail Chungi, Dehradun Road, opposite District Jail, Beribagh, Saharanpur.",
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
    opdTimings: { morning: "11:00 AM - 01:00 AM", evening:"6:00 PM - 7:00 PM " },
    email: "saharanpurcharitablehospital@gmail.com",
    location: "Saharanpur Charitable Hospital and Research Institute, Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur, Uttar Pradesh, India - 247001",
    about: "Dedicated Paediatrician with over 10 years of experience in newborn care, childhood growth and development, immunizations, and paediatric emergency management. Dr. Surekha Meena (MBBS, DCH, DNB Paediatrics) consults at Saharanpur Charitable Hospital, Jail Chungi, Dehradun Road, Saharanpur. Her listed services include childhood vaccination (IAP schedule), newborn screening, growth and milestone tracking, and infant feeding guidance.",
    aboutHindi: "डॉ. सुरेखा मीणा (MBBS, DCH, DNB – शिशु रोग) सहारनपुर चैरिटेबल हॉस्पिटल में शिशु रोग विशेषज्ञ हैं और उन्हें 10+ वर्षों का अनुभव है। वे नवजात शिशु देखभाल, बच्चों का टीकाकरण, ग्रोथ व विकास की निगरानी, बुखार, अस्थमा, दस्त और पोषण संबंधी समस्याओं में परामर्श देती हैं। OPD परामर्श फीस ₹100 है।",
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
        answer: "Dr. Surekha Meena is available for morning and evening pediatric consultations from 11:00 AM to 01:00 AM and   6:00 PM - 7:00 PM       at  Saharanpur Charitable Hospital, Jail Chungi, Dehradun Road, Saharanpur. The consultation fee is ₹100, providing accessible healthcare for infants and children.",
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
  videoUrl:"https://res.cloudinary.com/dwyiwzh2b/video/upload/v1796628070/dr_himanshu_verma_saharanpur_charitable_hospital_khebjf.mp4",
  doctorType: "Visiting Consultant",
  email: "saharanpurcharitablehospital@gmail.com",
  location: "Saharanpur Charitable Hospital and Research Institute, Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur, Uttar Pradesh, India - 247001",
  about: "Dr. Himanshu Verma is an MS Orthopaedics specialist with expertise in trauma care, joint replacement, arthroscopy, deformity correction, and pelvic & acetabular surgery. He is committed to evidence-based treatment and patient-centric care to improve mobility and quality of life.",
  aboutHindi: "डॉ. हिमांशु वर्मा (MBBS, MS ऑर्थोपेडिक्स) सहारनपुर चैरिटेबल हॉस्पिटल में विजिटिंग कंसल्टेंट हैं, जिन्हें ट्रॉमा केयर, जॉइंट रिप्लेसमेंट, आर्थ्रोस्कोपी और डिफॉर्मिटी करेक्शन में 5+ वर्षों का अनुभव है। शाम की OPD: 5:00 PM से 7:00 PM, परामर्श फीस ₹100।",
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
