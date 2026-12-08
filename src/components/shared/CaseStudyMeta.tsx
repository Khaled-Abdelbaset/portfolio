import { useEffect } from "react";
import {
  getCaseStudyDescription,
  getCaseStudyPageTitle,
  getOgImageUrl,
  upsertLinkRel,
  upsertMetaByName,
  upsertMetaByProperty,
} from "@/lib/seo";
import type { Project } from "@/content/schemas";

type CaseStudyMetaProps = {
  project: Project;
};

export function CaseStudyMeta({ project }: CaseStudyMetaProps) {
  const study = project.caseStudy;

  useEffect(() => {
    if (!study) return;

    const title = getCaseStudyPageTitle(project.title);
    const description = getCaseStudyDescription(project.description, study.problem);

    document.title = title;
    upsertMetaByName("description", description);

    upsertMetaByProperty("og:type", "article");
    upsertMetaByProperty("og:title", title);
    upsertMetaByProperty("og:description", description);

    upsertMetaByName("twitter:card", "summary_large_image");
    upsertMetaByName("twitter:title", title);
    upsertMetaByName("twitter:description", description);

    const ogImage = getOgImageUrl();
    if (ogImage) {
      upsertMetaByProperty("og:image", ogImage);
      upsertMetaByName("twitter:image", ogImage);
    }

    if (typeof window !== "undefined") {
      const url = `${window.location.origin}/work/${study.slug}`;
      upsertLinkRel("canonical", url);
      upsertMetaByProperty("og:url", url);
    }
  }, [project.description, project.title, study]);

  return null;
}
