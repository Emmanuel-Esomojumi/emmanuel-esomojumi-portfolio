import { EDUCATION } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";
import { GraduationCap, CalendarDays, Wifi, Award } from "lucide-react";

export function Education() {
  return (
    <section id="education" className="border-b border-slate-800/70 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05 / Education"
          title="Education & credentials"
          subtitle="Formal software development studies alongside completed certificates in web and computer programming and foundational learning."
        />

        <div className="grid gap-5 lg:grid-cols-12">
          <article className="relative overflow-hidden rounded-2xl border border-slate-700 bg-slate-900/60 p-6 sm:p-8 lg:col-span-7">
            <div aria-hidden="true" className="absolute -right-16 -top-16 h-52 w-52 rounded-full border border-sky-300/[0.07]" />
            <div className="relative">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/[0.08] text-sky-300"><GraduationCap className="h-6 w-6" /></div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-teal-400/25 bg-teal-400/[0.07] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-teal-300">{EDUCATION.status}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight text-white">{EDUCATION.degree}</h3>
                  <p className="mt-1 text-sm font-medium text-sky-300">{EDUCATION.institution}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 border-t border-slate-800 pt-5 text-sm text-slate-400">
                <span className="inline-flex items-center gap-2"><Wifi className="h-4 w-4 text-slate-500" />{EDUCATION.format}</span>
                <span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4 text-slate-500" />{EDUCATION.expectedGraduation}</span>
              </div>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-400">Pursuing a software development curriculum while applying concepts through practical projects and ongoing technical work.</p>
            </div>
          </article>

          <aside className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 lg:col-span-5">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-sky-300" />
              <h3 className="text-sm font-semibold text-slate-100">Completed certificates</h3>
            </div>
            <ul className="mt-5 space-y-3">
              {EDUCATION.credentials.map((credential, index) => (
                <li key={credential} className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-950/35 p-3.5">
                  <span className="mt-0.5 font-mono text-[10px] text-slate-600">0{index + 1}</span>
                  <span className="text-sm leading-relaxed text-slate-300">{credential}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-slate-500">Degree studies are in progress; the certificates listed here are completed credentials.</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
