'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Phone,
  MapPin,
  Clock,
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
} from 'lucide-react';

const STATS = [
  {
    value: '24/7',
    label: 'Emergency, ICU & Trauma Care',
    detail: 'Round-the-clock doctors, critical care & ambulance',
  },
  {
    value: '95%',
    label: 'Joint Replacement Success',
    detail: 'Regional center of excellence for knee & hip surgery',
  },
  {
    value: '₹100',
    label: 'Subsidized First OPD Fee',
    detail: '₹50 follow-up within 7 days • Fixed transparent pricing',
  },
  {
    value: '40+ Yrs',
    label: 'Of Medical Experience',
    detail: 'Experienced Physicians & Senior Medical Specialists',
  },
];

const DEPARTMENT_STORIES = [
  {
    id: 'orthopedics',
    departmentName: 'Orthopedics, Joint Replacement & Trauma Center',
    departmentSlug: '/services/orthopedics',
    badge: '95% Joint Replacement Success',
    icon: Stethoscope,
    story:
      'Orthopedics carries the highest patient trust at Saharanpur Charitable Hospital. Previously, families in Saharanpur felt compelled to travel to Dehradun or Delhi for total knee or hip replacement surgery. Today, our modular operation theater handles complex joint replacements, arthroscopic ligament reconstructions (ACL/PCL), sports injuries, and 24/7 accidental fracture trauma right here at Jail Chungi with a documented 95% success rate and affordable fixed packages.',
    highlights: [
      'Total & Partial Knee and Hip Replacement',
      '24/7 Complex Fracture & Poly-Trauma Fixation',
      'Arthroscopy, Sports Injury & Spine Care',
    ],
    doctor: {
      name: 'Dr. Saamarthya Gupta',
      role: 'Founder & Chief Orthopedic Surgeon',
      qualification: 'MBBS, MS (Orthopedics), FIJR (Fellowship in Joint Replacement), Gold Medallist',
      experience: '10+ Years Experience',
      image: '/doctors/samarthya_gupta_orthopaedic_surgeon.jpeg',
      profileUrl: '/doctor/dr-saamarthya-gupta',
    },
  },
  {
    id: 'general-medicine',
    departmentName: 'General Medicine & Chronic Disease Management',
    departmentSlug: '/services/general-physician',
    badge: '40+ Years Clinical Wisdom',
    icon: Activity,
    story:
      'Accurate internal diagnosis is the foundation of ethical healthcare. Our General Medicine department serves as the primary health anchor for families across Saharanpur—managing long-term Type 2 diabetes, stubborn hypertension, thyroid imbalances, and seasonal infectious fevers such as dengue, malaria, and typhoid. Patients receive unhurried consultations and clear medication guidance without unnecessary lab tests.',
    highlights: [
      'Long-Term Diabetes, BP & Thyroid Control',
      'Acute Fever, Dengue, Typhoid & Respiratory Care',
      'Preventive Health Checkups & Geriatric Care',
    ],
    doctor: {
      name: 'Dr. Rajendran Pillai',
      role: 'Senior Consultant – General Medicine',
      qualification: 'MBBS, MD (General Medicine)',
      experience: '40+ Years Experience',
      image: '/doctors/rajendra_pillai_General Medicine.jpeg',
      profileUrl: '/doctor/dr-rajendran-pillai',
    },
  },
  {
    id: 'general-surgery',
    departmentName: 'General & Minimally Invasive Laparoscopic Surgery',
    departmentSlug: '/services/general-surgery',
    badge: 'Advanced Keyhole Surgery',
    icon: Building2,
    story:
      'Surgical emergencies and abdominal conditions require both precision and rapid recovery. Our General Surgery wing specializes in minimally invasive laparoscopic ("keyhole") procedures that minimize blood loss, reduce postoperative pain, and help working professionals return home faster. From gallbladder stones and hernia mesh repairs to emergency appendectomies and anorectal care, every procedure follows strict sterilization protocols.',
    highlights: [
      'Piles, Fissure, Fistula & Emergency Soft-Tissue Surgery',
    ],
    doctor: {
      name: 'Dr. Ratnakar',
      role: 'Senior Consultant – General & Laparoscopic Surgery',
      qualification: 'MBBS, MS (General Surgery)',
      experience: '10+ Years Experience',
      image: '/doctors/dr_ratnakar_general_surgery.jpeg',
      profileUrl: '/doctor/dr-ratnakar',
    },
  },
  {
    id: 'gynaecology',
    departmentName: 'Gynaecology, Maternity & Women’s Healthcare',
    departmentSlug: '/services/gynaecology',
    badge: 'Safe Motherhood & Maternity',
    icon: Heart,
    story:
      'Women deserve a safe, private, and compassionate environment for every stage of life. Our Obstetrics and Gynaecology department supports expectant mothers from their first antenatal ultrasound through safe normal deliveries and cesarean sections (C-sections). We also provide dedicated treatment for high-risk pregnancies, PCOS/PCOD, menstrual irregularities, uterine fibroids, and adolescent reproductive wellness.',
    highlights: [
      'Antenatal Care, Normal Delivery & Cesarean Section',
      'High-Risk Pregnancy & Fetal Monitoring',
      'PCOS/PCOD, Fibroids & Menstrual Health Management',
    ],
    doctor: {
      name: 'Dr. Javeria Fatimah',
      role: 'Consultant Gynecologist & Obstetrician',
      qualification: 'MBBS, DGO (Gynaecology)',
      experience: '8+ Years Experience',
      image: '/doctors/Javeria_Fatimah_ gynecologist.jpeg',
      profileUrl: '/doctor/dr-javeria-fatimah',
    },
  },
  {
    id: 'pediatrics',
    departmentName: 'Pediatrics & Neonatal Intensive Care (NICU)',
    departmentSlug: '/services/pediatrics',
    badge: 'Dedicated NICU & Child Care',
    icon: Baby,
    story:
      'When an infant or young child falls ill, parents need immediate reassurance and specialized pediatric care. Backed by an in-house Neonatal Intensive Care Unit (NICU), our Pediatrics department cares for premature newborns, neonatal jaundice, childhood viral fevers, respiratory asthma, and nutritional growth tracking, alongside complete national IAP immunization schedules.',
    highlights: [
      '24/7 Neonatal Intensive Care (NICU) & Newborn Care',
      'Complete Childhood Vaccination (IAP Schedule)',
      'Pediatric Fevers, Asthma, Nutrition & Growth Monitoring',
    ],
    doctor: {
      name: 'Dr. Surekha Meena',
      role: 'Consultant Pediatrician & Neonatologist',
      qualification: 'MBBS, DCH, DNB (Paediatrics)',
      experience: '10+ Years Experience',
      image: '/doctors/surekha_meena_paediatrics.jpeg',
      profileUrl: '/doctor/dr-surekha-meena',
    },
  },
];

