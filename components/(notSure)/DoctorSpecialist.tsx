import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Languages, ShieldCheck } from "lucide-react";
import type { Doctor } from "@/data/doctors";
import { Reveal } from "@/components/(notSure)/ServiceMotion";

interface DoctorSpecialistProps {
  doctor?: Doctor;
  doctors?: Doctor[];
  serviceTitle?: string;
}

function formatOpdTimings(timings?: Doctor["opdTimings"]): string[] {
  if (!timings) return [];
  const slots: string[] = [];
  if (timings.morning) slots.push(`Morning: ${timings.morning}`);
  if (timings.evening) slots.push(`Evening: ${timings.evening}`);
  return slots;
}

export default function DoctorSpecialist({
  doctor,
  doctors,
  serviceTitle = "Department",
}: DoctorSpecialistProps) {
  const doctorList: Doctor[] =
    doctors && doctors.length > 0 ? doctors : doctor ? [doctor] : [];

  if (doctorList.length === 0) return null;

  const isMultiple = doctorList.length > 1;
  const primaryDoctor = doctorList[0];

  const sectionEyebrow = isMultiple
    ? `${serviceTitle} Specialists`
    : primaryDoctor.doctorType || primaryDoctor.specialty;

  const sectionHeading = isMultiple
    ? `Consultants in ${serviceTitle}`
    : `Meet ${primaryDoctor.name}`;

  return (
    <section
      aria-labelledby="department-doctors-heading"
      className="bg-surface text-foreground border-b border-medical-line/15"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 lg:py-24">
        {/* Section Header */}
        <Reveal className="pb-8 mb-12 border-b border-medical-line/20">
          <div className="flex items-center gap-2.5 mb-2.5">
            <span className="h-[2px] w-6 bg-accent-red" />
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-red">
              {sectionEyebrow}
            </span>
          </div>
          <h2
            id="department-doctors-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-primary-dark"
          >
            {sectionHeading}
          </h2>
        </Reveal>

        {/* Doctor Profiles */}
        <div className={isMultiple ? "space-y-12" : ""}>
          {doctorList.map((doc, idx) => {
            const opdSlots = formatOpdTimings(doc.opdTimings);
            const conditions = doc.conditionsTreated?.slice(0, 6) ?? [];
            const procedures = doc.proceduresOffered?.slice(0, 6) ?? [];

            return (
              <Reveal key={doc.slug} delay={idx * 0.06}>
                <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start rounded-2xl border border-medical-line/20 bg-background p-5 sm:p-8 lg:p-10 shadow-sm">
                  {/* Portrait Column */}
                  <div className="lg:col-span-4 space-y-3">
                    <div className="group relative overflow-hidden rounded-2xl bg-primary-dark aspect-[4/5] max-h-[450px] w-full shadow-md">
                      <Image
                        src={doc.image}
                        alt={`${doc.name}, ${doc.doctorType || doc.specialty} at Saharanpur Charitable Hospital`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary-darker/85 via-transparent to-transparent" />

                      {/* OPD Timing Glass Overlay */}
                      {opdSlots.length > 0 && (
                        <div className="absolute bottom-3.5 left-3.5 right-3.5 rounded-xl border border-white/15 bg-primary-darker/80 backdrop-blur-md px-3.5 py-2.5 text-white">
                          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-medical-blue">
                            <Clock className="h-3.5 w-3.5 text-accent-red shrink-0" />
                            <span>OPD Hours</span>
                          </div>
                          <p className="mt-0.5 text-xs font-medium text-white">
                            {opdSlots.join(" · ")}
                          </p>
                        </div>
                      )}
                    </div>

                    {doc.registrationNumber && (
                      <div className="flex items-center gap-2.5 rounded-xl border border-medical-line/20 bg-surface px-4 py-3">
                        <ShieldCheck className="h-4 w-4 text-primary-dark shrink-0" />
                        <div>
                          <span className="block text-[10px] font-semibold uppercase tracking-wider text-text-muted">
                            Medical Registration No.
                          </span>
                          <span className="text-sm font-semibold text-text-dark">
                            {doc.registrationNumber}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Details Column */}
                  <div className="lg:col-span-8 flex flex-col justify-between gap-7">
                    <div className="space-y-5">
                      {/* Header */}
                      <div className="pb-5 border-b border-medical-line/15">
                        <p className="text-xs font-semibold uppercase tracking-wider text-medical-line">
                          {doc.doctorType || doc.specialty}
                        </p>
                        <h3 className="mt-1 text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-dark tracking-tight">
                          {doc.name}
                        </h3>
                        {(doc.Qualification || doc.Experience) && (
                          <p className="mt-2 text-sm sm:text-base font-medium text-text-muted">
                            {[doc.Qualification, doc.Experience]
                              .filter(Boolean)
                              .join(" · ")}
                          </p>
                        )}
                      </div>

                      {/* Languages (fee is already shown once in Hero) */}
                      {doc.languagesSpoken && doc.languagesSpoken.length > 0 && (
                        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                          <span className="inline-flex items-center gap-1.5 rounded-lg border border-medical-line/20 bg-surface px-3.5 py-1.5 font-medium text-text-muted">
                            <Languages className="h-3.5 w-3.5 text-primary-dark" />
                            Speaks {doc.languagesSpoken.join(", ")}
                          </span>
                        </div>
                      )}

                      {/* About */}
                      {doc.about && (
                        <p className="text-sm sm:text-base leading-relaxed text-text-dark max-w-[68ch]">
                          {doc.about}
                        </p>
                      )}

                      {/* Conditions & Clinical Services (clean hairline 2-col layout) */}
                      {(conditions.length > 0 || procedures.length > 0) && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-medical-line/15">
                          {conditions.length > 0 && (
                            <div>
                              <h4 className="text-xs font-bold uppercase tracking-wider text-primary-dark mb-3">
                                Conditions Treated
                              </h4>
                              <ul className="space-y-2 text-xs sm:text-sm text-text-muted">
                                {conditions.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-2.5"
                                  >
                                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-red" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {procedures.length > 0 && (
                            <div>
                              <h4 className="text-xs font-bold uppercase tracking-wider text-primary-dark mb-3">
                                Clinical Services
                              </h4>
                              <ul className="space-y-2 text-xs sm:text-sm text-text-muted">
                                {procedures.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-2.5"
                                  >
                                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-medical-line" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Compact Action Bar */}
                    <div className="rounded-xl bg-primary-dark p-5 sm:p-6 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <h4 className="text-base sm:text-lg font-bold text-white">
                        Consult {doc.name}
                      </h4>

                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                        <Link
                          href="/book-appointment"
                          className="group inline-flex items-center justify-center gap-2 rounded-lg bg-accent-red hover:bg-accent-red/90 px-5 py-3 text-xs sm:text-sm font-semibold text-white transition-all whitespace-nowrap"
                        >
                          <span>Book Appointment</span>
                          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </Link>
                        <Link
                          href={`/doctor/${doc.slug}`}
                          className="inline-flex items-center justify-center rounded-lg border border-white/25 bg-white/5 hover:bg-white/15 px-5 py-3 text-xs sm:text-sm font-semibold text-white transition-all whitespace-nowrap"
                        >
                          View Profile
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
