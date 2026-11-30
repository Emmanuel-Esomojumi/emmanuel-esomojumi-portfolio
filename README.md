# Emmanuel Esomojumi — Professional Portfolio

Personal portfolio website for Emmanuel Esomojumi, Software Developer based in Lagos, Nigeria.

**Live site:** [https://Emmanuel-Esomojumi.github.io/emmanuel-esomojumi-portfolio](https://Emmanuel-Esomojumi.github.io/emmanuel-esomojumi-portfolio)

## Tech Stack

- **Framework:** Next.js 16 (App Router, static export)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Hosting:** GitHub Pages via GitHub Actions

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

All portfolio content (skills, projects, experience, education) is centralised in [`src/data/portfolio.ts`](src/data/portfolio.ts). No component files need to be changed for content updates.
