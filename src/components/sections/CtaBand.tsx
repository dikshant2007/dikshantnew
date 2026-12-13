"use client";

import Image from "next/image";
import { personalInfo } from "@/data/portfolio";

export default function CtaBand() {
  return (
    <section className="relative w-full bg-black border-t border-[#262626] overflow-hidden py-24 md:py-32 px-6 md:px-16">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/cta-horizon.jpg"
          alt="Monochrome architectural horizon"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-80"
        />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto text-center">
        <p className="type-caption-uppercase text-[#e6e6e6] mb-4">
          CURRICULUM VITAE
        </p>
        <h2 className="type-display-md mb-8">
          DISCOVER {personalInfo.firstName} {personalInfo.lastName}
        </h2>
        <a
          href={personalInfo.resumePath}
          download
          className="btn-primary-pill"
        >
          DOWNLOAD RESUME
        </a>
      </div>
    </section>
  );
}
