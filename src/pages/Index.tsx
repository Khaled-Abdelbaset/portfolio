import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { DocumentMeta } from "@/components/shared/DocumentMeta";
import { SkipLink } from "@/components/shared/SkipLink";
import { useScrollHomeHash } from "@/hooks/useScrollHomeHash";

const Index = () => {
  useScrollHomeHash();

  return (
    <>
      <DocumentMeta />
      <SkipLink />
      <main
        id="main-content"
        tabIndex={-1}
        className="min-h-screen bg-background outline-none"
      >
        <Navbar />
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
        <Footer />
      </main>
    </>
  );
};

export default Index;