# Emmanuel Sunday Esomojumi — AI Engineer

AI Engineering portfolio for Emmanuel Sunday Esomojumi, based in Lagos, Nigeria, focused on workflow automation, agentic AI workflows, software development, and intelligent business solutions.

**Headline:** Emmanuel Sunday Esomojumi — AI Engineer | Automation & Agentic AI Workflows | Software Development | Intelligent Business Solutions
**Location:** Lagos, Nigeria

> I am an AI Engineer focused on building practical technology solutions that make work smarter, simpler, and more efficient. My work sits at the intersection of Artificial Intelligence, Software Development, Workflow Automation, and Intelligent Systems—exploring AI-powered applications, agentic AI workflows, business process automation, and API-driven solutions. Backed by experience in software development, IT support, and digital technology education, I turn technology into practical solutions that create value.

## Experience and education

- **Current role:** Digital Technologies Instructor & IT Support Professional at NIIT (Fortesoft), deployed to Greater Scholars International School, Ajah, Lagos (Jan 2026 – Present).
- **Education:** B.S. in Software Development, Brigham Young University–Idaho (online, expected May 2027); BYU-Idaho Web & Computer Programming Certificate; BYU-PathwayConnect Certificate.

**Live site:** [https://Emmanuel-Esomojumi.github.io/emmanuel-esomojumi-portfolio](https://Emmanuel-Esomojumi.github.io/emmanuel-esomojumi-portfolio)

## Tech Stack

- **Framework:** Next.js 16 (App Router, static export)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Hosting:** GitHub Pages via GitHub Actions

## Featured projects

| Project | Overview | Live demo | Source |
|---|---|---|---|
| Retro Neon Tetris | Self-contained browser game with keyboard and touch controls, scoring, sound, and local high scores. | [Play Tetris](https://emmanuel-esomojumi.github.io/tetris/) | [GitHub repository](https://github.com/Emmanuel-Esomojumi/tetris) |
| MatchUp | BYU-Idaho coursework frontend demo and directory for games, players, and competitions. Listings and favorites run in the browser; it has no live gameplay or backend registrations. | [Explore MatchUp](https://emmanuel-esomojumi.github.io/wdd231/project/) | [WDD231 repository](https://github.com/Emmanuel-Esomojumi/wdd231) |
| Eko Chamber – Lagos Island | BYU-Idaho coursework frontend presenting a business directory and community information with local sample data. | [View Eko Chamber](https://emmanuel-esomojumi.github.io/wdd231/chamber/) | [WDD231 repository](https://github.com/Emmanuel-Esomojumi/wdd231) |

These are frontend projects and demos; they are not presented as production backend services.

## Project Structure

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
    └── portfolio.ts     # All content lives here — edit this to update the site
```

## Running Locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Building

```bash
npm run build
```

The static output is written to `./out`.

## Deployment

Deployment is automatic via GitHub Actions on every push to `main`. The workflow builds a Next.js static export and publishes it to GitHub Pages.

**To update the site:** edit `src/data/portfolio.ts`, commit and push to `main` — the site rebuilds automatically.

## Customising Content

Portfolio skills, projects, experience, and education are centralised in [`src/data/portfolio.ts`](src/data/portfolio.ts). The app sections are composed in `src/app/page.tsx`, and site-wide metadata is defined in `src/app/layout.tsx`.
