// ============================================================
// Portfolio Data — All real data for Dikshant Shahare
// ============================================================

export interface PersonalInfo {
  name: string;
  firstName: string;
  lastName: string;
  headline: string;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
  portfolio: string;
  github: string;
  twitter: string;
  resumePath: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100
}

export interface SkillCategory {
  title: string;
  icon: string; // Lucide icon name
  skills: Skill[];
}

export interface Experience {
  role: string;
  company: string;
  type: string;
  period: string;
  location: string;
  mode: string;
  bullets: string[];
  technologies: string[];
}

export interface Project {
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
  period?: string;
  company?: string;
  image?: string;
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  coursework?: string[];
}

export interface Certification {
  title: string;
  url?: string;
  issuer?: string;
  date?: string;
  description?: string;
}

// ──────────────────────────────────────────────
// Personal Info
// ──────────────────────────────────────────────

export const personalInfo: PersonalInfo = {
  name: "Dikshant Shahare",
  firstName: "Dikshant",
  lastName: "Shahare",
  headline:
    "Software Developer | Flutter | React.js | Java | Spring Boot | API Integration | AI & Full-Stack Development | Building Real-World Applications",
  location: "Gondia, Maharashtra, India",
  phone: "9699635797",
  email: "dikshantshahare656@gmail.com",
  linkedin: "https://www.linkedin.com/in/dikshant-shahare-7b668a2a6/",
  portfolio: "https://dikshant-portfolio-pied.vercel.app",
  github: "#", // placeholder — replace with your GitHub URL
  twitter: "#", // placeholder — replace with your Twitter/X URL
  resumePath: "/documents/Dikshant_Shahare_Resume.pdf",
};

// ──────────────────────────────────────────────
// Rotating Roles (Hero typewriter)
// ──────────────────────────────────────────────

export const rotatingRoles: string[] = [
  "Full Stack Developer",
  "React.js Developer",
  "Java & Spring Boot Engineer",
  "Flutter Mobile Developer",
  "AI Application Builder",
  "REST API Architect",
];

// ──────────────────────────────────────────────
// About / Summary
// ──────────────────────────────────────────────

export const aboutParagraphs: string[] = [
  "I'm a Computer Engineering / Information Technology student and Full Stack Web Developer passionate about building real-world web, mobile, and AI-powered applications.",
  "Currently working as a Software Developer Intern at MBiG IT SERVICES PVT. LTD., where I work with React.js, JavaScript, TypeScript, Java, Spring Boot, Spring MVC, Jakarta EE, JSP, MySQL, and Tailwind CSS.",
  "I enjoy transforming ideas into real-world digital products — responsive web apps, database-driven systems, API-integrated applications, and mobile apps. I'm particularly interested in AI-assisted development and rapid prototyping.",
];

export const aboutHighlights: { label: string; value: string }[] = [
  { label: "Experience", value: "Software Dev Intern" },
  { label: "Focus", value: "Full Stack & AI" },
  { label: "Location", value: "Gondia, India" },
  { label: "Education", value: "B.Tech IT" },
];

// ──────────────────────────────────────────────
// Skills / Tech Stack
// ──────────────────────────────────────────────

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    icon: "Monitor",
    skills: [
      { name: "React.js", level: 90 },
      { name: "JavaScript", level: 88 },
      { name: "TypeScript", level: 82 },
      { name: "HTML5", level: 95 },
      { name: "CSS3", level: 90 },
      { name: "Tailwind CSS", level: 88 },
    ],
  },
  {
    title: "Backend",
    icon: "Server",
    skills: [
      { name: "Java", level: 90 },
      { name: "Spring Boot", level: 85 },
      { name: "Spring MVC", level: 80 },
      { name: "Jakarta EE", level: 75 },
      { name: "JSP", level: 78 },
      { name: "REST APIs", level: 88 },
    ],
  },
  {
    title: "Mobile",
    icon: "Smartphone",
    skills: [
      { name: "Flutter", level: 78 },
      { name: "Android Development", level: 72 },
    ],
  },
  {
    title: "Database",
    icon: "Database",
    skills: [
      { name: "MySQL", level: 85 },
      { name: "SQL", level: 88 },
      { name: "MySQL Workbench", level: 80 },
    ],
  },
  {
    title: "AI & ML",
    icon: "Brain",
    skills: [
      { name: "AI Application Development", level: 78 },
      { name: "Prompt Engineering", level: 82 },
      { name: "API Integration", level: 88 },
    ],
  },
  {
    title: "Tools & Practices",
    icon: "Wrench",
    skills: [
      { name: "Git", level: 85 },
      { name: "GitHub", level: 85 },
      { name: "CI/CD", level: 72 },
      { name: "Debugging", level: 88 },
      { name: "Problem Solving", level: 90 },
    ],
  },
];

export const topSkills: string[] = [
  "Project Management",
  "Natural Language Processing (NLP)",
  "Java",
  "React.js",
  "Spring Boot",
];

// ──────────────────────────────────────────────
// Work Experience
// ──────────────────────────────────────────────

