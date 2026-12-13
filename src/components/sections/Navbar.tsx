"use client";

import { useState, useEffect } from "react";
import { Menu, X, FileText } from "lucide-react";
import { navLinks, personalInfo } from "@/data/portfolio";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 h-14 transition-colors duration-300 ${
          isScrolled
            ? "bg-black/95 border-b border-[#262626]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1280px] mx-auto h-full px-6 md:px-16 grid grid-cols-3 items-center">
          {/* Left: MENU label (Desktop) / Hamburger (Mobile) */}
          <div className="flex items-center justify-start">
            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex items-center gap-2 type-nav-link text-white cursor-pointer py-2"
            >
              <Menu size={16} strokeWidth={1.5} className="md:hidden" />
              <span className="hidden md:inline">MENU</span>
            </button>
          </div>

          {/* Center: Wordmark */}
          <div className="flex items-center justify-center">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#home");
              }}
              className="type-wordmark whitespace-nowrap text-center"
            >
              {personalInfo.firstName} {personalInfo.lastName}
            </a>
          </div>

          {/* Right: RESUME */}
          <div className="flex items-center justify-end">
            <a
              href={personalInfo.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 type-nav-link text-white py-2"
            >
              <span className="hidden sm:inline">RESUME</span>
              <FileText size={14} strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </nav>

      {/* Full-Screen Editorial Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-black flex flex-col">
          <div className="h-14 border-b border-[#262626]">
            <div className="max-w-[1280px] mx-auto h-full px-6 md:px-16 grid grid-cols-3 items-center">
              <div className="flex items-center justify-start">
                <button
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="btn-icon-circle"
                >
                  <X size={16} strokeWidth={1.5} />
                </button>
              </div>
              <div className="flex items-center justify-center">
                <span className="type-wordmark whitespace-nowrap">
                  {personalInfo.firstName} {personalInfo.lastName}
                </span>
              </div>
              <div />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-6 md:px-16 py-12">
            <div className="max-w-[1280px] mx-auto">
              <p className="type-caption-uppercase text-[#999999] mb-8">
                INDEX · DIRECTORY
              </p>

              <div className="border-t border-[#262626]">
                {navLinks.map((link, index) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="flex items-center justify-between py-6 border-b border-[#262626] group"
                  >
                    <div className="flex items-baseline gap-6">
                      <span className="type-caption-uppercase text-[#666666]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="type-display-md text-white group-hover:text-[#c3d9f3] transition-colors">
                        {link.label}
                      </span>
                    </div>
                    <span className="type-caption-uppercase text-[#999999] group-hover:text-white transition-colors">
                      →
                    </span>
                  </a>
                ))}
              </div>

              <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
                <p className="type-body-sm text-[#999999]">
                  {personalInfo.location} · {personalInfo.email}
                </p>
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
        </div>
      )}
    </>
  );
}
