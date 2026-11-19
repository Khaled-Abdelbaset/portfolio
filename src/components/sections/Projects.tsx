import { projects } from "@/content/portfolio";
import { Section } from "@/components/shared/Section";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { ProjectCard } from "./projects/ProjectCard";

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const other = projects.filter((p) => !p.featured);

  return (
    <Section id="projects" className="section-band">

      <SectionHeader
        id="projects"
        title={
          <>
            Featured <span className="heading-accent">Projects</span>
          </>
        }
        subtitle="AI, real-time data, and dense UIs - shipped with product teams in BI, sport, and fintech."
      />

      <div className="grid lg:grid-cols-2 gap-8 mb-12">
        {featured.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {other.map((project) => (
          <ProjectCard key={project.id} project={project} compact />
        ))}
      </div>
    </Section>
  );
}