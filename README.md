# Emmanuel Sunday Esomojumi — AI Engineer

A professional portfolio presenting work across AI engineering, automation, agentic workflows, software development, and intelligent business solutions.

**Headline:** Emmanuel Sunday Esomojumi — AI Engineer | Automation & Agentic AI Workflows | Software Development | Intelligent Business Solutions  
**Location:** Lagos, Nigeria

> I am an AI Engineer focused on building practical technology solutions that make work smarter, simpler, and more efficient. My work sits at the intersection of Artificial Intelligence, Software Development, Workflow Automation, and Intelligent Systems—exploring AI-powered applications, agentic AI workflows, business process automation, and API-driven solutions. Backed by experience in software development, IT support, and digital technology education, I turn technology into practical solutions that create value.

**Live site:** [https://Emmanuel-Esomojumi.github.io/emmanuel-esomojumi-portfolio](https://Emmanuel-Esomojumi.github.io/emmanuel-esomojumi-portfolio)

## Product direction

The next evolution follows a **hybrid design direction**:

- **Premium foundation:** refined typography, strong hierarchy, confident presentation, and a consistent visual system.
- **Futuristic interactions:** responsive, purposeful motion and interactive ways to explore projects and capabilities.
- **Selective creative moments:** distinctive details that make the experience memorable without compromising clarity or usability.

The existing colour scheme is retained. The goal is to make the portfolio feel intuitive, alive, interactive, responsive, modern, and credible—not to add animation for its own sake.

### Experience principles

- Mobile-first, accessible, and responsive across screen sizes.
- Fast loading, lightweight interactions, and reduced-motion support.
- Clear evidence of skills through real projects and detailed case studies.
- Easy navigation and a straightforward path to contact.
- No invented metrics, testimonials, clients, or project outcomes.

### Planned evolution

1. **Project discovery:** stronger project presentation, useful filters, featured work, and clear live/source links.
2. **Case studies:** explain each selected project's problem, role, approach, architecture, decisions, and verifiable outcomes.
3. **Capability explorer:** connect technical capabilities to real project evidence.
4. **Build process:** make the understand → architect → build → test → deploy → improve approach easy to explore.
5. **Navigation and contact:** add useful navigation enhancements and a low-friction collaboration enquiry experience.
6. **Current work:** consider a build log or now section when there is meaningful information to share.

These are product priorities, not a claim that the features have already been implemented.

## Experience and education

- **Current role:** Digital Technologies Instructor & IT Support Professional at NIIT (Fortesoft), deployed to Greater Scholars International School, Ajah, Lagos (Jan 2026 – Present).
- **Education:** B.S. in Software Development, Brigham Young University–Idaho (online, expected May 2027); BYU-Idaho Web & Computer Programming Certificate; BYU-PathwayConnect Certificate.

## Featured projects

| Project | Overview | Live demo | Source |
|---|---|---|---|
| Everyday AI | Mobile-first Nigerian task prototype for simulated airtime recharge, guided bank transfers, and local sales recording. | — | [GitHub repository](https://github.com/Emmanuel-Esomojumi/everyday-ai) |
| Retro Neon Tetris | Self-contained browser game with keyboard and touch controls, scoring, sound, and local high scores. | [Play Tetris](https://emmanuel-esomujumi.github.io/tetris/) | [GitHub repository](https://github.com/Emmanuel-Esomojumi/tetris) |
| MatchUp | BYU-Idaho coursework frontend demo and directory for games, players, and competitions. Listings and favorites run in the browser; it has no live gameplay or backend registrations. | [Explore MatchUp](https://emmanuel-esomujumi.github.io/wdd231/project/) | [WDD231 repository](https://github.com/Emmanuel-Esomojumi/wdd231) |
| Eko Chamber – Lagos Island | BYU-Idaho coursework frontend presenting a business directory and community information with local sample data. | [View Eko Chamber](https://emmanuel-esomujumi.github.io/wdd231/chamber/) | [WDD231 repository](https://github.com/Emmanuel-Esomojumi/wdd231) |
| MakerShelf – Robotics & Tech Catalogue | Responsive sample catalogue with search, category filters, browser-saved favourites, and a review preview. | [View MakerShelf](https://emmanuel-esomujumi.github.io/wdd131/project/) | [WDD131 repository](https://github.com/Emmanuel-Esomujumi/wdd131) |

These entries describe the currently catalogued work and should be kept accurate as projects evolve. Coursework and frontend demonstrations must not be represented as production backend services.

**Portfolio curation note:** Flutter projects are intentionally omitted from the public project catalogue because their source code is currently unavailable. This does not delete or alter any separate GitHub repositories.

## Tech stack

- **Framework:** Next.js 16 (App Router, static export)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Hosting:** GitHub Pages via GitHub Actions

## Project structure

```
src/
├── app/
│   ├── layout.tsx       # Root layout & metadata
│   ├── page.tsx         # Home page (composes all sections)
│   └── globals.css      # Global styles
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Projects.tsx
│   ├── Experience.tsx
│   ├── Education.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   └── SectionHeading.tsx
└── data/
    └── portfolio.ts     # Centralised portfolio content
```

## Running locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Quality checks

```bash
npm run lint
npm run build
```

The static output is written to `./out`.

## Deployment

Deployment is automatic via GitHub Actions on every push to `main`. The workflow builds a Next.js static export and publishes it to GitHub Pages.

**To update portfolio content:** edit `src/data/portfolio.ts`, commit, and push to `main`.

Site sections are composed in `src/app/page.tsx`, and site-wide metadata is defined in `src/app/layout.tsx`.
