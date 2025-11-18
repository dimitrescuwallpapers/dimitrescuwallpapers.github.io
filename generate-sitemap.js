const fs = require("fs");
const path = require("path");

const sitemapPath = path.join(__dirname, "public", "sitemap.xml");
const pagesDirectory = path.join(__dirname, "app");

const getPages = (dir) => {
  return fs.readdirSync(dir).flatMap((file) => {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      if (file === "api") {
        return [];
      }
      const subPages = getPages(fullPath);
      return [
        fullPath.replace(/\\/g, "/").replace(`${pagesDirectory}/`, ""),
      ].concat(subPages);
    }
    return [];
  });
};

const pages = getPages(pagesDirectory);
const baseUrl = "https://dimitrescuwallpapers.vercel.app";

const getCurrentDate = () => {
  const date = new Date();
  return date.toISOString().split("T")[0];
};

// Function to calculate priority based on depth
const calculatePriority = (page) => {
  const depth = page.split("/").filter(Boolean).length;
  if (depth === 0) return 1.0; // Main page
  if (depth === 1) return 0.9; // First-level pages
  if (depth === 2) return 0.8; // Second-level pages
  if (depth === 3) return 0.8; // Second-level pages
  return 0.7; // Deeper levels
};

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url>
        <loc>${baseUrl}</loc>
        <lastmod>${getCurrentDate()}</lastmod>
        <priority>1.0</priority>
    </url>
    ${pages
      .map((page) => {
        const url = `${baseUrl}/${page}`;
        const priority = calculatePriority(page);
        return `<url>
        <loc>${url}</loc>
        <lastmod>${getCurrentDate()}</lastmod>
        <priority>${priority}</priority>
    </url>`;
      })
      .join("")}
</urlset>`;

fs.writeFileSync(sitemapPath, sitemap.trim());
console.log("Sitemap generated at", sitemapPath);