import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { DocumentMeta } from "@/components/shared/DocumentMeta";
import { PageLayout } from "@/components/layout/PageLayout";
import { useScrollHomeHash } from "@/hooks/useScrollHomeHash";

const Index = () => {
  useScrollHomeHash();

  return (
    <>
      <DocumentMeta />
      <PageLayout header={<Navbar />} footer={<Footer />} className="min-h-screen">
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </PageLayout>
    </>
  );
};

export default Index;