export const experience: Experience[] = [
  {
    role: "Software Developer",
    company: "MBiG IT SERVICES PVT. LTD.",
    type: "Internship",
    period: "May 2026 – Present",
    location: "India",
    mode: "On-site",
    bullets: [
      "Develop responsive, database-driven web applications using React.js, JavaScript, TypeScript, Java, Spring Boot, Spring MVC, JSP, HTML, CSS, Tailwind CSS",
      "Build and integrate REST APIs connecting frontend apps with backend services and databases",
      "Work with MVC architecture for structured, scalable application components",
      "Focus on responsive design and user experience in frontend interfaces",
      "Handle MySQL database design, data management, and integration",
      "Apply debugging, problem-solving, and CI/CD practices on real-world projects",
    ],
    technologies: [
      "React.js",
      "TypeScript",
      "JavaScript",
      "Java",
      "Spring Boot",
      "Spring MVC",
      "Jakarta EE",
      "JSP",
      "MySQL",
      "Tailwind CSS",
      "HTML",
      "CSS",
      "MVC",
      "REST APIs",
      "CI/CD",
    ],
  },
];

// ──────────────────────────────────────────────
// Projects
// ──────────────────────────────────────────────

export const projects: Project[] = [
  {
    title: "Social Media Management & Scheduling Platform",
    subtitle: "Centralized Social Media Dashboard",
    description:
      "Centralized dashboard for scheduling, automating, and analyzing content across LinkedIn, Instagram, Facebook, X, Threads, TikTok, Pinterest. Features: publishing, smart scheduling, analytics, team collaboration, AI-powered content management.",
    technologies: ["React.js", "TypeScript", "Tailwind CSS", "REST APIs"],
    liveUrl: "#", // placeholder
    githubUrl: "#", // placeholder
    featured: true,
    period: "May 2026 – Present",
    company: "MBiG IT SERVICES PVT. LTD.",
    image: "/images/project-social.jpg",
  },
  {
    title: "Spidex AI",
    subtitle: "Intelligent AI Assistant",
    description:
      "AI-powered assistant for learning, programming guidance, productivity, and general tasks.",
    technologies: [
      "Artificial Intelligence",
      "API Integration",
      "AI Application Development",
      "Problem Solving",
    ],
    liveUrl: "#", // placeholder
    githubUrl: "#", // placeholder
    featured: true,
    image: "/images/project-spidex.jpg",
  },
  {
    title: "Library Automation & Tracking Portal",
    subtitle: "Library Management System",
    description:
      "Library management app: book/user management, issue-return tracking, search, database-driven workflows.",
    technologies: [
      "Application Development",
      "Database Management",
      "Software Engineering",
    ],
    liveUrl: "#", // placeholder
    githubUrl: "#", // placeholder
    featured: true,
    image: "/images/project-library.jpg",
  },
];

export const miniProjects: { title: string }[] = [
  { title: "News Reader Application" },
  { title: "Task Scheduler" },
  { title: "Bus Pass Management System" },
  { title: "Personal Budget Planner" },
];

// ──────────────────────────────────────────────
// Education
// ──────────────────────────────────────────────

export const education: Education[] = [
  {
    degree: "B.Tech, Information Technology",
    institution:
      "Shri Govindrao Wanjari College of Engineering and Technology, Nagpur",
    period: "Expected August 2026",
  },
  {
    degree: "Diploma in Computer Engineering",
    institution: "Maharashtra State Board of Technical Education (MSBTE)",
    period: "Completed",
    coursework: [
      "Data Structures & Algorithms",
      "OOP",
      "DBMS",
      "Web Development",
      "Mobile App Development",
      "Software Engineering",
      "Artificial Intelligence",
      "Computer Networks",
      "Software Testing",
    ],
  },
];

// ──────────────────────────────────────────────
// Certifications
// ──────────────────────────────────────────────

export const certifications: Certification[] = [
  {
    title: "Artificial Intelligence Fundamentals",
    url: "/documents/IBMDesign.pdf",
    issuer: "IBM",
    date: "Aug 2026",
    description: "Earned the IBM Artificial Intelligence Fundamentals badge, demonstrating an understanding of AI concepts, AI ethics, and natural language processing basics.",
  },
  {
    title: "Google for Education Certifications",
    url: "/documents/Dikshant_Shahare_By_Google.pdf",
    issuer: "Google",
    date: "2026",
    description: "Certified by Google for Education, showcasing proficiency in utilizing Google tools to enhance digital workflows, collaboration, and learning environments.",
  },
  {
    title: "Craft Precise Prompts for AI Models",
    url: "/documents/CraftPrecisePrompts.pdf",
    issuer: "IBM",
    date: "Aug 2026",
    description: "Mastered prompt engineering techniques to effectively interact with Large Language Models (LLMs), optimizing outputs for various real-world scenarios.",
  },
  {
    title: "Career Management Essentials",
    issuer: "IBM",
    date: "2026",
    description: "Developed essential professional skills for navigating modern career paths, professional communication, and self-management.",
  },
  {
    title: "Project Management Fundamentals",
    url: "/documents/ProjectManagement.pdf",
    issuer: "IBM",
    date: "Aug 2026",
    description: "Gained foundational knowledge in project lifecycle, agile methodologies, and effective team coordination to drive successful project deliveries.",
  },
];

// ──────────────────────────────────────────────
// Navigation Links
// ──────────────────────────────────────────────

export const navLinks: { label: string; href: string }[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
