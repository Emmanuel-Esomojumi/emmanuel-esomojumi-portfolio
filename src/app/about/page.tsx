import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Education } from "@/components/Education";

export const metadata: Metadata = {
  title: "About | Emmanuel Sunday Esomojumi",
  description: "Professional background, experience, and education of Emmanuel Sunday Esomojumi.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar activePage="about" />
      <main id="main-content">
        <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 lg:px-8"><Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-sky-300"><ArrowLeft className="h-4 w-4" /> Back home</Link></div>
        <About />
        <Experience />
        <Education />
      </main>
      <Footer />
    </>
  );
}
