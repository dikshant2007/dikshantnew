"use client";

import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { projects, miniProjects, type Project } from "@/data/portfolio";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const flagship = projects[0];
  const secondary = projects.slice(1);

  return (
    <SectionWrapper id="projects" className="border-t border-[#262626]">
      <p className="type-caption-uppercase text-[#999999] mb-4">
        02 · SELECTED WORKS
      </p>

      <h2 className="type-display-lg mb-6">ENGINEERED SYSTEMS</h2>

      <p className="type-body-md text-[#cccccc] max-w-2xl mb-16">
        A curated lineup of full-scale web platforms, AI assistants, and
        database-driven enterprise applications.
      </p>

      {/* Flagship Model Photo Card (Full-width cinema showcase) */}
      {flagship && (
        <article className="bg-black rounded-none mb-20">
          <div
            onClick={() => setSelectedProject(flagship)}
            className="relative w-full aspect-video md:aspect-[21/9] overflow-hidden rounded-none border border-[#262626] bg-[#0d0d0d] cursor-pointer"
          >
            {flagship.image && (
              <Image
                src={flagship.image}
                alt={flagship.title}
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover"
              />
            )}
          </div>

          <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7">
              {flagship.period && (
                <p className="type-caption-uppercase text-[#999999] mb-3">
                  {flagship.period}
                  {flagship.company ? ` · ${flagship.company}` : ""}
                </p>
              )}
              <h3 className="type-display-md text-white mb-3">
                {flagship.title}
              </h3>
              <p className="type-caption-uppercase text-[#999999]">
                {flagship.technologies.join(" · ")}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <p className="type-body-md text-[#cccccc]">
                {flagship.description}
              </p>
              <button
                type="button"
                onClick={() => setSelectedProject(flagship)}
                className="text-link-ice type-button cursor-pointer"
              >
                DISCOVER
              </button>
            </div>
          </div>
        </article>
      )}

      {/* 2-up Model Photo Card Grid (40px gutter per DESIGN.md) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-24">
        {secondary.map((project) => (
          <article key={project.title} className="bg-black rounded-none flex flex-col">
            <div
              onClick={() => setSelectedProject(project)}
              className="relative w-full aspect-video overflow-hidden rounded-none border border-[#262626] bg-[#0d0d0d] cursor-pointer mb-6"
            >
              {project.image && (
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 600px"
                  className="object-cover"
                />
              )}
            </div>

            <p className="type-caption-uppercase text-[#999999] mb-2">
              {project.subtitle}
            </p>

            <h3 className="type-display-md text-white mb-3">
              {project.title}
            </h3>

            <p className="type-caption-uppercase text-[#999999] mb-4">
              {project.technologies.join(" · ")}
            </p>

            <p className="type-body-md text-[#cccccc] mb-6 flex-1">
              {project.description}
            </p>

            <div>
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="text-link-ice type-button cursor-pointer"
              >
                DISCOVER
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Academic Mini-Projects (career-listing-row hairline pattern) */}
      <div>
        <h3 className="type-display-sm text-white mb-6">
          ACADEMIC EXPLORATIONS
        </h3>
        <div className="border-t border-[#262626]">
          {miniProjects.map((project, i) => (
            <div
              key={project.title}
              className="py-6 border-b border-[#262626] flex items-center justify-between gap-4"
            >
              <span className="type-title-md text-white">{project.title}</span>
              <span className="type-caption-uppercase text-[#999999]">
                MODULE {String(i + 1).padStart(2, "0")}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Project Specification Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 bg-black/85"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-none bg-[#141414] border border-[#262626] p-6 sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="type-caption-uppercase text-[#999999] mb-2">
                  {selectedProject.subtitle}
                </p>
                <h3 className="type-display-md text-white">
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close specification"
                className="btn-icon-circle shrink-0"
              >
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>

            {selectedProject.image && (
              <div className="relative w-full aspect-video overflow-hidden rounded-none border border-[#262626] mb-6 bg-black">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 640px"
                  className="object-cover"
                />
              </div>
            )}

            {(selectedProject.period || selectedProject.company) && (
              <p className="type-caption-uppercase text-[#999999] mb-6">
                {[selectedProject.period, selectedProject.company]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            )}

            <p className="type-body-md text-[#e6e6e6] mb-8">
              {selectedProject.description}
            </p>

            <div className="border-t border-[#262626] pt-6 mb-8">
              <p className="type-caption-uppercase text-[#999999] mb-4">
                STACK SPECIFICATIONS
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 border border-[#262626] rounded-none type-caption-uppercase text-[#cccccc]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {selectedProject.liveUrl && selectedProject.liveUrl !== "#" && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-pill"
                >
                  LAUNCH LIVE
                </a>
              )}
              {selectedProject.githubUrl &&
                selectedProject.githubUrl !== "#" && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary-pill"
                  >
                    SOURCE CODE
                  </a>
                )}
              <a
                href="#contact"
                onClick={() => setSelectedProject(null)}
                className="btn-primary-pill"
              >
                REQUEST BRIEFING
              </a>
            </div>
          </div>
        </div>
      )}
    </SectionWrapper>
  );
}
