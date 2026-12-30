import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Braces, Bot, Database, Cloud, Wrench, Smartphone, Code2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { SKILL_CATEGORIES, PROJECTS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Capabilities & Technology | Emmanuel Sunday Esomojumi",
  description: "Explore software development, backend, data, cloud, AI workflow, and developer-tool capabilities.",
};

const CATEGORY_ICONS = [Code2, Smartphone, Braces, Database, Cloud, Bot, Wrench];

export default function CapabilitiesPage() {
  return (
    <>
      <Navbar activePage="capabilities" />
      <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-sky-300"><ArrowLeft className="h-4 w-4" /> Back home</Link>

        <div className="mt-10">
          <SectionHeading index="Capabilities / Technology" title="A toolkit for building practical solutions" subtitle="Explore the technologies and disciplines informing my work across intelligent applications, automation, software engineering, and digital products." />
        </div>

        <div className="mb-10 grid gap-4 rounded-2xl border border-slate-800 bg-slate-900/50 p-5 sm:grid-cols-3 sm:p-6">
          <div className="sm:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[.2em] text-sky-300/80">How to read this page</p>
            <h2 className="mt-2 text-lg font-semibold text-white">Skills, tools and evidence—kept distinct.</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">These categories describe technologies and areas I work with or am developing. Project links appear only when a technology is explicitly listed in a project record; a skill without a matching project is not presented as a delivered result.</p>
          </div>
          <div className="flex flex-col justify-center border-t border-slate-800 pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
            <span className="font-mono text-xs uppercase tracking-wider text-slate-500">Project records</span>
            <span className="mt-1 text-3xl font-semibold tracking-tight text-white">{PROJECTS.length.toString().padStart(2, "0")}</span>
            <span className="mt-1 text-xs text-slate-500">Across builds, demos and coursework</span>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => {
            const categorySkills = category.skills.map((skill) => skill.name.toLowerCase());
            const evidence = PROJECTS.filter((project) => project.technologies.some((tech) => categorySkills.includes(tech.toLowerCase())));
            const Icon = CATEGORY_ICONS[index] ?? Code2;
            return (
              <article key={category.id} className="group flex min-w-0 flex-col rounded-2xl border border-slate-800 bg-slate-900/45 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/30 hover:bg-slate-900/75">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-400/[0.07] text-sky-300"><Icon className="h-5 w-5" /></div>
                  <span className="font-mono text-[10px] text-slate-600">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h2 className="mt-4 text-base font-semibold text-slate-100">{category.title}</h2>
                <p className="mt-2 min-h-12 text-sm leading-relaxed text-slate-400">{category.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {category.skills.map((skill) => <span key={skill.name} className="rounded-md border border-sky-400/15 bg-sky-400/5 px-2.5 py-1 text-xs text-sky-200">{skill.name}</span>)}
                </div>
                <div className="mt-5 flex-1 border-t border-slate-800 pt-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-[10px] uppercase tracking-[.16em] text-slate-500">Project evidence</p>
                    <span className="rounded-full border border-slate-700 bg-slate-800/70 px-2 py-0.5 text-[10px] text-slate-400">{evidence.length} {evidence.length === 1 ? "match" : "matches"}</span>
                  </div>
                  {evidence.length ? (
                    <ul className="mt-3 space-y-2">
                      {evidence.map((project) => <li key={project.id}><Link href={`/projects/${project.id}`} className="inline-flex items-center gap-1.5 text-sm text-slate-300 transition-colors hover:text-sky-300">{project.title}<ArrowUpRight className="h-3.5 w-3.5" /></Link></li>)}
                    </ul>
                  ) : <p className="mt-3 text-xs leading-relaxed text-slate-500">No matching project technology is currently listed. This remains an area of focus rather than a project claim.</p>}
                </div>
              </article>
            );
          })}
        </div>
      </main>
      <Footer />
    </>
  );
}
