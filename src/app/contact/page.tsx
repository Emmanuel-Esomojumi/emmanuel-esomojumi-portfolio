import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Contact } from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact | Emmanuel Sunday Esomojumi",
  description: "Connect with Emmanuel Sunday Esomojumi about software, AI, automation, and collaboration opportunities.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar activePage="contact" />
      <main id="main-content" className="min-h-[65vh]">
        <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 lg:px-8"><Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-sky-300"><ArrowLeft className="h-4 w-4" /> Back home</Link></div>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
