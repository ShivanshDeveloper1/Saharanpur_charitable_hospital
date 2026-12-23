"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaArrowRightLong,
} from "react-icons/fa6";
import { doctorsData } from "@/data/doctors";
import Link from "next/link";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

export default function DoctorsSection() {
  return (
    <section
      className="py-12 sm:py-16 lg:py-20 px-4 bg-primary-dark text-text-light sm:px-6 lg:px-8"
      id="doctors-section"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">
            Meet Our Experts
          </h2>

          <div className="w-12 h-1 bg-accent-red mx-auto rounded-full mb-4" />

          <p className="text-sm sm:text-base text-text-light/70 max-w-xl mx-auto">
            Expert Doctors.
            <span className="font-bold text-text-light"> Advanced Care.</span>{" "}
            Saharanpur&apos;s Trusted Healthcare Destination.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch"
        >
          {doctorsData.map((doctor) => (
            <div
              key={doctor.id}
              className="group bg-surface rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-slate-100 flex flex-col h-full"
            >
              {/* Doctor image (fixed ratio) */}
              <div className="relative aspect-[4/5] w-full shrink-0 bg-slate-100 overflow-hidden">
                <Link
                  href={`/doctor/${doctor.slug}`}
                  className="absolute inset-0 z-0"
                  aria-label={`View ${doctor.name}'s profile`}
                >
                  <Image
                    src={doctor.image}
                    alt={doctor.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>

          
               
              </div>

              {/* Doctor details */}
              <div className="p-5 flex flex-1 flex-col">
                {/* Name: always reserves 2 lines */}
                <Link href={`/doctor/${doctor.slug}`} className="group/name">
                  <h3 className="text-lg font-bold text-primary-dark leading-snug  line-clamp-2 group-hover/name:text-accent-red transition-colors">
                    {doctor.name}
                  </h3>
                </Link>

                {/* Specialty: always reserves 2 lines */}
                <p className="text-xs text-text-muted font-normal leading-relaxed min-h-[2.5rem] line-clamp-2 ">
                  {doctor.specialty}
                </p>

                {/* Experience / Qualification: fixed block height */}
                <div className="flex flex-col gap-2 mt-3 text-sm min-h-[4.5rem]">
                  <p className="flex justify-between items-start gap-3">
                    <span className="text-text-muted shrink-0">Experience:</span>
                    <span className="font-bold text-text-dark text-right line-clamp-1">
                      {doctor.Experience}
                    </span>
                  </p>

                  <p className="flex justify-between items-start gap-3">
                    <span className="text-text-muted shrink-0">
                      Qualification:
                    </span>
                    <span className="font-bold text-right text-text-dark line-clamp-2">
                      {doctor.Qualification}
                    </span>
                  </p>
                </div>

                {/* Button pinned to the bottom of every card */}
                <Link href={`/doctor/${doctor.slug}`} className="mt-auto pt-4 block">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className="flex w-full items-center justify-between gap-3 rounded-xl bg-accent-red px-4 py-2.5 font-semibold text-white shadow-sm transition-colors duration-300 hover:bg-primary-dark"
                  >
                    <span className="text-sm">View {doctor.name}&apos;s profile</span>

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-accent-red transition-transform duration-300 group-hover:translate-x-1">
                      <FaArrowRightLong className="-rotate-45" />
                    </span>
                  </motion.div>
                </Link>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}