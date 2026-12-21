import { useEffect } from 'react';
import { buildHead, serverHead } from '../seo/meta';

function upsert(selector, tag, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(tag);
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  return el;
}

/** Sets a page's title, description, canonical URL, social tags and structured data. */
export default function usePageMeta(options) {
  const head = buildHead(options);
  if (import.meta.env.SSR) serverHead.current ??= head;
  const key = JSON.stringify(head);

  useEffect(() => {
    const { title, canonical, metas, jsonLd } = JSON.parse(key);
    document.title = title;
    metas.forEach(([attr, name, content]) => upsert(`meta[${attr}="${name}"]`, 'meta', { [attr]: name, content }));
    if (canonical) upsert('link[rel="canonical"]', 'link', { rel: 'canonical', href: canonical });
    else document.head.querySelector('link[rel="canonical"]')?.remove();
    if (jsonLd) upsert('#page-schema', 'script', { type: 'application/ld+json', id: 'page-schema' }).textContent = jsonLd;
    else document.getElementById('page-schema')?.remove();
  }, [key]);
}
