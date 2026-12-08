/* eslint-disable react-refresh/only-export-components -- build-time entry, never hot reloaded */
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { AppShell } from "./AppShell";

export { getRouteMeta, ROUTE_PATHS } from "@/lib/route-meta";
export { siteMeta } from "@/content/portfolio";
export { getOgImageUrl, getPageUrl } from "@/lib/seo";

export function render(url: string): string {
  return renderToString(
    <AppShell router={(routes) => <StaticRouter location={url}>{routes}</StaticRouter>} />,
  );
}
