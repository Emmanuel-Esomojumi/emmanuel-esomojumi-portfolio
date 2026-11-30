"use client";

import { useState } from "react";
import { ExternalLink, Smartphone, Globe, Tag } from "lucide-react";
import { IconGitHub } from "./SocialIcons";
import { PROJECTS, ProjectCategory } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Web Development",
  "Mobile Development",
];

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>("All");

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-16 sm:py-24 border-b border-slate-800/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03 / Projects"
          title="Featured Projects"
          subtitle="A selection of web and mobile projects built during my internship, coursework, and self-directed learning."
        />

        {/* Filter tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                activeCategory === cat
                  ? "bg-sky-500 text-slate-950"
                  : "border border-slate-700 bg-slate-900/60 text-slate-300 hover:border-slate-500 hover:text-white"
              }`}
            >
              {cat === "Web Development" && <Globe className="h-3.5 w-3.5" />}
              {cat === "Mobile Development" && <Smartphone className="h-3.5 w-3.5" />}
              {cat === "All" && <Tag className="h-3.5 w-3.5" />}
              {cat}
            </button>
          ))}
        </div>

        {/* Project grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col rounded-xl border border-slate-800 bg-slate-900/50 p-5 hover:border-slate-700 hover:bg-slate-900/80 transition-all duration-200"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium ${
                      project.category === "Web Development"
                        ? "bg-blue-400/10 text-blue-300 border border-blue-400/20"
                        : "bg-purple-400/10 text-purple-300 border border-purple-400/20"
                    }`}
                  >
                    {project.category === "Web Development" ? (
                      <Globe className="h-3 w-3" />
                    ) : (
                      <Smartphone className="h-3 w-3" />
                    )}
                    {project.category === "Web Development" ? "Web" : "Mobile"}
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
                      className="p-1.5 text-slate-500 hover:text-slate-200 hover:bg-slate-800 rounded-md transition-colors"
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
                      className="p-1.5 text-slate-500 hover:text-sky-400 hover:bg-slate-800 rounded-md transition-colors"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>

              {/* Title */}
              <h3 className="font-semibold text-slate-100 text-base mb-2 group-hover:text-white transition-colors">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-sky-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
                  >
                    {project.title}
                  </a>
                ) : (
                  project.title
                )}
              </h3>

              {/* Description */}
              <p className="text-sm text-slate-400 leading-relaxed flex-1 mb-4">
                {project.description}
              </p>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-1.5 mt-auto">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="inline-block rounded-md bg-slate-800/80 px-2 py-0.5 text-xs font-mono text-slate-400 border border-slate-700/60"
                  >
                    {tech}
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
