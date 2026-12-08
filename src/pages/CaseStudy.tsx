import type { ReactNode } from "react";
import { useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import NotFound from "@/pages/NotFound";
import { getProjectByCaseStudySlug } from "@/content/portfolio";
import { PageMeta } from "@/components/shared/PageMeta";
import { getRouteMeta } from "@/lib/route-meta";
import { getCaseStudyJsonLd } from "@/lib/seo";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { Button } from "@/components/ui/button";
import { HomeSectionLink } from "@/components/shared/HomeSectionLink";

function SectionBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="text-xl font-bold mb-3 font-[family-name:var(--font-display)] text-foreground">
        {title}
      </h2>
      <div className="text-muted-foreground leading-relaxed space-y-3">{children}</div>
    </section>
  );
}

export default function CaseStudy() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectByCaseStudySlug(slug) : undefined;

  if (!project?.caseStudy) {
    return <NotFound />;
  }

  const study = project.caseStudy;

  return (
    <>
      <PageMeta {...getRouteMeta(`/work/${study.slug}`)} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getCaseStudyJsonLd(project)) }}
      />
      <PageLayout
        className="section-pad"
        header={
          <header className="border-b border-border/50 bg-background/92 backdrop-blur-sm sticky top-0 z-50">
            <div className="content-shell flex items-center justify-between py-4">
              <HomeSectionLink
                section="#projects"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <ArrowLeft size={18} aria-hidden />
                Projects
              </HomeSectionLink>
              <ThemeToggle />
            </div>
          </header>
        }
      >
        <article className="content-shell max-w-3xl">
          <p className="font-mono text-sm text-primary mb-3">Case study</p>
          <h1 className="text-3xl md:text-4xl font-extrabold mb-4 font-[family-name:var(--font-display)] text-balance">
            {project.title}
          </h1>
          <p className="text-lg text-muted-foreground mb-8 text-pretty">{project.description}</p>

          {project.proofNote && (
            <p className="surface-card rounded-xl p-4 text-sm text-muted-foreground mb-10 border-primary/20">
              {project.proofNote}
            </p>
          )}

          <SectionBlock title="Problem">
            <p>{study.problem}</p>
          </SectionBlock>

          <SectionBlock title="My role">
            <p>{study.role}</p>
          </SectionBlock>

          <SectionBlock title="Approach">
            <ul className="space-y-2 list-none">
              {study.approach.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-primary shrink-0" aria-hidden>
                    ▹
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </SectionBlock>

          <SectionBlock title="Impact">
            <ul className="space-y-2 list-none">
              {study.impact.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-primary shrink-0" aria-hidden>
                    ▹
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </SectionBlock>

          {study.architectureNotes && (
            <SectionBlock title="Architecture">
              <p>{study.architectureNotes}</p>
            </SectionBlock>
          )}

          {study.constraints && (
            <SectionBlock title="Constraints">
              <p>{study.constraints}</p>
            </SectionBlock>
          )}

          <section className="mb-10">
            <h2 className="text-xl font-bold mb-3 font-[family-name:var(--font-display)]">Stack</h2>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="tech-tag text-sm">
                  {t}
                </span>
              ))}
            </div>
          </section>

          <ProofActions project={project} />
        </article>
      </PageLayout>
    </>
  );
}

function ProofActions({
  project,
}: {
  project: NonNullable<ReturnType<typeof getProjectByCaseStudySlug>>;
}) {
  return (
    <div className="flex flex-wrap gap-3 pt-4 border-t border-border">
      <Button asChild variant="default">
        <HomeSectionLink section="#contact">Discuss this project</HomeSectionLink>
      </Button>
      {project.liveUrl && (
        <Button asChild variant="outline">
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
            Live site
          </a>
        </Button>
      )}
      {project.githubUrl && (
        <Button asChild variant="outline">
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </Button>
      )}
    </div>
  );
}
