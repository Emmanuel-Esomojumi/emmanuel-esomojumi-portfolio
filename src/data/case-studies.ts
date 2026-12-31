import { PROJECTS } from "./portfolio";

export interface CaseStudy {
  slug: string;
  eyebrow: string;
  summary: string;
  role: string;
  overview: string;
  highlights: string[];
  currentNotes: string[];
  technologies: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "keeptabs",
    eyebrow: "Independent product · Live demo",
    summary:
      "A personal sharing ledger for the ordinary objects travelling between friends and family.",
    role: "Independent product design and development",
    overview:
      "Books, tools, and favourite kitchen things move between people all the time, but the details can slip away. KeepTabs records the item, the person, which way it travelled, an optional return date, and a personal note. A friendly due-soon view and returned shelf help people remember the hand-off without a spreadsheet or cloud account.",
    highlights: [
      "Record items you lend and items you borrow in the same ledger.",
      "Add a person, category, optional due date, and short note.",
      "Review upcoming and overdue items, then mark an item returned.",
      "Search the ledger and browse a return history.",
      "See each record from the clear perspective of 'I lent' or 'I borrowed'.",
    ],
    currentNotes: [
      "Records stay in local storage in the current browser.",
      "The app does not send reminders or sync across devices.",
      "Sample records appear on a first visit to demonstrate both lending directions.",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Local Storage", "Responsive Design"],
  },
  {
    slug: "tendhome",
    eyebrow: "Independent product · Live demo",
    summary:
      "A room-by-room home rhythm board for the recurring jobs that keep a home feeling looked after.",
    role: "Independent product design and development",
    overview:
      "Home care is a handful of little jobs that repeat at different intervals. TendHome gives those jobs a visible room, due date, and repeat rhythm, with a quick view of what's next and a record of work already done. Finishing a recurring job advances its next date, keeping the board useful over time.",
    highlights: [
      "Add one-time or recurring routines and organise them by room.",
      "See the next task and filter active, due-soon, and completed routines in a readable house board.",
      "Mark recurring work done to schedule its next date automatically.",
      "Review a small completion history and the current month’s activity.",
    ],
    currentNotes: [
      "Routines and completion history stay in local storage in this browser.",
      "The app does not send notifications or connect to a calendar.",
      "Example routines are included to make the board easy to explore.",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Local Storage", "Responsive Design"],
  },
  {
    slug: "shelfwise",
    eyebrow: "Independent product · Live demo",
    summary:
      "A home pantry companion that helps people see what is here, what to use first, and what belongs on the next shop.",
    role: "Independent product design and development",
    overview:
      "Food is easy to forget when it is tucked away, and a separate shopping note can lead to buying the same thing twice. Shelfwise brings the pantry shelf, a use-these-next priority strip, and the next-shop checklist into one warm, market-inspired workspace. Sample ingredients make the everyday flow clear as soon as the demo opens.",
    highlights: [
      "See pantry items and their best-before dates in one searchable view.",
      "Bring items due soon into a short priority strip.",
      "Sort the pantry by date, name, or when items were added.",
      "Keep a checklist for the next shop and mark items as used when they are gone.",
      "Use category filters, search, and sort controls to find a pantry item quickly.",
    ],
    currentNotes: [
      "Pantry and shopping-list data is stored in browser local storage on this device.",
      "The app does not sync across devices or send food reminders outside the browser.",
      "Best-before dates are gentle planning reminders, not food-safety advice.",
      "Sample entries are included to make the demo easy to explore.",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Local Storage", "Responsive Design"],
  },
  {
    slug: "smallchange",
    eyebrow: "Independent product · Live demo",
    summary:
      "A four-view personal money map for keeping a monthly naira plan, everyday spending ledger, patterns, and backups together.",
    role: "Independent product design and development",
    overview:
      "Small purchases can be difficult to understand when they are scattered across receipts and notes. SmallChange brings a monthly plan, editable ledger, category and weekly patterns, and a personal data page into one responsive app. People can browse earlier months, export a CSV, and back up or restore their local ledger. Its first visit includes sample entries so the experience is clear before someone adds their own.",
    highlights: [
      "Set a monthly spending target and see the remaining amount at a glance.",
      "Review spending by category and across the last seven days.",
      "Browse earlier months, search and filter entries, edit or remove a record, and export the selected month to CSV.",
      "Back up and restore the local ledger as JSON, or clear it from the browser.",
      "Use four responsive views with readable desktop and mobile navigation.",
    ],
    currentNotes: [
      "The app stores entries in browser local storage on the current device.",
      "It has no bank connection, account login, or cloud sync.",
      "Sample entries are included for demonstration and can be restored from the budget dialog.",
      "SmallChange is a personal tracking tool, not financial advice.",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Local Storage", "CSV + JSON Export"],
  },
  {
    slug: "ipay-naija",
    eyebrow: "Independent product · In development",
    summary:
      "A mobile-first Nigerian digital product exploring accessible everyday payment and utility experiences.",
    role: "Independent product design and development",
    overview:
      "iPay Naija is being developed around the idea that everyday digital services should feel approachable and straightforward. The product is being built iteratively, with its interface, application foundations, and integrations evolving as the work progresses.",
    highlights: [
      "Mobile-first product direction for Nigerian users.",
      "A web application foundation built with a modern TypeScript stack.",
      "Product scope and integrations are being developed incrementally.",
    ],
    currentNotes: [
      "The product is still in development.",
      "This portfolio entry does not claim that live payments, wallet funding, transfers, or airtime purchases are operational.",
      "The source repository retains its historical name, everyday-ai.",
    ],
    technologies: ["React", "TypeScript", "Vite", "Fastify", "Prisma", "Supabase", "PostgreSQL", "PWA"],
  },
  {
    slug: "automotive-platform",
    eyebrow: "Independent build · In progress",
    summary:
      "A responsive automotive dealership website and enquiry platform centred on vehicle discovery and customer enquiries.",
    role: "Independent design and development",
    overview:
      "This project explores a polished digital experience for an automotive business, bringing vehicle discovery and customer enquiry journeys into one responsive interface.",
    highlights: [
      "Responsive dealership website experience.",
      "Vehicle discovery and vehicle-related enquiry journeys.",
      "Service appointment request experience in the interface.",
    ],
    currentNotes: [
      "Backend integration, deployment, and launch verification remain in progress.",
      "This is an independent build awaiting client review, not an approved client delivery.",
      "The project is not publicly attributed to Phederal Automobile at this stage.",
    ],
    technologies: ["React", "TypeScript", "Vite", "Node.js", "Express", "PostgreSQL"],
  },
  {
    slug: "tetris",
    eyebrow: "Browser game · Live demo",
    summary:
      "A retro-inspired browser Tetris game with keyboard and touch controls, scoring, sound, and locally saved high scores.",
    role: "Independent game development",
    overview:
      "Retro Neon Tetris is a self-contained browser game that brings a familiar block-stacking experience into a neon-inspired interface. It focuses on responsive play, clear game feedback, and useful supporting game information.",
    highlights: [
      "Keyboard and touch controls.",
      "Score tracking with hold-piece and next-piece previews.",
      "Sound effects and locally saved high scores.",
    ],
    currentNotes: [
      "The game is available as a browser demonstration.",
      "High scores are stored locally in the player's browser.",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Canvas", "Web Audio API"],
  },
  {
    slug: "eko-chamber",
    eyebrow: "BYU-Idaho coursework · Demo",
    summary:
      "A responsive chamber website concept with sample business profiles, Lagos discovery cards, and membership interface concepts.",
    role: "Coursework project",
    overview:
      "Eko Chamber is a frontend coursework demonstration built around a local business directory concept. It uses sample information to explore discovery, presentation, and interaction patterns for a chamber website.",
    highlights: [
      "Responsive business directory presentation.",
      "Sample Lagos discovery cards and business profiles.",
      "Membership dialog and browser-based form preview.",
    ],
    currentNotes: [
      "Business listings and event concepts are illustrative sample content.",
      "The form preview does not submit real membership applications.",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "JSON", "Open-Meteo", "sessionStorage"],
  },
  {
    slug: "matchup",
    eyebrow: "BYU-Idaho coursework · Demo",
    summary:
      "A frontend directory for discovering games, players, and competitions, with searchable listings and locally saved favourites.",
    role: "Coursework project",
    overview:
      "MatchUp explores how a sports and gaming directory can help visitors browse and organise information through a responsive frontend experience.",
    highlights: [
      "Searchable game, player, and competition listings.",
      "Locally saved favourite items.",
      "Responsive frontend interface.",
    ],
    currentNotes: [
      "This is a frontend demonstration, not a live gameplay platform.",
      "It does not provide backend registrations.",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "JSON", "Local Storage"],
  },
  {
    slug: "makershelf",
    eyebrow: "BYU-Idaho coursework · Demo",
    summary:
      "A responsive sample catalogue for robotics and technology products, with search, category filters, and browser-saved favourites.",
    role: "Coursework project",
    overview:
      "MakerShelf is a sample catalogue experience for exploring product discovery and lightweight shopping-interface patterns in the browser.",
    highlights: [
      "Product search and category filtering.",
      "Browser-saved favourites.",
      "A one-time review preview interface.",
    ],
    currentNotes: [
      "Product data is illustrative sample content.",
      "There is no real store, checkout, or connected product API.",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "JSON", "localStorage", "sessionStorage"],
  },
];

export function getCaseStudy(slug: string) {
  return CASE_STUDIES.find((study) => study.slug === slug);
}

export function getProjectForCaseStudy(slug: string) {
  return PROJECTS.find((project) => project.id === slug);
}

