"use client";

import { useState } from "react";
import { ExternalLink, Globe, Tag } from "lucide-react";
import { IconGitHub } from "./SocialIcons";
import { PROJECTS } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

const CATEGORIES = ["All", "Web Development"] as const;

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>("All");

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="py-16 sm:py-24 border-b border-slate-800/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03 / Projects"
          title="Featured Projects"
          subtitle="A selection of web projects and interactive software demonstrations from coursework and self-directed development."
        />

        <div className="mb-8 flex flex-wrap gap-2" aria-label="Filter projects">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                activeCategory === category
                  ? "bg-sky-500 text-slate-950"
                  : "border border-slate-700 bg-slate-900/60 text-slate-300 hover:border-slate-500 hover:text-white"
              }`}
            >
              {category === "All" ? (
                <Tag className="h-3.5 w-3.5" />
              ) : (
                <Globe className="h-3.5 w-3.5" />
              )}
              {category}
            </button>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col rounded-xl border border-slate-800 bg-slate-900/50 p-5 transition-all duration-200 hover:border-slate-700 hover:bg-slate-900/80"
            >
              <div className="mb-3 flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-md border border-blue-400/20 bg-blue-400/10 px-2 py-0.5 text-xs font-medium text-blue-300">
                    <Globe className="h-3 w-3" />
                    Web
                  </span>
                  {project.context && (
                    <span className="text-xs text-slate-500">{project.context}</span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} repository`}
                      className="rounded-md p-1.5 text-slate-500 transition-colors hover:bg-slate-800 hover:text-slate-200"
                    >
                      <IconGitHub className="h-4 w-4" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live site`}
                      className="rounded-md p-1.5 text-slate-500 transition-colors hover:bg-slate-800 hover:text-sky-400"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="mb-2 text-base font-semibold text-slate-100 transition-colors group-hover:text-white">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded hover:text-sky-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    {project.title}
                  </a>
                ) : (
                  project.title
                )}
              </h3>

              <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-400">
                {project.description}
              </p>

              <div className="mt-auto flex flex-wrap gap-1.5">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="inline-block rounded-md border border-slate-700/60 bg-slate-800/80 px-2 py-0.5 font-mono text-xs text-slate-400"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
