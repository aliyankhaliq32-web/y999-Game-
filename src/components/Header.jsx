import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Search, Menu, X, LogIn, UserPlus, Info, Sun, Moon, Download } from 'lucide-react';
import Logo from './Logo';
import Button from './Button';
import Modal from './Modal';
import { NAV_LINKS, DOWNLOAD_URL } from '../data/site';
import useTheme from '../hooks/useTheme';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [demoAction, setDemoAction] = useState(null); // 'Login' | 'Register' | null
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggle: toggleTheme } = useTheme();
  const nextTheme = theme === 'dark' ? 'light' : 'dark';
  const searchRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Close menus whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  const submitSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/games?q=${encodeURIComponent(q)}` : '/games');
    setQuery('');
  };

  const openDemo = (action) => {
    setMenuOpen(false);
    setDemoAction(action);
  };

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="container header__inner">
        <Logo />

        <nav className="nav" aria-label="Main navigation">
          <ul className="nav__list">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end={link.to === '/'} className="nav__link">
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__actions">
          <button
            type="button"
            className="icon-btn theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${nextTheme} mode`}
            title={`Switch to ${nextTheme} mode`}
          >
            {theme === 'dark' ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
          </button>
          <button
            type="button"
            className={`icon-btn ${searchOpen ? 'is-active' : ''}`}
            onClick={() => setSearchOpen((v) => !v)}
            aria-label={searchOpen ? 'Close search' : 'Search games'}
            aria-expanded={searchOpen}
            aria-controls="site-search"
          >
            {searchOpen ? <X size={20} /> : <Search size={20} />}
          </button>
          <DownloadLink className="icon-btn header__download-icon" label="Download the app">
            <Download size={20} aria-hidden="true" />
          </DownloadLink>
          <div className="header__auth">
            <DownloadLink className="btn btn--download btn--sm" label="Download the app">
              <Download size={16} aria-hidden="true" /> Download
            </DownloadLink>
            <Button variant="outline" size="sm" onClick={() => openDemo('Login')}>
              Login
            </Button>
            <Button size="sm" onClick={() => openDemo('Register')}>
              Register
            </Button>
          </div>
          <button
            type="button"
            className="icon-btn header__burger"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="header__search" id="site-search">
          <form className="container search-bar" role="search" onSubmit={submitSearch}>
            <Search size={18} aria-hidden="true" className="search-bar__icon" />
            <label htmlFor="header-search" className="sr-only">
              Search games
            </label>
            <input
              id="header-search"
              ref={searchRef}
              type="search"
              placeholder="Search Y999 games and categories…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <Button type="submit" size="sm">
              Search
            </Button>
          </form>
        </div>
      )}

      <div id="mobile-menu" className={`mobile-menu ${menuOpen ? 'is-open' : ''}`} hidden={!menuOpen}>
        <nav className="container" aria-label="Mobile navigation">
          <ul className="mobile-menu__list">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end={link.to === '/'} className="mobile-menu__link">
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <DownloadLink className="btn btn--download btn--md btn--block mobile-menu__download" label="Download the app">
            <Download size={18} aria-hidden="true" /> Download App
          </DownloadLink>
          <div className="mobile-menu__auth">
            <Button variant="outline" block onClick={() => openDemo('Login')}>
              <LogIn size={18} /> Login
            </Button>
            <Button block onClick={() => openDemo('Register')}>
              <UserPlus size={18} /> Register
            </Button>
          </div>
        </nav>
      </div>

      <Modal open={Boolean(demoAction)} title={`${demoAction ?? ''} (Demo)`} onClose={() => setDemoAction(null)}>
        <div className="notice">
          <Info size={20} aria-hidden="true" />
          <p>
            {demoAction} is a demo interface only. This website does not create accounts, collect passwords or
            handle any payments. Account features will only be enabled once a legitimate, secure backend service is
            connected.
          </p>
        </div>
        <p className="modal__links">
          Learn how to do this safely on any gaming platform:{' '}
          <Link
            to={demoAction === 'Register' ? '/guide/how-to-register-an-account' : '/guide/how-to-login-securely'}
            onClick={() => setDemoAction(null)}
          >
            {demoAction === 'Register' ? 'How to Register an Account Safely' : 'How to Log In Securely'}
          </Link>
        </p>
        <Button block onClick={() => setDemoAction(null)}>
          Got it
        </Button>
      </Modal>
    </header>
  );
}

/** Internal path → router link; external URL → new tab. */
function DownloadLink({ className, label, children }) {
  if (DOWNLOAD_URL.startsWith('/')) {
    return (
      <Link to={DOWNLOAD_URL} className={className} aria-label={label} title={label}>
        {children}
      </Link>
    );
  }
  return (
    <a href={DOWNLOAD_URL} className={className} aria-label={label} title={label} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
