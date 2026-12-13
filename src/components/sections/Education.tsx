"use client";

import { useState } from "react";
import { X } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { education, certifications, type Certification } from "@/data/portfolio";

export default function Education() {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  return (
    <SectionWrapper id="education" className="border-t border-[#262626]">
      <p className="type-caption-uppercase text-[#999999] mb-4">
        05 · CREDENTIALS
      </p>

      <h2 className="type-display-lg mb-16">
        EDUCATION &amp; CERTIFICATIONS
      </h2>

      {/* Education 2-up Grid (40px gutter) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-24">
        {education.map((edu, i) => (
          <div
            key={i}
            className="bg-[#0d0d0d] border border-[#262626] rounded-none p-8 flex flex-col justify-between"
          >
            <div>
              <p className="type-caption-uppercase text-[#999999] mb-3">
                {edu.period}
              </p>
              <h3 className="type-display-sm text-white mb-3">{edu.degree}</h3>
              <p className="type-body-md text-[#cccccc] mb-6">
                {edu.institution}
              </p>
            </div>

            {edu.coursework && (
              <div className="pt-6 border-t border-[#262626]">
                <p className="type-caption-uppercase text-[#999999] mb-3">
                  COURSEWORK
                </p>
                <div className="flex flex-wrap gap-2">
                  {edu.coursework.map((course) => (
                    <span
                      key={course}
                      className="px-2.5 py-1 border border-[#262626] rounded-none type-caption-uppercase text-[#999999]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Certifications (career-listing-row hairline rows) */}
      <div>
        <h3 className="type-display-sm text-white mb-6">CERTIFICATIONS</h3>

        <div className="border-t border-[#262626]">
          {certifications.map((cert) => {
            const meta = [cert.issuer, cert.date].filter(Boolean).join(" · ");
            const isInteractive = Boolean(cert.url);

            if (isInteractive) {
              return (
                <button
                  key={cert.title}
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="w-full text-left py-6 border-b border-[#262626] flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer group"
                >
                  <span className="type-title-md text-white group-hover:text-[#c3d9f3] transition-colors">
                    {cert.title}
                  </span>
                  <span className="flex items-center gap-6 shrink-0">
                    {meta && (
                      <span className="type-caption-uppercase text-[#999999]">
                        {meta}
                      </span>
                    )}
                    <span className="type-caption-uppercase text-white">→</span>
                  </span>
                </button>
              );
            }

            return (
              <div
                key={cert.title}
                className="w-full py-6 border-b border-[#262626] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <span className="type-title-md text-white">{cert.title}</span>
                <span className="flex items-center gap-6 shrink-0">
                  {meta && (
                    <span className="type-caption-uppercase text-[#999999]">
                      {meta}
                    </span>
                  )}
                  <span className="type-caption-uppercase text-[#666666]">
                    VERIFIED
                  </span>
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Certification PDF Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 bg-black/85"
          onClick={() => setSelectedCert(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] flex flex-col bg-[#141414] border border-[#262626] rounded-none overflow-hidden"
          >
            <div className="flex items-center justify-between p-6 border-b border-[#262626] shrink-0">
              <div>
                <h3 className="type-title-md text-white">
                  {selectedCert.title}
                </h3>
                {(selectedCert.issuer || selectedCert.date) && (
                  <p className="type-caption-uppercase text-[#999999] mt-2">
                    {[selectedCert.issuer, selectedCert.date]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close credential viewer"
                className="btn-icon-circle shrink-0"
              >
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>

            {selectedCert.url && (
              <div className="flex-1 w-full min-h-[45vh] sm:min-h-[55vh] bg-black relative">
                <iframe
                  src={`${selectedCert.url}#toolbar=0&navpanes=0&scrollbar=0`}
                  className="absolute inset-0 w-full h-full border-0"
                  title={selectedCert.title}
                />
              </div>
            )}

            {selectedCert.description && (
              <div className="p-6 border-t border-[#262626] bg-[#0d0d0d] shrink-0">
                <p className="type-body-sm text-[#cccccc]">
                  {selectedCert.description}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </SectionWrapper>
  );
}
