# Auto Blog Workflow Redesign — Implementation Plan

> **Planning only.** This section documents a proposed Auto Blog-only change. No application source, configuration, dependency, schema, or environment file has been changed for this plan.

## 1. Current architecture

- The Admin Auto Blog page is `app/(admin)/admin/auto-blog/page.tsx`. It requests dashboard data from `GET /api/admin/auto-blog`, displays five seed topics and a rotation preview, and offers a “Generate now” action.
- `POST /api/admin/auto-blog` calls `lib/autoBlog/service.ts`; that service obtains recent titles/topic tags, calls `lib/autoBlog/generate.ts`, creates an unpublished `BlogPost`, and attempts to generate and upload a cover image.
- Auto Blog generation calls the shared Gemini implementation in `lib/(blogs)/ai/ai-blog-service.ts`. The helper supplies `lib/(blogs)/ai/hospital-blog-skill.ts`, constructs Gemini structured output, and passes the result through `lib/(blogs)/ai/clean-blog.ts` and `lib/(blogs)/ai/blog-schema.ts`.
- `lib/autoBlog/generate.ts` adds Auto Blog requirements, validates the result, and retries up to three times. Its current validator requires a supported seed `topicKey`, 900–1300 words, four FAQs, a Saharanpur/western Uttar Pradesh reference, medical disclaimer text, headings, and image fields.
- `lib/autoBlog/image.ts` uses the configured Gemini image model and uploads the result through `lib/cloudinary.ts`. A failed cover does not prevent the draft from being saved.
- The saved draft uses the existing `models/Blog.ts` model. The Auto Blog dashboard reuses the existing Admin preview and editor, and the existing draft actions approve/publish, regenerate an image, or delete a draft.
- `vercel.json` currently schedules `/api/cron/auto-blog` daily at `04:30 UTC` (10:00 AM India Standard Time). That endpoint also generates a draft if one is not already present for the day. The dashboard’s initial GET does not itself generate a blog, but the scheduled workflow does not require the user to provide a topic.

## 2. Current Auto Blog workflow

Today, the user opens a seed-topic dashboard and can request generation from the button. Gemini chooses from the configured seed topics, using recent posts to avoid repetition and rotate topic areas. The cron endpoint can independently generate a daily draft. The article and FAQs are validated, the existing cover-image pipeline is attempted, and the result is stored as a private draft for the existing preview, editing, and publishing steps.

## 3. Proposed architecture

1. Keep the existing dashboard GET and draft review actions, but replace topic-plan controls with an explicit user brief form.
2. Record speech in the browser, send the audio to a dedicated Auto Blog transcription API route, and place the returned transcription in an editable text area. Transcription never invokes Gemini.
3. Generate only after an explicit click. The Auto Blog API validates the edited brief, loads the permanent Auto Blog instructions, and retrieves compact relevant context from existing project data.
4. Pass the original brief, instructions, selected context, and application-derived `topicKey` into the existing Gemini generation helper. Keep its structured schema and all Auto Blog validation/retry requirements unchanged except replacing the seed-only topic-key membership check with validation of that derived key.
5. Continue saving the resulting draft through the existing `BlogPost` model, image generation/Cloudinary path, preview, editor, and publish actions.
6. Disable scheduled generation for a manual-only workflow. Remove the Auto Blog cron registration only after confirming the user accepts that no daily draft will be created automatically. Search for external scheduler callers before deciding whether the dedicated cron route should also be disabled; removing the Vercel schedule alone will not block external callers.

## 4. Recommended HTTP Speech-to-Text model

**Recommendation: `whisper.cpp` multilingual model with its bundled HTTP server.** Its official server example accepts multipart audio at `/inference` and returns transcription output. Configure a multilingual model (not an `.en`-only model) and automatic language detection; do not enable translation. Its server is a direct fit for a separate audio-in/text-out service without adding an LLM step. Do not bundle the model or run inference in a Vercel Function.

