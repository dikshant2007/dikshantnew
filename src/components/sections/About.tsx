"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import {
  aboutParagraphs,
  aboutHighlights,
  personalInfo,
} from "@/data/portfolio";

export default function About() {
  return (
    <SectionWrapper id="about" className="border-t border-[#262626]">
      <p className="type-caption-uppercase text-[#999999] mb-4">
        01 · ENGINEERING PHILOSOPHY
      </p>

      <h2 className="type-display-lg mb-16">
        PRECISION IN EVERY LAYER
      </h2>

      {/* 12-column editorial body */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-7 space-y-6">
          {aboutParagraphs.map((paragraph, i) => (
            <p
              key={i}
              className={`type-body-md ${
                i === 0 ? "text-[#e6e6e6]" : "text-[#cccccc]"
              }`}
            >
              {paragraph}
            </p>
          ))}

          <p className="type-body-md text-[#cccccc] pt-2">
            Connect directly on{" "}
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link-ice"
            >
              LinkedIn
            </a>{" "}
            or review the complete{" "}
            <a
              href={personalInfo.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link-ice"
            >
              curriculum vitae
            </a>
            .
          </p>
        </div>

        {/* Austere Dossier Card (surface-card #141414, 0px radius) */}
        <div className="lg:col-span-5 bg-[#141414] border border-[#262626] rounded-none p-8">
          <div className="flex items-baseline justify-between pb-6 border-b border-[#262626] mb-6">
            <span className="type-display-lg text-white">
              {personalInfo.firstName[0]}
              {personalInfo.lastName[0]}
            </span>
            <span className="type-caption-uppercase text-[#999999]">
              DOSSIER · 2026
            </span>
          </div>

          <p className="type-caption-uppercase text-[#999999] mb-2">
            HEADLINE
          </p>
          <p className="type-body-sm text-[#e6e6e6] mb-6">
            {personalInfo.headline}
          </p>

          <p className="type-caption-uppercase text-[#999999] mb-2">
            BASE
          </p>
          <p className="type-body-sm text-[#cccccc]">
            {personalInfo.location}
          </p>
        </div>
      </div>

      {/* 4-up Spec Cell Matrix */}
      <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#262626]">
        {aboutHighlights.map((item) => (
          <div
            key={item.label}
            className="py-6 border-b border-[#262626] sm:pr-6"
          >
            <p className="type-title-md text-white mb-2">{item.value}</p>
            <p className="type-caption-uppercase text-[#999999]">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
