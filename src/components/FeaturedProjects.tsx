import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { ProjectArtwork } from "./ProjectArtwork";
import { SectionHeading } from "./SectionHeading";

const FEATURED_IDS = ["keeptabs", "tendhome", "shelfwise", "smallchange", "ipay-naija", "tetris", "automotive-platform"];

function stageClass(stage: string) {
  if (stage === "Live demo") return "border-teal-400/25 bg-teal-400/10 text-teal-300";
  if (stage === "Coursework demo") return "border-violet-400/25 bg-violet-400/10 text-violet-300";
  return "border-amber-400/25 bg-amber-400/10 text-amber-300";
}

export function FeaturedProjects() {
  const projects = FEATURED_IDS.map((id) => PROJECTS.find((project) => project.id === id)).filter(
    (project): project is (typeof PROJECTS)[number] => Boolean(project),
  );

  return (
    <section id="projects" className="border-b border-slate-800/70 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01 / Selected work"
          title="Products, experiments & interactive builds"
          subtitle="A closer look at selected work across digital products, software interfaces, and browser experiences. Each project is labelled honestly by its current stage."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <article key={project.id} className={`group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/45 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/35 hover:shadow-xl hover:shadow-black/20 motion-reduce:transform-none motion-reduce:transition-none ${index === 0 ? "md:col-span-2 md:grid md:grid-cols-2" : ""}`}>
              <ProjectArtwork projectId={project.id} compact={index !== 0} />
              <div className="flex flex-col p-5 sm:p-6">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[.18em] text-sky-300/75">{project.category}</span>
                  <span className={`rounded-full border px-2.5 py-1 text-[10px] font-medium ${stageClass(project.stage)}`}>{project.stage}</span>
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-white">{project.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 5).map((tech) => <span key={tech} className="rounded-md border border-slate-700/70 bg-slate-800/70 px-2 py-1 font-mono text-[10px] text-slate-400">{tech}</span>)}
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-slate-800 pt-4">
                  <Link href={`/projects/${project.id}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-400 transition-colors hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400">
                    Project details <ArrowRight className="h-4 w-4" />
                  </Link>
                  {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-slate-400 transition-colors hover:text-white">Live demo <ArrowUpRight className="h-3.5 w-3.5" /></a>}
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <Link href="/projects" className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/60 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-sky-400/50 hover:text-white">
            Explore all projects <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
