'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Phone,
  MapPin,
  ArrowRight,
  CheckCircle2,
  Stethoscope,
  Activity,
  Heart,
  Baby,
  Building2,
  Award,
  Users,
  Sparkles,
  ChevronDown,
  Navigation,
  Calendar,
  Ambulance,
  Microscope,
  Utensils,
  CreditCard,
} from 'lucide-react';

const STATS = [
  {
    value: '24/7',
    label: 'Emergency, ICU & Trauma Care',
    detail: 'Round-the-clock doctors, critical care & ambulance',
  },
  {
    value: '5',
    label: 'Clinical Departments',
    detail: 'Orthopaedics, Medicine, Surgery, Gynaecology & Paediatrics',
  },
  {
    value: '₹100',
    label: 'First OPD Fee',
    detail: '₹50 follow-up within 7 days · Transparent pricing',
  },
  {
    value: 'Free',
    label: 'Meals for Admitted Patients',
    detail: 'Three meals a day at no charge for every admitted patient',
  },
];

interface DoctorCardInfo {
  name: string;
  role: string;
  qualification: string;
  experience: string;
  image: string;
  profileUrl: string;
}

interface DepartmentStory {
  id: string;
  departmentName: string;
  departmentSlug: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
  story: string;
  highlights: string[];
  doctors: DoctorCardInfo[];
}

const DEPARTMENT_STORIES: DepartmentStory[] = [
  {
    id: 'Orthopaedics',
    departmentName: 'Orthopaedics, Joint Replacement & Trauma Care',
    departmentSlug: '/services/Orthopaedics',
    badge: 'Joint Replacement & Trauma',
    icon: Stethoscope,
    story:
      'Previously, many families in Saharanpur travelled to Dehradun or Delhi for knee or hip replacement surgery. At Saharanpur Charitable Hospital, our orthopaedic team manages total and partial knee and hip replacements, arthroscopic ligament reconstruction (ACL/PCL), sports injuries, and 24/7 fracture and trauma care at Jail Chungi, Dehradun Road, with transparent pricing and Ayushman Bharat PM-JAY coverage for eligible patients.',
    highlights: [
      'Total & Partial Knee and Hip Replacement',
      '24/7 Complex Fracture & Trauma Fixation',
      'Arthroscopy, Sports Injury & Spine Care',
    ],
    doctors: [
      {
        name: 'Dr. Saamarthya Gupta',
        role: 'Founder & Orthopaedic Surgeon',
        qualification:
          'MBBS, MS (Orthopaedics), FIJR (Fellowship in Joint Replacement)',
        experience: '10 Years Experience',
        image: '/doctors/samarthya_gupta_orthopaedic_surgeon.jpeg',
        profileUrl: '/doctor/dr-saamarthya-gupta',
      },
      {
        name: 'Dr. Himanshu Verma',
        role: 'Visiting Consultant – Orthopaedics',
        qualification: 'MBBS, MS (Orthopaedics)',
        experience: '5 Years Experience',
        image: '/doctors/himanshu_verma__saharanpur_charitable_hospital.png',
        profileUrl: '/doctor/dr-himanshu-verma',
      },
    ],
  },
  {
    id: 'general-medicine',
    departmentName: 'General Medicine & Chronic Disease Care',
    departmentSlug: '/services/general-physician',
    badge: '40+ Years Clinical Experience',
    icon: Activity,
    story:
      'Accurate diagnosis is the foundation of responsible healthcare. Our General Medicine department serves families across Saharanpur for Type 2 diabetes, high blood pressure, thyroid and cholesterol disorders, respiratory infections, and seasonal fevers such as dengue, malaria, and typhoid. Patients receive thorough consultations and clear medication guidance backed by in-house pathology and ECG.',
    highlights: [
      'Long-Term Diabetes, BP & Thyroid Management',
      'Acute Fever, Dengue, Typhoid & Respiratory Care',
      'Preventive Health Check-ups & Older Adult Care',
    ],
    doctors: [
      {
        name: 'Dr. Rajendran Pillai',
        role: 'Consultant Physician – General Medicine',
        qualification: 'MBBS, MD (General Medicine)',
        experience: '40+ Years Experience',
        image: '/doctors/rajendra_pillai_General Medicine.jpeg',
        profileUrl: '/doctor/dr-rajendran-pillai',
      },
    ],
  },
  {
    id: 'general-surgery',
    departmentName: 'General & Laparoscopic Surgery',
    departmentSlug: '/services/general-surgery',
    badge: 'Open & Laparoscopic Surgery',
    icon: Building2,
    story:
      'Our General Surgery department performs planned and emergency procedures using both open and laparoscopic techniques. From gallbladder stones and hernia repairs to emergency appendectomies and proctology care for piles, fissure, and fistula, every procedure follows strict clinical and sterilisation protocols with 24/7 surgical casualty support.',
    highlights: [
      'Laparoscopic Gallbladder & Hernia Repair',
      'Appendectomy & 24/7 Surgical Emergencies',
      'Piles, Fissure & Fistula Care',
    ],
    doctors: [
      {
        name: 'Dr. Ratnakar',
        role: 'Consultant – General & Laparoscopic Surgery',
        qualification: 'MBBS, MS (General Surgery)',
        experience: '10 Years Experience',
        image: '/doctors/dr_ratnakar_general_surgery.jpeg',
        profileUrl: '/doctor/dr-ratnakar',
      },
    ],
  },
  {
    id: 'gynaecology',
    departmentName: 'Gynaecology, Maternity & Women’s Healthcare',
    departmentSlug: '/services/gynaecology',
    badge: 'Antenatal & Maternity Care',
    icon: Heart,
    story:
      'Our Obstetrics and Gynaecology department supports women through antenatal check-ups, normal and caesarean deliveries, and postnatal follow-up in a private, respectful setting. We also provide care for high-risk pregnancies, PCOS/PCOD, menstrual irregularities, uterine fibroids, and menopausal health, supported by in-house ultrasound and paediatric newborn review.',
    highlights: [
      'Antenatal Care, Normal Delivery & Caesarean Section',
      'High-Risk Pregnancy & Foetal Monitoring',
      'PCOS/PCOD, Fibroids & Menstrual Health Care',
    ],
    doctors: [
      {
        name: 'Dr. Javeria Fatimah',
        role: 'Consultant Gynaecologist & Obstetrician',
        qualification: 'MBBS, DGO (Gynaecology)',
        experience: '8 Years Experience',
        image: '/doctors/Javeria_Fatima_Gynaecologis.png',
        profileUrl: '/doctor/dr-javeria-fatimah',
      },
    ],
  },
  {
    id: 'Paediatrics',
    departmentName: 'Paediatrics & Neonatal Intensive Care (NICU)',
    departmentSlug: '/services/Paediatrics',
    badge: 'Dedicated NICU & Child Care',
    icon: Baby,
    story:
      'Supported by an in-house Neonatal Intensive Care Unit (NICU), our Paediatrics department cares for newborns, infants, and children. Services cover newborn jaundice, feeding and growth monitoring, childhood fevers, respiratory asthma, and complete national and Indian Academy of Paediatrics (IAP) immunisation schedules.',
    highlights: [
      '24/7 Neonatal Intensive Care (NICU) & Newborn Care',
      'Complete Childhood Immunisation (National & IAP)',
      'Paediatric Fevers, Asthma & Growth Monitoring',
    ],
    doctors: [
      {
        name: 'Dr. Surekha Meena',
        role: 'Consultant Paediatrician',
        qualification: 'MBBS, DCH, DNB (Paediatrics)',
        experience: '10 Years Experience',
        image: '/doctors/surekha_meena_paediatrics.jpeg',
        profileUrl: '/doctor/dr-surekha-meena',
      },
    ],
  },
];

