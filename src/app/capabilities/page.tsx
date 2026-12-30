import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { SKILL_CATEGORIES, PROJECTS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Capabilities & Technology | Emmanuel Sunday Esomojumi",
  description: "Explore software development, backend, data, cloud, AI workflow, and developer-tool capabilities.",
};

export default function CapabilitiesPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-sky-300"><ArrowLeft className="h-4 w-4" /> Back home</Link>
        <div className="mt-10">
          <SectionHeading index="Capabilities / Technology" title="Tools, foundations & areas of focus" subtitle="A practical overview of the technologies and disciplines I work with. Project references appear only where the current portfolio catalogue contains matching technology evidence." />
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => {
            const categorySkills = category.skills.map((skill) => skill.name.toLowerCase());
            const evidence = PROJECTS.filter((project) => project.technologies.some((tech) => categorySkills.includes(tech.toLowerCase())));
            return (
              <article key={category.id} className="rounded-xl border border-slate-800 bg-slate-900/45 p-5 transition-colors hover:border-slate-600">
                <h2 className="text-base font-semibold text-slate-100">{category.title}</h2>
                <p className="mt-2 min-h-12 text-sm leading-relaxed text-slate-500">{category.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {category.skills.map((skill) => <span key={skill.name} className="rounded-md border border-sky-400/15 bg-sky-400/5 px-2.5 py-1 text-xs text-sky-200">{skill.name}</span>)}
                </div>
                <div className="mt-5 border-t border-slate-800 pt-4">
                  <p className="text-[10px] font-mono uppercase tracking-[.16em] text-slate-500">Matching project records</p>
                  {evidence.length ? (
                    <ul className="mt-2 space-y-2">
                      {evidence.map((project) => <li key={project.id}><Link href={`/projects/${project.id}`} className="inline-flex items-center gap-1.5 text-sm text-slate-300 hover:text-sky-300">{project.title}<ArrowUpRight className="h-3.5 w-3.5" /></Link></li>)}
                    </ul>
                  ) : <p className="mt-2 text-xs leading-relaxed text-slate-500">No matching project technology is currently listed. This remains an area of focus rather than a project claim.</p>}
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
