import { Briefcase, Calendar, MapPin } from "lucide-react";
import { experiences } from "@/content/portfolio";
import { Section } from "@/components/shared/Section";
import { SectionHeader } from "@/components/shared/SectionHeader";

export function Experience() {
  const visibleExperiences = experiences.filter((exp) => exp.visible);

  return (
    <Section id="experience">
      <SectionHeader
        id="experience"
        title={
          <>
            Work <span className="heading-accent">Experience</span>
          </>
        }
        subtitle="Shipping products with engineering depth and an eye for user and business impact."
      />

      <div className="max-w-4xl mx-auto relative">
        <div
          className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-linear-to-b from-primary via-primary/35 to-transparent"
          aria-hidden
        />

        {visibleExperiences.map((exp, index) => (
          <div
            key={exp.id}
            className={`relative flex flex-col md:flex-row gap-8 mb-16 last:mb-0 ${
              index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            }`}
          >
            <div className="absolute left-4 md:left-1/2 w-4 h-4 -translate-x-1/2 rounded-full bg-primary z-10 pulse-glow" />

            <div className={`ml-8 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
              <article className="surface-card rounded-2xl p-6 card-hover">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      {exp.companyUrl ? (
                        <a
                          href={exp.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xl font-bold hover:text-primary transition-colors"
                        >
                          {exp.company}
                        </a>
                      ) : (
                        <h3 className="text-xl font-bold">{exp.company}</h3>
                      )}
                      {exp.current && (
                        <span className="px-2 py-0.5 text-xs font-mono bg-primary/20 text-primary rounded-full">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-primary font-medium">{exp.role}</p>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Briefcase className="text-primary" size={20} aria-hidden />
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar size={14} aria-hidden />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin size={14} aria-hidden />
                    <span>{exp.location}</span>
                  </div>
                </div>

                <ul className="space-y-2 mb-4">
                  {exp.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="text-sm text-muted-foreground flex items-start gap-2"
                    >
                      <span className="text-primary mt-1.5" aria-hidden>
                        ▹
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((tech) => (
                    <span key={tech} className="tech-tag text-xs">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </div>

            <div className="hidden md:block md:w-1/2" aria-hidden />
          </div>
        ))}
      </div>
    </Section>
  );
}
