import { Mail, ArrowRight } from "lucide-react";
import { IconGitHub, IconLinkedIn } from "./SocialIcons";
import { PROFILE } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  return (
    <section id="contact" className="py-16 sm:py-24 border-b border-slate-800/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06 / Contact"
          title="Let's Connect"
          subtitle="Interested in collaborating, have an opportunity to discuss, or just want to say hello? Find me on LinkedIn or GitHub."
        />

        <div className="grid gap-5 sm:grid-cols-2 max-w-2xl">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-900/50 p-5 transition-all hover:border-blue-500/50 hover:bg-slate-900/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090d16] motion-reduce:transition-none"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400 group-hover:border-blue-500/60 group-hover:bg-blue-500/15 transition-colors">
              <IconLinkedIn className="h-5 w-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-100 group-hover:text-white transition-colors">
                LinkedIn
              </p>
              <p className="text-xs text-slate-500 mt-0.5 truncate">
                in/esomojumi-emmanuel
              </p>
            </div>
            <ArrowRight className="h-4 w-4 text-slate-600 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-900/50 p-5 transition-all hover:border-slate-600 hover:bg-slate-900/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090d16] motion-reduce:transition-none"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-slate-800/50 text-slate-300 group-hover:border-slate-500 group-hover:bg-slate-800 transition-colors">
              <IconGitHub className="h-5 w-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-100 group-hover:text-white transition-colors">
                GitHub
              </p>
              <p className="text-xs text-slate-500 mt-0.5 truncate">
                Emmanuel-Esomojumi
              </p>
            </div>
            <ArrowRight className="h-4 w-4 text-slate-600 group-hover:text-slate-300 group-hover:translate-x-0.5 transition-all" />
          </a>
        </div>

        <div className="mt-8 max-w-2xl rounded-xl border border-slate-800 bg-slate-900/30 p-5">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-sky-400/30 bg-sky-400/10 text-sky-400">
              <Mail className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-200">Open to Strategic Collaborations &amp; Business Opportunities</p>
              <p className="text-sm text-slate-400 mt-1 leading-relaxed">
                I welcome opportunities to collaborate with forward-thinking businesses, teams, and professionals to develop intelligent software solutions, automate business processes, and solve practical challenges through technology. Whether it's AI-powered applications, agentic workflows, business automation, or custom software development, I'm interested in building solutions that create measurable value. Let's connect and explore what's possible.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
