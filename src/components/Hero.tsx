import Link from "next/link";
import { ArrowRight, MapPin, Code2, Layers, GraduationCap } from "lucide-react";
import { IconGitHub, IconLinkedIn } from "./SocialIcons";
import { PROFILE, EDUCATION } from "@/data/portfolio";

const FOCUS_AREAS = [
  {
    icon: Code2,
    title: "AI & Workflow Automation",
    description: "AI-powered applications, agentic workflows, and practical process automation.",
    number: "01",
  },
  {
    icon: Layers,
    title: "Software & Product Engineering",
    description: "Responsive web experiences, application interfaces, and API-connected software.",
    number: "02",
  },
];

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden border-b border-slate-800/70 pb-16 pt-16 sm:pb-24 sm:pt-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-[30rem] bg-[radial-gradient(ellipse_at_18%_0%,rgba(56,189,248,0.13),transparent_62%)]" />
        <div className="absolute -right-40 top-24 h-80 w-80 rounded-full border border-sky-300/[0.06]" />
        <div className="absolute -right-24 top-40 h-48 w-48 rounded-full border border-sky-300/[0.06]" />
        <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(148,163,184,.35)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,.35)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-7">
            <div className="mb-7 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/75 px-3.5 py-1.5 text-xs text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-sky-400" />
                {PROFILE.location}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[.2em] text-teal-300/80">Software Development</span>
            </div>

            <p className="mb-3 font-mono text-xs uppercase tracking-[.24em] text-sky-300/80">AI · Automation · Software</p>
            <h1 className="max-w-3xl text-[2.65rem] font-bold leading-[1.04] tracking-[-0.045em] text-white sm:text-6xl lg:text-[4.25rem]">
              {PROFILE.name}
            </h1>
            <p className="mt-5 max-w-2xl text-base font-semibold leading-relaxed text-sky-300 sm:text-lg">
              {PROFILE.subtitle.replace(/^—\s*/, "")}
            </p>
            <p className="mt-5 max-w-2xl text-base leading-[1.8] text-slate-300 sm:text-lg">
              {PROFILE.heroIntro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/projects" className="group inline-flex items-center gap-2 rounded-lg bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/10 transition-all hover:-translate-y-0.5 hover:bg-sky-400 hover:shadow-sky-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090d16]">
                Explore Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:bg-slate-800/80 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400">
                Get in Touch
              </Link>
              <div className="flex items-center gap-2 sm:ml-1">
                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/50 px-3 py-3 text-sm text-slate-300 transition-colors hover:border-slate-700 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400">
                  <IconGitHub className="h-4 w-4" /><span className="hidden sm:inline">GitHub</span>
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/50 px-3 py-3 text-sm text-slate-300 transition-colors hover:border-slate-700 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400">
                  <IconLinkedIn className="h-4 w-4" /><span className="hidden sm:inline">LinkedIn</span>
                </a>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-800/80 pt-5 text-xs text-slate-500">
              <span className="font-mono uppercase tracking-[.16em] text-slate-400">Working across</span>
              <span>Intelligent applications</span>
              <span className="hidden text-slate-700 sm:inline">/</span>
              <span>Business automation</span>
              <span className="hidden text-slate-700 sm:inline">/</span>
              <span>Digital products</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative">
              <div aria-hidden="true" className="absolute -inset-3 rounded-[1.6rem] bg-sky-400/[0.04] blur-2xl" />
              <div className="relative overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900/75 shadow-2xl shadow-black/30">
                <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4 sm:px-6">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[.2em] text-slate-500">Profile / 001</p>
                    <p className="mt-1 text-sm font-semibold text-slate-100">Areas of focus</p>
                  </div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-400/[0.07] px-2.5 py-1 font-mono text-[10px] text-teal-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-teal-300" />
                    Building & learning
                  </span>
                </div>

                <div className="divide-y divide-slate-800/80 px-5 sm:px-6">
                  {FOCUS_AREAS.map(({ icon: Icon, title, description, number }) => (
                    <div key={number} className="flex gap-4 py-5">
                      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-400/[0.07] text-sky-300">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-sm font-semibold text-slate-100">{title}</p>
                          <span className="font-mono text-[10px] text-slate-600">{number}</span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-slate-800 bg-slate-950/40 px-5 py-5 sm:px-6">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-sky-300">
                      <GraduationCap className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-mono uppercase tracking-[.18em] text-slate-500">Education</p>
                      <p className="mt-1 text-sm font-medium text-slate-200">{EDUCATION.degree}</p>
                      <p className="mt-1 text-xs text-slate-400">{EDUCATION.institution} · {EDUCATION.expectedGraduation}</p>
                    </div>
                  </div>
                </div>
              </div>
              <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[.16em] text-slate-600">Practical technology. Thoughtful execution.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
