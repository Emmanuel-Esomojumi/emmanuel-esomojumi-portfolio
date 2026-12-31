export interface SkillItem {
  name: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: SkillItem[];
}

export type ProjectCategory = "Web Development";
export type ProjectStage =
  | "In development"
  | "In progress"
  | "Live demo"
  | "Coursework demo";

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  stage: ProjectStage;
  description: string;
  technologies: string[];
  liveUrl?: string;
  repoUrl?: string;
  context?: string;
  featured?: boolean;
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
    title: "Frontend & Web",
    description: "Responsive interfaces, modern frameworks, and accessible web experiences.",
    skills: [
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "React" },
      { name: "Next.js" },
      { name: "Tailwind CSS" },
      { name: "Responsive Web Design" },
    ],
  },
  {
    id: "mobile",
    title: "Mobile & Cross-Platform",
    description: "Mobile application development and cross-platform user experiences.",
    skills: [
      { name: "Flutter" },
      { name: "Dart" },
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    description:
      "Server-side systems, application logic, and API integrations, including C#/.NET coursework at BYU-Idaho.",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "Python" },
      { name: "Django" },
      { name: "Flask" },
      { name: "C# (BYU coursework)" },
      { name: ".NET (BYU coursework)" },
      { name: "REST APIs" },
    ],
  },
  {
    id: "databases",
    title: "Data & Databases",
    description: "Relational data, structured queries, and application storage.",
    skills: [
      { name: "SQL" },
      { name: "PostgreSQL" },
      { name: "MySQL" },
      { name: "SQLite" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & Platforms",
    description: "Cloud infrastructure, deployment, edge, and backend-as-a-service platforms.",
    skills: [
      { name: "AWS" },
      { name: "Microsoft Azure" },
      { name: "Supabase" },
      { name: "Cloudflare" },
      { name: "GitHub Pages" },
    ],
  },
  {
    id: "ai-automation",
    title: "AI & Automation",
    description: "AI-assisted development, intelligent workflows, and practical automation.",
    skills: [
      { name: "Prompt Engineering" },
      { name: "AI-Assisted Development" },
      { name: "Agentic AI Workflows" },
      { name: "Workflow Automation" },
    ],
  },
  {
    id: "tools",
    title: "Developer Tools",
    description: "Version control, development environments, and database tooling.",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "VS Code" },
      { name: "Antigravity" },
      { name: "pgAdmin" },
      { name: "MySQL Workbench" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "keeptabs",
    title: "KeepTabs",
    category: "Web Development",
    stage: "Live demo",
    featured: true,
    description:
      "A private lending ledger for remembering everyday items that are out with someone or borrowed from them, with optional due dates and return history.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Local Storage", "Responsive Design"],
    liveUrl:
      "https://emmanuel-esomojumi.github.io/emmanuel-esomojumi-portfolio/keeptabs/",
    repoUrl: "https://github.com/Emmanuel-Esomojumi/keeptabs",
    context: "Independent Build",
  },
  {
    id: "tendhome",
    title: "TendHome",
    category: "Web Development",
    stage: "Live demo",
    featured: true,
    description:
      "A responsive home-care planner for tracking recurring routines, due dates, and the small maintenance jobs that are easy to forget.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Local Storage", "Responsive Design"],
    liveUrl:
      "https://emmanuel-esomojumi.github.io/emmanuel-esomojumi-portfolio/tendhome/",
    repoUrl: "https://github.com/Emmanuel-Esomojumi/tendhome",
    context: "Independent Build",
  },
  {
    id: "shelfwise",
    title: "Shelfwise",
    category: "Web Development",
    stage: "Live demo",
    featured: true,
    description:
      "A produce-market inspired pantry companion that shows what is at home, what to use first, and what belongs on the next shop—all in one readable, locally saved workspace.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Local Storage", "Responsive Design"],
    liveUrl:
      "https://emmanuel-esomojumi.github.io/emmanuel-esomojumi-portfolio/shelfwise/",
    repoUrl: "https://github.com/Emmanuel-Esomojumi/shelfwise",
    context: "Independent Build",
  },
  {
    id: "smallchange",
    title: "SmallChange",
    category: "Web Development",
    stage: "Live demo",
    featured: true,
    description:
      "A private everyday money map with four views for a monthly naira plan, editable spending ledger, category patterns, and local backups.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Local Storage", "CSV + JSON Export"],
    liveUrl:
      "https://emmanuel-esomojumi.github.io/emmanuel-esomojumi-portfolio/smallchange/",
    repoUrl: "https://github.com/Emmanuel-Esomojumi/smallchange",
    context: "Independent Build",
  },
  {
    id: "stillroom",
    title: "Stillroom — Focus Garden",
    category: "Web Development",
    stage: "Live demo",
    featured: true,
    description:
      "A calm browser-based focus timer that grows a small garden as you complete sessions. Includes adjustable timers, pause and reset controls, local progress, and an optional completion chime.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Local Storage", "Web Audio API"],
    liveUrl:
      "https://emmanuel-esomojumi.github.io/emmanuel-esomojumi-portfolio/focus-garden/",
    repoUrl: "https://github.com/Emmanuel-Esomojumi/stillroom",
    context: "Independent Build",
  },
  {
    id: "ipay-naija",
    title: "iPay Naija",
    category: "Web Development",
    stage: "In development",
    featured: true,
    description:
      "A mobile-first Nigerian digital product in development, exploring accessible everyday payment and utility experiences. The project is being built iteratively; features and integrations will be described as they are implemented and verified.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Fastify",
      "Prisma",
      "Supabase",
      "PostgreSQL",
      "PWA",
    ],
    repoUrl: "https://github.com/Emmanuel-Esomojumi/everyday-ai",
    context: "Independent Product",
  },
  {
    id: "automotive-platform",
    title: "Automotive Web Application",
    category: "Web Development",
    stage: "In progress",
    description:
      "A responsive automotive dealership website and enquiry platform designed around vehicle discovery, vehicle-related enquiries, and service appointment requests. Backend integration, deployment, and launch verification remain in progress. This is an independent build awaiting client review; it is not presented as an approved client delivery.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Node.js",
      "Express",
      "PostgreSQL",
    ],
    context: "Independent Build",
  },
  {
    id: "tetris",
    title: "Retro Neon Tetris",
    category: "Web Development",
    stage: "Live demo",
    description:
      "A self-contained browser Tetris game with keyboard and touch controls, scoring, hold and next-piece previews, sound effects, and locally saved high scores.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Canvas", "Web Audio API"],
    liveUrl: "https://emmanuel-esomujumi.github.io/tetris/",
    repoUrl: "https://github.com/Emmanuel-Esomojumi/tetris",
  },
  {
    id: "eko-chamber",
    title: "Eko Chamber Demo – Lagos Business Directory",
    category: "Web Development",
    stage: "Coursework demo",
    description:
      "A responsive chamber website concept with sample business profiles, Lagos discovery cards, membership dialogs, and a one-time browser form preview. Listings and event concepts are illustrative; no real applications are submitted.",
    technologies: ["HTML5", "CSS3", "JavaScript", "JSON", "Open-Meteo", "sessionStorage"],
    liveUrl: "https://emmanuel-esomujumi.github.io/wdd231/chamber/",
    repoUrl: "https://github.com/Emmanuel-Esomojumi/wdd231",
    context: "BYU-Idaho Coursework",
  },
  {
    id: "matchup",
    title: "MatchUp",
    category: "Web Development",
    stage: "Coursework demo",
    description:
      "A frontend demo and directory for discovering games, players, and competitions, with searchable listings and locally saved favorites. It does not provide live browser gameplay or backend registrations.",
    technologies: ["HTML5", "CSS3", "JavaScript", "JSON", "Local Storage"],
    liveUrl: "https://emmanuel-esomujumi.github.io/wdd231/project/",
    repoUrl: "https://github.com/Emmanuel-Esomojumi/wdd231",
    context: "BYU-Idaho Coursework",
  },
  {
    id: "makershelf",
    title: "MakerShelf – Robotics & Tech Catalogue",
    category: "Web Development",
    stage: "Coursework demo",
    description:
      "A responsive sample catalogue with product search, category filters, browser-saved favorites, and a one-time review preview. Product data is illustrative; there is no real store, checkout, or API key.",
    technologies: ["HTML5", "CSS3", "JavaScript", "JSON", "localStorage", "sessionStorage"],
    liveUrl: "https://emmanuel-esomujumi.github.io/wdd131/project/",
    repoUrl: "https://github.com/Emmanuel-Esomojumi/wdd131",
    context: "BYU-Idaho Coursework",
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
