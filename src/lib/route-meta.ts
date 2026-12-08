import { getProjectByCaseStudySlug, projects, siteMeta } from "@/content/portfolio";
import {
  getCaseStudyDescription,
  getCaseStudyPageTitle,
  getMetaDescription,
  getPageTitle,
} from "@/lib/seo";

export type RouteMeta = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  noIndex?: boolean;
};

const legalTitles: Record<string, string> = {
  "/privacy": "Privacy Policy",
  "/terms": "Terms of Use",
};

/** Every indexable route. Drives prerendering and the sitemap. */
export const ROUTE_PATHS: string[] = [
  "/",
  ...projects.flatMap((p) => (p.caseStudy ? [`/work/${p.caseStudy.slug}`] : [])),
  ...Object.keys(legalTitles),
];

/** Used by the browser and by the prerender step, so both produce the same tags. */
export function getRouteMeta(path: string): RouteMeta {
  if (path === "/") {
    return { title: getPageTitle(), description: getMetaDescription(), path };
  }

  const legal = legalTitles[path];
  if (legal) {
    return {
      title: `${legal} | ${siteMeta.name}`,
      description: `${legal} for ${siteMeta.name}'s portfolio.`,
      path,
    };
  }

  const project = path.startsWith("/work/")
    ? getProjectByCaseStudySlug(path.slice("/work/".length))
    : undefined;
  if (project?.caseStudy) {
    return {
      title: getCaseStudyPageTitle(project.title),
      description: getCaseStudyDescription(project.description, project.caseStudy.problem),
      path,
      type: "article",
    };
  }

  return {
    title: `Page not found | ${siteMeta.name}`,
    description: "The page you were looking for does not exist.",
    path: "/404",
    noIndex: true,
  };
}
