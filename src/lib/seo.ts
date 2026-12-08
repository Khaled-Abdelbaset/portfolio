import { siteMeta, socialLinks } from "@/content/portfolio";
import type { Project } from "@/content/schemas";

export function getPageTitle(): string {
  return `${siteMeta.name} | ${siteMeta.title}`;
}

export function getMetaDescription(): string {
  return `${siteMeta.tagline}. ${siteMeta.summary}`;
}

/** Absolute URL on the canonical host, identical at build time and in the browser. */
export function getPageUrl(path: string): string {
  return new URL(path, siteMeta.liveUrl).href;
}

export function getOgImageUrl(): string {
  return getPageUrl(siteMeta.ogImageUrl);
}

export function getCaseStudyPageTitle(projectTitle: string): string {
  return `${projectTitle} | ${siteMeta.name}`;
}

const MAX_DESCRIPTION = 160;

export function getCaseStudyDescription(summary: string, problem: string): string {
  const full = `${summary} ${problem}`;
  return full.length > MAX_DESCRIPTION ? `${full.slice(0, MAX_DESCRIPTION - 1).trimEnd()}…` : full;
}

export function getPersonJsonLd(): Record<string, unknown> {
  const sameAs = socialLinks.map((l) => l.href).filter((href) => href.startsWith("http"));

  const url = getPageUrl("/");

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteMeta.fullName,
    givenName: siteMeta.name.split(" ")[0],
    jobTitle: siteMeta.title,
    description: siteMeta.summary,
    url,
    email: `mailto:${siteMeta.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteMeta.location,
    },
    sameAs,
  };
}

export function getCaseStudyJsonLd(project: Project): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    url: getPageUrl(`/work/${project.caseStudy?.slug}`),
    author: { "@type": "Person", name: siteMeta.fullName, url: getPageUrl("/") },
    keywords: project.tech.join(", "),
  };
}

export function upsertMetaByName(name: string, content: string) {
  let el = document.querySelector(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("name", name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function upsertMetaByProperty(property: string, content: string) {
  let el = document.querySelector(`meta[property="${property}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("property", property);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function upsertLinkRel(rel: string, href: string) {
  let el = document.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}
