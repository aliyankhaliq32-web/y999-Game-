// Replace SITE_URL with the real production domain before deploying.
// Also update public/sitemap.xml and public/robots.txt to the same domain.
export const SITE = {
  name: 'Y999 Game',
  url: 'https://www.your-domain.com',
  ogImage: '/og-image.svg',
  description:
    'Y999 Game is a clean, mobile-friendly guide to online gaming categories, Y999 game guides and responsible gaming tips.',
};

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/games', label: 'Games' },
  { to: '/guide', label: 'Guide' },
  { to: '/safety', label: 'Safety' },
  { to: '/faq', label: 'FAQ' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];
