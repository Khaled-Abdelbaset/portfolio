import { siteMeta, skillCategories, stateManagement } from "@/content/portfolio";
import { getSkillIcon } from "@/lib/skill-icons";
import { Section } from "@/components/shared/Section";
import { SectionHeader } from "@/components/shared/SectionHeader";

export function Skills() {
  return (
    <Section id="skills" className="section-band">

      <SectionHeader
        id="skills"
        title={
          <>
            Technical <span className="heading-accent">Skills</span>
          </>
        }
        subtitle={siteMeta.skillsSubtitle}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5 mb-10 md:mb-12">
        {skillCategories.map((category) => {
          const Icon = getSkillIcon(category.icon);
          return (
            <article
              key={category.id}
              className="skill-category-card border p-6 md:p-7 card-hover"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 shrink-0 rounded-2xl bg-primary/12 flex items-center justify-center">
                  <Icon className="text-primary" size={22} aria-hidden />
                </div>
                <h3 className="text-base md:text-lg font-semibold font-[family-name:var(--font-display)] leading-snug">
                  {category.title}
                </h3>
              </div>
              <ul className="flex flex-wrap gap-2 mt-auto list-none p-0 m-0">
                {category.skills.map((skill) => (
                  <li key={skill}>
                    <span className="skill-chip">{skill}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      <div className="skill-state-panel border p-6 md:p-8">
        <h3 className="text-base md:text-lg font-semibold text-center mb-5 font-[family-name:var(--font-display)]">
          State Management
        </h3>
        <ul className="flex flex-wrap justify-center gap-2 md:gap-2.5 list-none p-0 m-0">
          {stateManagement.map((item) => (
            <li key={item}>
              <span className="skill-chip px-4 py-1.5 text-sm ring-primary/20 bg-primary/6 text-primary">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}