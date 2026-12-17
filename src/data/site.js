// Replace SITE_URL with the real production domain before deploying.
// Also update public/sitemap.xml and public/robots.txt to the same domain.
export const SITE = {
  name: 'Y999 Game',
  url: 'https://www.your-domain.com',
  ogImage: '/og-image.jpg',
  description:
    'Y999 Game is a clean, mobile-friendly guide to online gaming categories, Y999 game guides and responsible gaming tips.',
};

// Where the header Download button points. Replace with the official
// download page URL (https://...) once it is confirmed.
export const DOWNLOAD_URL = '/guide/how-to-download-safely';

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/games', label: 'Games' },
  { to: '/guide', label: 'Guide' },
  { to: '/safety', label: 'Safety' },
  { to: '/faq', label: 'FAQ' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];
