import Link from "next/link";
import { IconGitHub, IconLinkedIn } from "./SocialIcons";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/70 py-10 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link href="/" className="group inline-flex items-center gap-2 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400">
              <span className="flex h-7 w-7 items-center justify-center rounded-md border border-sky-400/30 bg-slate-900 font-mono text-xs font-bold text-sky-400">{PROFILE.initials}</span>
              <span className="text-sm font-semibold text-slate-300 transition-colors group-hover:text-white">{PROFILE.name}</span>
            </Link>
            <p className="mt-1.5 text-xs text-slate-600">{PROFILE.location}</p>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_LINKS.map((link) => <Link key={link.href} href={link.href} className="rounded-sm text-xs text-slate-500 transition-colors hover:text-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090d16]">{link.label}</Link>)}
          </nav>
          <div className="flex items-center gap-2">
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-800/70 hover:text-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"><IconGitHub className="h-4 w-4" /></a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-800/70 hover:text-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"><IconLinkedIn className="h-4 w-4" /></a>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-800/70 pt-6 text-center"><p className="text-xs text-slate-600">&copy; {year} {PROFILE.name}. Built with Next.js, React, TypeScript &amp; Tailwind CSS.</p></div>
      </div>
    </footer>
  );
}
