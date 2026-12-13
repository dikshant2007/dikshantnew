import type { Metadata } from "next";
import {
  Saira_Condensed,
  Cormorant_Garamond,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

// ──────────────────────────────────────────────
// Font Configuration (DESIGN.md Substitute Trinity — Weight 400 Only)
// ──────────────────────────────────────────────

const sairaCondensed = Saira_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["400"],
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-text",
  subsets: ["latin"],
  display: "swap",
  weight: ["400"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400"],
});

// ──────────────────────────────────────────────
// SEO & Open Graph Metadata
// ──────────────────────────────────────────────

export const metadata: Metadata = {
  title: "DIKSHANT SHAHARE — Software Engineer | Full Stack & AI",
  description:
    "Portfolio of Dikshant Shahare — Full Stack Developer specializing in React.js, Java, Spring Boot, Flutter, and AI-powered applications. Building real-world digital products.",
  keywords: [
    "Dikshant Shahare",
    "Software Developer",
    "Full Stack Developer",
    "React.js",
    "Java",
    "Spring Boot",
    "Flutter",
    "AI Development",
    "Web Developer India",
    "Portfolio",
  ],
  authors: [{ name: "Dikshant Shahare" }],
  creator: "Dikshant Shahare",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://dikshant-portfolio-pied.vercel.app",
    siteName: "DIKSHANT SHAHARE",
    title: "DIKSHANT SHAHARE — Software Engineer | Full Stack & AI",
    description:
      "Full Stack Developer specializing in React.js, Java, Spring Boot, Flutter, and AI-powered applications.",
  },
  twitter: {
    card: "summary_large_image",
    title: "DIKSHANT SHAHARE — Software Engineer",
    description:
      "Full Stack Developer specializing in React.js, Java, Spring Boot, Flutter, and AI-powered applications.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// ──────────────────────────────────────────────
// Root Layout
// ──────────────────────────────────────────────

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sairaCondensed.variable} ${cormorantGaramond.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-black text-white overflow-x-hidden font-text font-normal">
        {children}
      </body>
    </html>
  );
}
