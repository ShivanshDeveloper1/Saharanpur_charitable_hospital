"use client";

import React, { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Story } from "@/data/stories";

interface StoryCardProps {
  story: Story;
  isFeatured?: boolean;
}

const getInstagramEmbedUrl = (url: string) => {
  try {
    const parsedUrl = new URL(url);

    if (!["www.instagram.com", "instagram.com"].includes(parsedUrl.hostname)) {
      return null;
    }

    const match = parsedUrl.pathname.match(/^\/(p|reel|tv)\/([^/]+)/);
    if (!match) return null;

    return `https://www.instagram.com/${match[1]}/${match[2]}/embed`;
  } catch {
    return null;
  }
};

/* ---------- Full-screen 9:16 video modal ---------- */
interface VideoModalProps {
  story: Story;
  instagramUrl: string | null;
  onClose: () => void;
}

const VideoModal: React.FC<VideoModalProps> = ({ story, instagramUrl, onClose }) => {
  // Close on Escape and lock background scroll
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-[100] bg-black/85 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Video: ${story.name}${story.title ? ` — ${story.title}` : ""}`}
    >
      {/* 9:16 box: height-driven, but never wider than the viewport allows */}
      <div
        className="relative bg-black rounded-xl overflow-hidden shadow-2xl"
        style={{
          height: "min(90vh, calc(90vw * 16 / 9))",
          aspectRatio: "9 / 16",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {instagramUrl ? (
          <iframe
            src={instagramUrl}
            title={`Instagram story by ${story.name}`}
            className="absolute inset-0 w-full h-full border-0 bg-black"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <video
            src={story.videoUrl}
            poster={story.image}
            preload="metadata"
            controls
            autoPlay
            playsInline
            className="absolute inset-0 w-full h-full object-contain bg-black"
          />
        )}

        <button
          type="button"
          onClick={onClose}
          aria-label="Close video"
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black transition-colors"
        >
          ✕
        </button>
      </div>
    </div>,
    document.body
  );
};

/* ---------- Story card ---------- */
export const StoryCard: React.FC<StoryCardProps> = ({ story, isFeatured = false }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const instagramUrl = story.videoUrl ? getInstagramEmbedUrl(story.videoUrl) : null;
  const isInstagram = Boolean(instagramUrl);

  const closeVideo = useCallback(() => setIsPlaying(false), []);

  const imageAlt =
    story.altText ||
    (story.role === "doctor"
      ? `${story.name} — ${story.title || "Specialist"} at Saharanpur Charitable Hospital`
      : `Patient story photo of ${story.name}${story.title ? ` — ${story.title}` : ""} at Saharanpur Charitable Hospital`);

  const playButtonLabel = isInstagram
    ? `Play Instagram video from ${story.name}`
    : story.role === "doctor"
      ? `Play video message from ${story.name}`
      : `Play patient testimonial video of ${story.name}`;

  return (
    <>
      <article
        className={`relative rounded-xl overflow-hidden shadow-md border border-slate-200 transition-all duration-300 hover:shadow-xl hover:scale-[1.02] flex flex-col justify-between p-6 text-center bg-primary-dark text-text-light ${
          isFeatured
            ? "min-h-[480px] lg:min-h-[560px]"
            : "min-h-[240px] sm:min-h-[260px]"
        }`}
      >
        {/* Background accents */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-accent-red/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-accent-red/15 to-transparent pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center justify-center h-full gap-3">
          {/* Avatar + play button */}
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-4 border-accent-red shadow-md">
            <Image
              src={story.image}
              alt={imageAlt}
              fill
              sizes="(max-width: 768px) 100px, 120px"
              className="object-cover"
            />

            {story.videoUrl && (
              <button
                type="button"
                onClick={() => setIsPlaying(true)}
                aria-label={playButtonLabel}
                className="absolute inset-0 bg-primary-dark/40 flex items-center justify-center hover:bg-primary-dark/60 transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-surface group-hover:scale-110 transition-transform flex items-center justify-center shadow-lg">
                  <svg
                    aria-hidden="true"
                    className="w-5 h-5 text-accent-red fill-current translate-x-0.5"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </button>
            )}
          </div>

          {/* Text */}
          <div className="mt-2 flex flex-col gap-1">
            {story.title && (
              <h3 className="font-extrabold text-text-light text-lg sm:text-xl drop-shadow-sm">
                {story.title}
              </h3>
            )}

            {story.subtitle && (
              <p className="text-xs sm:text-sm font-medium text-slate-300 leading-snug">
                {story.subtitle}
              </p>
            )}

            <p className="text-xs sm:text-sm font-bold text-accent-red mt-1">
              ~{story.name}~
            </p>
          </div>
        </div>
      </article>

      {/* Full-screen 9:16 player, rendered outside the card */}
      {isPlaying && story.videoUrl && (
        <VideoModal story={story} instagramUrl={instagramUrl} onClose={closeVideo} />
      )}
    </>
  );
};