"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import { experience } from "@/data/portfolio";

export default function Experience() {
  return (
    <SectionWrapper id="experience" className="border-t border-[#262626]">
      <p className="type-caption-uppercase text-[#999999] mb-4">
        04 · EXPERIENCE
      </p>

      <h2 className="type-display-lg mb-16">PROFESSIONAL TENURE</h2>

      <div className="border-t border-[#262626]">
        {experience.map((exp, i) => (
          <article key={i} className="py-12 border-b border-[#262626]">
            {/* Header row (career-listing-row inspired) */}
            <div className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-4 pb-8 border-b border-[#262626] mb-8">
              <div>
                <h3 className="type-display-md text-white mb-2">{exp.role}</h3>
                <p className="type-title-md text-[#cccccc]">{exp.company}</p>
              </div>
              <p className="type-caption-uppercase text-[#999999]">
                {[exp.type, exp.period, exp.location, exp.mode].join(" · ")}
              </p>
            </div>

            {/* Responsibilities */}
            <ul className="space-y-4 mb-10 max-w-4xl">
              {exp.bullets.map((bullet, j) => (
                <li
                  key={j}
                  className="flex items-start gap-4 type-body-md text-[#cccccc]"
                >
                  <span className="type-caption-uppercase text-[#666666] pt-1 shrink-0">
                    —
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            {/* Stack tags */}
            <div className="flex flex-wrap gap-2">
              {exp.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 border border-[#262626] rounded-none type-caption-uppercase text-[#999999]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}
