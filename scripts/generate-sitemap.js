/**
 * Sitemap Generator for technoread.net
 * Run with: node scripts/generate-sitemap.js
 *
 * This generates a comprehensive sitemap.xml with all pages,
 * helping search engines discover and index all content.
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BASE_URL = "https://technoread.net";

// Define all pages on the site with their metadata
const pages = [
  {
    loc: "/",
    changefreq: "weekly",
    priority: "1.0",
    lastmod: new Date().toISOString().split("T")[0],
  },
];

// Blog posts (add new posts here when you start blogging)
// const blogPosts = [
//   {
//     loc: "/blog/aem-best-practices-2026",
//     changefreq: "monthly",
//     priority: "0.8",
//     lastmod: "2026-08-01",
//   },
//   {
//     loc: "/blog/react-performance-optimization",
//     changefreq: "monthly",
//     priority: "0.8",
//     lastmod: "2026-07-15",
//   },
//   {
//     loc: "/blog/nextjs-vs-react-comparison",
//     changefreq: "monthly",
//     priority: "0.8",
//     lastmod: "2026-07-01",
//   },
//   {
//     loc: "/blog/typescript-advanced-patterns",
//     changefreq: "monthly",
//     priority: "0.8",
//     lastmod: "2026-06-15",
//   },
//   {
//     loc: "/blog/web-accessibility-guide",
//     changefreq: "monthly",
//     priority: "0.8",
//     lastmod: "2026-06-01",
//   },
// ];

const allPages = [...pages /* , ...blogPosts */];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:mobile="http://www.google.com/schemas/sitemap-mobile/1.0"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${allPages
  .map(
    (page) => `  <url>
    <loc>${BASE_URL}${page.loc}</loc>
    <lastmod>${page.lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

const outputPath = path.join(__dirname, "../public/sitemap.xml");
fs.writeFileSync(outputPath, sitemap);
console.log(`✅ Sitemap generated with ${allPages.length} URLs at ${outputPath}`);
