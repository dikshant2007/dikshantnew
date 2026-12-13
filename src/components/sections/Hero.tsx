"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { personalInfo } from "@/data/portfolio";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full bg-black overflow-hidden flex flex-col justify-between"
    >
      {/* Full-bleed monochrome editorial photograph */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-atelier.jpg"
          alt="Minimalist monochrome studio monolith"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-90"
        />
      </div>

      {/* Top-centered editorial headline & single transparent pill CTA */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 pt-28 md:pt-36 px-6 text-center max-w-4xl mx-auto"
      >
        <p className="type-caption-uppercase text-white mb-5">
          SOFTWARE ENGINEER · FULL STACK &amp; AI SYSTEMS
        </p>

        <h1 className="type-display-xl mb-6">
          {personalInfo.firstName} {personalInfo.lastName}
        </h1>

        <p className="type-body-md text-[#e6e6e6] max-w-xl mx-auto mb-10">
          Engineering responsive web platforms, Java &amp; Spring Boot
          architectures, and intelligent AI applications.
        </p>

        <button
          type="button"
          onClick={() =>
            document
              .getElementById("projects")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          className="btn-primary-pill"
        >
          DISCOVER WORK
        </button>
      </motion.div>

      {/* Bottom band: Scroll label + Desktop-only career-callout-card */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 md:px-16 pb-12 md:pb-16 flex items-end justify-between gap-8">
        <button
          type="button"
          onClick={() =>
            document
              .getElementById("about")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          className="type-caption-uppercase text-[#999999] hover:text-white transition-colors cursor-pointer"
        >
          SCROLL TO EXPLORE ↓
        </button>

        {/* career-callout-card (hidden < 768px per DESIGN.md) */}
        <div className="hidden md:block w-[320px] bg-[#141414] border border-[#262626] rounded-none p-4">
          <div className="relative w-full aspect-video mb-3 overflow-hidden rounded-none bg-black">
            <Image
              src="/images/project-spidex.jpg"
              alt="Precision AI engineering system"
              fill
              sizes="320px"
              className="object-cover"
            />
          </div>
          <p className="type-body-sm text-[#cccccc] mb-3">
            Currently engineering full-stack systems at MBiG IT Services Pvt.
            Ltd. Open to ambitious engineering roles.
          </p>
          <a
            href="#experience"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("experience")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="type-caption-uppercase text-[#c3d9f3] underline underline-offset-4"
          >
            EXPLORE OPPORTUNITIES →
          </a>
        </div>
      </div>
    </section>
  );
}
