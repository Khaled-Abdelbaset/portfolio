import { useEffect } from "react";
import {
  getOgImageUrl,
  getPageUrl,
  upsertLinkRel,
  upsertMetaByName,
  upsertMetaByProperty,
} from "@/lib/seo";

type PageMetaProps = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  noIndex?: boolean;
};

/** Sets every per-page tag, so nothing is left over from the previous route. */
export function PageMeta({ title, description, path, type = "website", noIndex }: PageMetaProps) {
  useEffect(() => {
    const url = getPageUrl(path);
    const image = getOgImageUrl();

    document.title = title;
    upsertMetaByName("description", description);
    upsertMetaByName("robots", noIndex ? "noindex" : "index, follow, max-image-preview:large");
    upsertMetaByName("googlebot", noIndex ? "noindex" : "index, follow");
    upsertMetaByName("twitter:card", "summary_large_image");
    upsertMetaByName("twitter:title", title);
    upsertMetaByName("twitter:description", description);
    upsertMetaByProperty("og:type", type);
    upsertMetaByProperty("og:title", title);
    upsertMetaByProperty("og:description", description);
    upsertMetaByProperty("og:url", url);
    upsertLinkRel("canonical", url);
    if (image) {
      upsertMetaByProperty("og:image", image);
      upsertMetaByName("twitter:image", image);
    }
  }, [title, description, path, type, noIndex]);

  return null;
}
