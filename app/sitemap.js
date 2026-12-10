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

export default function sitemap() {
  return getRoutes(join(process.cwd(), "app")).map((route) => ({
    url: `${process.env.SITE_URL}${route}`,
  }));
}
