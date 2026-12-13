"use client";

import { useState, type FormEvent } from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { personalInfo } from "@/data/portfolio";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formState.name.trim()) newErrors.name = "Name is required";
    if (!formState.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formState.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("sending");
    setTimeout(() => {
      setStatus("sent");
      setFormState({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 3000);
    }, 1200);
  };

  return (
    <SectionWrapper id="contact" className="border-t border-[#262626]">
      <p className="type-caption-uppercase text-[#999999] mb-4">
        06 · CORRESPONDENCE
      </p>

      <h2 className="type-display-lg mb-6">DIRECT INQUIRY</h2>

      <p className="type-body-md text-[#cccccc] max-w-2xl mb-16">
        Available for software engineering roles, full-stack product
        architecture, and technical collaborations.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Form (underline-only text-input per DESIGN.md) */}
        <div className="lg:col-span-7 bg-[#141414] border border-[#262626] rounded-none p-6 md:p-10">
          <form onSubmit={handleSubmit} className="space-y-8" noValidate>
            <div>
              <label
                htmlFor="contact-name"
                className="block type-caption-uppercase text-[#999999] mb-1"
              >
                NAME
              </label>
              <input
                id="contact-name"
                type="text"
                value={formState.name}
                onChange={(e) =>
                  setFormState({ ...formState, name: e.target.value })
                }
                placeholder="Your full name"
                className="input-underline"
              />
              {errors.name && (
                <p className="type-caption-uppercase text-[#d4a017] mt-2">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block type-caption-uppercase text-[#999999] mb-1"
              >
                EMAIL
              </label>
              <input
                id="contact-email"
                type="email"
                value={formState.email}
                onChange={(e) =>
                  setFormState({ ...formState, email: e.target.value })
                }
                placeholder="name@domain.com"
                className="input-underline"
              />
              {errors.email && (
                <p className="type-caption-uppercase text-[#d4a017] mt-2">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block type-caption-uppercase text-[#999999] mb-1"
              >
                MESSAGE
              </label>
              <textarea
                id="contact-message"
                value={formState.message}
                onChange={(e) =>
                  setFormState({ ...formState, message: e.target.value })
                }
                placeholder="Outline your project or inquiry..."
                rows={4}
                className="input-underline h-auto min-h-[110px] resize-none"
              />
              {errors.message && (
                <p className="type-caption-uppercase text-[#d4a017] mt-2">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-6">
              <button type="submit" className="btn-primary-pill">
                {status === "idle" && "SEND MESSAGE"}
                {status === "sending" && "SENDING..."}
                {status === "sent" && "MESSAGE SENT"}
              </button>
              {status === "sent" && (
                <span className="type-caption-uppercase text-[#5fa657]">
                  CONFIRMED
                </span>
              )}
            </div>
          </form>
        </div>

        {/* Contact Spec Cells */}
        <div className="lg:col-span-5 border-t border-[#262626]">
          <div className="py-6 border-b border-[#262626]">
            <p className="type-caption-uppercase text-[#999999] mb-2">EMAIL</p>
            <a
              href={`mailto:${personalInfo.email}`}
              className="type-body-md text-link-ice break-all"
            >
              {personalInfo.email}
            </a>
          </div>

          <div className="py-6 border-b border-[#262626]">
            <p className="type-caption-uppercase text-[#999999] mb-2">
              TELEPHONE
            </p>
            <a
              href={`tel:${personalInfo.phone}`}
              className="type-body-md text-white"
            >
              {personalInfo.phone}
            </a>
          </div>

          <div className="py-6 border-b border-[#262626]">
            <p className="type-caption-uppercase text-[#999999] mb-2">
              LOCATION
            </p>
            <p className="type-body-md text-[#cccccc]">
              {personalInfo.location}
            </p>
          </div>

          <div className="py-6 border-b border-[#262626]">
            <p className="type-caption-uppercase text-[#999999] mb-3">
              NETWORK
            </p>
            <div className="flex flex-wrap gap-6">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="type-body-md text-link-ice"
              >
                LinkedIn
              </a>
              {personalInfo.github && personalInfo.github !== "#" && (
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-body-md text-link-ice"
                >
                  GitHub
                </a>
              )}
              {personalInfo.twitter && personalInfo.twitter !== "#" && (
                <a
                  href={personalInfo.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-body-md text-link-ice"
                >
                  Twitter
                </a>
              )}
            </div>
          </div>

          <div className="pt-8">
            <a
              href={personalInfo.resumePath}
              download
              className="btn-primary-pill"
            >
              DOWNLOAD RESUME
            </a>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
