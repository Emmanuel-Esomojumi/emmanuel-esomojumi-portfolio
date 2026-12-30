import { EXPERIENCES } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";
import { MapPin, CalendarDays, BriefcaseBusiness } from "lucide-react";

export function Experience() {
  return (
    <section id="experience" className="border-b border-slate-800/70 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04 / Experience"
          title="Professional experience"
          subtitle="Experience across digital technology instruction, IT support, and operations—building practical skills in technology, communication, and problem-solving."
        />

        <div className="relative">
          <div aria-hidden="true" className="absolute bottom-8 left-[7px] top-4 hidden w-px bg-gradient-to-b from-sky-400/50 via-slate-700 to-transparent sm:block" />
          <div className="space-y-5">
            {EXPERIENCES.map((exp, index) => (
              <article key={exp.id} className="relative sm:pl-10">
                <div aria-hidden="true" className={`absolute left-0 top-7 hidden h-3.5 w-3.5 rounded-full border-2 sm:block ${exp.isPrimary ? "border-sky-300 bg-sky-300/20 shadow-[0_0_14px_rgba(56,189,248,.22)]" : "border-slate-600 bg-slate-900"}`} />
                <div className={`rounded-2xl border p-5 transition-colors sm:p-6 ${exp.isPrimary ? "border-slate-700 bg-slate-900/65 hover:border-sky-400/25" : "border-slate-800 bg-slate-900/35 hover:border-slate-700"}`}>
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-slate-950/70 text-sky-300"><BriefcaseBusiness className="h-4 w-4" /></div>
                      <div className="min-w-0">
                        <h3 className="text-base font-semibold text-slate-100">{exp.role}</h3>
                        <p className="mt-1 text-sm font-medium text-sky-400">{exp.organization}</p>
                      </div>
                    </div>
                    {exp.isPrimary && <span className="ml-[3.35rem] w-fit rounded-full border border-sky-400/20 bg-sky-400/[0.07] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-sky-300 sm:ml-0">Current role</span>}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-b border-slate-800 pb-4 text-xs text-slate-400 sm:ml-[3.35rem]">
                    <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5 text-slate-500" />{exp.period}</span>
                    <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-slate-500" />{exp.location}</span>
                  </div>

                  <ul className="mt-4 space-y-2 sm:ml-[3.35rem]">
                    {exp.highlights.map((highlight, itemIndex) => (
                      <li key={itemIndex} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-400">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sky-400/70" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {index !== EXPERIENCES.length - 1 && <div className="h-1 sm:hidden" />}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
