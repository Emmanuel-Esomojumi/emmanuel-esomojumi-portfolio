import { ArrowUpRight, Bot, Code2, Workflow, Wrench } from "lucide-react";
import Link from "next/link";
import { PROFILE } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

const FOCUS = [
  { icon: Bot, title: "Applied AI", detail: "AI-powered applications and API-driven solutions." },
  { icon: Workflow, title: "Automation", detail: "Agentic workflows and practical business process automation." },
  { icon: Code2, title: "Software development", detail: "Web products, application interfaces, and backend foundations." },
  { icon: Wrench, title: "Technical foundations", detail: "IT support, troubleshooting, and digital technology education." },
];

export function About() {
  return (
    <section id="about" className="border-b border-slate-800/70 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01 / About"
          title="Building practical technology with purpose"
          subtitle="My work brings together AI, automation, software development, and hands-on technical experience—with a focus on making useful digital solutions."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="space-y-5 text-base leading-[1.85] text-slate-300">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => <p key={idx}>{paragraph}</p>)}
            </div>
            <Link href="/projects" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-sky-400 transition-colors hover:text-sky-300">
              Explore selected work <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <aside className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/55 p-5 sm:p-6 lg:col-span-5">
            <div aria-hidden="true" className="absolute -right-16 -top-16 h-48 w-48 rounded-full border border-sky-300/[0.07]" />
            <div className="relative">
              <p className="font-mono text-[10px] uppercase tracking-[.2em] text-sky-300/80">Core focus</p>
              <div className="mt-5 space-y-5">
                {FOCUS.map(({ icon: Icon, title, detail }, index) => (
                  <div key={title} className="flex gap-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-950/70 text-sky-300"><Icon className="h-4 w-4" /></div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-semibold text-slate-100">{title}</h3>
                        <span className="font-mono text-[10px] text-slate-600">0{index + 1}</span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">{detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
