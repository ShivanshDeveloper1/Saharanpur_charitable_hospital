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
  videoPoster?: string;
  videoUploadDate?: string;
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
    specialty: "Orthopaedics & Joint Replacement",
    image: "/doctors/samarthya_gupta_orthopaedic_surgeon.png",
    Experience: "10 years of surgical experience",
    Qualification: "MBBS, MS (Orthopaedics), FIJR (Fellowship in Joint Replacement)",
    consultationFee: "₹100",
    doctorType: "Orthopaedic Surgeon",
    opdTimings: { morning: "11:00 AM - 02:00 PM" },
    email: "saharanpurcharitablehospital@gmail.com",
        videoUrl: "https://res.cloudinary.com/dwyiwzh2b/video/upload/v1796126320/saamarthya_upload_czrvde.mp4",
    location: "Saharanpur Charitable Hospital And Research Institute, Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur, Uttar Pradesh, India - 247001",
       about: "Dr. Saamarthya Gupta is an orthopaedic surgeon and joint specialist at Saharanpur Charitable Hospital in Saharanpur. He holds MBBS, MS (Orthopaedics), and FIJR (Fellowship in Joint Replacement). His clinical work includes assessing adult bone and joint conditions such as osteoarthritis, knee and hip pain, ligament injuries, fractures, trauma, and spine-related or sciatic back pain. Depending on the diagnosis, care may include total or partial knee replacement, hip replacement, arthroscopic joint surgery, fracture fixation, joint injections including PRP therapy, or post-surgical rehabilitation. Suitability for a procedure is determined through an individual clinical assessment. Morning OPD hours are Monday to Saturday, 11:00 AM to 2:00 PM (closed Sunday); the consultation fee is ₹100 for a first visit and ₹50 for a follow-up within 7 days.",
    aboutHindi: "डॉ. सामर्थ्य गुप्ता (MBBS, MS – Orthopaedics, FIJR – Fellowship in Joint Replacement) सहारनपुर चैरिटेबल हॉस्पिटल में हड्डी एवं जोड़ रोग विशेषज्ञ (ऑर्थोपेडिक सर्जन) हैं। वे वयस्कों में ऑस्टियोआर्थराइटिस, घुटने और कूल्हे के दर्द, लिगामेंट की चोट, फ्रैक्चर, ट्रॉमा और रीढ़ या साइटिका से जुड़ी समस्याओं का आकलन करते हैं। जांच के अनुसार उपचार में घुटने और कूल्हे का रिप्लेसमेंट, आर्थ्रोस्कोपिक जॉइंट सर्जरी, फ्रैक्चर फिक्सेशन, PRP सहित जॉइंट इंजेक्शन या सर्जरी के बाद पुनर्वास शामिल हो सकता है। किसी प्रक्रिया की उपयुक्तता व्यक्तिगत चिकित्सकीय जांच के बाद तय होती है। OPD सोमवार से शनिवार (रविवार बंद) सुबह 11:00 बजे से दोपहर 2:00 बजे तक है। पहली विजिट फीस ₹100 और 7 दिनों के भीतर फॉलो-अप फीस ₹50 है।",
    socials: { twitter: "", facebook: "", instagram: "", linkedin: "" },
    registrationNumber: "UPMC-69937",
    departmentSlug: "orthopaedics",
    departmentName: "Orthopaedics & Joint Replacement",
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
        answer: "Dr. Saamarthya Gupta holds MBBS, MS (Orthopaedics), and FIJR (Fellowship in Joint Replacement), with 10 years of surgical experience.",
      },
      {
        question: "Which orthopaedic conditions can I consult Dr. Saamarthya Gupta for in Saharanpur?",
        answer: "Dr. Saamarthya Gupta evaluates adult bone, joint, and spine conditions including osteoarthritis, knee and hip pain, ACL and PCL ligament tears, bone fractures, trauma, and sciatica at Saharanpur Charitable Hospital.",
      },
      {
        question: "Does Dr. Saamarthya Gupta perform joint replacement surgery and treat complex fractures?",
        answer: "Dr. Saamarthya Gupta's clinical work includes total and partial knee replacement, hip replacement, arthroscopic joint surgery, and trauma and fracture fixation. Suitability for any procedure depends on an individual clinical assessment.",
      },
      {
        question: "What are Dr. Saamarthya Gupta's OPD timings and consultation fee in Saharanpur?",
        answer: "Dr. Saamarthya Gupta attends morning OPD Monday to Saturday from 11:00 AM to 2:00 PM (closed Sunday; no evening OPD). Hospital, emergency, and surgical services remain available 24/7. The consultation fee is ₹100 for a first visit and ₹50 for a follow-up visit only if the patient returns within 7 days of the first visit.",
      },
      {
        question: "What medical reports should I bring for my consultation with Dr. Saamarthya Gupta?",
        answer: "Bring a photo identity document, any previous X-rays, MRI or CT scans, prescriptions, and a list of current medicines, along with your Ayushman card or health insurance card if applicable.",
      },
      {
        question: "Is Saharanpur Charitable Hospital empanelled under Ayushman Bharat?",
        answer: "Yes, Saharanpur Charitable Hospital And Research Institute is empanelled under Ayushman Bharat. Coverage for a specific treatment depends on scheme eligibility and applicable rules; contact the hospital to confirm before proceeding.",
      },
      {
        question: "How can I book an appointment with Dr. Saamarthya Gupta at Saharanpur Charitable Hospital?",
        answer: "You can walk in to the OPD desk during consulting hours, call +91 89288 72030, or request an appointment online. The hospital is at Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur.",
      },
      {
        question: "How can I verify Dr. Saamarthya Gupta's credentials and check independent patient feedback?",
        answer: "Dr. Saamarthya Gupta holds MBBS, MS (Orthopaedics), and FIJR (Fellowship in Joint Replacement) with Uttar Pradesh Medical Council registration number UPMC-69937. Patients who wish to read independently published hospital feedback can view Saharanpur Charitable Hospital's Google Business Profile; this website does not republish or embed patient reviews.",
      },
    ],
  },
  {
    id: "2",
    name: "Dr. Rajendran Pillai",
    slug: "dr-rajendran-pillai",
    specialty: "General Medicine",
    image: "https://res.cloudinary.com/dwyiwzh2b/image/upload/v1797587012/rajendra_pillai_General_Medicine_agqs59.png",
    Experience: "Over 40 years",
    Qualification: "MBBS, MD (General Medicine)",
    consultationFee: "₹100",
    doctorType: "Physician (General Medicine)",
    opdTimings: { morning: "11:00 AM - 02:00 PM" },
    email: "saharanpurcharitablehospital@gmail.com",
    location: "Saharanpur Charitable Hospital And Research Institute, Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur, Uttar Pradesh, India - 247001",
    about: "Dr. Rajendran Pillai (MBBS, MD – General Medicine) is a physician with over 40 years of clinical experience in internal medicine. At Saharanpur Charitable Hospital, he manages Type 2 diabetes, hypertension, thyroid and cholesterol disorders, acute fevers (including dengue, typhoid, and malaria), respiratory infections, and health concerns in older adults. OPD hours are 11:00 AM to 2:00 PM; consultation is ₹100 for a first visit, with a ₹50 follow-up fee valid only within 7 days of the first visit.",
    aboutHindi: "डॉ. राजेंद्रन पिल्लई (MBBS, MD – जनरल मेडिसिन) सहारनपुर चैरिटेबल हॉस्पिटल में जनरल मेडिसिन फिजिशियन हैं और उन्हें आंतरिक चिकित्सा में 40 से अधिक वर्षों का क्लिनिकल अनुभव है। वे टाइप 2 डायबिटीज, हाई ब्लड प्रेशर, थायरॉयड व कोलेस्ट्रॉल, डेंगू, टाइफाइड, मलेरिया और श्वसन संक्रमण का उपचार करते हैं। OPD समय: सुबह 11:00 से दोपहर 2:00 बजे तक; परामर्श फीस ₹100 (7 दिनों के भीतर फॉलो-अप ₹50)।",
       videoUrl: "https://res.cloudinary.com/dwyiwzh2b/video/upload/v1796126359/Pillai_nilae_1__use_thise_one_xopqsk.mp4",
    
    socials: { twitter: "", facebook: "", instagram: "", linkedin: "" },
    registrationNumber: "UPMC-125038",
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
      "Personalised Diabetic Diet Guidance",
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
        answer: "Dr. Rajendran Pillai conducts morning OPD consultations from 11:00 AM to 2:00 PM at Saharanpur Charitable Hospital, Jail Chungi, Dehradun Road, Saharanpur. The consultation fee is ₹100 for a first visit and ₹50 for a follow-up visit only if returning within 7 days of the first visit.",
      },
      {
        question: "Which medical conditions does Dr. Rajendran Pillai treat?",
        answer: "Dr. Pillai evaluates and manages Type 2 diabetes, high blood pressure (hypertension), persistent fevers (dengue, malaria, typhoid), seasonal viral infections, respiratory and chest infections, thyroid and cholesterol imbalances, and senior citizen health concerns.",
      },
      {
        question: "Does Dr. Pillai review routine health check-up and lab reports?",
        answer: "Yes. Dr. Pillai reviews complete blood counts (CBC), HbA1c, lipid profiles, liver and kidney panels, thyroid tests, and ECG reports to guide ongoing care and lifestyle adjustments.",
      },
      {
        question: "How can patients from Saharanpur and nearby tehsils consult Dr. Pillai?",
        answer: "Patients from Saharanpur, Deoband, Behat, Nakur, and Gangoh can book an appointment online or walk in at the Saharanpur Charitable Hospital OPD registration desk between 11:00 AM and 2:00 PM (Monday to Saturday) at Jail Chungi, Dehradun Road.",
      },
    ],
  },
  {
    id: "3",
    name: "Dr. Ratnakar",
    slug: "dr-ratnakar",
    specialty: "General & Laparoscopic Surgery",
    image: "/doctors/dr_ratnakar_general_surgery.jpeg",
    Experience: "10 years",
    Qualification: "MBBS, MS (General Surgery)",
    consultationFee: "₹100",
    doctorType: "General & Laparoscopic Surgeon",
    opdTimings: { evening: "04:00 PM - 06:00 PM" },
    email: "saharanpurcharitablehospital@gmail.com",
    location: "Saharanpur Charitable Hospital And Research Institute, Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur, Uttar Pradesh, India - 247001",
    about: "Dr. Ratnakar (MBBS, MS – General Surgery) is a general surgeon with 10 years of experience at Saharanpur Charitable Hospital, Jail Chungi, Dehradun Road, Saharanpur. His clinical work includes laparoscopic gallbladder surgery, open and laparoscopic hernia repair, appendicitis, proctology (piles, fissure, and fistula), and emergency surgical care. OPD hours are 4:00 PM to 6:00 PM; consultation is ₹100 for a first visit, with a ₹50 follow-up fee valid only within 7 days of the first visit.",
    aboutHindi: "डॉ. रत्नाकर (MBBS, MS – जनरल सर्जरी) सहारनपुर चैरिटेबल हॉस्पिटल में जनरल एवं लेप्रोस्कोपिक सर्जन हैं और उन्हें 10 वर्षों का सर्जिकल अनुभव है। वे पित्त की पथरी (गॉलब्लैडर), हर्निया, अपेंडिक्स, बवासीर (पाइल्स), फिशर और फिस्टुला का परामर्श व सर्जरी करते हैं। OPD समय: शाम 4:00 से 6:00 बजे तक; पहली फीस ₹100 और 7 दिनों के भीतर फॉलो-अप ₹50 है।",
    socials: { twitter: "", facebook: "", instagram: "", linkedin: "" },
      videoUrl: "https://res.cloudinary.com/dwyiwzh2b/video/upload/v1796627065/ratnakar_saharanpur_charitable_hospital_v5icps.mp4",
    registrationNumber: "UPMC-64799",
    departmentSlug: "general-surgery",
    departmentName: "General & Laparoscopic Surgery",
    conditionsTreated: [
      "Inguinal & Umbilical Hernia",
      "Gallstones (Cholelithiasis)",
      "Acute & Chronic Appendicitis",
      "Piles (Haemorrhoids) & Anal Fissures",
      "Anal Fistula & Perianal Abscess",
      "Soft Tissue Lipomas & Cysts",
    ],
    proceduresOffered: [
      "Laparoscopic Gallbladder Surgery",
      "Hernia Repair (Open & Laparoscopic)",
      "Laparoscopic Appendectomy",
      "Anorectal Surgeries (Piles/Fissure/Fistula)",
      "Minor Surgical Excisions & Biopsies",
      "Trauma & Emergency Surgical Care",
    ],
    languagesSpoken: ["Hindi", "English"],
    faqs: [
      {
        question: "Does Dr. Ratnakar treat piles, fissures, and fistula in Saharanpur?",
        answer: "Yes. Dr. Ratnakar assesses and treats anorectal conditions including piles (haemorrhoids), anal fissures, perianal abscesses, and fistula. Depending on clinical evaluation, management may include non-surgical care, dietary guidance, or surgical procedures.",
      },
      {
        question: "What are Dr. Ratnakar's OPD timings and consultation charges?",
        answer: "Dr. Ratnakar is available for evening OPD consultations from 4:00 PM to 6:00 PM at Saharanpur Charitable Hospital, Jail Chungi, Dehradun Road. The consultation fee is ₹100 for a first visit and ₹50 for a follow-up visit only if returning within 7 days of the first visit. Emergency surgical assessment is available 24 hours.",
      },
      {
        question: "What symptoms of appendicitis or gallstones require prompt surgical evaluation?",
        answer: "Sharp or escalating pain in the lower right abdomen, or intense pain in the upper right abdomen after meals—especially with nausea, vomiting, or fever—requires prompt surgical assessment.",
      },
      {
        question: "Does Dr. Ratnakar perform both open and laparoscopic surgery?",
        answer: "Yes. Both open and laparoscopic (keyhole) surgical methods are performed depending on the condition and clinical assessment. Suitability, risks, and recovery expectations are discussed individually before any procedure.",
      },
      {
        question: "How do I book a consultation with Dr. Ratnakar at Saharanpur Charitable Hospital?",
        answer: "You can walk in to the OPD desk between 4:00 PM and 6:00 PM, call +91 89288 72030, or request an appointment via the hospital website.",
      },
    ],
  },
  {
    id: "4",
    name: "Dr. Javeria Fatimah",
    slug: "dr-javeria-fatimah",
    specialty: "Gynaecology & Obstetrics",
    image: "/doctors/Javeria_Fatima_Gynaecologis.png",
    Experience: "8 years",
    Qualification: "MBBS, DGO (Gynaecology)",
    consultationFee: "₹100",
    doctorType: "Gynaecologist & Obstetrician",
    opdTimings: { morning: "11:00 AM - 06:00 PM" },
    email: "saharanpurcharitablehospital@gmail.com",
    location: "Saharanpur Charitable Hospital And Research Institute, Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur, Uttar Pradesh, India - 247001",
    about: "Dr. Javeria Fatimah holds an MBBS and DGO in Gynaecology and has 8 years of clinical experience. Her clinical work covers antenatal and high-risk pregnancy care, PCOS/PCOD, menstrual irregularities, uterine fibroids, ovarian cysts, adolescent and menopausal health, and postnatal care. She speaks Hindi, English, and Urdu and consults at Saharanpur Charitable Hospital Monday to Saturday from 11:00 AM to 6:00 PM (OPDs are closed on Sunday; 24/7 emergency care is available).",
    aboutHindi: "डॉ. जवेरिया फ़ातिमा (MBBS, DGO – स्त्री रोग) सहारनपुर चैरिटेबल हॉस्पिटल में स्त्री रोग एवं प्रसूति विशेषज्ञ हैं और उन्हें 8 वर्षों का क्लिनिकल अनुभव है। वे गर्भावस्था देखभाल, हाई-रिस्क प्रेगनेंसी, PCOS/PCOD, अनियमित पीरियड्स, फाइब्रॉइड, ओवेरियन सिस्ट और प्रसवोत्तर देखभाल में परामर्श देती हैं। OPD सोमवार से शनिवार सुबह 11:00 से शाम 6:00 बजे तक (रविवार को OPD बंद, 24×7 इमरजेंसी उपलब्ध); पहली फीस ₹100 और 7 दिनों के भीतर फॉलो-अप ₹50। वे हिंदी, अंग्रेज़ी और उर्दू बोलती हैं।",
    socials: { twitter: "", facebook: "", instagram: "", linkedin: "" },
    registrationNumber: "UPMC-75259",
    departmentSlug: "gynaecology",
    videoUrl:'https://res.cloudinary.com/dwyiwzh2b/video/upload/v1797230218/madam-last_jweoz8.mp4',
    departmentName: "Gynaecology & Obstetrics",
    conditionsTreated: [
      "Antenatal & High-Risk Pregnancy",
      "PCOS / PCOD & Hormonal Disorders",
      "Menstrual Irregularities & Heavy Bleeding",
      "Uterine Fibroids & Ovarian Cysts",
      "Pelvic Pain & Reproductive Infections",
      "Adolescent & Menopausal Health",
    ],
    proceduresOffered: [
      "Antenatal Care & Foetal Monitoring",
      "Normal Delivery & Caesarean Section (C-Section)",
      "Obstetric & Gynaecological Ultrasound",
      "Gynaecological Laparoscopic Procedures",
      "Cervical Cancer Screening (Pap Smears)",
      "Infertility Counselling & Evaluation",
      "Postnatal Recovery & Lactation Guidance",
    ],
    languagesSpoken: ["Hindi", "English", "Urdu"],
    faqs: [
      {
        question: "Where can I consult Dr. Javeria Fatimah in Saharanpur?",
        answer: "Dr. Javeria Fatimah consults at Saharanpur Charitable Hospital And Research Institute, Jail Chungi, Dehradun Road, opposite District Jail, Beribagh, Saharanpur.",
      },
      {
        question: "What qualifications and experience does Dr. Javeria Fatimah have?",
        answer: "Dr. Javeria Fatimah holds an MBBS and DGO in Gynaecology with 8 years of clinical experience (Registration No. 75259). She speaks Hindi, English, and Urdu.",
      },
      {
        question: "What women's health concerns can I discuss with Dr. Javeria Fatimah?",
        answer: "Her clinical work covers antenatal and high-risk pregnancy care, PCOS/PCOD, menstrual irregularities, uterine fibroids, ovarian cysts, pelvic pain, reproductive infections, and adolescent and menopausal health.",
      },
      {
        question: "What pregnancy and maternity care does Dr. Javeria Fatimah provide?",
        answer: "Services include antenatal check-ups and monitoring, normal and operative delivery (C-section), in-house ultrasound (PCPNDT Act registered; foetal sex is never disclosed), and postnatal recovery and lactation guidance.",
      },
      {
        question: "What are Dr. Javeria Fatimah's OPD hours and consultation fees?",
        answer: "Dr. Javeria Fatimah's OPD is open Monday to Saturday from 11:00 AM to 6:00 PM (closed on Sunday; 24/7 emergency care is available). The first consultation is ₹100, and a follow-up visit is ₹50 only if the patient returns within 7 days of the first visit.",
      },
      {
        question: "How can I book an appointment with Dr. Javeria Fatimah at Saharanpur Charitable Hospital?",
        answer: "Walk in to the OPD desk during consulting hours, call +91 89288 72030, or use the Book Appointment form on this website.",
      },
    ],
  },
  {
    id: "5",
    name: "Dr. Surekha Meena",
    slug: "dr-surekha-meena",
    specialty: "Paediatrics",
    image: "/doctors/surekha_meena_paediatrics.jpeg",
    Experience: "10 years",
    Qualification: "MBBS, DCH, DNB (Paediatrics)",
    consultationFee: "₹100",
    doctorType: "Paediatrician",
    opdTimings: { morning: "11:00 AM - 01:00 PM", evening: "06:00 PM - 07:00 PM" },
    email: "saharanpurcharitablehospital@gmail.com",
    location: "Saharanpur Charitable Hospital And Research Institute, Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur, Uttar Pradesh, India - 247001",
    about: "Dr. Surekha Meena (MBBS, DCH, DNB – Paediatrics) is a paediatrician with 10 years of experience at Saharanpur Charitable Hospital, Jail Chungi, Dehradun Road, Saharanpur. Her clinical work covers newborn care, infant feeding, childhood illness, immunisation (national and IAP schedules), and growth and developmental monitoring. OPD hours are 11:00 AM to 1:00 PM and 6:00 PM to 7:00 PM; consultation is ₹100 for a first visit, with a ₹50 follow-up fee valid only within 7 days of the first visit.",
    aboutHindi: "डॉ. सुरेखा मीणा (MBBS, DCH, DNB – शिशु रोग) सहारनपुर चैरिटेबल हॉस्पिटल में शिशु रोग विशेषज्ञ हैं और उन्हें 10 वर्षों का अनुभव है। वे नवजात शिशु देखभाल, बच्चों का टीकाकरण, ग्रोथ व विकास की निगरानी, बुखार, अस्थमा, दस्त और पोषण संबंधी समस्याओं में परामर्श देती हैं। OPD समय: सुबह 11:00 से दोपहर 1:00 और शाम 6:00 से 7:00 बजे तक; पहली फीस ₹100 और 7 दिनों के भीतर फॉलो-अप ₹50 है।",
    socials: { twitter: "", facebook: "", instagram: "", linkedin: "" },
    registrationNumber: "UPMC-86354",
    departmentSlug: "paediatrics",
    departmentName: "Paediatrics & Child Care",
    videoUrl: "https://res.cloudinary.com/dwyiwzh2b/video/upload/v1795853340/real_introducation_surekha_meena_paedratics_sahran_zrmuki.mp4",
    conditionsTreated: [
      "Childhood Viral Fevers & Infections",
      "Paediatric Asthma & Allergic Cough",
      "Newborn Jaundice & Infant Colic",
      "Childhood Diarrhoea & Dehydration",
      "Feeding Difficulty & Poor Weight Gain",
      "Growth & Developmental Concerns",
    ],
    proceduresOffered: [
      "Childhood Immunisation (National & IAP Schedules)",
      "Newborn Review & Clinical Screening",
      "Growth & Milestone Development Tracking",
      "Paediatric Emergency & 24/7 NICU Support",
      "Infant Nutritional & Feeding Guidance",
      "Inpatient Paediatric Care",
    ],
    languagesSpoken: ["Hindi", "English"],
    faqs: [
      {
        question: "What qualifications and experience does Dr. Surekha Meena have?",
        answer: "Dr. Surekha Meena holds MBBS, DCH, and DNB in Paediatrics with 10 years of clinical experience in newborn care, infant feeding, childhood illness, immunisation, and developmental monitoring at Saharanpur Charitable Hospital.",
      },
      {
        question: "Does Dr. Surekha Meena provide both national schedule and IAP childhood vaccines?",
        answer: "Yes. She provides vaccines in the national immunisation schedule as well as additional vaccines advised by the Indian Academy of Paediatrics (IAP), and issues an immunisation card at the first visit to record every dose given.",
      },
      {
        question: "What childhood conditions does Dr. Surekha Meena treat at Saharanpur Charitable Hospital?",
        answer: "She treats newborn care and jaundice, feeding difficulty and poor weight gain, childhood asthma and wheezing, fevers and infections, diarrhoea and dehydration, and growth and developmental concerns.",
      },
      {
        question: "What are Dr. Surekha Meena's OPD timings and consultation fee?",
        answer: "Dr. Surekha Meena conducts OPD consultations from 11:00 AM to 1:00 PM and 6:00 PM to 7:00 PM at Saharanpur Charitable Hospital, Jail Chungi, Dehradun Road, Saharanpur. The consultation fee is ₹100 for a first visit and ₹50 for a follow-up visit only if returning within 7 days of the first visit.",
      },
      {
        question: "When should my newborn be brought for the first follow-up after delivery at Saharanpur Charitable Hospital?",
        answer: "Newborns delivered at the hospital are reviewed by our paediatrician before discharge, and parents are asked to bring the baby back on day seven. The follow-up appointment is given at discharge.",
      },
      {
        question: "How can parents book a consultation with Dr. Surekha Meena in Saharanpur?",
        answer: "Parents can walk in to the OPD desk during consulting hours (11:00 AM–1:00 PM and 6:00 PM–7:00 PM), call +91 89288 72030, or request an appointment via the hospital website.",
      },
    ],
  },

