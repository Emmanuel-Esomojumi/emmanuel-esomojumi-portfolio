import { IconGitHub, IconLinkedIn } from "./SocialIcons";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/70 py-10 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          {/* Brand */}
          <div>
            <a
              href="#top"
              className="inline-flex items-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md border border-sky-400/30 bg-slate-900 font-mono text-xs font-bold text-sky-400">
                {PROFILE.initials}
              </span>
              <span className="text-sm font-semibold text-slate-300 group-hover:text-white transition-colors">
                {PROFILE.name}
              </span>
            </a>
            <p className="mt-1.5 text-xs text-slate-600">{PROFILE.location}</p>
          </div>

          {/* Nav */}
          <nav aria-label="Footer navigation" className="hidden md:flex flex-wrap gap-x-5 gap-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs text-slate-500 hover:text-slate-200 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-2">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 text-slate-500 hover:text-slate-200 hover:bg-slate-800/70 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <IconGitHub className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2 text-slate-500 hover:text-slate-200 hover:bg-slate-800/70 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <IconLinkedIn className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-800/70 pt-6 text-center">
          <p className="text-xs text-slate-600">
            &copy; {year} {PROFILE.name}. Built with Next.js, React, TypeScript &amp; Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
