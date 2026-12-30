import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2, CircleDot, ExternalLink } from "lucide-react";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProjectArtwork } from "@/components/ProjectArtwork";
import { CASE_STUDIES, getCaseStudy, getProjectForCaseStudy } from "@/data/case-studies";

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return { title: "Project not found | Emmanuel Sunday Esomojumi" };
  return {
    title: `${getProjectForCaseStudy(slug)?.title ?? "Project"} | Emmanuel Sunday Esomojumi`,
    description: study.summary,
  };
}

export default async function ProjectCaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  const project = getProjectForCaseStudy(slug);
  if (!study || !project) notFound();

  return (
    <>
      <Navbar activePage="projects" />
      <main id="main-content" className="pb-16">
        <div className="mx-auto max-w-5xl px-4 pt-8 sm:px-6 lg:px-8">
          <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-sky-300"><ArrowLeft className="h-4 w-4" /> All projects</Link>
          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-800">
            <ProjectArtwork projectId={project.id} />
          </div>
          <div className="mt-8 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[.2em] text-sky-400">{study.eyebrow}</p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">{project.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-300">{study.summary}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400">Open live demo <ArrowUpRight className="h-4 w-4" /></a>}
              {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2.5 text-sm text-slate-200 transition-colors hover:border-slate-500">Source repository <ExternalLink className="h-4 w-4" /></a>}
            </div>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem]">
            <div className="space-y-10">
              <section>
                <h2 className="text-xl font-semibold text-white">Project overview</h2>
                <p className="mt-3 leading-relaxed text-slate-400">{study.overview}</p>
                <p className="mt-4 text-sm text-slate-500"><span className="text-slate-300">My role:</span> {study.role}</p>
              </section>
              <section>
                <h2 className="text-xl font-semibold text-white">What the project includes</h2>
                <ul className="mt-4 space-y-3">
                  {study.highlights.map((item) => <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-slate-400"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />{item}</li>)}
                </ul>
              </section>
              <section className="rounded-xl border border-amber-400/20 bg-amber-400/5 p-5">
                <h2 className="flex items-center gap-2 text-base font-semibold text-amber-200"><CircleDot className="h-4 w-4" /> Status & scope notes</h2>
                <ul className="mt-3 space-y-2">
                  {study.currentNotes.map((item) => <li key={item} className="text-sm leading-relaxed text-slate-300">{item}</li>)}
                </ul>
              </section>
            </div>
            <aside className="h-fit rounded-xl border border-slate-800 bg-slate-900/50 p-5">
              <h2 className="text-sm font-semibold text-slate-100">Technology</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {study.technologies.map((technology) => <span key={technology} className="rounded-md border border-slate-700 bg-slate-800/70 px-2.5 py-1.5 font-mono text-[11px] text-slate-300">{technology}</span>)}
              </div>
              <div className="mt-6 border-t border-slate-800 pt-4">
                <p className="text-xs text-slate-500">Project stage</p>
                <p className="mt-1 text-sm font-medium text-slate-200">{project.stage}</p>
              </div>
            </aside>
          </div>
          <div className="mt-14 border-t border-slate-800 pt-8">
            <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-sky-400 hover:text-sky-300">Explore more projects <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
