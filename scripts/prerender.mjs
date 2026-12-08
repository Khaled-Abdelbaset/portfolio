/**
 * Runs after the client and server builds. Writes real HTML for every route,
 * plus 404.html and sitemap.xml, into dist/.
 */
import { createHash } from "node:crypto";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const dist = path.resolve("dist");
const server = await import(pathToFileURL(path.resolve("dist-ssr/entry-server.js")).href);
const template = await readFile(path.join(dist, "index.html"), "utf8");
const csp = JSON.parse(await readFile("vercel.json", "utf8"))
  .headers.flatMap((rule) => rule.headers)
  .find((header) => header.key === "Content-Security-Policy").value;

const escapeHtml = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

function head(meta) {
  const url = server.getPageUrl(meta.path);
  const image = server.getOgImageUrl();
  const byName = {
    description: meta.description,
    robots: meta.noIndex ? "noindex" : "index, follow, max-image-preview:large",
    googlebot: meta.noIndex ? "noindex" : "index, follow",
    "twitter:card": "summary_large_image",
    "twitter:title": meta.title,
    "twitter:description": meta.description,
    "twitter:image": image,
  };
  const byProperty = {
    "og:type": meta.type ?? "website",
    "og:title": meta.title,
    "og:description": meta.description,
    "og:url": url,
    "og:site_name": `${server.siteMeta.name} Portfolio`,
    "og:locale": "en_US",
    "og:image": image,
    "og:image:width": "1200",
    "og:image:height": "630",
  };
  const tags = (attribute, entries) =>
    Object.entries(entries).map(
      ([key, value]) => `<meta ${attribute}="${key}" content="${escapeHtml(value)}" />`,
    );

  return [
    ...tags("name", byName),
    ...tags("property", byProperty),
    `<link rel="canonical" href="${escapeHtml(url)}" />`,
  ].join("\n    ");
}

/** The theme script is inline, so the CSP must list its hash. Fail the build if it drifts. */
function assertScriptsAllowed(html, route) {
  for (const [, attributes, body] of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (!body || attributes.includes("application/ld+json")) continue;
    const hash = `'sha256-${createHash("sha256").update(body).digest("base64")}'`;
    if (!csp.includes(hash)) {
      throw new Error(`${route}: add ${hash} to script-src in vercel.json`);
    }
  }
}

async function writePage(route, file) {
  const meta = server.getRouteMeta(route);
  // Function replacements keep "$" in content from being treated as a pattern.
  const html = template
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escapeHtml(meta.title)}</title>`)
    .replace("<!--app-head-->", () => head(meta))
    .replace("<!--app-html-->", () => server.render(route));

  assertScriptsAllowed(html, route);
  const target = path.join(dist, file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, html);
}

for (const route of server.ROUTE_PATHS) {
  await writePage(route, route === "/" ? "index.html" : `${route.slice(1)}.html`);
}
await writePage("/404", "404.html");

const urls = server.ROUTE_PATHS.map(
  (route) => `  <url><loc>${escapeHtml(server.getPageUrl(route))}</loc></url>`,
);
await writeFile(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`,
);

await rm("dist-ssr", { recursive: true, force: true });
console.log(`Prerendered ${server.ROUTE_PATHS.length} routes, 404.html and sitemap.xml`);
