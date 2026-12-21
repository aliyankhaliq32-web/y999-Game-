// Runs after `vite build`: writes real HTML for every page, a 404 page and sitemap.xml,
// so search engines and social apps see each page's own content without running JavaScript.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const serverDir = resolve(root, 'dist-server');
const { render, routes, siteUrl } = await import(pathToFileURL(resolve(serverDir, 'entry-server.js')).href);

const template = await readFile(resolve(dist, 'index.html'), 'utf8');
const HEAD = /<!--seo-->[\s\S]*<!--\/seo-->/;
const ROOT = '<div id="root"></div>';
if (!HEAD.test(template) || !template.includes(ROOT)) throw new Error('index.html is missing the SEO or root markers');

async function writePage(url, file) {
  const { html, head } = render(url);
  const page = template.replace(HEAD, () => head).replace(ROOT, () => `<div id="root">${html}</div>`);
  const target = resolve(dist, file);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, page);
}

for (const url of routes) await writePage(url, url === '/' ? 'index.html' : `${url.slice(1)}.html`);
await writePage('/404', '404.html');

const urls = routes.map((r) => `  <url><loc>${siteUrl}${r}</loc></url>`).join('\n');
await writeFile(
  resolve(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);
await rm(serverDir, { recursive: true });
console.log(`Prerendered ${routes.length} pages + 404 + sitemap.xml`);
