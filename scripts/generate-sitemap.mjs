import { writeFileSync } from 'node:fs';
const site = 'https://shubhamportfolio-io.vercel.app';
const paths = ['/', '/tech', '/projects', '/experience', '/education', '/about', '/contact', '/projects/queen-jewellery', '/projects/leadpilot', '/projects/alternative-routes', '/projects/ssh-clustering', '/projects/word-lookup'];
const lastmod = new Date().toISOString().slice(0, 10);
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((path) => `  <url><loc>${site}${path}</loc><lastmod>${lastmod}</lastmod></url>`).join('\n')}\n</urlset>\n`;
writeFileSync('dist/sitemap.xml', xml);
