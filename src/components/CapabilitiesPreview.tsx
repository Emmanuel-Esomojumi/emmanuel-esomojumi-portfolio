import Link from "next/link";
import { ArrowRight, Bot, Braces, Database } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const AREAS = [
  { title: "AI & intelligent automation", detail: "AI-assisted applications, agentic workflows, and practical process automation.", icon: Bot, tags: ["AI workflows", "Automation", "Prompt engineering"] },
  { title: "Software & product engineering", detail: "Responsive interfaces and application foundations built around real user needs.", icon: Braces, tags: ["TypeScript", "React", "Next.js"] },
  { title: "Backend, data & platforms", detail: "Application logic, APIs, relational data, and deployment foundations.", icon: Database, tags: ["Node.js", "PostgreSQL", "Cloud platforms"] },
];

export function CapabilitiesPreview() {
  return (
    <section className="border-b border-slate-800/70 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading index="03 / Capabilities" title="A broad engineering toolkit" subtitle="The disciplines and tools I bring together to shape practical digital solutions." />
        <div className="grid gap-4 md:grid-cols-3">
          {AREAS.map((area) => {
            const Icon = area.icon;
            return (
              <article key={area.title} className="rounded-xl border border-slate-800 bg-slate-900/45 p-5 transition-colors hover:border-sky-400/30">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-sky-400/20 bg-sky-400/10 text-sky-300"><Icon className="h-5 w-5" /></div>
                <h3 className="mt-4 text-base font-semibold text-slate-100">{area.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{area.detail}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">{area.tags.map((tag) => <span key={tag} className="rounded-md border border-slate-700/70 bg-slate-800/70 px-2 py-1 font-mono text-[10px] text-slate-400">{tag}</span>)}</div>
              </article>
            );
          })}
        </div>
        <div className="mt-7"><Link href="/capabilities" className="inline-flex items-center gap-2 text-sm font-semibold text-sky-400 transition-colors hover:text-sky-300">Explore capabilities and project evidence <ArrowRight className="h-4 w-4" /></Link></div>
      </div>
    </section>
  );
}
