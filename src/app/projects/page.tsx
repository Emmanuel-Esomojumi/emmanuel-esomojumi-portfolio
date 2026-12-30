import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Projects | Emmanuel Sunday Esomojumi",
  description: "Explore software projects, digital product builds, browser games, and coursework demonstrations by Emmanuel Sunday Esomojumi.",
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar activePage="projects" />
      <main id="main-content">
        <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-sky-300"><ArrowLeft className="h-4 w-4" /> Back home</Link>
        </div>
        <div className="pt-3">
          <Projects />
        </div>
      </main>
      <Footer />
    </>
  );
}
