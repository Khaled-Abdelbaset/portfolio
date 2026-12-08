import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ExternalLink, FileText, Github, Layers } from "lucide-react";
import type { Project } from "@/content/schemas";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const COLLAPSED_HIGHLIGHTS = 4;

type ProjectCardProps = {
  project: Project;
  compact?: boolean;
};

export function ProjectCard({ project, compact = false }: ProjectCardProps) {
  const listId = useId();
  const [expanded, setExpanded] = useState(false);
  const collapsedCount = compact ? 2 : COLLAPSED_HIGHLIGHTS;
  const hasMore = project.highlights.length > collapsedCount;
  const visibleHighlights = expanded
    ? project.highlights
    : project.highlights.slice(0, collapsedCount);

  return (
    <article className={cn("surface-card rounded-2xl card-hover group", compact ? "p-6" : "p-8")}>
      <div className="flex items-start justify-between mb-4">
        <div
          className={cn(
            "rounded-xl bg-primary/10 flex items-center justify-center",
            compact ? "w-10 h-10 rounded-lg" : "w-12 h-12",
          )}
        >
          <Layers className="text-primary" size={compact ? 20 : 24} aria-hidden />
        </div>
        <div className={cn("flex", compact ? "gap-2" : "gap-3")}>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "text-muted-foreground hover:text-primary transition-colors",
                compact ? "p-1.5" : "p-2",
              )}
              aria-label={`View ${project.title} on GitHub`}
            >
              <Github size={compact ? 18 : 20} />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "text-muted-foreground hover:text-primary transition-colors",
                compact ? "p-1.5" : "p-2",
              )}
              aria-label={`View live ${project.title}`}
            >
              <ExternalLink size={compact ? 18 : 20} />
            </a>
          )}
        </div>
      </div>

      <h3
        className={cn(
          "font-bold mb-2 group-hover:text-primary transition-colors",
          compact ? "text-lg" : "text-xl mb-3",
        )}
      >
        {project.title}
      </h3>
      <p
        className={cn(
          "text-muted-foreground",
          compact ? "text-sm line-clamp-3 mb-3" : "leading-relaxed mb-3",
        )}
      >
        {project.description}
      </p>

      {project.proofNote && (
        <p className="text-xs text-muted-foreground mb-4 border-l-2 border-primary/40 pl-3">
          {project.proofNote}
        </p>
      )}

      {project.highlights.length > 0 && (
        <div className={cn(!compact && "mb-6", compact && "mb-4")}>
          <ul id={listId} className="space-y-2">
            {visibleHighlights.map((highlight) => (
              <li key={highlight} className="text-sm text-muted-foreground flex items-start gap-2">
                <span className="text-primary mt-1 shrink-0" aria-hidden>
                  ▹
                </span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
          {hasMore && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="mt-2 h-8 gap-1 rounded-lg px-3 text-sm font-medium text-foreground/90 hover:bg-muted hover:text-foreground active:bg-muted/80"
              aria-expanded={expanded}
              aria-controls={listId}
              onClick={() => setExpanded((open) => !open)}
            >
              {expanded ? "View less" : `View more (${project.highlights.length - collapsedCount})`}
              <ChevronDown
                className={cn("size-4 shrink-0 transition-transform", expanded && "rotate-180")}
                aria-hidden
              />
            </Button>
          )}
        </div>
      )}

      <div
        className={cn("flex flex-wrap items-center gap-2", !compact && "mb-4", compact && "mb-3")}
      >
        {project.caseStudy && (
          <Button asChild variant="secondary" size="sm" className="h-8 gap-1.5">
            <Link to={`/work/${project.caseStudy.slug}`}>
              <FileText className="size-3.5" aria-hidden />
              Case study
            </Link>
          </Button>
        )}
        {!project.liveUrl && !project.githubUrl && !project.caseStudy && project.proofNote && (
          <span className="text-xs font-mono text-muted-foreground">Private / NDA</span>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {(compact ? project.tech.slice(0, 4) : project.tech).map((tech) => (
          <span
            key={tech}
            className={
              compact ? "px-2 py-1 text-xs font-mono text-muted-foreground" : "tech-tag text-xs"
            }
          >
            {tech}
          </span>
        ))}
      </div>
    </article>
  );
}