{
  id: "6",
  name: "Dr. Himanshu Verma",
  slug: "dr-himanshu-verma",
  specialty: "Orthopaedics & Joint Replacement",
  image: "/doctors/himanshu_verma__saharanpur_charitable_hospital.png",
  Experience: "5 years",
  Qualification: "MBBS, MS (Orthopaedics)",
  consultationFee: "₹100",
  opdTimings: { evening: "05:00 PM - 07:00 PM" },
  videoUrl:"https://res.cloudinary.com/dwyiwzh2b/video/upload/v1796628070/dr_himanshu_verma_saharanpur_charitable_hospital_khebjf.mp4",
  doctorType: "Visiting Consultant",
  email: "saharanpurcharitablehospital@gmail.com",
  location: "Saharanpur Charitable Hospital And Research Institute, Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur, Uttar Pradesh, India - 247001",
about: "Dr. Himanshu Verma (MBBS, MS – Orthopaedics) is an orthopaedic surgeon in Saharanpur with 5 years of experience. His clinical work includes trauma care, complex fractures, joint replacement, arthroscopy, deformity correction, hand, wrist, and shoulder surgery, and pelvic and acetabular surgery. He conducts evening OPD Monday to Saturday from 5:00 PM to 7:00 PM (closed Sunday) at Saharanpur Charitable Hospital; consultation is ₹100 for a first visit, with a ₹50 follow-up fee valid only within 7 days of the first visit.",
  aboutHindi: "डॉ. हिमांशु वर्मा (MBBS, MS ऑर्थोपेडिक्स) सहारनपुर चैरिटेबल हॉस्पिटल में हड्डी एवं जोड़ रोग विशेषज्ञ (विजिटिंग कंसल्टेंट) हैं। उन्हें ट्रॉमा, फ्रैक्चर, पेल्विक एवं एसिटाबुलर सर्जरी, डिफॉर्मिटी करेक्शन, आर्थ्रोस्कोपी और जॉइंट रिप्लेसमेंट में 5 वर्षों का अनुभव है। शाम की OPD: सोमवार से शनिवार शाम 5:00 से 7:00 बजे तक (रविवार बंद); पहली फीस ₹100 और 7 दिनों के भीतर फॉलो-अप ₹50 है।",
  socials: { twitter: "", facebook: "", instagram: "", linkedin: "" },
  registrationNumber: null,
  departmentSlug: "orthopaedics",
  departmentName: "Orthopaedics & Joint Replacement",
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
      question: "What qualifications and experience does Dr. Himanshu Verma have?",
      answer: "Dr. Himanshu Verma holds MBBS and MS (Orthopaedics) with 5 years of experience in trauma care, joint replacement, arthroscopy, and deformity correction at Saharanpur Charitable Hospital.",
    },
    {
      question: "Does Dr. Himanshu Verma perform knee and hip replacement surgery?",
      answer: "Yes. His clinical work includes joint replacement procedures such as knee, hip, and shoulder replacement surgery, along with arthroscopy and trauma fixation.",
    },
    {
      question: "What are Dr. Himanshu Verma's OPD timings and consultation fees?",
      answer: "Dr. Himanshu Verma is available for evening OPD consultations Monday to Saturday from 5:00 PM to 7:00 PM (closed Sunday) at Saharanpur Charitable Hospital. Hospital, emergency, and surgical services remain available 24/7. The consultation fee is ₹100 for a first visit and ₹50 for a follow-up visit only if returning within 7 days of the first visit.",
    },
    {
      question: "What orthopaedic conditions does Dr. Himanshu Verma treat?",
      answer: "His clinical areas include hand and wrist conditions, hip and knee joint problems, shoulder conditions, spine-related problems, orthopaedic trauma, pelvic and acetabular injuries, and deformity correction.",
    },
    {
      question: "How can I book an appointment with Dr. Himanshu Verma?",
      answer: "Walk in to the OPD desk between 5:00 PM and 7:00 PM, call +91 89288 72030, or request an appointment via the hospital website.",
    },
  ],
},

];

export function getDoctorBySlug(slug?: string): Doctor | undefined {
  if (!slug) return undefined;
  return doctorsData.find((d) => d.slug === slug)   ;
}
