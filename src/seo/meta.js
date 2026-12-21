import { SITE } from '../data/site';

const abs = (path) => `${SITE.url}${path}`;

/**
 * Turns a page's SEO settings into head tags. Used in the browser (usePageMeta)
 * and at build time (scripts/prerender.mjs), so both always match.
 */
export function buildHead({ title, description, path = '/', type = 'website', image, breadcrumbs, schema = [], noindex = false }) {
  const url = abs(path);
  const imageUrl = image ? abs(image) : abs(SITE.ogImage);
  const graph = [...schema];
  if (breadcrumbs?.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [{ name: 'Home', path: '/' }, ...breadcrumbs].map((b, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: b.name,
        item: abs(b.path),
      })),
    });
  }
  return {
    title,
    canonical: noindex ? null : url,
    metas: [
      ['name', 'description', description],
      ['name', 'robots', noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'],
      ['property', 'og:type', type],
      ['property', 'og:site_name', SITE.name],
      ['property', 'og:title', title],
      ['property', 'og:description', description],
      ['property', 'og:url', url],
      ['property', 'og:image', imageUrl],
      ['name', 'twitter:card', 'summary_large_image'],
      ['name', 'twitter:title', title],
      ['name', 'twitter:description', description],
      ['name', 'twitter:image', imageUrl],
    ],
    jsonLd: graph.length ? JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c') : null,
  };
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export function headToHtml(head) {
  return [
    `<title>${esc(head.title)}</title>`,
    ...head.metas.map(([attr, key, content]) => `<meta ${attr}="${key}" content="${esc(content)}" />`),
    head.canonical && `<link rel="canonical" href="${esc(head.canonical)}" />`,
    head.jsonLd && `<script type="application/ld+json" id="page-schema">${head.jsonLd}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ');
}

/** Filled while a page renders at build time, then read by entry-server.jsx. */
export const serverHead = { current: null };
