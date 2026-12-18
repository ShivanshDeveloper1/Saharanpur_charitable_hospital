import Image from "next/image";
import { Roboto } from "next/font/google";
import {
  BUSINESS_NAME,
  GOOGLE_PROFILE_URL,
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  GOOGLE_REVIEWS,
  type GoogleReview,
} from "@/data/googleReviews";
import { ExpandableText, NewBadge, RelativeTime } from "./GoogleReviewsClient";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

/* Google's default letter-avatar palette */
const AVATAR_COLORS = [
  "#EF6C00", "#7B1FA2", "#5C6BC0", "#0097A7", "#689F38",
  "#C2185B", "#455A64", "#F4511E", "#00897B", "#8D6E63",
];

function avatarColor(name: string) {
  let hash = 0;
  for (const ch of name) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

/* ---------- Icons (Google Material style) ---------- */
function GoogleG({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

function StarIcon({ filled = true, className = "" }: { filled?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill={filled ? "#fbbc04" : "#dadce0"}>
      <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
    </svg>
  );
}

function Stars({ rating, size = "h-4 w-4" }: { rating: number; size?: string }) {
  return (
    <span className="inline-flex" role="img" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon key={i} filled={i < Math.round(rating)} className={size} />
      ))}
    </span>
  );
}

function OpenInNew({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M19 19H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z" />
    </svg>
  );
}

function EditIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
    </svg>
  );
}

/* ---------- Review card ---------- */
function ReviewCard({ review }: { review: GoogleReview }) {
  const meta = [
    `${review.authorReviews} ${review.authorReviews === 1 ? "review" : "reviews"}`,
    `${review.authorPhotos} ${review.authorPhotos === 1 ? "photo" : "photos"}`,
  ].join(" • ");

  return (
    <li className="mb-4 break-inside-avoid">
      <article className="rounded-lg border border-[#dadce0] bg-white p-4 transition-shadow hover:shadow-[0_1px_3px_rgba(60,64,67,0.3),0_4px_8px_3px_rgba(60,64,67,0.15)]">
        {/* Reviewer */}
        <div className="flex items-start gap-3">
          <div
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg font-medium text-white"
            style={{ backgroundColor: avatarColor(review.author) }}
          >
            {review.author.trim().charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <a
              href={review.authorUrl}
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-[#202124] hover:underline"
            >
              {review.author}
              <OpenInNew className="h-3.5 w-3.5 text-[#5f6368]" />
            </a>
            <p className="text-xs text-[#70757a]">{meta}</p>
          </div>
        </div>

        {/* Rating row */}
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#70757a]">
          <Stars rating={review.rating} />
          <RelativeTime date={review.date} />
          <NewBadge date={review.date} />
        </div>

        {/* Review text */}
        <div className="mt-2">
          <ExpandableText text={review.text} className="text-sm leading-5 text-[#3c4043]" />
        </div>

        {/* Owner reply */}
        {review.reply && (
          <div className="mt-4 flex gap-3 border-l-2 border-[#dadce0] pl-3">
            <Image
              src="/saharanpur_charitable_logo.jpg"
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 shrink-0 rounded-full object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium leading-5 text-[#202124]">{BUSINESS_NAME}</p>
              <p className="text-xs text-[#70757a]">
                Owner • <RelativeTime date={review.reply.date} />
              </p>
              <div className="mt-1">
                <ExpandableText text={review.reply.text} lines={3} className="text-sm leading-5 text-[#3c4043]" />
              </div>
            </div>
          </div>
        )}
      </article>
    </li>
  );
}

/* ---------- Section ---------- */
export default function GoogleReviews() {
  return (
    <section
      aria-labelledby="google-reviews-heading"
      className={`${roboto.className} bg-white py-12 sm:py-16`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header – Google Business Profile style */}
        <div className="mb-8 flex flex-col gap-5 rounded-lg border border-[#dadce0] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <GoogleG className="h-10 w-10 shrink-0" />
            <div>
              <h2 id="google-reviews-heading" className="text-[22px] font-normal leading-7 text-[#202124]">
                Google reviews
              </h2>
              <p className="text-sm text-[#5f6368]">{BUSINESS_NAME}</p>
              {GOOGLE_RATING !== null && (
                <div className="mt-1 flex items-center gap-2">
                  <span className="text-sm font-medium text-[#202124]">{GOOGLE_RATING.toFixed(1)}</span>
                  <Stars rating={GOOGLE_RATING} />
                  {GOOGLE_REVIEW_COUNT !== null && (
                    <span className="text-sm text-[#70757a]">
                      ({GOOGLE_REVIEW_COUNT.toLocaleString("en-IN")})
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <a
              href={GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#dadce0] bg-white px-4 py-2 text-sm font-medium text-[#1a73e8] transition hover:bg-[#f6fafe] hover:border-[#d2e3fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a73e8]/40"
            >
              <EditIcon className="h-[18px] w-[18px]" />
              Write a review
            </a>
            <a
              href={GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#1a73e8] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#1765cc] hover:shadow-[0_1px_2px_rgba(60,64,67,0.3),0_1px_3px_1px_rgba(60,64,67,0.15)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a73e8]/40"
            >
              See all reviews on Google
              <OpenInNew className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Reviews – masonry columns like Google's review list */}
        <ul className="list-none columns-1 gap-4 md:columns-2 lg:columns-3">
          {GOOGLE_REVIEWS.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </ul>
      </div>
    </section>
  );
}
