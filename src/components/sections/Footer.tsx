import { personalInfo } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="w-full bg-black border-t border-[#262626] py-16 px-6 md:px-16">
      <div className="max-w-[1280px] mx-auto">
        {/* 4-Column Editorial Footer (DESIGN.md) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          <div>
            <p className="type-caption-uppercase text-white mb-5">PORTFOLIO</p>
            <ul className="space-y-3 type-body-sm text-[#999999]">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  Philosophy
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className="hover:text-white transition-colors"
                >
                  Engineered Systems
                </a>
              </li>
              <li>
                <a
                  href="#skills"
                  className="hover:text-white transition-colors"
                >
                  Specifications
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="type-caption-uppercase text-white mb-5">
              CREDENTIALS
            </p>
            <ul className="space-y-3 type-body-sm text-[#999999]">
              <li>
                <a
                  href="#experience"
                  className="hover:text-white transition-colors"
                >
                  Experience
                </a>
              </li>
              <li>
                <a
                  href="#education"
                  className="hover:text-white transition-colors"
                >
                  Education
                </a>
              </li>
              <li>
                <a
                  href="#education"
                  className="hover:text-white transition-colors"
                >
                  Certifications
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Resume PDF
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="type-caption-uppercase text-white mb-5">
              DISCIPLINES
            </p>
            <ul className="space-y-3 type-body-sm text-[#999999]">
              <li>Full Stack Web</li>
              <li>Java &amp; Spring Boot</li>
              <li>Flutter Mobile</li>
              <li>AI Systems</li>
            </ul>
          </div>

          <div>
            <p className="type-caption-uppercase text-white mb-5">CONNECT</p>
            <ul className="space-y-3 type-body-sm text-[#999999]">
              <li>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="hover:text-white transition-colors"
                >
                  {personalInfo.email}
                </a>
              </li>
              <li>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              {personalInfo.github && personalInfo.github !== "#" && (
                <li>
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    GitHub
                  </a>
                </li>
              )}
              <li>{personalInfo.location}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Centered Wordmark */}
        <div className="pt-8 border-t border-[#262626] flex flex-col items-center gap-6 text-center">
          <p className="type-body-sm text-[#666666]">
            &copy; {new Date().getFullYear()} {personalInfo.name}. All rights
            reserved.
          </p>
          <p className="type-wordmark">
            {personalInfo.firstName} {personalInfo.lastName}
          </p>
        </div>
      </div>
    </footer>
  );
}
