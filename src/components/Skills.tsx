import { SKILL_CATEGORIES } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-24 border-b border-slate-800/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02 / Skills"
          title="Technical Skills"
          subtitle="A honest view of my current capabilities — distinguishing practical experience from technologies I am actively learning."
        />

        <div className="mb-5 flex items-center gap-6 text-xs text-slate-400">
          <span className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-sky-400" />
            Practical experience
          </span>
          <span className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-slate-600 ring-1 ring-sky-400/40" />
            Actively learning
          </span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 hover:border-slate-700 transition-colors"
            >
              <h3 className="text-sm font-semibold text-slate-100 mb-1">{category.title}</h3>
              <p className="text-xs text-slate-500 mb-4 leading-relaxed">{category.description}</p>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill.name}
                    title={skill.level === "Learning" ? "Actively learning" : "Practical experience"}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      skill.level === "Practical"
                        ? "bg-sky-400/10 text-sky-300 border border-sky-400/20"
                        : "bg-slate-800/80 text-slate-400 border border-slate-700/60"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        skill.level === "Practical" ? "bg-sky-400" : "bg-slate-500"
                      }`}
                    />
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
