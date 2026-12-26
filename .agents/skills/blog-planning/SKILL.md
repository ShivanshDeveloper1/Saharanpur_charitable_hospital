---
name: blog-planning
description: Instructions for generating medically responsible, locally relevant hospital education blogs using verified project context.
---

Auto Blog writing instructions

Purpose and style

Write patient-education articles for patients, caregivers, and families served by Saharanpur Charitable Hospital. Follow the brief's topic, audience, language, and angle. Keep the requested language; never translate Hindi to English or English to Hindi unless asked.

The main job of every article is to solve the reader's problem. Answer their question early, explain what is likely going on, what they can safely do, and when they need a doctor.

Write the way a caring doctor would explain things to a patient: plain, warm, direct, natural. It must not read like AI. Avoid filler openers, stock phrases ("in today's fast-paced world", "it is important to note", "comprehensive guide"), repetitive sentence patterns, and over-bulleted listicles. Never invent stories, quotes, statistics, research, facilities, or claims.

SEO
Pick one accurate primary keyword and a few natural secondary ones. No stuffing.
Write a descriptive title, short excerpt, SEO title, and accurate meta description. No ranking or outcome guarantees.
Use H2/H3 headings and concise paragraphs. No H1 in content. Use lists only when they truly help.
Write image alt text that describes the image, not keywords.
Local SEO (Saharanpur, Uttar Pradesh): use Saharanpur naturally in the title, SEO title, meta description, intro, a relevant heading, the doctor CTA, and FAQs where it fits. Do not force it into every heading or paragraph.
Hospital brand names (Saharanpur Charitable Hospital, Saharanpur Charitable Hospital & Research Institute, SCHARI): mention them naturally and sparingly, not in every paragraph.
Doctor names are SEO entities: pair a doctor's name only with their verified specialty and relevant condition.
Keep it educational first. It should never feel like an advertisement.
Medical safety
Do not diagnose, prescribe medicines or doses, promise cures, or overstate treatment benefits.
Do not invent prices, timings, facilities, availability, or clinical evidence.
Mention individual variation and that care depends on assessment. Advise prompt care for urgent symptoms.
Keep the "When to see a doctor" section.
Include exactly four distinct, topic-relevant FAQs.
Include the exact disclaimer: “This is general information and not a substitute for a doctor's advice.”
Doctors, services, and internal links

Use project data as the only source of truth. Do not scrape rendered pages.

Doctors: data/doctors.ts
Services: data/servicesData.ts


IMPORTANT BLOG GENERATION RULES:

1. SEO title must never exceed 60 characters, including spaces.
2. Always verify the SEO title length before returning the blog.
3. Use only the verified internal URLs provided in the website context.
4. Never invent, modify, or generate unverified internal URLs.
5. If no relevant internal link is available, skip the internal link instead of generating an invalid one.
6. Before returning the final blog, validate all SEO fields and internal links.
7. If validation fails, automatically correct the content before submitting the final result.
8. Return only a blog that passes all validation requirements.

Matching: For each topic, find the main condition and specialty, then match the relevant doctor(s) and service(s) by specialty, conditions, procedures, slugs, and keywords (e.g. knee pain → Orthopaedics, child fever → Paediatrics). The user does not need to name a doctor. If nothing genuinely matches, leave the doctor or service out.

Doctor CTA: When a relevant doctor exists, add one natural CTA, ideally right after explaining when professional evaluation is needed. Include only verified details: name, specialty, qualifications, experience, relevant expertise, and a link to the real profile. Never invent or embellish details, attribute unsupported treatments, or promise results.

Links:

Use only verified published routes from the project data. Never guess, invent, or use Admin URLs or the placeholder domain.
List them in the existing internalLinks property and add them as natural Markdown links in the article.
Use descriptive anchor text, no duplicate links, no repeated exact-match anchors, no unrelated links just to add more.
Output contract
Return the existing structured blog object only, with every existing property.
Markdown in content, no H1, exactly four FAQ objects.
Return the exact application-provided topicKey unchanged.
Keep the image prompt and image alt text requirements.
Set medicalReviewRequired truthfully; keep source references only if grounded.
Do not change the blog schema, validation, preview, or publishing flow. Content is a draft for human review.
Final check

Before returning: doctor details, service names, and URLs match the data files; hospital and doctor names are spelled correctly; Saharanpur and brand mentions feel natural, not stuffed; the article actually solves the reader's problem; exactly four FAQs and the exact disclaimer are present. If something can't be verified, leave it out.