`faster-whisper` is a strong alternative inference library, but the library itself is not the HTTP server. For an HTTP deployment, pair it with a maintained serving project such as [Speaches](https://github.com/speaches-ai/speaches), which provides an OpenAI-compatible API and CPU/Docker options.

The upstream `whisper.cpp` memory table lists approximate model memory of 388 MB for `base`, 852 MB for `small`, 2.1 GB for `medium`, and 3.9 GB for `large`. These are model figures, not a complete server sizing guarantee. Start by benchmarking a multilingual `small` model on representative Hindi, English, and code-switched Hindi-English recordings; use `base` if the available CPU/RAM requires it. A practical starting host should allow roughly 2–4 GB RAM for the process, OS, and audio handling, with more headroom for concurrency. Actual latency and accuracy depend on CPU, model quantization, audio quality, and recording length.

References: [whisper.cpp](https://github.com/ggml-org/whisper.cpp), [whisper.cpp HTTP server usage](https://github.com/ggml-org/whisper.cpp/blob/master/examples/server/README.md), [faster-whisper](https://github.com/SYSTRAN/faster-whisper), and [Speaches](https://github.com/speaches-ai/speaches).

## 5. Local development and production configurations

| Environment | Website and transcription flow | Endpoint rules |
| --- | --- | --- |
| Local development | Next.js at `http://localhost:<next-port>`; its server-side transcription route proxies to a local Whisper HTTP server such as `http://127.0.0.1:8080/inference`. The browser calls only the same-origin Next.js route. | Localhost is valid only on the developer machine. The Whisper endpoint URL may be configured for local development, but must never be treated as reachable from Vercel. |
| Production | Admin browser calls the same-origin Vercel Auto Blog transcription route; that route proxies to the separately hosted Whisper service. | Configure a publicly reachable, TLS-protected `https://` endpoint and server-side authorization. The deployed Vercel Function cannot use `localhost` to reach a developer's computer or a separate host. |

Keep the Whisper base URL and any bearer/API credential in server-only environment configuration (separate local and Vercel environment values). Never prefix credentials with `NEXT_PUBLIC_`, embed them in client bundles, return them to the browser, or log audio, authorization headers, or secrets. Validate the configured production URL as HTTPS and fail closed if missing or invalid. Restrict the Whisper service to the expected API path, require authentication where possible, and use firewall/IP restrictions only if compatible with Vercel's egress model. Configure CORS only if a future design intentionally calls Whisper directly from a browser; the recommended server proxy does not require public browser CORS.

The proxy preserves one credential boundary and avoids exposing the endpoint token. It also means audio traverses the Vercel Function, so uploads and synchronous inference must fit Hobby request-body and execution limits. Use a deliberately conservative application cap (initial target: 2 MiB compressed audio, maximum 20 seconds), below the commonly documented 4.5 MB Function body ceiling; confirm current Vercel limits for this project before implementation. Encode short recordings efficiently (for example browser-supported Opus), reject oversized/unsupported requests before forwarding, and do not rely on the 20 MiB beta allowance.

Set explicit timeouts for upload, upstream connect, transcription, and total request; keep the server-side timeout below the applicable Hobby Function duration with response overhead. Vercel's limits vary with compute/configuration and change over time, so verify the project's actual Hobby budget at implementation time rather than assuming an increase. Prefer a warm, quantized multilingual `base` model for short voice notes if representative benchmarks meet accuracy and latency needs; do not assume the Function has 4 GB Performance memory. If the measured Whisper response cannot reliably finish within the conservative Hobby budget, do not increase Vercel resources or move inference into a Function: plan a bounded asynchronous transcription job/poll flow against the external service instead.

Vercel's current Function limits documentation lists Hobby at 2 GB maximum memory and 300 seconds maximum duration for projects using Fluid compute; those are platform ceilings, not the target budget for this proxy, and the project's enabled compute/configuration must be checked. Keep the application timeout short and below the deployed route's actual allowance; the function only validates and forwards audio, never loads Whisper or model files.

Allow at most one transcription request per browser session/form at a time; disable the recording/submit control while pending. Apply an external Whisper concurrency limit/queue, reject overload explicitly (for example 429/503 with a retry-after hint), and avoid automatic retries of audio or generation because retries can duplicate expensive work. A user-initiated retry should follow a clear error and should not retain/re-upload audio unnecessarily. Cap duration and bytes independently; validate MIME type and actual file signature where practical; clean temporary audio promptly; return actionable timeout, unsupported format, too-large, unavailable, and overload errors without exposing upstream details or credentials.

## 6. Free Whisper hosting options and requirements

- **Preferred zero-API-fee option:** run the model on an existing always-on hospital/on-premises computer or server. This avoids per-minute transcription API charges if existing hardware, electricity, and internet are available; it still has real hardware, operations, and network costs.
- **Self-managed server or a free CPU container tier:** technically possible if the provider permits the image size, persistent model storage, memory, CPU time, and inbound HTTPS access. Free-tier sleep/cold starts, quotas, storage limits, and changing terms mean availability cannot be promised; verify the selected host’s current limits before choosing it.
- **Vercel Hobby production:** Vercel hosts the website and a small bounded proxy only; the Whisper model and HTTP inference server run on a separate host. Do not deploy inference/model binaries in Vercel Functions. Do not depend on the 20 MiB request-body beta or 4 GB Performance memory.
- The Whisper host needs model files on disk, CPU (GPU optional), sufficient RAM, an HTTP listener behind HTTPS, and a reachable endpoint. Keep a model resident where possible to avoid cold model downloads; account for host sleep/wake time and load. A public free tier can be unsuitable for predictable production availability even when inference has no per-minute charge.
- Local/self-hosted inference has no additional paid API cost. Hosting, power, storage, bandwidth, and any paid compute remain possible costs.
- Check current platform constraints before deployment: [Vercel Function limits](https://vercel.com/docs/functions/limitations) and [Function duration configuration](https://vercel.com/docs/functions/configuring-functions/duration). The design must use the project's actual Hobby request-body, duration, and memory allowances, not beta or higher-plan allowances.

## 7. Exact existing files proposed for modification

| File | Why it is necessary |
| --- | --- |
| `app/(admin)/admin/auto-blog/page.tsx` | Replace seed planning and the seed-only generate action with an editable user brief, transcription control, and explicit Generate action while retaining the existing draft review list and actions. |
| `app/api/admin/auto-blog/route.ts` | Keep GET behavior; update POST to accept and validate the user's final edited brief, reject duplicate/in-flight generation, and invoke manual generation. |
| `lib/autoBlog/service.ts` | Orchestrate the supplied brief, targeted context lookup, generation, and existing draft persistence; use a short-lived database-backed single-flight lease/idempotency check to prevent duplicate work across Vercel instances; preserve draft retrieval and image/publish behavior. |
| `lib/autoBlog/generate.ts` | Use the user's topic/instructions and loaded Auto Blog guidance, while preserving the existing Gemini output shape, validator, retry loop, and image metadata. |
| `lib/autoBlog/topics.ts` | Remove automatic seed selection/rotation. Keep any legacy seed metadata only where needed for older saved drafts; new `topicKey` values will be derived from the user topic under the schema-compatible policy in section 16. |
| `lib/(blogs)/ai/ai-blog-service.ts` | Add an optional instruction/context input for Auto Blog; preserve the current default instructions for other callers so the general Blog generator remains unchanged. Do not alter the structured response schema. |
| `next.config.ts` | Add a narrowly scoped output-file-tracing include for the Auto Blog instruction Markdown file, so a runtime file read remains available in a production serverless deployment. Do not change unrelated Next.js settings. |
| `vercel.json` | If manual-only operation is approved, remove only the `/api/cron/auto-blog` daily schedule; preserve other configuration. This stops Vercel's daily request and therefore stops automatic daily drafts. It does not affect manual generation, saved drafts, review, or publishing. |

No changes are proposed to the existing public blog renderer, blog editor/preview, Doctor or Service pages, global CSS, Tailwind configuration, layouts, authentication, or publishing implementation.

## 8. Exact new files proposed for creation

| File | Purpose |
| --- | --- |
| `components/(admin)/admin/AutoBlogBriefForm.tsx` | Isolate the Auto Blog microphone/recording state and editable prompt field; return transcription text to the page without calling Gemini. |
| `app/api/admin/auto-blog/transcribe/route.ts` | Accept bounded short audio uploads, validate duration/size/type, enforce timeout and duplicate-request controls, proxy to the environment-specific Whisper endpoint, and return transcription text only with explicit upstream errors. |
| `lib/autoBlog/context.ts` | Resolve requested doctor/service references and relevant existing internal URLs into compact, typed context without duplicating source data. |
| `models/AutoBlogGenerationLock.ts` | Define the Auto Blog-only expiring lock record used to serialize manual generation across serverless instances; keep it separate from and do not alter the existing `BlogPost` schema. |
| `.agents/skills/blog-planning/SKILL.md` | Single permanent Auto Blog instruction source for writing, SEO/local SEO, intent, structure, medical accuracy, doctor/service attribution, links, and schema preservation. |

## 9. Existing files that will only be read

These are source-of-truth or compatibility files, not proposed edits:

- Doctor records and lookup: `data/doctors.ts` (including `getDoctorBySlug`).
- Service and condition records and lookup: `data/servicesData.ts` (including `getServiceBySlug`).
- Existing URL inventory: `app/sitemap.ts`, `lib/site.ts`, and the route patterns in `app/doctor/[slug]/page.tsx`, `app/services/[slug]/page.tsx`, and `app/services/[slug]/[category]/page.tsx`.
- Existing published blog candidates: `models/Blog.ts` and the existing MongoDB `BlogPost` collection, queried read-only for published records.
- Schema/type/cleaning contract: `lib/(blogs)/ai/blog-schema.ts`, `lib/(blogs)/ai/clean-blog.ts`, and `models/Blog.ts`.
- Existing image pipeline: `lib/autoBlog/image.ts` and `lib/cloudinary.ts`.
- Existing preview/editor/rendering: `app/(admin)/admin/blogs/[id]/preview/page.tsx`, `app/(admin)/admin/blogs/[id]/edit/page.tsx`, `components/(admin)/admin/BlogEditor.tsx`, and `components/(Blog)/BlogContentRenderer.tsx`.
- Existing instruction references: `lib/(blogs)/ai/hospital-blog-skill.ts`, `BLOG_UPLOAD_SKILL.md`, and `.agents/skills/seo/SKILL.md`.
- The existing Admin Local SEO page, `app/(admin)/admin/loacle-seo/page.tsx`, is currently a placeholder, not a substantive source of SEO instructions.

`.env` values will not be read, copied, or disclosed. Whisper endpoint configuration would be supplied through deployment environment settings only after approval.

## 10. Doctor data retrieval strategy

Use `data/doctors.ts` as the authoritative doctor source; do not copy doctor profiles into the skill or create another database. On Generate, normalize the user brief and match any explicitly named doctor against the existing doctor records (handling case and an optional “Dr.” prefix). Use the existing slug lookup after resolving the record. Pass only matched fields relevant to the brief—such as the exact name, specialty, qualifications, experience, procedures, languages, and canonical doctor URL—to Gemini. If a name is ambiguous or absent, do not invent or substitute a doctor; return a clear validation message or omit doctor claims.

For example, “Dr. Saamarthya Gupta” resolves to the record with slug `dr-saamarthya-gupta` and existing URL `/doctor/dr-saamarthya-gupta`. The skill will contain rules for safe identification, not copied doctor data.

## 11. Service data retrieval strategy

Use `data/servicesData.ts` and its existing `getServiceBySlug` helper. Match the brief against service titles, slugs, keywords, and problem titles/slugs/keywords, then select only the matching department and relevant problem records. For the knee replacement example, the context can include the Orthopedics service and the existing “Knee Pain & Arthritis” problem details, rather than serializing all 1,809 lines of service data into every Gemini request. Use the existing service relationship fields to connect the selected service to the canonical doctor record; do not treat duplicated embedded doctor summaries as a new authority.

## 12. SEO instruction strategy

Use the new central Auto Blog skill for durable, hospital-specific writing/SEO requirements. It should absorb only the relevant blog guidance currently embedded in `hospital-blog-skill.ts` and the Auto Blog prompt, while being informed by the existing `BLOG_UPLOAD_SKILL.md` and `.agents/skills/seo/SKILL.md`.

The skill should cover search intent, useful and medically responsible content, natural local relevance to Saharanpur when justified, descriptive titles/meta text, headings, image alt text, accurate claims, and link validity. It must not promise rankings or introduce unsupported medical/SEO claims. The Local SEO Admin placeholder is not treated as an instruction source.

## 13. Permanent skill file structure

The repository already stores project skills under `.agents/skills/<skill-name>/SKILL.md`; there is no root `skills/` directory. Therefore the recommended location is **`.agents/skills/blog-planning/SKILL.md`**, following the existing project convention rather than creating a parallel skills tree.

Suggested sections in that one file:

1. Purpose, audience, tone, and user-brief priority.
2. Search intent and content outline/structure.
3. General SEO and local SEO guidance.
4. Medical accuracy, safety, and evidence boundaries.
5. Doctor identification: resolve only from project data; never invent credentials, quotes, or availability.
6. Service identification: resolve only from project data; do not invent services or treatment guarantees.
7. Internal links: use only supplied, verified paths.
8. Output contract: preserve the existing schema, required fields, validation, and human review.

The Auto Blog server route will load this file only when the user requests generation. A targeted Next.js output tracing include is planned so production deployment can read the same file. A missing/unreadable instruction file must fail visibly; it must not silently fall back to stale duplicate instructions.

## 14. Internal linking strategy

Build a compact allowlist from the actual route patterns and records: the matched doctor URL, matched service URL, matching condition URLs, and a small set of relevant already-published blog paths from `BlogPost` (query only published posts and select only fields needed for matching). Use relative paths such as `/doctor/dr-saamarthya-gupta`, `/services/orthopedics`, and `/services/orthopedics/knee-pain-arthritis`. Send Gemini only the relevant link targets and suggested descriptive anchor text; validate returned internal links against the supplied allowlist before saving.

Do not fabricate links or include Admin, draft, or nonexistent paths. Prefer relative URLs, avoiding the placeholder `SITE.url` value in `lib/site.ts`.

## 15. Gemini integration strategy

The Admin submits only after the user edits and clicks Generate. The server loads the central instructions, resolves requested doctor/service/link context, and calls the existing Gemini helper once per attempt with the user's brief plus the compact relevant context. The transcription endpoint is a separate Whisper-only path; Gemini must not receive audio and must not be used to transcribe, translate, or rewrite speech before the user approves the editable text.

Retain the existing configured text and image model behavior, Gemini API-key configuration, three-attempt Auto Blog retry loop, validation, generated-image flow, Cloudinary upload, and draft save. Keep the default prompt path for other callers of the shared Gemini helper unchanged.

## 16. Existing schema preservation strategy

Do not edit `geminiResponseSchema`, `generatedBlogSchema`, `GeneratedBlog`, `IBlogPost`/Mongoose fields, the structured response format, any validation rule other than the fixed topic-key membership check, or the preview/editor shape. Keep all existing required Auto Blog output fields—including FAQs, `sourceReferences`, `medicalReviewRequired`, `imagePrompt`, `topicKey`, and `internalLinks`—and preserve the existing persisted `BlogPost` mapping.

**Resolve the five-topic restriction without changing the schema:** keep `topicKey` as the existing required string property, but stop treating its value as a closed enum of the five seed topics. Derive a deterministic, normalized slug from the user's subject server-side (bounded to a reasonable length and checked against a safe slug pattern); instruct Gemini to return that exact key, then validate equality and use it for the existing `topic:<key>` tag. Retain all other validation and output-shape requirements. Existing drafts and old seed keys remain readable; no schema/type/property changes or migration are needed. Update only the Auto Blog-specific topic-key validator and remove seed rotation. Do not map unrelated subjects into an inaccurate seed just to satisfy the old list.

## 17. Request, concurrency, and cost controls

- **Transcription:** conservative cap of 2 MiB and 20 seconds per recording pending tests; check both limits before proxying. Use explicit upstream and total deadlines within the current Hobby function allowance. Never automatically retry a transcription upload.
- **Generation:** disable the Generate button while a request is pending and enforce a server-side single-flight/duplicate-submission guard so multiple tabs or repeated requests cannot start duplicate Gemini/image generation. Return a clear conflict/busy response rather than queueing unbounded work.
- **Images:** preserve the existing single image-generation/Cloudinary attempt and existing missing-image draft behavior. Do not add retries or parallel image generations.
- **Whisper host:** cap concurrent inference to the capacity measured on selected hardware; reject or briefly queue additional work with explicit overload feedback. Avoid downloading/loading a model for each request.
- **Vercel Hobby:** proxy only small, short recordings. Verify deployed request-body and duration constraints against the current Hobby account. Do not rely on 20 MiB beta payload size, 4 GB Performance memory, or assumptions that a longer function duration can be configured.
- **No retained audio:** keep processing ephemeral; don't persist to MongoDB, Cloudinary, or logs. Discard local temp files promptly.

## 18. Performance and token optimization

- Perform deterministic matching in application code; do not spend a Gemini call to identify an explicitly named doctor or service.
- Filter existing records to the relevant doctor, service, problem, and links before constructing prompt context. Send only fields needed to ground the article.
- Query published blog metadata narrowly (published status and relevant title/slug/keyword fields); never load full articles unless a specific requirement warrants it.
- Load the skill file once per generation request, not on page render or during transcription.
- Keep recent-title duplicate avoidance only if it remains useful for manual generation; fetch a small recent-title projection rather than full blog documents.
- Keep the transcription output editable and do not send either audio bytes or an unapproved transcript to Gemini.

## 19. Testing strategy

- Verify page load performs only the dashboard GET and never calls generation or transcription automatically.
- Verify local configuration routes Next.js localhost to the local Whisper HTTP server, while production uses only the external HTTPS endpoint; confirm deployed code never attempts Whisper at localhost.
- Verify recording/upload returns text, Hindi and English samples transcribe, errors/empty audio are surfaced, and returned text remains editable before generation.
- Verify transcription calls only the configured Whisper endpoint and does not call Gemini; verify upload size/type/duration bounds, timeout, concurrency limit, overload responses, credential secrecy, and upstream failure handling.
- Test on the actual Vercel Hobby deployment using requests well below published request-body and duration ceilings; confirm behavior does not depend on 20 MiB beta or 4 GB Performance memory.
- Verify doctor/service resolution for named and missing/ambiguous records, including the Dr. Saamarthya Gupta + knee replacement example; confirm prompt context contains only the relevant records and allowlisted links.
- Verify generated output still validates against the unchanged schema and all existing Auto Blog validation/retry requirements; exercise one invalid response followed by a valid retry.
- Verify a successful generation still saves a private `BlogPost`, preserves image generation/Cloudinary behavior, and opens in the existing preview/editor; verify approval/publish and draft actions remain intact.
- Verify an arbitrary valid user topic receives its own normalized string `topicKey` without a schema change, while legacy seed-key drafts still load.
- Verify there is no initial page-load generation and, if the daily cron schedule is removed, no Vercel-triggered daily draft; separately check for and document external cron callers.
- Run the repository lint and TypeScript/build checks after implementation. The current `package.json` defines lint/build but no dedicated test runner, so do not add a test dependency without separate approval. Confirm the production artifact contains the Markdown instruction file.

## 20. Potential risks and mitigations

- **Topic-key semantics:** broadening the Auto Blog validator's allowed string values is a validation-rule adjustment, not a schema change. Keep it confined to Auto Blog and preserve required type/property/shape; old values remain compatible.
- **Whisper quality:** Hindi-English code-switching, accents, names, and noisy recordings can cause errors. Keep the transcript editable and test with representative speech before relying on it.
- **Hobby proxy budget:** even when model inference is external, proxying audio and waiting for transcription consume Function request-body and duration budget. Use small clips/model, explicit bounded timeouts, test actual deployment limits, and move to an asynchronous external-service flow if latency does not fit.
- **External endpoint security:** enforce TLS and server-side credentials, validate configured production HTTPS URL, restrict access, limit uploads/concurrency, and redact secrets/audio from logs.
- **Self-hosting burden:** a free model does not make compute, power, deployment, networking, or ongoing operations free. Free public CPU hosts can sleep or impose limits; prefer existing hardware or confirm provider limits.
- **Deployment packaging:** a runtime Markdown read can fail if the file is absent from the Next.js artifact. Add the route-specific tracing include and verify a production build/deployment.
- **Existing duplicate service summaries:** some service records embed doctor summaries. Use the doctor registry as the identity/credential source and service records for service-specific details/relationships.
- **Cron behavior:** removing the Vercel schedule stops its daily draft creation but leaves the API route callable. Check for external schedulers before disabling the route; removal also stops those integrations.
- **Medical content:** generated text remains a draft for human review; context grounding reduces invented local facts but is not a substitute for clinical review.

## 21. Scope confirmation

The implementation, if approved, will be limited to the Auto Blog Admin interface, Auto Blog-specific API/service/context logic, the targeted shared Gemini-helper option needed by Auto Blog, the central Auto Blog instruction file, and the minimal deployment configuration needed for those two Auto Blog paths. Existing doctor/service data and the blog schema are read-only. No Doctor or Service pages/data, public blog rendering, other Admin features, unrelated API routes, global styling/layout, authentication, or unrelated dependencies will be changed.