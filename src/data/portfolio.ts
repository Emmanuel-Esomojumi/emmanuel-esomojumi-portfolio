export type SkillLevel = "Practical" | "Learning";

export interface SkillItem {
  name: string;
  level: SkillLevel;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: SkillItem[];
}

export type ProjectCategory = "Web Development" | "Mobile Development";

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  technologies: string[];
  liveUrl?: string;
  repoUrl?: string;
  context?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  highlights: string[];
  featuredProjects?: string[];
  isPrimary?: boolean;
}

export const PROFILE = {
  name: "Emmanuel Esomojumi",
  initials: "EE",
  title: "Software Developer",
  subtitle:
    "Software Developer | Web & Mobile Application Developer | Aspiring Software Engineer",
  location: "Lagos, Nigeria",
  linkedin: "https://linkedin.com/in/esomojumi-emmanuel",
  github: "https://github.com/Emmanuel-Esomojumi",
  heroIntro:
    "I build clean, responsive web and mobile applications using JavaScript, Python, and Flutter—combining practical software development with hands-on systems support and ICT instruction.",
  aboutParagraphs: [
    "I am a Software Developer based in Lagos, Nigeria, currently pursuing a Bachelor of Science in Software Development at Brigham Young University–Idaho (expected May 2027). My focus is on building reliable, user-centered web and mobile applications while strengthening my foundations in backend engineering and databases.",
    "Through my frontend and mobile development internship at NIIT (Fortesoft) in Ibadan, I gained hands-on experience building Flutter and Dart applications such as Super Calculator, Notifier, and Location Finder, alongside web projects including Eko Chamber – Lagos Island, MatchUp, and my WDD131 web project.",
    "Alongside software development, I serve as an ICT & Programming Instructor at NIIT (Fortesoft), deployed to Greater Scholars International School in Ajah, Lagos, and previously worked as an IT Support Technician at Lajotech. Teaching programming fundamentals and troubleshooting real-world computer systems have sharpened my problem-solving discipline, technical communication, and attention to detail.",
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Building responsive, accessible interfaces for the modern web.",
    skills: [
      { name: "HTML5", level: "Practical" },
      { name: "CSS3", level: "Practical" },
      { name: "JavaScript", level: "Practical" },
      { name: "Responsive Web Design", level: "Practical" },
      { name: "DOM Manipulation", level: "Practical" },
    ],
  },
  {
    id: "mobile",
    title: "Mobile Development",
    description: "Cross-platform mobile application development.",
    skills: [
      { name: "Flutter", level: "Practical" },
      { name: "Dart", level: "Practical" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    description: "Server-side programming and API fundamentals.",
    skills: [
      { name: "Python", level: "Practical" },
      { name: "Flask", level: "Learning" },
      { name: "REST API fundamentals", level: "Learning" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    description: "Relational data modeling and structured querying.",
    skills: [
      { name: "SQL", level: "Practical" },
      { name: "SQLite", level: "Practical" },
      { name: "MySQL", level: "Learning" },
      { name: "PostgreSQL", level: "Learning" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    description: "Version control, editors, and database administration.",
    skills: [
      { name: "Git", level: "Practical" },
      { name: "GitHub", level: "Practical" },
      { name: "VS Code", level: "Practical" },
      { name: "Antigravity", level: "Practical" },
      { name: "pgAdmin", level: "Learning" },
      { name: "MySQL Workbench", level: "Learning" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "eko-chamber",
    title: "Eko Chamber – Lagos Island",
    category: "Web Development",
    description:
      "A web project focused on presenting business directory details and community information for Lagos Island with clear navigation and structured content.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Web Design"],
  },
  {
    id: "matchup",
    title: "MatchUp",
    category: "Web Development",
    description:
      "A web-based gaming platform project built to deliver interactive browser gameplay and clean user interface flows.",
    technologies: ["HTML5", "CSS3", "JavaScript", "DOM Manipulation"],
  },
  {
    id: "wdd131",
    title: "WDD131 Web Project",
    category: "Web Development",
    description:
      "Dynamic web fundamentals project developed as part of BYU-Idaho coursework, demonstrating semantic markup, responsive layouts, and interactive JavaScript.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Web Design"],
    liveUrl: "https://emmanuel-esomojumi.github.io/wdd131",
    context: "BYU-Idaho Coursework",
  },
  {
    id: "flutter-super-calculator",
    title: "Flutter Super Calculator",
    category: "Mobile Development",
    description:
      "A mobile calculator application developed with Flutter and Dart, featuring clean state handling and responsive mobile UI.",
    technologies: ["Flutter", "Dart"],
    context: "NIIT (Fortesoft) Internship",
  },
  {
    id: "notifier",
    title: "Notifier",
    category: "Mobile Development",
    description:
      "A Flutter mobile application project designed around timely user reminders and straightforward mobile interaction.",
    technologies: ["Flutter", "Dart"],
    context: "NIIT (Fortesoft) Internship",
  },
  {
    id: "location-finder",
    title: "Location Finder",
    category: "Mobile Development",
    description:
      "A Flutter mobile application project built to explore location-focused mobile interfaces and device-friendly navigation.",
    technologies: ["Flutter", "Dart"],
    context: "NIIT (Fortesoft) Internship",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "niit-instructor",
    role: "ICT & Programming Instructor",
    organization: "NIIT (Fortesoft)",
    period: "January 2026 – Present",
    location: "Greater Scholars International School, Ajah, Lagos",
    isPrimary: true,
    highlights: [
      "Teaching programming fundamentals and digital technology.",
      "Teaching Python, Java, HTML, CSS, and JavaScript fundamentals.",
      "Teaching computer hardware and digital literacy.",
      "Introducing students to GSM technology and mobile device components.",
      "Preparing practical exercises, learning materials, and assessments.",
      "Supporting computer systems and classroom technology.",
    ],
  },
  {
    id: "niit-intern",
    role: "Frontend Developer Intern",
    organization: "NIIT (Fortesoft)",
    period: "2025",
    location: "Ibadan, Nigeria",
    isPrimary: true,
    highlights: [
      "Completed practical frontend and mobile application development using Flutter and Dart.",
      "Designed and built mobile interfaces and application logic for internship projects.",
    ],
    featuredProjects: ["Super Calculator", "Notifier", "Location Finder"],
  },
  {
    id: "lajotech",
    role: "IT Support Technician",
    organization: "Lajotech",
    period: "2022 – 2025",
    location: "Nigeria",
    highlights: [
      "Performed computer hardware and software troubleshooting.",
      "Handled system maintenance and repair.",
      "Managed software installation and configuration.",
      "Provided technical support and diagnostics.",
    ],
  },
  {
    id: "haulage",
    role: "Operations Manager / Dispatch Coordinator",
    organization: "Family-Owned Haulage Operation",
    period: "2022 – 2024",
    location: "Nigeria",
    highlights: [
      "Coordinated transportation operations, communicated with drivers and partner companies, and supported logistics and goods movement.",
    ],
  },
];

export const EDUCATION = {
  institution: "Brigham Young University–Idaho (BYU-Idaho)",
  degree: "Bachelor of Science in Software Development",
  format: "Online programme",
  status: "In progress",
  expectedGraduation: "Expected graduation: May 2027",
};
