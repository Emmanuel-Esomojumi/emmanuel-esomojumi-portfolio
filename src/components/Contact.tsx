"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import { IconGitHub, IconLinkedIn } from "./SocialIcons";
import { PROFILE } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

type SubmissionState = "idle" | "sending" | "success" | "error";

const FORM_ENDPOINT = "https://formspree.io/f/mvkrlezj";
const WHATSAPP_URL =
  "https://wa.me/2348109871457?text=Hello%20Emmanuel%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20potential%20opportunity.";

export function Contact() {
  const [submissionState, setSubmissionState] =
    useState<SubmissionState>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submissionState === "sending") return;

    const form = event.currentTarget;
    setSubmissionState("sending");

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        throw new Error("The form submission was not accepted.");
      }

      form.reset();
      setSubmissionState("success");
    } catch {
      setSubmissionState("error");
    }
  }

  return (
    <section id="contact" className="py-16 sm:py-24 border-b border-slate-800/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06 / Contact"
          title="Let's Connect"
          subtitle="Have a project in mind, an opportunity to discuss, or simply want to say hello? Choose the contact method that works best for you."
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

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5 sm:p-7">
            <div className="mb-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-400/10 text-sky-400">
                <Mail className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-100">
                Send a project enquiry
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-400">
                Tell me a little about what you have in mind. I welcome project
                requests, AI and automation opportunities, partnerships, and
                professional enquiries.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-sm font-medium text-slate-300"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    maxLength={100}
                    placeholder="How should I address you?"
                    className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3.5 py-3 text-sm text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-sm font-medium text-slate-300"
                  >
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={254}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3.5 py-3 text-sm text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-interest"
                  className="mb-1.5 block text-sm font-medium text-slate-300"
                >
                  What would you like to discuss?
                </label>
                <select
                  id="contact-interest"
                  name="interest"
                  defaultValue=""
                  required
                  className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3.5 py-3 text-sm text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
                >
                  <option value="" disabled>
                    Select an enquiry type
                  </option>
                  <option value="AI and business automation">
                    AI and business automation
                  </option>
                  <option value="Software or web development">
                    Software or web development
                  </option>
                  <option value="Business partnership or collaboration">
                    Business partnership or collaboration
                  </option>
                  <option value="Career or professional opportunity">
                    Career or professional opportunity
                  </option>
                  <option value="Something else">Something else</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-sm font-medium text-slate-300"
                >
                  Your message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={3000}
                  rows={5}
                  placeholder="Share a few details about what you need..."
                  className="w-full resize-y rounded-lg border border-slate-700 bg-slate-950/70 px-3.5 py-3 text-sm text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
                />
              </div>

              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field empty</label>
                <input
                  id="contact-website"
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>
              <input
                type="hidden"
                name="_subject"
                value="New portfolio enquiry"
              />

              <button
                type="submit"
                disabled={submissionState === "sending"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:cursor-wait disabled:opacity-70 motion-reduce:transition-none sm:w-auto"
              >
                {submissionState === "sending" ? (
                  "Sending..."
                ) : (
                  <>
                    Send enquiry <Send className="h-4 w-4" />
                  </>
                )}
              </button>

              {submissionState === "success" && (
                <p
                  role="status"
                  aria-live="polite"
                  className="flex items-start gap-2 text-sm text-emerald-400"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  Your message has been sent. Thank you for reaching out!
                </p>
              )}
              {submissionState === "error" && (
                <p
                  role="alert"
                  className="flex items-start gap-2 text-sm text-rose-400"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  Your message couldn't be sent. Please try again or contact me
                  directly on WhatsApp.
                </p>
              )}
            </form>
          </div>

          <aside className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900/30 p-5 sm:p-7">
            <div>
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-400">
                <MessageCircle className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-100">
                Prefer a direct conversation?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                You don't have to fill out a form. Send me a WhatsApp message
                instead and tell me what you'd like to discuss.
              </p>
            </div>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-emerald-400/40 bg-emerald-400/10 px-5 py-3 text-sm font-semibold text-emerald-300 transition hover:border-emerald-300/70 hover:bg-emerald-400/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 motion-reduce:transition-none"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
              <ArrowRight className="h-4 w-4" />
            </a>

            <p className="mt-auto pt-8 text-xs leading-relaxed text-slate-500">
              For detailed project requests, the form helps me understand your
              needs before we talk. For a quick question, WhatsApp is welcome.
            </p>
          </aside>
        </div>

        <div className="mt-8 max-w-3xl rounded-xl border border-slate-800 bg-slate-900/30 p-5">
          <p className="text-sm font-medium text-slate-200">
            Open to Strategic Collaborations &amp; Business Opportunities
          </p>
          <p className="mt-1 text-sm leading-relaxed text-slate-400">
            I welcome opportunities to work with forward-thinking businesses,
            teams, and professionals to develop intelligent software solutions,
            automate business processes, and solve practical challenges through
            technology.
          </p>
        </div>
      </div>
    </section>
  );
}
