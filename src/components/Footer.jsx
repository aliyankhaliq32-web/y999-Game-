import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import Logo from './Logo';

const COLUMNS = [
  {
    title: 'Company',
    links: [
      { to: '/about', label: 'About Us' },
      { to: '/contact', label: 'Contact Us' },
      { to: '/faq', label: 'FAQ' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { to: '/games', label: 'All Games' },
      { to: '/guide', label: 'Game Guide' },
      { to: '/safety', label: 'Responsible Gaming' },
    ],
  },
  {
    title: 'Popular Guides',
    links: [
      { to: '/guide/how-to-download-safely', label: 'App Download Guide' },
      { to: '/guide/how-to-register-an-account', label: 'How to Register' },
      { to: '/guide/how-to-login-securely', label: 'How to Log In' },
      { to: '/guide/how-to-deposit-safely', label: 'How to Deposit Safely' },
      { to: '/guide/understanding-game-bonuses', label: 'Bonuses Explained' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { to: '/privacy', label: 'Privacy Policy' },
      { to: '/terms', label: 'Terms & Conditions' },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo size="lg" />
          <p>
            Y999 Game is a simple, mobile-friendly guide to online gaming categories, helpful game guides and
            responsible gaming tips.
          </p>
          <p className="footer__note">
            <ShieldCheck size={16} aria-hidden="true" /> 18+ only. Play for entertainment and within your limits.
          </p>
        </div>
        {COLUMNS.map((col) => (
          <nav key={col.title} className="footer__col" aria-label={col.title}>
            <h2 className="footer__title">{col.title}</h2>
            <ul>
              {col.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="container footer__bottom">
        <p>© {year} Y999 Game. All rights reserved.</p>
        <p>Game titles shown on this site are demo entries for illustration only.</p>
      </div>
    </footer>
  );
}
