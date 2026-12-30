<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Portfolio product direction

The portfolio is evolving in a **hybrid direction**: a premium, confident foundation with futuristic interactions and selective creative moments. Preserve the existing colour scheme.

### Experience principles
- Make the experience intuitive, responsive, accessible, fast, and polished across mobile, tablet, and desktop.
- Use motion and interaction to clarify hierarchy, provide feedback, and invite exploration—not as decoration or a barrier to content.
- Respect reduced-motion preferences, keyboard navigation, visible focus, and semantic HTML.
- Keep interactions purposeful and lightweight. Avoid heavy 3D, excessive animation, forced interaction, or dependencies without a clear user benefit.
- Project filters should communicate result counts, support combined search and stage filtering, and provide an obvious reset path. Search should include relevant category/context metadata.
- Hover and focus feedback must remain subtle and respect `prefers-reduced-motion`.
- Every interactive link and control—including footer links, contact cards, and error-page actions—must have a visible keyboard focus treatment.
- Primary navigation must clearly identify the current page on desktop and mobile, expose `aria-current="page"` for the active destination, and treat project detail routes as part of the Projects section.
- Prioritise clarity, trust, credible project evidence, and low-friction contact.
- Contact must offer both a concise, accessible Formspree enquiry form and a direct WhatsApp alternative. Use the configured endpoint and international-format WhatsApp number; never expose credentials or invent contact details.
- Form submissions should provide clear sending, success, and failure feedback, include labelled required fields and a spam honeypot, and remain compatible with static GitHub Pages deployment.

### Product priorities
1. Improve the hero and first-impression narrative without exaggerating experience or outcomes.
2. Evolve project discovery with strong interactive search and filters, clear previews, and evidence-backed project details.
3. Add project case studies that explain the problem, role, approach, technical decisions, and verifiable results.
4. Connect capabilities to actual project evidence.
5. Present the solution-building process in a clear, interactive way.
6. Add useful navigation enhancements and a low-friction contact experience.
7. Consider a current-work/build-log section when there is meaningful, current material to show.

### Professional profile and credibility
- Keep capabilities, professional experience, education, and credentials clearly separated. A skill listing is not proof of a shipped project.
- Project evidence on the capabilities page must come from exact technology matches in the central project catalogue.
- Distinguish current and previous roles; do not imply that coursework or independent projects were paid client work.
- Distinguish an in-progress degree from completed certificates. Keep credential names aligned with verified education records.
- Use clear, evidence-led descriptions and avoid unsupported claims about seniority, outcomes, or professional specialisation.

### Current implementation baseline
- The homepage is a focused overview; dedicated routes exist for `/projects`, `/projects/[slug]`, `/capabilities`, `/about`, and `/contact`.
- Project case studies are centrally described in `src/data/case-studies.ts` and statically generated through `generateStaticParams`. Keep the case-study slugs aligned with project IDs in `src/data/portfolio.ts`.
- Project artwork is lightweight inline SVG/CSS in `src/components/ProjectArtwork.tsx`. Prefer purposeful vector/CSS visuals over large remote images when they communicate the project clearly; use optimized raster imagery only when it materially improves the story.
- Project discovery remains a Client Component for search and filters. Keep other page content server-rendered by default.
- Capability evidence is currently derived only from exact technology matches between skill categories and the project catalogue. Do not imply a project proves a skill when the catalogue does not support the link.
- The build-process section is a methodology overview, not a claim that every listed project has completed all stages.
- Project stage data belongs in the central `src/data/portfolio.ts` catalogue. Keep stage labels accurate when project status changes.

### Content integrity
- Do not present a project as production-ready, deployed, or independently verifiable unless the available evidence supports that claim.
- Do not invent clients, metrics, testimonials, outcomes, source repositories, or live demos.
- Flutter projects are intentionally excluded from the public portfolio project catalogue because their source code is currently unavailable. Do not reintroduce them unless the source and project details are recovered and verified.
- Keep project data centralised in `src/data/portfolio.ts`; keep presentation and interaction logic in the relevant components.

### Engineering constraints
- Retain the existing Next.js, React, TypeScript, Tailwind CSS, and Lucide stack unless a proposed addition provides a concrete benefit.
- Prefer small, maintainable components and progressive enhancement.
- Protect performance, static-export compatibility, mobile usability, and the existing GitHub Pages deployment.
- The installed Next.js 16 guides confirm that pages/layouts are Server Components by default; use Client Components only for state, event handlers, browser APIs, or hooks, and keep client boundaries as narrow as practical.
- This site uses `output: "export"` and deploys the generated `out` directory to GitHub Pages. Avoid features that require a running Node.js server, including request-dependent route handlers and Server Actions. Browser APIs must only be accessed safely on the client (for example, inside effects).
- Before changing Next.js, React component, routing, metadata, or framework configuration code, inspect the relevant guide in the installed version under `node_modules/next/dist/docs/` as required by the generated rules above. Do not substitute remembered APIs or generic online documentation for this version-specific check.
- In a remote-only GitHub workflow, do not guess at the installed documentation. Request the relevant local guide from the project owner, or defer framework-dependent edits while continuing with content and documentation changes that do not alter framework behaviour.
- Run the available lint and production build checks after implementation when a runnable environment is available; never report checks as passed unless they were actually run.
