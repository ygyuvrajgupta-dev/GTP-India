// Sitemap Generator for Gopala Thermopacks India Pvt. Ltd.
// Run with: node src/utils/sitemapGenerator.js
// Outputs to public/sitemap.xml

import fs from "fs";
import path from "path";

const siteUrl = "https://gopalathermopacks.com";

const pages = [
  { url: "/", changefreq: "weekly", priority: 1.0, lastmod: new Date().toISOString().split("T")[0] },
  { url: "/about", changefreq: "monthly", priority: 0.8, lastmod: new Date().toISOString().split("T")[0] },
  { url: "/services", changefreq: "weekly", priority: 0.9, lastmod: new Date().toISOString().split("T")[0] },
  { url: "/materials", changefreq: "monthly", priority: 0.8, lastmod: new Date().toISOString().split("T")[0] },
  { url: "/turnkey-projects", changefreq: "weekly", priority: 0.9, lastmod: new Date().toISOString().split("T")[0] },
  { url: "/cold-storage-installation", changefreq: "monthly", priority: 0.8, lastmod: new Date().toISOString().split("T")[0] },
  { url: "/amc-services", changefreq: "monthly", priority: 0.8, lastmod: new Date().toISOString().split("T")[0] },
  { url: "/industrial-refrigeration", changefreq: "monthly", priority: 0.8, lastmod: new Date().toISOString().split("T")[0] },
  { url: "/repair-maintenance", changefreq: "monthly", priority: 0.7, lastmod: new Date().toISOString().split("T")[0] },
  { url: "/plant-engineering", changefreq: "monthly", priority: 0.7, lastmod: new Date().toISOString().split("T")[0] },
  { url: "/quality-assurance", changefreq: "monthly", priority: 0.7, lastmod: new Date().toISOString().split("T")[0] },
  { url: "/contact", changefreq: "monthly", priority: 0.6, lastmod: new Date().toISOString().split("T")[0] }
];

function generateSitemap() {
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages.map(page => `  <url>
    <loc>${siteUrl}${page.url}</loc>
    <lastmod>${page.lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`).join("\n")}
</urlset>`;

  const publicDir = path.resolve("public");
  const outputPath = path.join(publicDir, "sitemap.xml");

  fs.writeFileSync(outputPath, sitemap);
  console.log(`✅ sitemap.xml generated at ${outputPath}`);
  console.log(`📄 ${pages.length} pages included`);
}

generateSitemap();