const CORE_VALUES = [
  {
    title: 'Patient-First Clinical Ethics',
    description:
      'Every diagnostic test and surgical recommendation is made in the patient’s clinical interest, with honest communication and clear explanation of treatment options.',
    icon: ShieldCheck,
  },
  {
    title: 'Fixed, Transparent Pricing',
    description:
      'First-time OPD consultation is ₹100, and a follow-up visit within 7 days of the first visit is ₹50. For surgeries and inpatient admissions, we share clear estimates upfront.',
    icon: Award,
  },
  {
    title: 'Accessible Care for Every Family',
    description:
      'We serve patients across all financial backgrounds — supporting self-pay patients, cashless health insurance holders, and eligible Ayushman Bharat PM-JAY beneficiaries.',
    icon: Users,
  },
];

const PATIENT_SUPPORT_CARDS = [
  {
    title: 'Ayushman Bharat PM-JAY',
    description:
      'We are empanelled under Ayushman Bharat PM-JAY. Bring your Ayushman card and a photo identity document to the admission desk. Eligible treatment is cashless.',
    icon: ShieldCheck,
  },
  {
    title: 'Health Insurance & Cashless Treatment',
    description:
      'We are empanelled with major health insurance companies and third-party administrators (TPAs). Treatment here can be taken cashless, subject to your policy. Tell the admission desk before you are admitted.',
    icon: CreditCard,
  },
  {
    title: 'Free Meals for Every Admitted Patient',
    description:
      'Every admitted patient receives three meals a day, at no charge. This applies to all our patients, regardless of what they are being treated for or how they are paying. Please tell the ward sister if the patient has been advised a particular diet.',
    icon: Utensils,
  },
];

