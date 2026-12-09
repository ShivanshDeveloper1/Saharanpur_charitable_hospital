import React from "react";
import Link from "next/link";
import { STORIES_DATA } from "@/data/stories";
import { StoryCard } from "@/components/(Homepage)/StoryCard";

const PatientStories = () => {
  return (
    <section
      aria-labelledby="patient-stories-heading"
      className="min-h-screen bg-bg-light py-14 px-4 sm:px-8"
    >
      <div className="max-w-8xl mx-auto">
        {/* Header Title with Theme Branding */}
        <div className="text-center mb-10">
          <h2
            id="patient-stories-heading"
            className="text-3xl sm:text-4xl font-extrabold tracking-wide"
          >
            <span className="text-primary-dark">PATIENT </span>
            <span className="text-accent-red">STORIES</span>
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-slate-600">
            Watch real recovery stories from orthopedic and knee-care patients treated at
            Saharanpur Charitable Hospital, visited by families from Saharanpur, Paharpur, and
            Dehradun.
          </p>
        </div>

        {/* Responsive Grid Layout: 1 col on mobile, 5 cols on laptop */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-center">
          {/* 1. Far Left Card (Hidden on mobile, visible on laptop) */}
          <div className="hidden md:flex flex-col justify-center h-full">
            <StoryCard story={STORIES_DATA.farLeft} />
          </div>

          {/* 2. Left Stacked Column */}
          <div className="flex flex-col gap-6">
            {/* Show only the first item on mobile, both on laptop */}
            {STORIES_DATA.leftColumn.map((story, index) => (
              <div
                key={story.id}
                className={`${index > 0 ? "hidden md:flex flex-col" : "flex flex-col"}`}
              >
                <StoryCard story={story} />
              </div>
            ))}
          </div>

          {/* 3. Center Featured Card (Always shown - forms the 3rd item on mobile) */}
          <div className="flex flex-col justify-center h-full">
            <StoryCard story={STORIES_DATA.centerFeatured} isFeatured />
          </div>

          {/* 4. Right Stacked Column */}
          <div className="flex flex-col gap-6">
            {/* Show only the first item on mobile, both on laptop */}
            {STORIES_DATA.rightColumn.map((story, index) => (
              <div
                key={story.id}
                className={`${index > 0 ? "hidden md:flex flex-col" : "flex flex-col"}`}
              >
                <StoryCard story={story} />
              </div>
            ))}
          </div>

          {/* 5. Far Right Card (Hidden on mobile, visible on laptop) */}
          <div className="hidden md:flex flex-col justify-center h-full">
            <StoryCard story={STORIES_DATA.farRight} />
          </div>
        </div>

       
      </div>
    </section>
  );
};

export default PatientStories;