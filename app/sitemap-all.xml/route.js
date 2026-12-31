import { readdirSync } from "node:fs";
import { join } from "node:path";

export const dynamic = "force-static";

function getRoutes(directory, route = "") {
  const entries = readdirSync(directory, { withFileTypes: true });
  const pages = entries.some((entry) => entry.isFile() && /^page\.[jt]sx?$/.test(entry.name))
    ? [`${route}/`]
    : [];
  return pages.concat(entries.filter((entry) => entry.isDirectory()).flatMap((entry) =>
    getRoutes(join(directory, entry.name), `${route}/${entry.name}`)
  ));
}

export function GET() {
  const baseUrl = process.env.SITE_URL;
  const urls = getRoutes(join(process.cwd(), "app"))
    .map((route) => `  <url>\n    <loc>${baseUrl}${route}</loc>\n  </url>`)
    .join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
}
