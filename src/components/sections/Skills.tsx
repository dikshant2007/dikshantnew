"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import { skillCategories, topSkills } from "@/data/portfolio";

export default function Skills() {
  return (
    <SectionWrapper id="skills" className="border-t border-[#262626]">
      <p className="type-caption-uppercase text-[#999999] mb-4">
        03 · TECHNICAL SPECIFICATIONS
      </p>

      <h2 className="type-display-lg mb-6">SYSTEM ARCHITECTURE</h2>

      <p className="type-body-md text-[#cccccc] max-w-2xl mb-16">
        Core competencies across frontend engineering, enterprise Java
        backends, mobile platforms, relational databases, and AI integration.
      </p>

      {/* Core Disciplines Row */}
      <div className="mb-16">
        <p className="type-caption-uppercase text-[#999999] mb-4">
          CORE DISCIPLINES
        </p>
        <div className="flex flex-wrap gap-3">
          {topSkills.map((skill) => (
            <span
              key={skill}
              className="px-4 py-2 border border-[#262626] bg-[#0d0d0d] rounded-none type-caption-uppercase text-[#e6e6e6]"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Spec Cell Tables (40px gutter per DESIGN.md) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {skillCategories.map((category) => (
          <div
            key={category.title}
            className="bg-[#0d0d0d] border border-[#262626] rounded-none p-6"
          >
            <h3 className="type-title-sm text-white pb-4 mb-2 border-b border-[#262626]">
              {category.title}
            </h3>

            <div>
              {category.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="py-4 border-b border-[#262626] last:border-b-0"
                >
                  <div className="flex items-baseline justify-between gap-4 mb-2">
                    <span className="type-body-md text-[#e6e6e6]">
                      {skill.name}
                    </span>
                    <span className="type-caption-uppercase text-[#999999]">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="w-full h-px bg-[#262626]">
                    <div
                      className="h-px bg-white"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
