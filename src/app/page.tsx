import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { CapabilitiesPreview } from "@/components/CapabilitiesPreview";
import { BuildProcess } from "@/components/BuildProcess";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar activePage="home" />
      <main id="main-content" aria-label="AI engineering and software development portfolio">
        <Hero />
        <FeaturedProjects />
        <CapabilitiesPreview />
        <BuildProcess />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
