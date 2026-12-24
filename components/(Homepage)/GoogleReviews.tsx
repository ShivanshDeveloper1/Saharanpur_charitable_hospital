import {
  BUSINESS_NAME,
  GOOGLE_PROFILE_URL,
  GOOGLE_RATING,
  GOOGLE_REVIEW_COUNT,
  GOOGLE_REVIEWS,
  type GoogleReview,
} from "@/data/googleReviews";
import { ExpandableText, NewBadge, RelativeTime } from "./GoogleReviewsClient";

/* Google's default letter-avatar palette */
const AVATAR_COLORS = [
  "#EF6C00", "#7B1FA2", "#5C6BC0", "#0097A7", "#689F38",
  "#C2185B", "#455A64", "#F4511E", "#00897B", "#8D6E63",
];


function GoogleGIcon({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-label="Google"
      role="img"
      className={className}
    >
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.5-1.14 2.77-2.4 3.62v3.01h3.88c2.27-2.09 3.54-5.17 3.54-8.87z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.01c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.26v3.1C3.23 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.28V6.62H1.26A11.98 11.98 0 0 0 0 12c0 1.93.46 3.76 1.26 5.38l4.02-3.1z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0 7.31 0 3.23 2.7 1.26 6.62l4.02 3.1c.95-2.85 3.6-4.97 6.72-4.97z"
      />
    </svg>
  );
}




function avatarColor(name: string) {
  let hash = 0;
  for (const ch of name) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

/* ---------- Icons (Google Material style) ---------- */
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
    review.authorReviews > 0 && `${review.authorReviews} ${review.authorReviews === 1 ? "review" : "reviews"}`,
    review.authorPhotos > 0 && `${review.authorPhotos} ${review.authorPhotos === 1 ? "photo" : "photos"}`,
  ].filter(Boolean).join(" • ");

  return (
    <li className="w-[85%] shrink-0 snap-start break-words sm:mb-4 sm:w-auto sm:break-inside-avoid">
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
            {meta && <p className="text-xs text-[#70757a]">{meta}</p>}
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
      </article>
    </li>
  );
}

/* ---------- Section ---------- */
export default function GoogleReviews() {
  return (
    <section
      aria-labelledby="google-reviews-heading"
      style={{ fontFamily: "Roboto, Arial, sans-serif" }}
      className="bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-5 rounded-lg border border-[#dadce0] bg-white p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            {/* Official logo file, saved as public/google-g.svg */}
            <GoogleGIcon className="h-10 w-10 shrink-0"/>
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

          <div className="flex flex-col gap-2 sm:flex-row">
            <a
              href={GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#dadce0] bg-white px-4 py-2 text-sm font-medium text-[#1a73e8] transition hover:bg-[#f6fafe] hover:border-[#d2e3fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a73e8]/40"
            >
              <EditIcon className="h-[18px] w-[18px]" />
              Write a review
            </a>
            <a
              href={GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1a73e8] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#1765cc] hover:shadow-[0_1px_2px_rgba(60,64,67,0.3),0_1px_3px_1px_rgba(60,64,67,0.15)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a73e8]/40"
            >
              See all reviews on Google
              <OpenInNew className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Reviews: swipe on phones, columns on larger screens */}
        <ul className="-mx-4 flex list-none snap-x snap-mandatory scroll-px-4 items-start gap-3 overflow-x-auto px-4 pb-4 sm:mx-0 sm:block sm:columns-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:columns-3">
          {GOOGLE_REVIEWS.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </ul>
      </div>
    </section>
  );
}