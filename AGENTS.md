
## Restricted Medical Website Content — Approval Required

When inspecting or modifying relevant website files, watch for:

- **Patient testimonials/reviews:** No patient testimonials, ratings, anonymous quotes, Google review embeds, or copied patient reviews used for website promotion.
- **Promotional titles:** No "LEAD SURGEON", "Chief Surgeon", or similar self-promotional labels.
- **Superlative claims:** No "10+ Years Surgical Excellence" or similar unsupported promotional claims.
- **Guaranteed outcomes:** No guaranteed treatment results, recovery timelines, or discharge promises.
- **Keyword stuffing:** No keyword-stuffed blocks or sections.
- **Unverified claims:** Flag medical, facility, accreditation, equipment, or experience claims that lack verification.

### AI Agent Instructions

1. If restricted content exists in a file you inspect or modify, STOP and report its exact file path and location.
2. Briefly explain the compliance concern and suggest factual alternatives.
3. Wait for my explicit approval before changing, removing, or replacing anything.
4. Never automatically modify restricted content.
5. Do not scan unrelated files or the entire project just to check these rules.



see here also see the Canonical URL and suggest me okay where needed and why okay tell me dont implement yourself where neede tell me thise okay



**Google Reviews:** Independently published reviews may remain on Google Business Profile. Do not copy, embed, or republish patient reviews for hospital promotion. Never disclose or confirm patient identity, treatment, or medical details in public replies.




## Content and SEO Rules

- Keep every SEO title tag under 70 characters. Make it unique, descriptive, and relevant to the page content.
- Whenever you find a title tag exceeding 70 characters, STOP, report its file path and current title, and suggest a shorter SEO-friendly alternative. Wait for my approval before changing it.
- Use "Charitable Hospital" instead of "SCHARI" in website content, wherever applicable, except in the existing layout or brand elements.
- Do not make these changes automatically. Always ask for approval first.



**Color System:** Always follow the 4-color roles (Base, Secondary, Accent, and Text) defined in `globals.css`. Use existing CSS variables/Tailwind classes instead of hardcoding colors, and keep all colors consistent across the website.


Dont use Subsidized word anywhere okay if anywhere you see that it is used tell me that okay. 

please use british english everywhere okay dont use american english like dont use Paediatrics use the Paediatrics okay do thise 

## Confirmed Hospital Availability and OPD Hours

Treat these timings as the user's confirmed operational information. Keep 24/7 hospital, emergency and surgical availability separate from OPD consulting hours. All OPDs are Monday to Saturday and closed on Sunday. If another file gives different hours, report the exact location and ask before correcting it.

- Hospital, emergency and surgical services are available 24/7.
- Orthopaedics OPD: 11:00–14:00 and 17:00–19:00; different doctors cover the two sessions.
- Gynaecology OPD: 11:00–18:00.
- Paediatrics OPD with Surekha ma'am: 11:00–13:00 and 18:00–19:00.
- General Medicine / General Physician OPD: 11:00–14:00, morning only.
- General Surgery OPD with Ratnakar: 16:00–18:00.


truth infomration just i am giving you 
1. Laboratory and imaging
Pathology, X-ray, ECG, and ultrasound are available in-house. Most reports are issued the same day.
2. Every admitted patient receives three meals a day, at no charge. This applies to all our patients, regardless of what they are being treated for or how they are paying.

if you something related to thise see that thise matches okay just okay if

## Typography & Responsiveness

- Use **Montserrat** for headings, **Inter** for body text, and **Noto Sans Devanagari** as the unified Hindi fallback (Hindi text uses `line-height: 1.8` and minimum `1rem` size).
- Always use the reusable semantic `.type-*` classes defined in `globals.css` (fluid `clamp()` headings in `rem + vw`, readable `rem` body/small text) and use Tailwind for layout and spacing.
- Always check responsiveness across mobile, tablet, and desktop; reuse existing `globals.css` classes and never modify `globals.css` for a single page (only use a local override for a genuinely extraordinary case).
- Whenever you inspect or edit a file and spot a typography, responsiveness, or `globals.css` mismatch, report it first and wait for approval before changing it.

## URL Slugs & Redirects

- All service and route slugs must be lowercase British English (e.g. `/services/orthopaedics`, `/services/paediatrics`, `/services/gynaecology`).
- Never add same-spelling case-only redirects (like `Orthopaedics` → `orthopaedics`) in `next.config.ts` — Next.js `redirects()` is case-insensitive and will cause an infinite redirect loop; handle uppercase-to-lowercase via `permanentRedirect()` in the route page instead.
- Whenever you inspect or edit a file and spot an uppercase or American English URL/slug (e.g. `Orthopaedics`, `orthopedics`, `Paediatrics`, `pediatrics`), report it first and ask before changing it.



