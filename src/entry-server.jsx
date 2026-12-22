import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';
import { guides } from './data/guides';
import { SITE } from './data/site';
import { headToHtml, serverHead } from './seo/meta';

export const siteUrl = SITE.url;

/** Every page that should be indexed. The sitemap is generated from this list. */
export const routes = [
  '/',
  '/games',
  '/y999-login-register',
  '/guide',
  ...guides.map((g) => `/guide/${g.slug}`),
  '/safety',
  '/faq',
  '/about',
  '/contact',
  '/privacy',
  '/terms',
];

export function render(url) {
  serverHead.current = null;
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </StaticRouter>
    </StrictMode>
  );
  return { html, head: headToHtml(serverHead.current) };
}
