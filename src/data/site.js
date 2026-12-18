// Replace SITE_URL with the real production domain before deploying.
// Also update public/sitemap.xml and public/robots.txt to the same domain.
export const SITE = {
  name: 'Y999 Game',
  url: 'https://www.your-domain.com',
  ogImage: '/og-image.jpg',
  description:
    'Y999 Game is a clean, mobile-friendly guide to online gaming categories, Y999 game guides and responsible gaming tips.',
};

// External Y999 site used by every Download, Login and Register button.
// Change it here once and all buttons follow.
export const Y999_URL = 'https://www.55y999.com/?dl=530kdv';
export const DOWNLOAD_URL = Y999_URL;
export const LOGIN_URL = Y999_URL;
export const REGISTER_URL = Y999_URL;

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/games', label: 'Games' },
  { to: '/guide', label: 'Guide' },
  { to: '/safety', label: 'Safety' },
  { to: '/faq', label: 'FAQ' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

/**
 * Author shown at the end of the homepage.
 * - photo: an image name in src/assets/images.
 * - socials: add real profile URLs; icons only appear for links that are filled in.
 */
export const AUTHOR = {
  name: 'Ahsan Khan',
  role: 'Gaming Content Writer',
  designation: 'Gaming Content Writer & Reviewer',
  bio: 'Ahsan Khan is a gaming content writer with experience in online game guides, app reviews, and gaming tutorials. He creates simple, accurate, and user-friendly content to help players understand gaming platforms and enjoy a better gaming experience.',
  photo: 'author-ahsan-khan',
  socials: {
    youtube: '',
    facebook: '',
    x: '',
    telegram: '',
  },
};
