import { EXPERIENCES } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";
import { MapPin, CalendarDays, Layers } from "lucide-react";

export function Experience() {
  return (
    <section id="experience" className="py-16 sm:py-24 border-b border-slate-800/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04 / Experience"
          title="Professional Experience"
          subtitle="Practical software development, technical instruction, and IT support across multiple roles."
        />

        <div className="relative">
          {/* Timeline line */}
          <div
            aria-hidden="true"
            className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-sky-400/40 via-slate-700 to-transparent hidden sm:block"
            style={{ marginLeft: "7px" }}
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => (
              <div key={exp.id} className="relative sm:pl-10">
                {/* Timeline dot */}
                <div
                  aria-hidden="true"
                  className={`absolute left-0 top-5 h-3.5 w-3.5 rounded-full border-2 hidden sm:block ${
                    exp.isPrimary
                      ? "border-sky-400 bg-sky-400/20"
                      : "border-slate-600 bg-slate-900"
                  }`}
                />

                <div
                  className={`rounded-xl border p-5 sm:p-6 transition-colors hover:border-slate-700 ${
                    exp.isPrimary
                      ? "border-slate-700 bg-slate-900/60"
                      : "border-slate-800 bg-slate-900/30"
                  }`}
                >
                  {/* Role + org */}
                  <div className="mb-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="font-semibold text-slate-100 text-base">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-medium text-sky-400 mt-0.5">
                          {exp.organization}
                        </p>
                      </div>
                      {exp.isPrimary && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-sky-400/10 border border-sky-400/20 px-2 py-0.5 text-xs text-sky-300 font-medium">
                          <Layers className="h-3 w-3" />
                          Software Development
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <CalendarDays className="h-3.5 w-3.5 text-slate-500" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-slate-500" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-1.5">
                    {exp.highlights.map((highlight, hIdx) => (
                      <li
                        key={hIdx}
                        className="flex items-start gap-2.5 text-sm text-slate-400"
                      >
                        <span className="mt-1.5 h-1 w-1 rounded-full bg-slate-600 shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Featured Projects badge */}
                  {exp.featuredProjects && exp.featuredProjects.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-slate-800">
                      <p className="text-xs font-medium text-slate-500 mb-2 uppercase tracking-wider">
                        Projects delivered
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {exp.featuredProjects.map((proj) => (
                          <span
                            key={proj}
                            className="inline-block rounded-md bg-slate-800/80 border border-slate-700/60 px-2.5 py-1 text-xs font-mono text-slate-300"
                          >
                            {proj}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
