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
- Project status must be visible and honest: in-progress work, coursework demonstrations, and completed projects must not be presented as equivalent.

### Implemented foundation

- Project discovery now supports live text search across project names, descriptions, context, and technologies.
- Status filters separate active builds, live demos, and coursework demonstrations.
- Each project card displays its current stage, technology stack, and only the live/source links that are available.
- The hero focus panel now presents AI automation, software/product engineering, and education/IT support without implying that unavailable Flutter projects are part of the public portfolio.
- The experience remains based on the existing Next.js, React, TypeScript, Tailwind CSS, and Lucide stack.

### Planned evolution

1. **Project discovery:** add richer previews and selected case-study entry points.
2. **Case studies:** explain each selected project's problem, role, approach, architecture, decisions, and verifiable outcomes.
3. **Capability explorer:** connect technical capabilities to real project evidence.
4. **Build process:** make the understand → architect → build → test → deploy → improve approach easy to explore.
5. **Navigation and contact:** add useful navigation enhancements and a low-friction collaboration enquiry experience.
6. **Current work:** consider a build log or now section when there is meaningful information to share.

These are product priorities, not a claim that the planned features have already been implemented.

## Experience and education

- **Current role:** Digital Technologies Instructor & IT Support Professional at NIIT (Fortesoft), deployed to Greater Scholars International School, Ajah, Lagos (Jan 2026 – Present).
- **Education:** B.S. in Software Development, Brigham Young University–Idaho (online, expected May 2027); BYU-Idaho Web & Computer Programming Certificate; BYU-PathwayConnect Certificate.

## Featured projects

| Project | Overview | Status | Live demo / source |
|---|---|---|---|
| iPay Naija | Mobile-first Nigerian digital product exploring accessible everyday payment and utility experiences. Formerly called Everyday AI; the existing source repository retains its historical name. | In development | [GitHub repository](https://github.com/Emmanuel-Esomojumi/everyday-ai) |
| Automotive Web Application | Responsive dealership website and enquiry platform designed around vehicle discovery, vehicle enquiries, and service appointment requests. Backend integration and launch verification remain in progress. It is an independent build awaiting client review, not an approved client delivery. | In progress | Not publicly linked |
| Retro Neon Tetris | Self-contained browser game with keyboard and touch controls, scoring, sound, and local high scores. | Demonstration available | [Play Tetris](https://emmanuel-esomujumi.github.io/tetris/) · [GitHub repository](https://github.com/Emmanuel-Esomojumi/tetris) |
| MatchUp | BYU-Idaho coursework frontend demo and directory for games, players, and competitions. Listings and favorites run in the browser; it has no live gameplay or backend registrations. | Coursework demo | [Explore MatchUp](https://emmanuel-esomujumi.github.io/wdd231/project/) · [WDD231 repository](https://github.com/Emmanuel-Esomojumi/wdd231) |
| Eko Chamber – Lagos Island | BYU-Idaho coursework frontend presenting a business directory and community information with local sample data. | Coursework demo | [View Eko Chamber](https://emmanuel-esomujumi.github.io/wdd231/chamber/) · [WDD231 repository](https://github.com/Emmanuel-Esomojumi/wdd231) |
| MakerShelf – Robotics & Tech Catalogue | Responsive sample catalogue with search, category filters, browser-saved favourites, and a review preview. | Coursework demo | [View MakerShelf](https://emmanuel-esomujumi.github.io/wdd131/project/) · [WDD131 repository](https://github.com/Emmanuel-Esomujumi/wdd131) |

These entries describe the currently catalogued work and should be kept accurate as projects evolve. Coursework and frontend demonstrations must not be represented as production backend services.

The automotive project is currently kept under its development repository name, `automobile-app`. Its public client-facing name and attribution should only be changed to **Phederal Automobile** after the business has reviewed and approved the work. A source link is intentionally omitted until its public availability and the appropriate sharing status are confirmed.

**Portfolio curation note:** Flutter projects are intentionally omitted from the public project catalogue because their source code is currently unavailable. This does not delete or alter any separate GitHub repositories. Flutter and Dart remain in the skills list for now; listing a skill is distinct from claiming a project is available to showcase.

**Testimonials:** No testimonials are published yet. Add them only after a real client has approved the project and provided feedback that can be shared.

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
