"use client";

import { useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";

/* Parse "YYYY-MM-DD" (treated as IST midnight) or a full ISO timestamp. */
function parseDate(value: string): Date {
  return /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? new Date(`${value}T00:00:00+05:30`)
    : new Date(value);
}

/* Static, hydration-safe label rendered on the server (and visible to crawlers). */
export function formatAbsolute(value: string): string {
  return parseDate(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

/* Google Business Profile style relative time: "4 hours ago", "Yesterday", "3 days ago"… */
function formatRelative(value: string, now: Date): string {
  const hasTime = !/^\d{4}-\d{2}-\d{2}$/.test(value);
  const date = parseDate(value);
  const diffMs = now.getTime() - date.getTime();
  const minutes = Math.floor(diffMs / 60000);
  const hours = Math.floor(minutes / 60);

  if (hasTime && hours < 24) {
    if (minutes < 1) return "Just now";
    if (minutes < 60) return minutes === 1 ? "a minute ago" : `${minutes} minutes ago`;
    return hours === 1 ? "an hour ago" : `${hours} hours ago`;
  }

  // Calendar-day difference in IST
  const dayKey = (d: Date) =>
    Math.floor((d.getTime() + 5.5 * 3600000) / 86400000);
  const days = dayKey(now) - dayKey(date);

  if (days <= 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  const weeks = Math.floor(days / 7);
  if (days < 30) return weeks === 1 ? "a week ago" : `${weeks} weeks ago`;
  const months = Math.floor(days / 30);
  if (days < 365) return months === 1 ? "a month ago" : `${months} months ago`;
  const years = Math.floor(days / 365);
  return years === 1 ? "a year ago" : `${years} years ago`;
}

/* Minute-resolution clock; null on the server so SSR shows the absolute date. */
function subscribeMinute(callback: () => void) {
  const id = setInterval(callback, 60000);
  return () => clearInterval(id);
}
const getMinute = () => Math.floor(Date.now() / 60000);
const getServerMinute = () => null;

function useNow(): Date | null {
  const minute = useSyncExternalStore(subscribeMinute, getMinute, getServerMinute);
  return minute === null ? null : new Date(minute * 60000);
}

export function RelativeTime({ date }: { date: string }) {
  const now = useNow();
  return (
    <time dateTime={date} title={formatAbsolute(date)}>
      {now ? formatRelative(date, now) : formatAbsolute(date)}
    </time>
  );
}

/* "New" chip shown on reviews from the last 14 days, like Google. */
export function NewBadge({ date }: { date: string }) {
  const now = useNow();
  if (!now) return null;
  const days = (now.getTime() - parseDate(date).getTime()) / 86400000;
  if (days > 14) return null;
  return (
    <span className="rounded px-1 text-[11px] font-medium leading-4 text-[#1967d2] bg-[#e8f0fe]">
      New
    </span>
  );
}

/* Clamped text with Google's "More"/"Less" toggle. Full text always stays in the HTML. */
export function ExpandableText({
  text,
  lines = 4,
  className = "",
}: {
  text: string;
  lines?: number;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [overflowing, setOverflowing] = useState(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => setOverflowing(el.scrollHeight > el.clientHeight + 1);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [text]);

  return (
    <div>
      <p
        ref={ref}
        className={`whitespace-pre-line break-words ${className}`}
        style={
          expanded
            ? undefined
            : {
                display: "-webkit-box",
                WebkitLineClamp: lines,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }
        }
      >
        {text}
      </p>
      {(overflowing || expanded) && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-0.5 text-sm font-medium text-[#1a73e8] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a73e8]/40 rounded"
        >
          {expanded ? "Less" : "More"}
        </button>
      )}
    </div>
  );
}
