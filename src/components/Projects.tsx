"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  GraduationCap,
  Search,
  Tag,
} from "lucide-react";
import { IconGitHub } from "./SocialIcons";
import { PROJECTS } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

const FILTERS = ["All work", "Active builds", "Live demos", "Coursework"] as const;
type ProjectFilter = (typeof FILTERS)[number];

function matchesFilter(stage: string, filter: ProjectFilter) {
  if (filter === "All work") return true;
  if (filter === "Active builds") {
    return stage === "In development" || stage === "In progress";
  }
  if (filter === "Live demos") return stage === "Live demo";
  return stage === "Coursework demo";
}

function stageStyles(stage: string) {
  if (stage === "Live demo") {
    return "border-teal-400/25 bg-teal-400/10 text-teal-300";
  }
  if (stage === "Coursework demo") {
    return "border-violet-400/25 bg-violet-400/10 text-violet-300";
  }
  return "border-amber-400/25 bg-amber-400/10 text-amber-300";
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All work");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return PROJECTS.filter((project) => {
      const matchesText =
        query.length === 0 ||
        [
          project.title,
          project.description,
          project.context ?? "",
          project.stage,
          ...project.technologies,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query);

      return matchesFilter(project.stage, activeFilter) && matchesText;
    });
  }, [activeFilter, searchQuery]);

  return (
    <section id="projects" className="border-b border-slate-800/70 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03 / Projects"
          title="Selected Work & Experiments"
          subtitle="Explore product builds, interactive demos, and coursework projects. Each item is labelled by its current stage so you can see what is live, what is being built, and what is a demonstration."
        />

        <div className="mb-8 space-y-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2" aria-label="Filter projects">
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter;

                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    aria-pressed={isActive}
                    className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090d16] ${
                      isActive
                        ? "bg-sky-500 text-slate-950 shadow-lg shadow-sky-500/10"
                        : "border border-slate-700 bg-slate-900/60 text-slate-300 hover:border-slate-500 hover:text-white"
                    }`}
                  >
                    {filter === "All work" && <Tag className="h-3.5 w-3.5" />}
                    {filter === "Active builds" && <Code2 className="h-3.5 w-3.5" />}
                    {filter === "Live demos" && <ExternalLink className="h-3.5 w-3.5" />}
                    {filter === "Coursework" && <GraduationCap className="h-3.5 w-3.5" />}
                    {filter}
                  </button>
                );
              })}
            </div>

            <label className="relative block w-full lg:max-w-xs">
              <span className="sr-only">Search projects by name, technology, or description</span>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search projects or technologies..."
                className="w-full rounded-lg border border-slate-700 bg-slate-900/70 py-2.5 pl-10 pr-4 text-sm text-slate-100 outline-none transition-colors placeholder:text-slate-500 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
              />
            </label>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500">
            <p aria-live="polite">
              Showing <span className="font-semibold text-slate-300">{filteredProjects.length}</span> of{" "}
              <span className="font-semibold text-slate-300">{PROJECTS.length}</span> projects
            </p>
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="rounded text-sky-400 transition-colors hover:text-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                Clear search
              </button>
            )}
          </div>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
            {filteredProjects.map((project, index) => (
              <article
                key={project.id}
                className={`group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-slate-900/50 transition-all duration-300 hover:-translate-y-1 hover:bg-slate-900/80 hover:shadow-xl hover:shadow-black/20 ${
                  project.featured
                    ? "border-sky-400/30 hover:border-sky-400/60 sm:col-span-2 lg:col-span-2"
                    : "border-slate-800 hover:border-slate-600"
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`relative flex min-h-32 items-end justify-between overflow-hidden border-b border-slate-800/80 p-5 ${
                    project.featured
                      ? "bg-[radial-gradient(ellipse_at_75%_15%,rgba(56,189,248,0.2),transparent_55%),linear-gradient(135deg,rgba(15,23,42,0.9),rgba(8,47,73,0.45))] sm:min-h-40"
                      : "bg-[radial-gradient(ellipse_at_80%_10%,rgba(56,189,248,0.1),transparent_55%),linear-gradient(135deg,rgba(15,23,42,0.8),rgba(15,23,42,0.35))]"
                  }`}
                >
                  <div className="pointer-events-none absolute -right-8 -top-12 h-36 w-36 rounded-full border border-sky-300/10" />
                  <div className="pointer-events-none absolute -right-1 -top-5 h-24 w-24 rounded-full border border-sky-300/10" />
                  <div className="relative">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-sky-300/80">
                      {project.category}
                    </p>
                    <p className="mt-2 max-w-[18rem] text-lg font-semibold tracking-tight text-slate-100 sm:text-xl">
                      {project.title}
                    </p>
                  </div>
                  <span className="relative font-mono text-xs text-slate-500">
                    {String(index + 1).padStart(2, "0")} / {String(filteredProjects.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-medium ${stageStyles(project.stage)}`}>
                      {project.stage}
                    </span>
                    {project.context && (
                      <span className="text-xs text-slate-500">{project.context}</span>
                    )}
                  </div>

                  <p className="mb-5 flex-1 text-sm leading-relaxed text-slate-400">
                    {project.description}
                  </p>

                  <div className="mb-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-slate-700/70 bg-slate-800/70 px-2 py-1 font-mono text-[10px] text-slate-400"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 border-t border-slate-800 pt-4">
                    <Link
                      href={`/projects/${project.id}`}
                      className="inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-sky-400 transition-colors hover:text-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      Project details
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-sky-400 transition-colors hover:text-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                      >
                        View live demo
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md text-sm text-slate-400 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                      >
                        <IconGitHub className="h-4 w-4" />
                        Source code
                      </a>
                    )}
                    {!project.liveUrl && !project.repoUrl && (
                      <span className="text-xs text-slate-500">
                        Project details available on request
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/30 px-6 py-14 text-center">
            <Search className="mx-auto h-6 w-6 text-slate-500" />
            <h3 className="mt-4 text-sm font-semibold text-slate-200">No matching projects</h3>
            <p className="mt-1 text-sm text-slate-500">
              Try another search term or choose a different project filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveFilter("All work");
              }}
              className="mt-4 rounded-lg border border-slate-700 px-3.5 py-2 text-sm text-slate-300 transition-colors hover:border-sky-400 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
