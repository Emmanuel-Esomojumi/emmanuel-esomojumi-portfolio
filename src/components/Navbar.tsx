"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { IconGitHub, IconLinkedIn } from "./SocialIcons";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

type NavbarPage = "home" | "projects" | "capabilities" | "about" | "contact";

export function Navbar({ activePage }: { activePage?: NavbarPage }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-sky-500 focus:px-4 focus:py-3 focus:font-semibold focus:text-slate-950 focus:shadow-xl">
        Skip to content
      </a>
    <header onKeyDown={(event) => { if (event.key === "Escape") setMobileOpen(false); }} className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#090d16]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2.5 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-400/30 bg-slate-900 font-mono text-xs font-bold text-sky-400 transition-colors group-hover:border-sky-400 group-hover:bg-sky-400/10">
            {PROFILE.initials}
          </span>
          <span className="text-sm font-semibold tracking-tight text-slate-100 transition-colors group-hover:text-white">
            {PROFILE.name}
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => (
            <Link key={item.href} href={item.href} aria-current={activePage === (item.href === "/" ? "home" : item.href.slice(1)) ? "page" : undefined} className={`relative rounded-md px-3 py-2 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${activePage === (item.href === "/" ? "home" : item.href.slice(1)) ? "bg-sky-400/10 text-sky-300 after:absolute after:inset-x-3 after:-bottom-[9px] after:h-0.5 after:rounded-full after:bg-sky-400" : "text-slate-300 hover:text-sky-400"}`}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800/70 hover:text-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"><IconGitHub className="h-4 w-4" /></a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800/70 hover:text-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"><IconLinkedIn className="h-4 w-4" /></a>
        </div>

        <button type="button" onClick={() => setMobileOpen((prev) => !prev)} aria-expanded={mobileOpen} aria-controls="mobile-navigation" aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"} className="rounded-lg p-2 text-slate-300 transition-colors hover:bg-slate-800/80 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 md:hidden">
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div id="mobile-navigation" className="border-t border-slate-800/80 bg-[#090d16] px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} aria-current={activePage === (item.href === "/" ? "home" : item.href.slice(1)) ? "page" : undefined} className={`rounded-lg border-l-2 px-3 py-2.5 text-sm transition-colors ${activePage === (item.href === "/" ? "home" : item.href.slice(1)) ? "border-sky-400 bg-sky-400/10 pl-2.5 text-sky-300" : "border-transparent text-slate-300 hover:bg-slate-900/70 hover:text-sky-400"}`}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex items-center gap-3 border-t border-slate-800/80 px-3 pt-4">
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-sky-400"><IconGitHub className="h-4 w-4" />GitHub</a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-sky-400"><IconLinkedIn className="h-4 w-4" />LinkedIn</a>
          </div>
        </div>
      )}
    </header>
    </>
  );
}
