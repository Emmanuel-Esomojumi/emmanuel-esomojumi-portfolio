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
  name: "Emmanuel Sunday Esomojumi",
  initials: "EE",
  title: "AI Engineer",
  subtitle:
    "— AI Engineer | Automation & Agentic AI Workflows | Software Development | Intelligent Business Solutions",
  location: "Lagos, Nigeria",
  linkedin: "https://linkedin.com/in/esomojumi-emmanuel",
  github: "https://github.com/Emmanuel-Esomojumi",
  heroIntro:
    "I explore AI-powered applications, agentic AI workflows, business process automation, and API-driven solutions, grounded in software development, IT support, and digital technology education.",
  aboutParagraphs: [
    "I am an AI Engineer focused on building practical technology solutions that make work smarter, simpler, and more efficient. My work sits at the intersection of Artificial Intelligence, Software Development, Workflow Automation, and Intelligent Systems—exploring AI-powered applications, agentic AI workflows, business process automation, and API-driven solutions. Backed by experience in software development, IT support, and digital technology education, I turn technology into practical solutions that create value.",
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
    id: "tetris",
    title: "Retro Neon Tetris",
    category: "Web Development",
    description:
      "A self-contained browser Tetris game with keyboard and touch controls, scoring, hold and next-piece previews, sound effects, and locally saved high scores.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Canvas", "Web Audio API"],
    liveUrl: "https://emmanuel-esomojumi.github.io/tetris/",
    repoUrl: "https://github.com/Emmanuel-Esomojumi/tetris",
  },
  {
    id: "eko-chamber",
    title: "Eko Chamber – Lagos Island",
    category: "Web Development",
    description:
      "A responsive coursework frontend for presenting a Lagos Island business directory and community information using local sample data.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Web Design"],
    liveUrl: "https://emmanuel-esomojumi.github.io/wdd231/chamber/",
    repoUrl: "https://github.com/Emmanuel-Esomojumi/wdd231",
    context: "BYU-Idaho Coursework",
  },
  {
    id: "matchup",
    title: "MatchUp",
    category: "Web Development",
    description:
      "A frontend demo and directory for discovering games, players, and competitions, with searchable listings and locally saved favorites. It does not provide live browser gameplay or backend registrations.",
    technologies: ["HTML5", "CSS3", "JavaScript", "JSON", "Local Storage"],
    liveUrl: "https://emmanuel-esomojumi.github.io/wdd231/project/",
    repoUrl: "https://github.com/Emmanuel-Esomojumi/wdd231",
    context: "BYU-Idaho Coursework",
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
    role: "Digital Technologies Instructor & IT Support Professional",
    organization: "NIIT (Fortesoft)",
    period: "Jan 2026 – Present",
    location: "Deployed to Greater Scholars International School, Ajah, Lagos",
    isPrimary: true,
    highlights: [
      "Teach programming fundamentals and digital technologies.",
      "Prepare practical exercises, learning materials, and assessments.",
      "Support computer systems and classroom technology.",
      "Introduce students to computer hardware, digital literacy, and mobile device components.",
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
  degree: "B.S. in Software Development",
  format: "Online",
  status: "In progress",
  expectedGraduation: "Expected May 2027",
  credentials: [
    "BYU-Idaho Web & Computer Programming Certificate",
    "BYU-PathwayConnect Certificate",
  ],
};
