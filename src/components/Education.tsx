import { EDUCATION } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";
import { GraduationCap, CalendarDays, Wifi } from "lucide-react";

export function Education() {
  return (
    <section id="education" className="py-16 sm:py-24 border-b border-slate-800/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05 / Education"
          title="Education"
          subtitle="Software development studies and certificates from BYU-Idaho and BYU-Pathway."
        />

        <div className="max-w-2xl">
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-6 sm:p-8 hover:border-slate-600 transition-colors">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-400/10 text-sky-400">
                <GraduationCap className="h-6 w-6" />
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-semibold text-slate-100">
                      {EDUCATION.degree}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-sky-400">
                      {EDUCATION.institution}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-400/30 bg-teal-400/10 px-3 py-1 text-xs font-medium text-teal-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
                    {EDUCATION.status}
                  </span>
                </div>

                <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-3 text-sm text-slate-400">
                  <span className="flex items-center gap-2">
                    <Wifi className="h-4 w-4 text-slate-500" />
                    {EDUCATION.format}
                  </span>
                  <span className="hidden sm:block text-slate-700">•</span>
                  <span className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-slate-500" />
                    {EDUCATION.expectedGraduation}
                  </span>
                </div>

                <div className="mt-4 border-t border-slate-800 pt-4">
                  <h4 className="text-sm font-medium text-slate-200">Certificates</h4>
                  <ul className="mt-2 space-y-2 text-sm text-slate-400">
                    {EDUCATION.credentials.map((credential) => (
                      <li key={credential}>{credential}</li>
                    ))}
                  </ul>
                </div>

                <p className="mt-4 text-sm text-slate-400 leading-relaxed border-t border-slate-800 pt-4">
                  Pursuing a comprehensive software development curriculum covering web
                  development, mobile applications, software engineering principles, databases,
                  and software architecture. Applying coursework directly to practical projects
                  and professional development.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
