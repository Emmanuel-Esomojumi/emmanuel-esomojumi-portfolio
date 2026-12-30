import { ArrowRight, MapPin, Code2, Layers, GraduationCap } from "lucide-react";
import { IconGitHub, IconLinkedIn } from "./SocialIcons";
import { PROFILE, EDUCATION } from "@/data/portfolio";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-800/70 pt-16 pb-20 sm:pt-24 sm:pb-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 h-72 bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.12),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/80 px-3.5 py-1.5 text-xs text-slate-300 mb-6">
              <MapPin className="h-3.5 w-3.5 text-sky-400" />
              <span>{PROFILE.location}</span>
              <span className="text-slate-600">•</span>
              <span className="font-mono text-teal-400">Software Development</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
              {PROFILE.name}
            </h1>

            <p className="mt-4 text-base sm:text-lg font-medium text-sky-400">
              {PROFILE.subtitle}
            </p>

            <p className="mt-5 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
              {PROFILE.heroIntro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-all hover:bg-sky-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090d16]"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                Get in Touch
              </a>

              <div className="flex items-center gap-2 sm:ml-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/50 px-3.5 py-2.5 text-sm text-slate-300 transition-colors hover:border-slate-700 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <IconGitHub className="h-4 w-4" />
                  <span className="hidden sm:inline">GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/50 px-3.5 py-2.5 text-sm text-slate-300 transition-colors hover:border-slate-700 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <IconLinkedIn className="h-4 w-4" />
                  <span className="hidden sm:inline">LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
                <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  AI Engineering Focus
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-teal-400">
                  <span className="h-2 w-2 rounded-full bg-teal-400" />
                  Active Builder
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-2 text-sky-400">
                    <Code2 className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-100">AI &amp; Workflow Automation</p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Exploring AI-powered applications, agentic workflows, and process automation
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-2 text-sky-400">
                    <Layers className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-100">Software &amp; Product Engineering</p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Developing responsive web experiences, application interfaces, and API-connected software
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-2 text-sky-400">
                    <GraduationCap className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-100">
                      {EDUCATION.institution}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {EDUCATION.degree} • {EDUCATION.expectedGraduation}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