const ABOUT_FAQS = [
  {
    q: 'Why do families in Saharanpur choose Saharanpur Charitable Hospital for multi-speciality care?',
    a: 'Saharanpur Charitable Hospital And Research Institute provides five clinical departments, operating theatres, 24/7 ICU and NICU care, and in-house diagnostics at Jail Chungi, Dehradun Road. Families can consult experienced specialists locally without out-of-town travel stress.',
  },
  {
    q: 'What are the OPD consultation fees at Saharanpur Charitable Hospital?',
    a: 'First-time OPD consultation is ₹100, and a follow-up OPD consultation is ₹50 if the patient returns within 7 days of the first visit.',
  },
  {
    q: 'Is cashless treatment available under Ayushman Bharat PM-JAY and health insurance?',
    a: 'Yes. We are empanelled under Ayushman Bharat PM-JAY for eligible beneficiaries (bring your Ayushman card and a photo identity document) and with major health insurance companies and third-party administrators for cashless treatment, subject to your policy terms. Please inform the admission desk before admission.',
  },
  {
    q: 'Are meals provided for admitted patients?',
    a: 'Yes. Every admitted patient receives three meals a day, at no charge. This applies to all our patients, regardless of what they are being treated for or how they are paying. Please tell the ward sister if a particular diet has been advised.',
  },
  {
    q: 'Are pathology, X-ray, ECG, and ultrasound available in-house?',
    a: 'Yes. Pathology, X-ray, ECG, and ultrasound are available in-house. Most reports are issued the same day.',
  },
  {
    q: 'Does the hospital provide 24/7 emergency, ICU, and surgical services?',
    a: 'Yes. Hospital, emergency, ICU, NICU, surgical, and ambulance services operate 24 hours a day, 7 days a week. OPD consultations run Monday to Saturday and are closed on Sunday.',
  },
  {
    q: 'Which areas in and around Saharanpur does the hospital serve?',
    a: 'Located at Jail Chungi, Dehradun Road (Opposite District Jail, Beribagh), we serve patients from Beri Bagh, Numaish Camp, Behat Road, Mission Compound, Awas Vikas, Delhi Road, Behat, Sarkadi, Tiwaya, Chhutmalpur, Gagalheri, Deoband, Nakur, Gangoh, and neighbouring cities including Roorkee, Haridwar, and Shamli.',
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' as const },
  },
};

