import { siteMeta, socialLinks } from "@/content/portfolio";

export function getPageTitle(): string {
  return `${siteMeta.name} | ${siteMeta.title}`;
}

export function getMetaDescription(): string {
  return `${siteMeta.tagline}. ${siteMeta.summary}`;
}

export function getCanonicalUrl(): string | null {
  return siteMeta.liveUrl.trim() ? siteMeta.liveUrl : null;
}

export function getPageUrl(path: string): string {
  const base = getCanonicalUrl() ?? window.location.origin;
  return new URL(path, base).href;
}

export function getOgImageUrl(): string | null {
  const raw = siteMeta.ogImageUrl.trim();
  if (!raw) return null;
  if (raw.startsWith("/")) {
    if (typeof window !== "undefined") {
      return `${window.location.origin}${raw}`;
    }
    const site = siteMeta.liveUrl.trim();
    if (site) {
      try {
        return new URL(raw, site).href;
      } catch {
        return null;
      }
    }
    return null;
  }
  return raw;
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

  const url = getCanonicalUrl() ?? siteMeta.repoUrl;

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
