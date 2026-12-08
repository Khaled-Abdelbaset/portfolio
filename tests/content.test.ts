import { describe, expect, it } from "vitest";
import { navItems, projects, socialLinks } from "@/content/portfolio";
import { SECTION_IDS } from "@/lib/constants";
import { getCaseStudyPageTitle, getPageTitle, getPersonJsonLd } from "@/lib/seo";

describe("portfolio content", () => {
  it("has unique case study slugs", () => {
    const slugs = projects.flatMap((p) => (p.caseStudy ? [p.caseStudy.slug] : []));
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("only links the navigation to sections that exist", () => {
    const ids: string[] = Object.values(SECTION_IDS);
    for (const item of navItems) expect(ids).toContain(item.href.slice(1));
  });
});

describe("seo helpers", () => {
  it("builds page titles and Person structured data", () => {
    expect(getPageTitle()).toContain("|");
    expect(getCaseStudyPageTitle("Demo")).toMatch(/^Demo \| /);
    expect(getPersonJsonLd()).toMatchObject({ "@type": "Person" });
  });
});

describe("contact details", () => {
  it("builds a dialable phone link from the display number", () => {
    const phone = socialLinks.find((link) => link.id === "phone");
    expect(phone?.href).toMatch(/^tel:\+[0-9]{8,15}$/);
  });
});