export default function AboutHospital() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-background text-foreground overflow-x-clip">
      {/* 1. HERO SECTION */}
      <section className="relative bg-primary-dark text-text-light pt-14 pb-16 sm:pt-20 sm:pb-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <Image
          src="/hospital_assets/charitable_hospital_saharanpur.avif"
          alt="Saharanpur Charitable Hospital And Research Institute Exterior at Jail Chungi, Dehradun Road"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark via-primary-dark/90 to-primary-dark/70" />

        <div className="relative z-10 mx-auto max-w-7xl grid gap-10 lg:gap-12 lg:grid-cols-12 items-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="lg:col-span-7 min-w-0 space-y-5 sm:space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-text-light/15 bg-text-light/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-medical-blue">
              <ShieldCheck className="h-4 w-4 shrink-0 text-accent-red" />
              <span>Established 2024 · Jail Chungi, Dehradun Road, Saharanpur</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-text-light">
              Saharanpur Charitable Hospital And Research Institute –{' '}
              <span className="text-medical-blue">
                Care That Treats You Like Family
              </span>
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-text-light/80 leading-relaxed max-w-2xl">
              As a <strong>multi-speciality charitable hospital in Saharanpur</strong>, we
              combine surgical and diagnostic facilities, 24/7 ICU and trauma
              readiness, and experienced specialists with transparent pricing —
              so families can access dependable healthcare close to home.
            </p>

            <div className="flex flex-wrap gap-2 pt-1 text-xs sm:text-sm font-medium">
              <span className="rounded-lg bg-text-light/10 border border-text-light/15 px-3 py-1.5 text-text-light">
                24/7 Emergency, ICU &amp; NICU
              </span>
              <span className="rounded-lg bg-text-light/10 border border-text-light/15 px-3 py-1.5 text-text-light">
                First OPD ₹100 · Follow-up ₹50 (7 Days)
              </span>
              <span className="rounded-lg bg-text-light/10 border border-text-light/15 px-3 py-1.5 text-text-light">
                Ayushman PM-JAY, Cashless &amp; Free Meals
              </span>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Link
                href="/#Book_appointment"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-accent-red px-6 py-3.5 text-sm font-semibold text-text-light shadow-lg transition-colors hover:bg-primary-darker"
              >
                <Calendar className="h-4 w-4" />
                <span>Book an Appointment</span>
              </Link>
              <a
                href="tel:+918928872030"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-text-light/25 bg-text-light/10 px-6 py-3.5 text-sm font-semibold text-text-light transition-colors hover:bg-text-light/20"
              >
                <Phone className="h-4 w-4 text-accent-red" />
                <span>24/7 Helpline: +91 89288 72030</span>
              </a>
            </div>
          </motion.div>

          {/* Hero Visual Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 min-w-0 relative"
          >
            <div className="relative overflow-hidden rounded-3xl border-4 border-text-light/15 shadow-2xl aspect-[4/3] sm:aspect-[5/4]">
              <Image
                src="/hospital_assets/charitable_hospital_saharanpur.avif"
                alt="Saharanpur Charitable Hospital Main Building at Jail Chungi, Dehradun Road, Saharanpur"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-darker/90 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-text-light">
                <p className="text-xs font-semibold uppercase tracking-wider text-medical-blue">
                  Jail Chungi, Dehradun Road, Saharanpur
                </p>
                <p className="text-sm sm:text-base font-bold">
                  Saharanpur Charitable Hospital &amp; Research Institute (SCHARI)
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. KEY IMPACT STATS STRIP */}
      <section className="relative z-20 mx-auto mt-6 sm:-mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="rounded-2xl border border-medical-line/15 bg-surface p-5 sm:p-6 shadow-md"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-accent-red">
                {stat.value}
              </div>
              <div className="mt-1.5 text-sm font-bold text-primary-dark">
                {stat.label}
              </div>
              <p className="mt-1 text-xs text-text-muted leading-relaxed">
                {stat.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. OUR ORIGIN STORY */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:py-16 lg:py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:gap-12 lg:grid-cols-12 items-center">
          {/* Left: Authentic Facility Photo Grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="lg:col-span-6 min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <div className="relative aspect-[4/3] sm:aspect-[4/5] overflow-hidden rounded-2xl border border-medical-line/15 shadow-md">
                <Image
                  src="/hospital_assets/ahranpur_chraitable_hospital_ICU.webp"
                  alt="24/7 Intensive Care Unit (ICU) at Saharanpur Charitable Hospital"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-primary-darker/90 to-transparent p-3">
                  <span className="text-xs font-semibold text-text-light">
                    24/7 Intensive Care Unit (ICU)
                  </span>
                </div>
              </div>
              <div className="rounded-2xl bg-medical-blue/60 border border-medical-line/20 p-4 sm:p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-medical-line">
                  Our Patient Commitment
                </p>
                <p className="mt-1 text-sm font-bold text-primary-dark leading-snug">
                  Ethical medical advice, honest billing, and respectful care for every family.
                </p>
              </div>
            </div>

            <div className="space-y-4 sm:pt-6">
              <div className="relative aspect-[4/3] sm:aspect-[4/5] overflow-hidden rounded-2xl border border-medical-line/15 shadow-md">
                <Image
                  src="/hospital_assets/nicu_room_saharanpur_charitable_hospital.jpg"
                  alt="Neonatal Intensive Care Unit (NICU) at Saharanpur Charitable Hospital"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-primary-darker/90 to-transparent p-3">
                  <span className="text-xs font-semibold text-text-light">
                    Dedicated NICU Nursery
                  </span>
                </div>
              </div>
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-medical-line/15 shadow-md">
                <Image
                  src="/hospital_assets/scha_interior.jpg"
                  alt="Patient Wards and Reception at Saharanpur Charitable Hospital"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-primary-darker/90 to-transparent p-2.5">
                  <span className="text-xs font-semibold text-text-light">
                    Inpatient Care &amp; Reception
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: The Narrative */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="lg:col-span-6 min-w-0 space-y-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-accent-red/10 border border-accent-red/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-accent-red">
              <Sparkles className="h-3.5 w-3.5" />
              <span>About Saharanpur Charitable Hospital</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-primary-dark">
              Multi-Speciality Hospital Care Right Here in Saharanpur
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-text-muted leading-relaxed">
              <p>
                For years, families across Saharanpur often travelled to
                Dehradun, Rishikesh, or Delhi whenever a relative needed joint
                replacement surgery, ICU care, trauma surgery after an accident,
                or newborn specialist care.
              </p>
              <p>
                <strong className="text-text-dark">
                  Shivatmay Public Charitable Trust
                </strong>{' '}
                runs{' '}
                <strong className="text-text-dark">
                  Saharanpur Charitable Hospital And Research Institute (SCHARI)
                </strong>
                , established in 2024 at{' '}
                <strong className="text-text-dark">
                  Jail Chungi, Dehradun Road
                </strong>{' '}
                to provide specialist care within Saharanpur.
              </p>
              <p>
                We bring together experienced consultants, operating theatres, a
                24/7 Intensive Care Unit (ICU &amp; NICU), and in-house
                diagnostics under one roof — with clear communication, fixed OPD
                fees, and free meals for every admitted patient.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-start gap-2.5 rounded-xl border border-medical-line/15 bg-surface p-4">
                <CheckCircle2 className="h-5 w-5 text-accent-red shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-primary-dark">
                    Fixed &amp; Transparent Billing
                  </h3>
                  <p className="text-xs text-text-muted mt-0.5">
                    Standardised rates with clear upfront communication on
                    treatment costs.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 rounded-xl border border-medical-line/15 bg-surface p-4">
                <CheckCircle2 className="h-5 w-5 text-accent-red shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-primary-dark">
                    Clear Patient Communication
                  </h3>
                  <p className="text-xs text-text-muted mt-0.5">
                    Every diagnosis and treatment option is explained clearly to
                    the family.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. ETHICAL PILLARS & TRANSPARENT PRICING */}
      <section className="bg-primary-dark text-text-light py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-red">
              Our Institutional Ethics
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-text-light">
              Our Approach to Ethical Healthcare in Saharanpur
            </h2>
            <p className="mt-3 text-sm sm:text-base text-text-light/80 leading-relaxed">
              Every department at Saharanpur Charitable Hospital follows clear
              clinical and administrative standards focused on patient welfare.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {CORE_VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="rounded-2xl border border-text-light/15 bg-primary-surface p-6 sm:p-7"
                >
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent-red/20 text-accent-red">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-text-light">
                    {val.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-text-light/80 leading-relaxed">
                    {val.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. AYUSHMAN BHARAT PM-JAY, CASHLESS INSURANCE & FREE MEALS */}
      <section
        id="cashless-and-meals"
        className="bg-medical-blue/35 border-y border-medical-line/15 py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent-red/20 bg-accent-red/5 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-accent-red">
              Patient Support &amp; Cashless Care
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-primary-dark">
              Ayushman Bharat PM-JAY, Cashless Insurance &amp; Free Patient Meals
            </h2>
            <p className="mt-3 text-sm sm:text-base text-text-muted leading-relaxed">
              Cashless treatment options and complimentary inpatient meals at
              Saharanpur Charitable Hospital, Jail Chungi, Dehradun Road.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {PATIENT_SUPPORT_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.article
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="flex flex-col justify-between rounded-2xl border border-medical-line/20 bg-surface p-6 sm:p-7 shadow-sm"
                >
                  <div>
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent-red/10 text-accent-red">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-bold text-primary-dark">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-text-muted leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Cashless Pre-Authorisation & Admission Process */}
          <div className="mt-8 rounded-2xl border border-medical-line/20 bg-surface p-6 sm:p-8 shadow-sm space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-medical-line/15 bg-background p-4 sm:p-5">
                <h3 className="text-sm sm:text-base font-bold text-primary-dark">
                  Planned Cashless Admission
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-text-muted leading-relaxed">
                  Tell the admission desk at least 48 hours before you are
                  admitted. We raise the pre-authorisation with your insurer so
                  the approval is in place when you arrive.
                </p>
              </div>
              <div className="rounded-xl border border-medical-line/15 bg-background p-4 sm:p-5">
                <h3 className="text-sm sm:text-base font-bold text-primary-dark">
                  Emergency Cashless Admission
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-text-muted leading-relaxed">
                  We begin treatment immediately and raise the pre-authorisation
                  alongside it. Please inform the insurance desk within 24
                  hours.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-sm sm:text-base font-bold text-primary-dark mb-3">
                How Cashless Pre-Authorisation Works
              </h3>
              <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs sm:text-sm text-text-muted">
                <li className="rounded-xl border border-medical-line/15 bg-background p-3.5">
                  <span className="font-bold text-accent-red">1. </span>
                  Tell the admission desk that you hold a health insurance
                  policy or Ayushman card.
                </li>
                <li className="rounded-xl border border-medical-line/15 bg-background p-3.5">
                  <span className="font-bold text-accent-red">2. </span>
                  We send the pre-authorisation request to your insurer or TPA.
                </li>
                <li className="rounded-xl border border-medical-line/15 bg-background p-3.5">
                  <span className="font-bold text-accent-red">3. </span>
                  Your insurer decides what is covered and approves an amount.
                </li>
                <li className="rounded-xl border border-medical-line/15 bg-background p-3.5">
                  <span className="font-bold text-accent-red">4. </span>
                  You pay only the part your policy does not cover.
                </li>
              </ol>
              <p className="mt-4 text-xs sm:text-sm text-text-muted leading-relaxed">
                <strong className="text-primary-dark">
                  What your policy may not cover:
                </strong>{' '}
                Coverage is decided by your insurer, not by the hospital. Items
                outside your policy, and any amount above the approved limit,
                are payable by you. Our insurance desk will explain what is
                likely to be payable before treatment begins.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-primary-dark px-6 py-3 text-sm font-semibold text-text-light transition-colors hover:bg-accent-red"
            >
              <span>Speak with Our Admission Desk</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="tel:+918928872030"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-medical-line/25 bg-surface px-6 py-3 text-sm font-semibold text-primary-dark transition-colors hover:border-accent-red hover:text-accent-red"
            >
              <Phone className="h-4 w-4 text-accent-red" />
              <span>Call +91 89288 72030</span>
            </a>
          </div>
        </div>
      </section>

      {/* 6. FOUNDING LEADERSHIP & GOVERNANCE */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:py-16 lg:py-20 sm:px-6 lg:px-8 border-b border-medical-line/15">
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-accent-red">
            Hospital Leadership
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-primary-dark">
            Clinical Leadership &amp; Hospital Administration
          </h2>
          <p className="mt-3 text-sm sm:text-base text-text-muted">
            Guided by experienced clinical and operational management focused on
            accountable patient care.
          </p>
        </div>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 max-w-5xl mx-auto">
          {/* Founder 1: Dr. Saamarthya Gupta */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-6 rounded-2xl border border-medical-line/15 bg-surface p-6 shadow-sm"
          >
            <div className="relative h-32 w-32 sm:h-36 sm:w-36 shrink-0 overflow-hidden rounded-2xl border-2 border-medical-line/15 shadow-xs">
              <Image
                src="/doctors/samarthya_gupta_orthopaedic_surgeon.jpeg"
                alt="Dr. Saamarthya Gupta – Founder & Orthopaedic Surgeon at Saharanpur Charitable Hospital"
                fill
                sizes="144px"
                className="object-cover object-top"
              />
            </div>
            <div className="min-w-0 text-center sm:text-left">
              <span className="inline-block rounded-full bg-accent-red/10 px-3 py-1 text-[11px] font-bold text-accent-red">
                Founder &amp; Orthopaedic Surgeon
              </span>
              <h3 className="mt-2 text-xl font-bold text-primary-dark">
                <Link
                  href="/doctor/dr-saamarthya-gupta"
                  className="hover:text-accent-red transition-colors"
                >
                  Dr. Saamarthya Gupta
                </Link>
              </h3>
              <p className="text-xs font-semibold text-medical-line mt-0.5">
                MBBS, MS (Orthopaedics), FIJR
              </p>
              <p className="mt-2.5 text-xs sm:text-sm text-text-muted leading-relaxed">
                With 10 years of orthopaedic and joint replacement experience,
                Dr. Saamarthya Gupta founded Saharanpur Charitable Hospital
                (SCHARI) to provide knee and hip replacement surgery and 24/7
                trauma care in Saharanpur at transparent charitable rates.
              </p>
              <Link
                href="/doctor/dr-saamarthya-gupta"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-accent-red hover:underline"
              >
                <span>View Doctor Profile</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>

          {/* Founder 2: Mrs. Nupur Gupta */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-6 rounded-2xl border border-medical-line/15 bg-surface p-6 shadow-sm"
          >
            <div className="relative h-32 w-32 sm:h-36 sm:w-36 shrink-0 overflow-hidden rounded-2xl border-2 border-medical-line/15 shadow-xs">
              <Image
                src="/hospital_assets/nupur-gupta-coo-saharanpur-charitable-hospital-saharanpur.jpeg"
                alt="Mrs. Nupur Gupta – Chief Operating Officer (COO) at Saharanpur Charitable Hospital"
                fill
                sizes="144px"
                className="object-cover object-top"
              />
            </div>
            <div className="min-w-0 text-center sm:text-left">
              <span className="inline-block rounded-full bg-medical-blue/60 px-3 py-1 text-[11px] font-bold text-primary-dark">
                Hospital Administration
              </span>
              <h3 className="mt-2 text-xl font-bold text-primary-dark">
                Mrs. Nupur Gupta
              </h3>
              <p className="text-xs font-semibold text-medical-line mt-0.5">
                Chief Operating Officer (COO)
              </p>
              <p className="mt-2.5 text-xs sm:text-sm text-text-muted leading-relaxed">
                Overseeing daily hospital operations, patient welfare, and
                administrative transparency, Mrs. Nupur Gupta ensures that
                families experience respectful staff behaviour, clean wards, and
                honest billing.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 7. MULTI-SPECIALITY DEPARTMENTS & SPECIALIST DOCTORS */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:py-16 lg:py-20 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-accent-red">
            Healthcare Services in Saharanpur
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-primary-dark">
            Our Clinical Departments &amp; Specialist Doctors
          </h2>
          <p className="mt-3 text-sm sm:text-base text-text-muted leading-relaxed">
            Each department at Saharanpur Charitable Hospital is staffed by
            qualified specialists focused on accurate diagnosis and ethical
            care.
          </p>
        </div>

        <div className="space-y-8">
          {DEPARTMENT_STORIES.map((dept, index) => {
            const Icon = dept.icon;
            return (
              <motion.article
                key={dept.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                className="overflow-hidden rounded-3xl border border-medical-line/15 bg-surface shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="grid lg:grid-cols-12">
                  {/* Department Narrative Column */}
                  <div className="lg:col-span-7 min-w-0 p-5 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="inline-flex items-center gap-2 rounded-lg bg-medical-blue/50 px-3 py-1.5 text-xs font-bold text-primary-dark">
                          <Icon className="h-4 w-4 text-accent-red" />
                          <span>Department 0{index + 1}</span>
                        </div>
                        <span className="rounded-full bg-accent-red/10 px-3 py-1 text-xs font-semibold text-accent-red">
                          {dept.badge}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-extrabold text-primary-dark">
                        <Link
                          href={dept.departmentSlug}
                          className="hover:text-accent-red transition-colors"
                        >
                          {dept.departmentName}
                        </Link>
                      </h3>

                      <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                        {dept.story}
                      </p>

                      <div className="pt-2">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-primary-dark mb-2.5">
                          Key Clinical Services:
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {dept.highlights.map((item) => (
                            <span
                              key={item}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-medical-line/15 bg-background px-3 py-1.5 text-xs font-medium text-text-dark"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5 text-accent-red shrink-0" />
                              <span>{item}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-medical-line/15">
                      <Link
                        href={dept.departmentSlug}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-accent-red hover:underline"
                      >
                        <span>Explore {dept.departmentName}</span>
                        <ArrowRight className="h-4 w-4 shrink-0" />
                      </Link>
                    </div>
                  </div>

                  {/* Integrated Specialist Doctor Column */}
                  <div className="lg:col-span-5 min-w-0 bg-background border-t lg:border-t-0 lg:border-l border-medical-line/15 p-5 sm:p-8 flex flex-col justify-between gap-6">
                    <div className="space-y-5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
                        {dept.doctors.length > 1
                          ? 'Consultant Specialists'
                          : 'Consultant Specialist'}
                      </span>

                      {dept.doctors.map((doctor) => (
                        <div
                          key={doctor.profileUrl}
                          className="rounded-2xl border border-medical-line/15 bg-surface p-4 space-y-3"
                        >
                          <div className="flex items-center gap-3.5">
                            <div className="relative h-16 w-16 sm:h-20 sm:w-20 shrink-0 overflow-hidden rounded-xl border border-medical-line/15">
                              <Image
                                src={doctor.image}
                                alt={`${doctor.name} – ${doctor.role} at Saharanpur Charitable Hospital`}
                                fill
                                sizes="80px"
                                className="object-cover object-top"
                              />
                            </div>
                            <div className="min-w-0">
                              <h4 className="text-base sm:text-lg font-bold text-primary-dark">
                                <Link
                                  href={doctor.profileUrl}
                                  className="hover:text-accent-red transition-colors"
                                >
                                  {doctor.name}
                                </Link>
                              </h4>
                              <p className="text-xs font-semibold text-accent-red mt-0.5">
                                {doctor.role}
                              </p>
                              <span className="mt-1 inline-block rounded-md bg-medical-blue/50 px-2 py-0.5 text-[11px] font-semibold text-primary-dark">
                                {doctor.experience}
                              </span>
                            </div>
                          </div>

                          <div className="rounded-lg bg-background p-3 border border-medical-line/10">
                            <p className="text-[11px] font-bold uppercase text-text-muted">
                              Qualifications
                            </p>
                            <p className="mt-0.5 text-xs sm:text-sm font-semibold text-text-dark">
                              {doctor.qualification}
                            </p>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <Link
                              href={doctor.profileUrl}
                              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary-dark px-3.5 py-2.5 text-xs font-semibold text-text-light transition-colors hover:bg-accent-red"
                            >
                              <span>Doctor Profile</span>
                              <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                            </Link>
                            <Link
                              href="/book-appointment"
                              className="inline-flex items-center justify-center rounded-xl border border-medical-line/25 bg-surface px-3.5 py-2.5 text-xs font-semibold text-primary-dark transition-colors hover:border-accent-red hover:text-accent-red"
                            >
                              Book OPD (₹100)
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Supporting 24/7 Emergency & In-House Diagnostics Banner */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-medical-line/20 bg-medical-blue/40 p-5 sm:p-7 flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-red text-text-light">
              <Ambulance className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <h3 className="text-lg font-bold text-primary-dark">
                24/7 Emergency, Critical Care (ICU) &amp; Ambulance
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-text-muted leading-relaxed">
                Our emergency casualty unit, Intensive Care Unit (ICU),
                operating theatres, and ambulance service operate 24 hours a day
                for road accidents, acute medical emergencies, and surgical
                care.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-medical-line/20 bg-medical-blue/40 p-5 sm:p-7 flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-dark text-text-light">
              <Microscope className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <h3 className="text-lg font-bold text-primary-dark">
                In-House Laboratory &amp; Imaging
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-text-muted leading-relaxed">
                Pathology, X-ray, ECG, and ultrasound are available in-house.
                Most reports are issued the same day.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. LOCAL ANCHOR: JAIL CHUNGI, SAHARANPUR & CATCHMENT AREAS */}
      <section className="bg-surface border-y border-medical-line/15 py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid gap-8 lg:gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 min-w-0 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-medical-blue/60 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary-dark">
              <MapPin className="h-3.5 w-3.5 text-accent-red" />
              <span>Regional Healthcare Hub at Jail Chungi</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-primary-dark">
              Serving Jail Chungi, Urban Saharanpur &amp; Neighbouring Districts
            </h2>

            <p className="text-sm sm:text-base text-text-muted leading-relaxed">
              Situated at{' '}
              <strong className="text-text-dark">
                Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh
              </strong>
              , Saharanpur Charitable Hospital offers straightforward highway
              and city access for ambulances and family vehicles.
            </p>

            <div className="grid gap-4 sm:grid-cols-2 pt-2">
              <div className="rounded-xl bg-background p-4 border border-medical-line/15">
                <h3 className="text-xs font-bold uppercase tracking-wider text-accent-red">
                  Saharanpur City Neighbourhoods
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-text-dark font-medium leading-relaxed">
                  Beri Bagh, Jail Chungi, Numaish Camp, Behat Road, Mission
                  Compound, Awas Vikas, Delhi Road, Court Road, and Clock Tower.
                </p>
              </div>
              <div className="rounded-xl bg-background p-4 border border-medical-line/15">
                <h3 className="text-xs font-bold uppercase tracking-wider text-accent-red">
                  Surrounding Towns &amp; Highway Belt
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-text-dark font-medium leading-relaxed">
                  Behat, Sarkadi, Tiwaya, Chhutmalpur, Gagalheri, Deoband,
                  Nakur, Gangoh, Rampur Maniharan, Roorkee, Haridwar, Rishikesh
                  &amp; Shamli.
                </p>
              </div>
            </div>
          </div>

          {/* Location Card */}
          <div className="lg:col-span-5 min-w-0">
            <div className="rounded-3xl border border-medical-line/15 bg-background p-6 sm:p-8 shadow-sm space-y-5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-red/10 text-accent-red">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-primary-dark">
                    Hospital Address &amp; Desk
                  </h3>
                  <p className="text-xs text-text-muted">
                    Emergency Open 24 Hours · 365 Days
                  </p>
                </div>
              </div>

              <div className="space-y-2 text-xs sm:text-sm text-text-muted border-y border-medical-line/15 py-4">
                <p className="font-semibold text-text-dark">
                  Saharanpur Charitable Hospital And Research Institute
                </p>
                <p>
                  Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh,
                  Saharanpur, Uttar Pradesh – 247001
                </p>
                <p className="pt-1 font-bold text-primary-dark">
                  24/7 Helpline: +91 89288 72030
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="https://share.google/UxFLqflDo4IQGqR4S"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-primary-dark px-4 py-3 text-xs font-semibold text-text-light transition-colors hover:bg-accent-red"
                >
                  <Navigation className="h-4 w-4" />
                  <span>Google Maps Directions</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-medical-line/25 bg-surface px-4 py-3 text-xs font-semibold text-primary-dark hover:border-accent-red hover:text-accent-red transition-colors"
                >
                  <span>Contact Page</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQ SECTION */}
      <section className="mx-auto max-w-4xl px-4 py-12 sm:py-16 lg:py-20 sm:px-6">
        <div className="text-center mb-8 sm:mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-accent-red">
            Questions Patients Ask Us
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-primary-dark">
            Frequently Asked Questions About Our Hospital
          </h2>
        </div>

        <div className="divide-y divide-medical-line/15 rounded-2xl border border-medical-line/15 bg-surface shadow-xs">
          {ABOUT_FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="p-4 sm:p-6">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between text-left text-sm sm:text-base font-bold text-primary-dark hover:text-accent-red transition-colors cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="pr-4">{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-text-muted transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-accent-red' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-xs sm:text-sm text-text-muted leading-relaxed pr-2 sm:pr-6">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 10. BOTTOM CALL TO ACTION */}
      <section className="bg-primary-dark text-text-light py-12 sm:py-16 lg:py-20 px-4 sm:px-6">
        <div className="mx-auto max-w-4xl text-center space-y-5 sm:space-y-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-text-light">
            Need Medical Consultation or 24/7 Emergency Care in Saharanpur?
          </h2>
          <p className="mx-auto max-w-2xl text-sm sm:text-base text-text-light/80 leading-relaxed">
            Visit our 24/7 reception at Jail Chungi, Dehradun Road, or book your
            ₹100 OPD consultation with our specialist doctors today.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 pt-2">
            <Link
              href="/#Book_appointment"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-accent-red px-6 py-3.5 text-sm font-semibold text-text-light shadow-lg transition-colors hover:bg-primary-darker"
            >
              <Calendar className="h-4 w-4" />
              <span>Book an Appointment</span>
            </Link>
            <a
              href="tel:+918928872030"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-text-light/25 bg-text-light/10 px-6 py-3.5 text-sm font-semibold text-text-light transition-colors hover:bg-text-light/20"
            >
              <Phone className="h-4 w-4 text-accent-red" />
              <span>Call +91 89288 72030</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
