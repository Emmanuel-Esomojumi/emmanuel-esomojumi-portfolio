import { PROFILE } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" className="py-16 sm:py-24 border-b border-slate-800/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01 / About"
          title="Building practical software with strong fundamentals"
          subtitle="A software developer grounded in hands-on application building, systems support, and technical instruction."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-5 text-slate-300 leading-relaxed text-base">
            {PROFILE.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-wider text-sky-400">
                Core Focus
              </h3>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-sky-400 shrink-0" />
                  <span>Responsive web applications with clean JavaScript &amp; DOM architecture</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-sky-400 shrink-0" />
                  <span>Cross-platform mobile apps with Flutter &amp; Dart</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-sky-400 shrink-0" />
                  <span>Growing backend &amp; database proficiency in Python, Flask, and SQL</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-sky-400 shrink-0" />
                  <span>Mentoring students in programming fundamentals &amp; digital technology</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
