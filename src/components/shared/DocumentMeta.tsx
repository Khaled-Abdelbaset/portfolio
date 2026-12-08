import { useEffect } from "react";
import { siteMeta } from "@/content/portfolio";
import {
  getCanonicalUrl,
  getMetaDescription,
  getOgImageUrl,
  getPageTitle,
  getPersonJsonLd,
  upsertLinkRel,
  upsertMetaByName,
  upsertMetaByProperty,
} from "@/lib/seo";

export function DocumentMeta() {
  useEffect(() => {
    const title = getPageTitle();
    const description = getMetaDescription();

    document.title = title;
    upsertMetaByName("description", description);
    upsertMetaByName("keywords", siteMeta.seoKeywords);

    upsertMetaByProperty("og:type", "website");
    upsertMetaByProperty("og:title", title);
    upsertMetaByProperty("og:description", description);
    upsertMetaByProperty("og:site_name", `${siteMeta.name} Portfolio`);
    upsertMetaByProperty("og:locale", "en_US");

    upsertMetaByName("twitter:card", "summary_large_image");
    upsertMetaByName("twitter:title", title);
    upsertMetaByName("twitter:description", description);

    const canonical = getCanonicalUrl();
    if (canonical) {
      upsertLinkRel("canonical", canonical);
      upsertMetaByProperty("og:url", canonical);
    }

    const ogImage = getOgImageUrl();
    if (ogImage) {
      upsertMetaByProperty("og:image", ogImage);
      upsertMetaByName("twitter:image", ogImage);
    }
  }, []);

  const jsonLd = getPersonJsonLd();

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
