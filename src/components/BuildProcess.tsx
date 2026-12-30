import { ArrowRight, Compass, DraftingCompass, Code2, ShieldCheck, Rocket, RefreshCw } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const STEPS = [
  { number: "01", title: "Understand", detail: "Clarify the problem, people, constraints, and outcome that matter.", icon: Compass },
  { number: "02", title: "Architect", detail: "Shape the experience, system boundaries, data, and technical approach.", icon: DraftingCompass },
  { number: "03", title: "Build", detail: "Turn the plan into a usable product with maintainable foundations.", icon: Code2 },
  { number: "04", title: "Test", detail: "Check behaviour, edge cases, accessibility, and performance.", icon: ShieldCheck },
  { number: "05", title: "Deploy", detail: "Prepare a reliable release and make the solution available to its users.", icon: Rocket },
  { number: "06", title: "Improve", detail: "Learn from feedback, monitor what matters, and iterate deliberately.", icon: RefreshCw },
];

export function BuildProcess() {
  return (
    <section className="border-b border-slate-800/70 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading index="02 / How I build" title="From problem to practical solution" subtitle="A deliberate approach to building useful technology: clear thinking first, thoughtful engineering throughout, and continuous improvement after release." />
        <div className="relative grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="group relative overflow-hidden rounded-xl border border-slate-800 bg-gradient-to-br from-slate-900/80 to-slate-950/40 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:shadow-lg hover:shadow-sky-950/20 motion-reduce:transform-none motion-reduce:transition-none">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-widest text-sky-400">{step.number}<span className="ml-2 text-slate-600">/ 06</span></span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-800/70 transition-all duration-300 group-hover:border-sky-400/30 group-hover:bg-sky-400/10 motion-reduce:transition-none"><Icon className="h-5 w-5 text-slate-400 transition-colors group-hover:text-sky-300" /></span>
                </div>
                <h3 className="mt-5 text-base font-semibold text-slate-100 transition-colors group-hover:text-sky-100">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.detail}</p>
              </div>
            );
          })}
        </div>
        <p className="mt-5 flex items-center gap-2 text-xs text-slate-500"><ArrowRight className="h-3.5 w-3.5 text-sky-400" /> This is the working methodology—not a claim that every portfolio project has completed every stage.</p>
      </div>
    </section>
  );
}
