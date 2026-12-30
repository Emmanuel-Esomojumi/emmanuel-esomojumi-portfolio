import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex flex-1 items-center justify-center px-4 py-24">
        <div className="max-w-lg text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-sky-400/20 bg-sky-400/10 text-sky-300"><Compass className="h-7 w-7" /></div>
          <p className="mt-6 font-mono text-xs uppercase tracking-[.2em] text-sky-400">404 / Page not found</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white">This route isn’t on the map.</h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">The page may have moved, or the address may be incorrect. You can return to the homepage or browse the project library.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/" className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090d16]"><ArrowLeft className="h-4 w-4" /> Home</Link>
            <Link href="/projects" className="rounded-lg border border-slate-700 px-4 py-2.5 text-sm text-slate-200 transition-colors hover:border-slate-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090d16]">Browse projects</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