const CORE_VALUES = [
  {
    title: '“No Patient Will Ever Be Wronged”',
    description:
      'This is our foundational guarantee. Every diagnostic recommendation and surgical decision is made strictly in the patient’s best clinical interest—with complete honesty and zero unnecessary procedures.',
    icon: ShieldCheck,
  },
  {
    title: 'Fixed, Transparent & Subsidized Pricing',
    description:
      'First-time OPD consultation is ₹100, and a follow-up visit within 7 days of the first visit is ₹50. For surgeries and inpatient care, we maintain transparent, fixed packages so families never face surprise billing.',
    icon: Award,
  },
  {
    title: 'Cash, Cashless Insurance & Ayushman PM-JAY',
    description:
      'We serve patients across all financial backgrounds—supporting self-pay cash patients, private cashless health insurance, and eligible Ayushman Bharat PM-JAY beneficiaries without compromising clinical quality.',
    icon: Users,
  },
];

const ABOUT_FAQS = [
  {
    q: 'Why should families in Saharanpur choose Saharanpur Charitable Hospital instead of traveling to Dehradun or AIIMS?',
    a: 'Families often travel outside Saharanpur seeking experienced specialists, ICU backup, and honest medical opinions. Saharanpur Charitable Hospital & Research Institute provides those exact tertiary-level services right at Jail Chungi, Dehradun Road—led by a Gold Medallist orthopedic surgeon, a physician with 40+ years of experience, and 24/7 ICU/NICU support—saving families travel stress, critical emergency time, and heavy out-of-town expenses.',
  },
  {
    q: 'What are the OPD consultation fees at Saharanpur Charitable Hospital?',
    a: 'To keep specialist healthcare accessible to every household in Saharanpur, our first-time OPD consultation fee is ₹100, and a follow-up OPD consultation is ₹50 only if the patient returns within 7 days of the first visit.',
  },
  {
    q: 'Does the hospital provide 24/7 emergency, ICU, and ambulance services?',
    a: 'Yes. Our emergency casualty unit, Intensive Care Unit (ICU), Neonatal ICU (NICU), trauma operation theater, in-house diagnostic lab, pharmacy, and ambulance services operate 24 hours a day, 7 days a week.',
  },
  {
    q: 'Which payment modes and health insurance options are accepted?',
    a: 'We maintain fixed, transparent pricing and cater to cash patients, private cashless mediclaim insurance holders, and Ayushman Bharat (PM-JAY) beneficiaries in accordance with ethical clinical standards.',
  },
  {
    q: 'Which areas in and around Saharanpur does the hospital serve?',
    a: 'Located at Jail Chungi on Dehradun Road (Opposite District Jail, Beribagh), we serve patients from Beri Bagh, Numaish Camp, Behat Road, Mission Compound, Awas Vikas, Delhi Road, Behat, Sarkadi, Tiwaya, Chhutmalpur, Gagalheri, Deoband, Nakur, Gangoh, as well as neighboring cities like Roorkee, Haridwar, and Shamli.',
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

export default function AboutHospital() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-background text-foreground overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative bg-primary-dark text-text-light py-16 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <Image
          src="/hospital_assets/charitable_hospital_saharanpur.avif"
          alt="Saharanpur Charitable Hospital and Research Institute Exterior at Jail Chungi Dehradun Road"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark via-primary-dark/90 to-primary-dark/70" />

        <div className="relative z-10 mx-auto max-w-7xl grid gap-12 lg:grid-cols-12 items-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-medical-blue)]">
              <ShieldCheck className="h-4 w-4 text-accent-red" />
              <span>Established 2024 • Jail Chungi, Dehradun Road, Saharanpur</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white">
              Saharanpur Charitable Hospital &amp; Research Institute –{' '}
              <span className="text-[var(--color-medical-blue)]">
                Care That Treats You Like Family
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              As a premier <strong>multi-specialty hospital in Saharanpur</strong>, we combine tertiary-grade surgical infrastructure, 24/7 ICU &amp; trauma readiness, and senior medical specialists with fixed, transparent pricing—so families in Saharanpur never have to travel far from home for trustworthy healthcare.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-1 text-xs sm:text-sm font-medium">
              <span className="rounded-lg bg-white/10 border border-white/10 px-3.5 py-2 text-white">
                🏥 24/7 Emergency, ICU &amp; NICU
              </span>
              <span className="rounded-lg bg-white/10 border border-white/10 px-3.5 py-2 text-white">
                🩺 First OPD ₹100 • Follow-up within 7 Days ₹50
              </span>
              <span className="rounded-lg bg-white/10 border border-white/10 px-3.5 py-2 text-white">
                🤝 Cash, Cashless &amp; Ayushman PM-JAY
              </span>
            </div>

            <div className="pt-3 flex flex-wrap gap-4">
              <Link
                href="/#Book_appointment"
                className="inline-flex items-center gap-2 rounded-xl bg-accent-red px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-rose-700"
              >
                <Calendar className="h-4 w-4" />
                <span>Book an Appointment</span>
              </Link>
              <a
                href="tel:+918928872030"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                <Phone className="h-4 w-4 text-accent-red" />
                <span>24/7 Helpline: +91 89288 72030</span>
              </a>
            </div>
          </motion.div>

          {/* Hero Visual Collage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative overflow-hidden rounded-3xl border-4 border-white/15 shadow-2xl aspect-[4/3] sm:aspect-[5/4]">
              <Image
                src="/hospital_assets/charitable_hospital_saharanpur.avif"
                alt="Saharanpur Charitable Hospital Main Building at Jail Chungi Saharanpur"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-medical-blue)]">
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
      <section className="relative z-20 mx-auto -mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="rounded-2xl border border-slate-200 bg-surface p-6 shadow-lg"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-accent-red">
                {stat.value}
              </div>
              <div className="mt-1.5 text-sm font-bold text-text-dark">
                {stat.label}
              </div>
              <p className="mt-1 text-xs text-text-muted leading-relaxed">
                {stat.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. OUR ORIGIN STORY: WHY STAY IN SAHARANPUR */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:py-24 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          {/* Left: Authentic Facility Photo Grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="lg:col-span-6 grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-slate-200 shadow-md">
                <Image
                  src="/hospital_assets/ahranpur_chraitable_hospital_ICU.webp"
                  alt="24/7 Intensive Care Unit (ICU) at Saharanpur Charitable Hospital"
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                  <span className="text-xs font-semibold text-white">24/7 Advanced ICU</span>
                </div>
              </div>
              <div className="rounded-2xl bg-[var(--color-medical-blue)]/60 border border-blue-200 p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-medical-line)]">
                  Our Core Promise
                </p>
                <p className="mt-1 text-sm font-bold text-text-dark leading-snug">
                  “We guarantee that no patient will ever be wronged in this hospital.”
                </p>
              </div>
            </div>

            <div className="space-y-4 pt-6">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-slate-200 shadow-md">
                <Image
                  src="/hospital_assets/nicu_room_saharanpur_charitable_hospital.jpg"
                  alt="Neonatal Intensive Care Unit (NICU) at Saharanpur Charitable Hospital"
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                  <span className="text-xs font-semibold text-white">Dedicated NICU Nursery</span>
                </div>
              </div>
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 shadow-md">
                <Image
                  src="/hospital_assets/scha_interior.jpg"
                  alt="Clean Patient Wards and Reception at Saharanpur Charitable Hospital"
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-2.5">
                  <span className="text-xs font-semibold text-white">Modern Patient Care</span>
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
            className="lg:col-span-6 space-y-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-red-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-accent-red">
              <Sparkles className="h-3.5 w-3.5" />
              <span>About Saharanpur Charitable Hospital</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-text-dark">
              Why Families in Saharanpur No Longer Need to Travel to Dehradun or AIIMS for Advanced Care
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-text-muted leading-relaxed">
              <p>
                For decades, middle-class and working families across Saharanpur faced a difficult dilemma. Whenever a loved one needed a knee replacement, a critical ICU admission, trauma surgery after an accident, or specialized newborn care, families felt forced to travel to Dehradun, Rishikesh, or Delhi.
              </p>
              <p>
                Traveling hours away during a medical crisis brings exhausting logistics, heavy travel expenses, and dangerous delays during the critical golden hour. <strong>Saharanpur Charitable Hospital &amp; Research Institute (SCHARI)</strong> was founded in 2024 at <strong>Jail Chungi, Dehradun Road</strong> to solve this exact gap.
              </p>
              <p>
                We brought together competent, full-time medical consultants, a modern modular operation theater, a 24/7 Intensive Care Unit (ICU &amp; NICU), and in-house diagnostics under one roof. Here, patients receive the same clinical standards found in metro hospitals—delivered with personal warmth, complete transparency, and fixed, affordable pricing that respects your family’s hard-earned savings.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-surface p-3.5">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-text-dark">Fixed &amp; Honest Billing</h3>
                  <p className="text-xs text-text-muted mt-0.5">
                    Standardized treatment rates with zero hidden costs or price haggling.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-surface p-3.5">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-text-dark">Clear Patient Communication</h3>
                  <p className="text-xs text-text-muted mt-0.5">
                    Every diagnosis and treatment option is explained clearly to the family.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. ETHICAL PILLARS & TRANSPARENT PRICING */}
      <section className="bg-primary-dark text-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-accent-red">
              Our Institutional Ethics
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
              What Makes Us a Trusted Hospital in Saharanpur
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              We believe quality healthcare is a right, not a luxury. Our hospital administration enforces strict ethical guidelines across every department.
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
                  className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-7 backdrop-blur-xs"
                >
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent-red/20 text-accent-red">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{val.title}</h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {val.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. FOUNDING LEADERSHIP & GOVERNANCE */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:py-20 sm:px-6 lg:px-8 border-b border-slate-200">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-accent-red">
            Hospital Leadership
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-text-dark">
            Guided by Clinical Excellence &amp; Compassionate Management
          </h2>
          <p className="mt-3 text-sm sm:text-base text-text-muted">
            Founded and managed by leaders who combine surgical mastery with patient-first hospital governance.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
          {/* Founder 1: Dr. Saamarthya Gupta */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center sm:items-start gap-6 rounded-2xl border border-slate-200 bg-surface p-6 shadow-md"
          >
            <div className="relative h-36 w-36 shrink-0 overflow-hidden rounded-2xl border-2 border-slate-100 shadow-xs">
              <Image
                src="/doctors/samarthya_gupta_orthopaedic_surgeon.jpeg"
                alt="Dr. Saamarthya Gupta – Founder & Chief Orthopedic Surgeon at Saharanpur Charitable Hospital"
                fill
                sizes="144px"
                className="object-cover object-top"
              />
            </div>
            <div className="text-center sm:text-left">
              <span className="inline-block rounded-full bg-red-50 px-3 py-1 text-[11px] font-bold text-accent-red">
                Founder &amp; Chief Surgeon
              </span>
              <h3 className="mt-2 text-xl font-bold text-text-dark">
                <Link href="/doctor/dr-saamarthya-gupta" className="hover:text-accent-red transition">
                  Dr. Saamarthya Gupta
                </Link>
              </h3>
              <p className="text-xs font-semibold text-[var(--color-medical-line)] mt-0.5">
                MBBS, MS (Orthopedics), FIJR, Gold Medallist
              </p>
              <p className="mt-2.5 text-xs sm:text-sm text-text-muted leading-relaxed">
                With over 10 years of specialized orthopedic and joint replacement experience, Dr. Saamarthya Gupta established SCHARI to bring high-success knee and hip replacement surgeries and 24/7 trauma care to Saharanpur at affordable charitable rates.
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
            className="flex flex-col sm:flex-row items-center sm:items-start gap-6 rounded-2xl border border-slate-200 bg-surface p-6 shadow-md"
          >
            <div className="relative h-36 w-36 shrink-0 overflow-hidden rounded-2xl border-2 border-slate-100 shadow-xs">
              <Image
                src="/hospital_assets/nupur_mam.png"
                alt="Mrs. Nupur Gupta – Chief Operating Officer (COO) at Saharanpur Charitable Hospital"
                fill
                sizes="144px"
                className="object-cover object-top"
              />
            </div>
            <div className="text-center sm:text-left">
              <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold text-[var(--color-medical-line)]">
                Hospital Administration
              </span>
              <h3 className="mt-2 text-xl font-bold text-text-dark">
                Mrs. Nupur Gupta
              </h3>
              <p className="text-xs font-semibold text-[var(--color-medical-line)] mt-0.5">
                Chief Operating Officer (COO)
              </p>
              <p className="mt-2.5 text-xs sm:text-sm text-text-muted leading-relaxed">
                Leading daily hospital operations, patient welfare, and administrative transparency, Mrs. Nupur Gupta ensures that every family walking through our doors experiences respectful staff behavior, clean wards, and honest billing.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. MULTI-SPECIALTY DEPARTMENT STORIES WITH INTEGRATED DOCTOR PROFILES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:py-24 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-accent-red">
            Comprehensive Healthcare Services in Saharanpur
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-text-dark">
            Our Clinical Departments &amp; Specialist Doctors
          </h2>
          <p className="mt-3 text-sm sm:text-base text-text-muted leading-relaxed">
            Every department at Saharanpur Charitable Hospital is led by an experienced, full-time consultant dedicated to accurate diagnosis and ethical care.
          </p>
        </div>

        <div className="space-y-10">
          {DEPARTMENT_STORIES.map((dept, index) => {
            const Icon = dept.icon;
            return (
              <motion.article
                key={dept.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-surface shadow-md transition hover:shadow-lg"
              >
                <div className="grid lg:grid-cols-12">
                  {/* Department Narrative Column */}
                  <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold text-[var(--color-medical-line)]">
                          <Icon className="h-4 w-4 text-accent-red" />
                          <span>Specialty Department 0{index + 1}</span>
                        </div>
                        <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-accent-red">
                          {dept.badge}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-extrabold text-text-dark">
                        <Link href={dept.departmentSlug} className="hover:text-accent-red transition">
                          {dept.departmentName}
                        </Link>
                      </h3>

                      <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                        {dept.story}
                      </p>

                      <div className="pt-2">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-text-dark mb-2.5">
                          Key Clinical Capabilities:
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {dept.highlights.map((item) => (
                            <span
                              key={item}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-background px-3 py-1.5 text-xs font-medium text-text-dark"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                              <span>{item}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-4">
                      <Link
                        href={dept.departmentSlug}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-accent-red hover:underline"
                      >
                        <span>Explore {dept.departmentName}</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>

                  {/* Integrated Specialist Doctor Card */}
                  <div className="lg:col-span-5 bg-slate-50 border-t lg:border-t-0 lg:border-l border-slate-200 p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
                        Department Head &amp; Lead Specialist
                      </span>

                      <div className="mt-4 flex items-center gap-4">
                        <div className="relative h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-white shadow-md">
                          <Image
                            src={dept.doctor.image}
                            alt={`${dept.doctor.name} – ${dept.doctor.role} at Saharanpur Charitable Hospital`}
                            fill
                            sizes="96px"
                            className="object-cover object-top"
                          />
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-text-dark">
                            <Link
                              href={dept.doctor.profileUrl}
                              className="hover:text-accent-red transition"
                            >
                              {dept.doctor.name}
                            </Link>
                          </h4>
                          <p className="text-xs font-semibold text-accent-red mt-0.5">
                            {dept.doctor.role}
                          </p>
                          <span className="mt-1.5 inline-block rounded-md bg-white border border-slate-200 px-2.5 py-0.5 text-[11px] font-semibold text-text-dark">
                            {dept.doctor.experience}
                          </span>
                        </div>
                      </div>

                      <div className="mt-4 rounded-xl bg-white p-4 border border-slate-200/80">
                        <p className="text-[11px] font-bold uppercase text-text-muted">
                          Qualifications &amp; Credentials
                        </p>
                        <p className="mt-1 text-xs sm:text-sm font-semibold text-text-dark">
                          {dept.doctor.qualification}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2.5">
                      <Link
                        href={dept.doctor.profileUrl}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary-dark px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-accent-red"
                      >
                        <span>View Doctor Profile &amp; FAQs</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href="/book-appointment"
                        className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-text-dark transition hover:border-accent-red hover:text-accent-red"
                      >
                        Book OPD (₹100)
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Supporting 24/7 Emergency & Diagnostics Banner */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-[var(--color-medical-blue)]/40 p-6 sm:p-8 flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-red text-white">
              <Ambulance className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-text-dark">
                24/7 Emergency, Critical Care (ICU) &amp; Ambulance
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-text-muted leading-relaxed">
                Our emergency casualty unit, ventilator-equipped ICU, trauma operation theater, and rapid-response ambulance service operate non-stop 24 hours a day to handle road accidents, cardiac crises, and acute medical emergencies.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[var(--color-medical-blue)]/40 p-6 sm:p-8 flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-dark text-white">
              <Microscope className="h-6 w-6" />
            </div>
        <div>
  <h3 className="text-lg font-bold text-text-dark">
    In-House X-Ray & Diagnostic Support
  </h3>
  <p className="mt-1.5 text-xs sm:text-sm text-text-muted leading-relaxed">
    In-house X-ray facilities and diagnostic support to help patients with their investigation needs. Pathology testing is available through our associated laboratory partner.
  </p>
</div>
          </div>
        </div>
      </section>

      {/* 7. LOCAL ANCHOR: JAIL CHUNGI, SAHARANPUR & CATCHMENT AREAS */}
      <section className="bg-slate-50 border-y border-slate-200 py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[var(--color-medical-line)]">
              <MapPin className="h-3.5 w-3.5 text-accent-red" />
              <span>Regional Healthcare Hub at Jail Chungi</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-text-dark">
              Serving Jail Chungi, Urban Saharanpur &amp; Neighboring Districts
            </h2>

            <p className="text-sm sm:text-base text-text-muted leading-relaxed">
              Situated prominently at <strong>Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh</strong>, Saharanpur Charitable Hospital offers immediate highway and city connectivity for ambulances and family vehicles alike.
            </p>

            <div className="grid gap-4 sm:grid-cols-2 pt-2">
              <div className="rounded-xl bg-white p-4 border border-slate-200">
                <h3 className="text-xs font-bold uppercase tracking-wider text-accent-red">
                  Saharanpur City Neighborhoods
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-text-dark font-medium leading-relaxed">
                  Beri Bagh, Jail Chungi, Numaish Camp, Behat Road, Mission Compound, Awas Vikas, Delhi Road, Court Road, and Clock Tower.
                </p>
              </div>
              <div className="rounded-xl bg-white p-4 border border-slate-200">
                <h3 className="text-xs font-bold uppercase tracking-wider text-accent-red">
                  Surrounding Towns &amp; Highway Belt
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-text-dark font-medium leading-relaxed">
                  Behat, Sarkadi, Tiwaya, Chhutmalpur, Gagalheri, Deoband, Nakur, Gangoh, Rampur Maniharan, Roorkee, Haridwar, Rishikesh &amp; Shamli.
                </p>
              </div>
            </div>
          </div>

          {/* Location Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-lg space-y-5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-accent-red">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-text-dark">
                    Hospital Address &amp; Desk
                  </h3>
                  <p className="text-xs text-text-muted">Open 24 Hours • 365 Days</p>
                </div>
              </div>

              <div className="space-y-2 text-xs sm:text-sm text-text-muted border-y border-slate-100 py-4">
                <p className="font-semibold text-text-dark">
                  Saharanpur Charitable Hospital and Research Institute
                </p>
                <p>
                  Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur, Uttar Pradesh – 247001
                </p>
                <p className="pt-1 font-bold text-text-dark">
                  24/7 Helpline: +91 89288 72030
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="https://share.google/UxFLqflDo4IQGqR4S"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-primary-dark px-4 py-3 text-xs font-semibold text-white transition hover:bg-accent-red"
                >
                  <Navigation className="h-4 w-4" />
                  <span>Google Maps Directions</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 px-4 py-3 text-xs font-semibold text-text-dark hover:border-accent-red hover:text-accent-red transition"
                >
                  <span>Contact Page</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ SECTION */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:py-20 sm:px-6">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-accent-red">
            Questions Patients Ask Us
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-text-dark">
            Frequently Asked Questions About Our Hospital
          </h2>
        </div>

        <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-surface shadow-xs">
          {ABOUT_FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="p-5 sm:p-6">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between text-left text-sm sm:text-base font-bold text-text-dark hover:text-accent-red transition cursor-pointer"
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
                  <p className="mt-3 text-xs sm:text-sm text-text-muted leading-relaxed pr-6">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 9. BOTTOM CALL TO ACTION */}
      <section className="bg-primary-dark text-white py-16 px-4 sm:px-6">
        <div className="mx-auto max-w-4xl text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
            Need Honest Medical Advice or Emergency Care in Saharanpur?
          </h2>
          <p className="mx-auto max-w-2xl text-sm sm:text-base text-slate-300 leading-relaxed">
            Walk into our 24/7 reception at Jail Chungi, Dehradun Road, or schedule your ₹100 OPD consultation with our specialist doctors today.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              href="/#Book_appointment"
              className="inline-flex items-center gap-2 rounded-xl bg-accent-red px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-rose-700"
            >
              <Calendar className="h-4 w-4" />
              <span>Book an Appointment</span>
            </Link>
            <a
              href="tel:+918928872030"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              <Phone className="h-4 w-4" />
              <span>Call +91 89288 72030</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
