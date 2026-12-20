import { readFileSync } from 'node:fs';
const SITE_URL = 'https://shubhamportfolio-io.vercel.app';

const routes = ['/', '/tech', '/projects', '/experience', '/education', '/about', '/contact', ...['queen-jewellery', 'leadpilot', 'alternative-routes', 'ssh-clustering', 'word-lookup'].map((slug) => `/projects/${slug}`)];
const verification = 'J1312hHYH0omFpINHM2Zy5mDp9qbzlOyn-XwYlW7_MQ';
const titles = new Set();
const canonicals = new Set();
const rows = [];
for (const route of routes) {
  const file = `dist${route === '/' ? '/index.html' : `${route}/index.html`}`;
  const html = readFileSync(file, 'utf8');
  const title = html.match(/<title[^>]*>([^<]+)<\/title>/)?.[1] ?? '';
  const canonical = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/)?.[1] ?? '';
  const description = html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/)?.[1] ?? '';
  const ogUrl = html.match(/<meta[^>]*property="og:url"[^>]*content="([^"]+)"/)?.[1] ?? '';
  const h1Count = [...html.matchAll(/<h1\b/g)].length;
  const expectedCanonical = `${SITE_URL}${route}`;
  if (!title || titles.has(title)) throw new Error(`Missing or duplicate title at ${route}: ${title}`);
  if (!canonical || canonicals.has(canonical)) throw new Error(`Missing or duplicate canonical at ${route}: ${canonical}`);
  if (canonical !== expectedCanonical) throw new Error(`Wrong canonical at ${route}: ${canonical}`);
  if (!description || !ogUrl || h1Count !== 1) throw new Error(`SEO check failed at ${route}; description=${!!description}, og:url=${!!ogUrl}, h1=${h1Count}`);
  if (!html.includes(`<meta name="google-site-verification" content="${verification}"`)) throw new Error(`Missing verification tag at ${route}`);
  if (!html.includes(`property="og:title"`) || !html.includes(`property="og:description"`) || !html.includes(`property="og:image"`) || !html.includes(`name="twitter:card"`) || !html.includes(`name="twitter:title"`) || !html.includes(`name="twitter:description"`) || !html.includes(`name="twitter:image"`)) throw new Error(`Missing social tags at ${route}`);
  titles.add(title); canonicals.add(canonical);
  rows.push({ route, title, canonical, description: description.slice(0, 60), ogUrl, h1Count });
}
console.table(rows);
console.log(`SEO prerender verification passed for ${rows.length} routes.`);
