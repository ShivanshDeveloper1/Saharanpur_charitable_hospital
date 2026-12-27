import { Fragment, type ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, MapPin, Phone } from "lucide-react";
import { getDoctorBySlug, type Doctor } from "@/data/doctors";
import {
  getParentConditionForProcedure,
  getProcedureBySlug,
  getProcedureDepartment,
  getProceduresByDepartment,
  getRelatedProceduresForSlug,
  proceduresData,
} from "@/data/procedure";
import { SITE_URL } from "@/lib/site";

const SITE = SITE_URL.replace(/\/+$/, "");
const HOSPITAL = "Saharanpur Charitable Hospital And Research Institute";
const INLINE_LINK_CLASS =
  "font-semibold text-[var(--color-medical-line)] underline decoration-[var(--color-medical-line)]/60 underline-offset-2 transition-colors hover:text-[var(--color-primary-dark)] hover:decoration-[var(--color-primary-dark)]";

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function renderTextWithInlineLinks(
  text: string,
  doctors: Array<Pick<Doctor, "name" | "slug">>,
  departmentSlug: string
): ReactNode {
  const entries: Array<{ href: string; regex: RegExp }> = doctors.map((doc) => {
    const baseName = doc.name.replace(/^Dr\.?\s+/i, "");
    return {
      href: `/doctor/${doc.slug}`,
      regex: new RegExp(`Dr\\.?\\s+${escapeRegExp(baseName)}`, "g"),
    };
  });

  if (departmentSlug === "general-surgery") {
    entries.push({
      href: "/services/general-surgery",
      regex: /General Surgery department/g,
    });
  }

  if (!entries.length) return text;

  const combinedSource = entries
    .map((entry) => entry.regex.source)
    .join("|");
  const combinedRegex = new RegExp(`(${combinedSource})`, "g");

  return text.split(combinedRegex).map((part, idx) => {
    const matched = entries.find((entry) => {
      entry.regex.lastIndex = 0;
      const match = entry.regex.exec(part);
      return Boolean(match && match[0] === part);
    });

    if (!matched) {
      return <Fragment key={idx}>{part}</Fragment>;
    }

    return (
      <Link key={idx} href={matched.href} className={INLINE_LINK_CLASS}>
        {part}
      </Link>
    );
  });
}

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return proceduresData.map((procedure) => ({ slug: procedure.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const procedure = getProcedureBySlug(slug);

  if (!procedure) {
    return {
      title: "Procedure Not Found",
      robots: { index: false, follow: false },
    };
  }

  const url = `${SITE}/procedure/${procedure.slug}`;
  const title = procedure.title.replace(/\s*\|\s*Dr\.\s*Saamarthya Gupta$/, "");
  const description = procedure.metaDescription || procedure.shortDescription;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      siteName: HOSPITAL,
      locale: "en_IN",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export default async function ProcedurePage({ params }: Props) {
  const { slug } = await params;
  const procedure = getProcedureBySlug(slug);
  if (!procedure) notFound();

  const dept = getProcedureDepartment(procedure.slug);
  const consultants = dept.doctorSlugs
    .map((doctorSlug) => getDoctorBySlug(doctorSlug))
    .filter((doc): doc is NonNullable<typeof doc> => Boolean(doc));
  const recoveryGuide = procedure.recoveryGuide;
  const recoveryInsertAfterIndex =
    typeof recoveryGuide?.insertAfterSectionIndex === "number"
      ? recoveryGuide.insertAfterSectionIndex
      : procedure.sections.length - 1;
  const pageUrl = `${SITE}/procedure/${procedure.slug}`;
  const deptProcedures = getProceduresByDepartment(dept.departmentSlug);
  const relatedProcedures = getRelatedProceduresForSlug(procedure.slug);
  const parentCondition = getParentConditionForProcedure(procedure.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: procedure.heading,
        description: procedure.metaDescription || procedure.shortDescription,
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE}/#website`,
          name: HOSPITAL,
          url: SITE,
        },
        about: {
          "@type": "MedicalProcedure",
          name: procedure.originalName,
          provider: {
            "@type": "Hospital",
            "@id": `${SITE}/#hospital`,
            name: HOSPITAL,
            url: SITE,
          },
        },
        specialty: dept.specialtySchema,
        medicalAudience: {
          "@type": "Patient",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: dept.departmentName,
            item: `${SITE}/services/${dept.departmentSlug}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: procedure.heading,
            item: pageUrl,
          },
        ],
      },
      ...(procedure.faqs.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: procedure.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <article className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
        <header className="border-b border-slate-200 bg-[var(--color-primary-dark)] text-white">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs sm:text-sm">
              <Link href="/" className="text-slate-300 hover:text-white">Home</Link>
              <span aria-hidden="true" className="text-slate-500">/</span>
              <Link href={`/services/${dept.departmentSlug}`} className="text-slate-300 hover:text-white">
                {dept.departmentName}
              </Link>
            </nav>

            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-medical-blue)]">
              {dept.label}
            </p>
            <h1 className="max-w-4xl text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              {procedure.heading}
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-200 sm:text-lg">
              {procedure.shortDescription}
            </p>
          </div>
        </header>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:px-8 lg:py-14">
          <div className="min-w-0">
            <div className="space-y-9">
              {procedure.sections.map((section, sectionIndex) => (
                <Fragment key={section.title}>
                  <section aria-labelledby={`${procedure.slug}-${section.title.replace(/\W+/g, "-").toLowerCase()}`}>
                    <h2
                      id={`${procedure.slug}-${section.title.replace(/\W+/g, "-").toLowerCase()}`}
                      className="mb-3 text-xl font-bold text-[var(--color-text-dark)] sm:text-2xl"
                    >
                      {section.title}
                    </h2>
                    <div className="space-y-4">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph} className="text-[15px] leading-7 text-[var(--color-text-muted)] sm:text-base">
                          {renderTextWithInlineLinks(paragraph, consultants, dept.departmentSlug)}
                        </p>
                      ))}
                    </div>
                  </section>

                  {recoveryGuide && sectionIndex === recoveryInsertAfterIndex && (
                    <section
                      id={recoveryGuide.id}
                      aria-labelledby={`${recoveryGuide.id}-heading`}
                      className="scroll-mt-24 space-y-6 rounded-2xl border border-[var(--color-medical-line)]/20 bg-[var(--color-surface)] p-5 sm:p-7"
                    >
                      <div className="space-y-3">
                        <h2
                          id={`${recoveryGuide.id}-heading`}
                          className="type-h2 text-[var(--color-primary-dark)]"
                        >
                          {recoveryGuide.heading}
                        </h2>
                        {recoveryGuide.intro.map((paragraph) => (
                          <p
                            key={paragraph}
                            className="type-body text-[var(--color-text-muted)]"
                          >
                            {renderTextWithInlineLinks(paragraph, consultants, dept.departmentSlug)}
                          </p>
                        ))}
                      </div>

                      <div className="space-y-3">
                        <h3 className="type-h3 text-[var(--color-primary-dark)]">
                          {recoveryGuide.timelineHeading}
                        </h3>
                        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          {recoveryGuide.timeline.map((step) => (
                            <li
                              key={step.timeframe}
                              className="flex flex-col gap-2 rounded-xl border border-[var(--color-medical-line)]/15 bg-[var(--background)] p-4"
                            >
                              <span className="type-label inline-flex w-fit rounded-full bg-[var(--color-medical-blue)] px-3 py-1 text-[var(--color-primary-dark)]">
                                {step.timeframe}
                              </span>
                              <p className="type-body font-semibold text-[var(--color-text-dark)]">
                                {step.stage}
                              </p>
                              <p className="type-small text-[var(--color-text-muted)]">
                                {renderTextWithInlineLinks(step.summary, consultants, dept.departmentSlug)}
                              </p>
                            </li>
                          ))}
                        </ol>
                      </div>

                      <div className="space-y-3 rounded-xl border-l-4 border-[var(--color-medical-line)] bg-[var(--color-medical-blue)]/25 p-5">
                        <h3 className="type-h3 text-[var(--color-primary-dark)]">
                          {recoveryGuide.meshBlock.heading}
                        </h3>
                        {recoveryGuide.meshBlock.paragraphs.map((paragraph) => (
                          <p
                            key={paragraph}
                            className="type-body text-[var(--color-text-dark)]/90"
                          >
                            {renderTextWithInlineLinks(paragraph, consultants, dept.departmentSlug)}
                          </p>
                        ))}
                      </div>

                      <div className="space-y-3">
                        <h3 className="type-h3 text-[var(--color-primary-dark)]">
                          {recoveryGuide.avoidBlock.heading}
                        </h3>
                        <p className="type-body text-[var(--color-text-muted)]">
                          {renderTextWithInlineLinks(recoveryGuide.avoidBlock.intro, consultants, dept.departmentSlug)}
                        </p>
                        <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {recoveryGuide.avoidBlock.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 rounded-lg border border-[var(--color-medical-line)]/15 bg-[var(--background)] px-3.5 py-2.5"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--color-accent-red)]"
                              />
                              <span className="type-small text-[var(--color-text-dark)]">
                                {item}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <p className="type-small rounded-xl border border-[var(--color-accent-red)]/25 bg-[var(--color-accent-red)]/5 p-4 text-[var(--color-text-dark)]">
                        {recoveryGuide.closingNote}
                      </p>
                    </section>
                  )}
                </Fragment>
              ))}
            </div>

            {procedure.faqs.length > 0 && (
              <section aria-labelledby="procedure-faq-heading" className="mt-10">
                <h2 id="procedure-faq-heading" className="mb-4 text-2xl font-bold text-[var(--color-text-dark)]">
                  Frequently asked questions
                </h2>
                <div className="space-y-3">
                  {procedure.faqs.map((faq) => (
                    <details key={faq.question} className="group rounded-xl border border-slate-200 bg-white p-5">
                      <summary className="cursor-pointer list-none pr-8 text-sm font-bold text-[var(--color-text-dark)] sm:text-base">
                        {faq.question}
                      </summary>
                      <p className="mt-3 text-sm leading-7 text-[var(--color-text-muted)] sm:text-base">
                        {renderTextWithInlineLinks(faq.answer, consultants, dept.departmentSlug)}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* {dept.isUltrasound && (
              <section className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-950">
                <p className="font-bold">PCPNDT Act Notice</p>
                <p className="mt-1">
                  Our ultrasound unit is registered under the PCPNDT Act. Determination of the sex of a foetus is a criminal offence and is never carried out here.
                </p>
              </section>
            )} */}

            <section className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5 text-xs leading-6 text-[var(--color-text-muted)]">
              The information on this page is general and is not medical advice. It is not a substitute for consultation, diagnosis or treatment by a qualified doctor. Please speak to a doctor about your own condition.
            </section>

            {parentCondition && (
              <section
                aria-labelledby="related-condition-heading"
                className="mt-10 rounded-2xl border border-[var(--color-medical-line)]/20 bg-[var(--color-medical-blue)]/30 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <p className="type-label text-[var(--color-medical-line)]">
                    Related Condition Guide
                  </p>
                  <h2
                    id="related-condition-heading"
                    className="type-h3 text-[var(--color-primary-dark)]"
                  >
                    {parentCondition.label}
                  </h2>
                  <p className="type-small text-[var(--color-text-muted)]">
                    Review symptoms, diagnostic assessment, and non-surgical options.
                  </p>
                </div>
                <Link
                  href={`/services/${dept.departmentSlug}/${parentCondition.slug}`}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--color-primary-dark)] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition hover:bg-[var(--color-primary-darker)] shrink-0"
                >
                  <span>Explore Condition</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </section>
            )}

            {relatedProcedures.length > 0 && deptProcedures.length > 1 && (
            <nav aria-label="Related procedures" className="mt-10 border-t border-slate-200 pt-8 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <h2 className="type-h3 text-[var(--color-primary-dark)]">
                  Related {dept.departmentName} Procedures
                </h2>
                <Link
                  href={`/services/${dept.departmentSlug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-medical-line)] hover:text-[var(--color-accent-red)] shrink-0"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>All Department Info</span>
                </Link>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {relatedProcedures.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/procedure/${related.slug}`}
                    className="group flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-[var(--color-surface)] p-4 transition hover:border-[var(--color-medical-line)] hover:shadow-sm"
                  >
                    <div className="space-y-1.5">
                      <span className="block text-sm font-bold text-[var(--color-text-dark)] group-hover:text-[var(--color-medical-line)]">
                        {related.heading}
                      </span>
                      <span className="block type-small text-[var(--color-text-muted)] line-clamp-2">
                        {related.shortDescription}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent-red)]">
                      <span>Read guide</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </nav>
            )}
          </div>

          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            {consultants.map((doctor) => (
              <section key={doctor.slug} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-accent-red)]">
                  {dept.departmentName}
                </p>
                <h2 className="mt-2 text-xl font-bold text-[var(--color-text-dark)]">
                  {doctor.name}
                </h2>
                <p className="mt-2 text-sm leading-6 text-[var(--color-text-muted)]">
                  {doctor.specialty}
                </p>
                <p className="mt-3 text-sm font-semibold text-[var(--color-text-dark)]">
                  {doctor.Qualification}
                </p>
                <Link
                  href={`/doctor/${doctor.slug}`}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--color-accent-red)] px-4 py-3 text-sm font-bold text-white transition hover:bg-rose-700"
                >
                  <CalendarDays className="h-4 w-4" />
                  View Doctor Profile
                </Link>
              </section>
            ))}

            <section className="rounded-2xl border border-slate-200 bg-[var(--color-medical-blue)]/25 p-5">
              <h2 className="text-lg font-bold text-[var(--color-text-dark)]">
                Hospital location
              </h2>
              <p className="mt-3 flex items-start gap-2 text-sm leading-6 text-[var(--color-text-muted)]">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent-red)]" />
                Jail Chungi, Dehradun Road, Opposite District Jail, Beribagh, Saharanpur, Uttar Pradesh 247001
              </p>
              <Link
                href="/book-appointment"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[var(--color-medical-line)] hover:underline"
              >
                <Phone className="h-4 w-4" />
                Request an appointment
              </Link>
              <Link
                href={`/services/${dept.departmentSlug}`}
                className="mt-3 block text-sm font-bold text-[var(--color-medical-line)] hover:underline"
              >
                Explore {dept.departmentName}
              </Link>
            </section>
          </aside>
        </div>
      </article>
    </>
  );
}
