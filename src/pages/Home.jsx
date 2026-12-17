import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Navigation,
  Smartphone,
  LayoutGrid,
  BookOpen,
  ShieldCheck,
  ArrowRight,
  Search,
  ListFilter,
  GraduationCap,
  ChevronDown,
  CheckCircle2,
  Gift,
  Percent,
  RotateCw,
  AlertTriangle,
  Wifi,
  Lock,
  Battery,
} from 'lucide-react';
import Hero from '../components/Hero';
import CategoryCard from '../components/CategoryCard';
import GuideCard from '../components/GuideCard';
import Button from '../components/Button';
import usePageMeta from '../hooks/usePageMeta';
import { categories } from '../data/games';
import { guides } from '../data/guides';
import { faqs } from '../data/faqs';

const STEPS = [
  {
    icon: Search,
    title: 'Search or browse',
    text: 'Use the search icon or open the Games page to see every gaming category in one place.',
  },
  {
    icon: ListFilter,
    title: 'Filter by category',
    text: 'Narrow results to Slot, Mini, Card, Fishing, Arcade, Adventure, Puzzle or Hot games with one tap.',
  },
  {
    icon: GraduationCap,
    title: 'Learn the basics',
    text: 'Read a short guide to understand how a game type works before you decide if it suits you.',
  },
  {
    icon: ShieldCheck,
    title: 'Play responsibly',
    text: 'Set time and spending limits first, take breaks and keep gaming a fun part of a balanced life.',
  },
];

const SPOTLIGHT_IDS = ['slot', 'mini', 'card', 'fishing'];

const BONUS_POINTS = [
  {
    icon: Gift,
    title: 'Welcome and deposit bonuses',
    text: 'Many gaming platforms offer new players a welcome bonus, often linked to a first deposit. The amount, percentage and rules are set by each platform and can change at any time.',
  },
  {
    icon: RotateCw,
    title: 'Free spins and cashback',
    text: 'Free spins on selected slot games and cashback on losses over a period are other common promotions. Check which games they apply to and when they expire.',
  },
  {
    icon: Percent,
    title: 'Wagering requirements',
    text: 'Most bonuses must be played through a set number of times before winnings can be withdrawn. A high wagering requirement makes a bonus much harder to use.',
  },
  {
    icon: AlertTriangle,
    title: 'Beware of fake bonus offers',
    text: 'Messages promising huge free bonuses, guaranteed wins or asking for your password, one-time code or a “release fee” are scams. Real bonuses never need your login codes.',
  },
];

const NEW_PLAYER_TIPS = [
  { title: 'Start with simple games', text: 'Mini games and classic slots have easy rules, so they are a relaxed way to begin.' },
  { title: 'Read the rules first', text: 'Every game has an information screen. A minute of reading avoids confusion later.' },
  { title: 'Set a budget and time limit', text: 'Decide both before you start and stop as soon as you reach either one.' },
  { title: 'Never chase losses', text: 'Trying to win back money usually leads to spending more than planned.' },
  { title: 'Check bonus terms carefully', text: 'Look at wagering, expiry dates and game restrictions before accepting any offer.' },
  { title: 'Use official sources only', text: 'Avoid APK files and links from chat groups or unknown social media pages.' },
];

const MOBILE_POINTS = [
  { icon: Smartphone, text: 'Works in any modern mobile browser, with no download needed' },
  { icon: Wifi, text: 'Lightweight pages load quickly even on mobile data' },
  { icon: Battery, text: 'Simple graphics are easy on your battery' },
  { icon: Lock, text: 'Use trusted networks when entering personal details' },
];

const HIGHLIGHTS = [
  'Eight clearly organised gaming categories',
  `${guides.length} free, beginner-friendly guides`,
  'Fast pages that work on any phone or computer',
  'Honest information with demo content clearly labelled',
];

const FEATURES = [
  {
    icon: Navigation,
    title: 'Easy Navigation',
    text: 'A clean layout and clear menus help you find categories, guides and answers in seconds.',
  },
  {
    icon: Smartphone,
    title: 'Mobile-Friendly Design',
    text: 'Every page adapts smoothly to phones, tablets and desktops, with no app download needed.',
  },
  {
    icon: LayoutGrid,
    title: 'Multiple Game Categories',
    text: 'Browse slot games, mini games, card games, fishing games and more in one organised place.',
  },
  {
    icon: BookOpen,
    title: 'Helpful Gaming Guides',
    text: 'Short, practical Y999 game guides explain how game types work and how to play responsibly.',
  },
];

export default function Home() {
  usePageMeta({
    title: 'Y999 Game – Play, Explore, Enjoy | Online Gaming Guide',
    description:
      'Welcome to Y999 Game. Explore Y999 slot games, mini games, card games and fishing game categories, read helpful guides and learn to play responsibly.',
    path: '/',
  });

  const popular = categories.filter((c) => c.featured);
  const spotlight = SPOTLIGHT_IDS.map((id) => categories.find((c) => c.id === id));

  return (
    <>
      <Hero />

      <section className="section section--alt" aria-labelledby="intro-title">
        <div className="container intro-grid">
          <div className="prose">
            <span className="eyebrow">Introduction</span>
            <h2 id="intro-title" className="section__title">
              Your simple guide to Y999 Game
            </h2>
            <p>
              Y999 Game is built for players who want clear, honest information about online gaming without the
              clutter. Instead of flashing banners and confusing menus, you get a clean layout, simple navigation
              and short articles that explain how different game types work.
            </p>
            <p>
              Browse popular categories such as Y999 slot games, Y999 mini games, card games and fishing games, then
              read practical guides on getting started, mobile gaming and account security. Every page is designed
              to load quickly and look great on phones, tablets and desktops.
            </p>
            <p>
              Most importantly, we believe gaming should always be entertainment. That is why responsible gaming
              tips are part of every section of the site, not hidden away at the bottom.
            </p>
          </div>
          <ul className="check-list" aria-label="What you get">
            {HIGHLIGHTS.map((h) => (
              <li key={h}>
                <CheckCircle2 size={20} aria-hidden="true" /> {h}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="popular-title">
        <div className="container">
          <div className="section__head">
            <div>
              <span className="eyebrow">Categories</span>
              <h2 id="popular-title" className="section__title">
                Popular Games
              </h2>
              <p className="section__subtitle">Start with the categories Y999 gaming fans explore most.</p>
            </div>
            <Button to="/games" variant="ghost">
              View all <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>
          <div className="grid grid--5">
            {popular.map((cat, i) => (
              <CategoryCard key={cat.id} category={cat} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="spot-title">
        <div className="container">
          <div className="section__head">
            <div>
              <span className="eyebrow">Spotlight</span>
              <h2 id="spot-title" className="section__title">
                Y999 game categories in detail
              </h2>
              <p className="section__subtitle">
                A closer look at the four categories new players ask about most: what they are and who they suit.
              </p>
            </div>
          </div>
          <div className="spotlight">
            {spotlight.map((c) => (
              <article key={c.id} className="card spotlight__item">
                <span className="icon-tile" aria-hidden="true">
                  <c.icon size={24} />
                </span>
                <div>
                  <h3 className="card__title">Y999 {c.name}</h3>
                  <p className="card__text">{c.longDescription}</p>
                  <Link to={`/games?category=${c.id}`} className="text-link">
                    Browse {c.name} <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="why-title">
        <div className="container">
          <div className="section__head section__head--center">
            <div>
              <span className="eyebrow">Why us</span>
              <h2 id="why-title" className="section__title">
                Why Choose Y999?
              </h2>
              <p className="section__subtitle">A simple online gaming platform guide built around clarity and speed.</p>
            </div>
          </div>
          <div className="grid grid--4">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <article key={title} className="card feature-card">
                <span className="icon-tile" aria-hidden="true">
                  <Icon size={24} />
                </span>
                <h3 className="card__title">{title}</h3>
                <p className="card__text">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="how-title">
        <div className="container">
          <div className="section__head section__head--center">
            <div>
              <span className="eyebrow">How it works</span>
              <h2 id="how-title" className="section__title">
                Explore Y999 in four easy steps
              </h2>
              <p className="section__subtitle">From your first visit to finding the right game category in minutes.</p>
            </div>
          </div>
          <ol className="steps">
            {STEPS.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="card step">
                <span className="step__num" aria-hidden="true">
                  {i + 1}
                </span>
                <span className="icon-tile" aria-hidden="true">
                  <Icon size={24} />
                </span>
                <h3 className="card__title">{title}</h3>
                <p className="card__text">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="bonus-title">
        <div className="container">
          <div className="section__head">
            <div>
              <span className="eyebrow">
                <Gift size={14} aria-hidden="true" /> Bonuses & promotions
              </span>
              <h2 id="bonus-title" className="section__title">
                How gaming bonuses work
              </h2>
              <p className="section__subtitle">
                Bonuses can look exciting, but the details matter. Here is what to understand before accepting any
                offer on any gaming platform.
              </p>
            </div>
            <Button to="/guide/understanding-game-bonuses" variant="ghost">
              Full bonus guide <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>
          <div className="grid grid--4">
            {BONUS_POINTS.map(({ icon: Icon, title, text }) => (
              <article key={title} className="card feature-card">
                <span className="icon-tile" aria-hidden="true">
                  <Icon size={24} />
                </span>
                <h3 className="card__title">{title}</h3>
                <p className="card__text">{text}</p>
              </article>
            ))}
          </div>
          <div className="notice notice--spaced">
            <AlertTriangle size={18} aria-hidden="true" />
            <p>
              <strong>Why no bonus amounts?</strong> We only publish information we can verify. Specific Y999 bonus
              amounts and terms are not listed here. Always check current offers and their full terms on the official
              platform.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="tips-title">
        <div className="container">
          <div className="section__head section__head--center">
            <div>
              <span className="eyebrow">For beginners</span>
              <h2 id="tips-title" className="section__title">
                Six tips for new players
              </h2>
              <p className="section__subtitle">Simple habits that make your first Y999 online game sessions safer and more fun.</p>
            </div>
          </div>
          <ol className="tips-list">
            {NEW_PLAYER_TIPS.map((t, i) => (
              <li key={t.title} className="card tip">
                <span className="tip__num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="card__title">{t.title}</h3>
                  <p className="card__text">{t.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="mobile-title">
        <div className="container two-col">
          <div className="prose">
            <span className="eyebrow">Mobile</span>
            <h2 id="mobile-title" className="section__title">
              Explore Y999 Game on your phone
            </h2>
            <p>
              Most visitors browse on a phone, so every page of Y999 Game is designed mobile-first. Menus collapse into
              a simple hamburger button, game cards stay easy to tap and text is sized for comfortable reading on
              small screens.
            </p>
            <p>
              There is nothing to install: just open the website in your browser. For your safety, never download
              gaming apps or APK files from unknown links.
            </p>
            <ul className="mini-list">
              {MOBILE_POINTS.map(({ icon: Icon, text }) => (
                <li key={text}>
                  <Icon size={16} aria-hidden="true" /> {text}
                </li>
              ))}
            </ul>
          </div>
          <div className="card safe-box">
            <h3>
              <ShieldCheck size={22} aria-hidden="true" /> Is it safe to explore?
            </h3>
            <p className="card__text">
              This website is a guide only. It does not ask for passwords, payments or personal documents, and it never
              asks you to install anything.
            </p>
            <h4>Stay safe on any gaming platform</h4>
            <ul className="mini-list">
              <li>
                <CheckCircle2 size={15} aria-hidden="true" /> Check the website address before logging in
              </li>
              <li>
                <CheckCircle2 size={15} aria-hidden="true" /> Use a strong, unique password and two-step verification
              </li>
              <li>
                <CheckCircle2 size={15} aria-hidden="true" /> Never share one-time codes with anyone
              </li>
              <li>
                <CheckCircle2 size={15} aria-hidden="true" /> Ignore “guaranteed win” offers
              </li>
            </ul>
            <Button to="/guide/spotting-scams-and-fake-apps" variant="outline" size="sm">
              How to spot scams
            </Button>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="guides-title">
        <div className="container">
          <div className="section__head">
            <div>
              <span className="eyebrow">Learn</span>
              <h2 id="guides-title" className="section__title">
                Latest Gaming Guides
              </h2>
              <p className="section__subtitle">Quick reads to help you get more from your Y999 online game experience.</p>
            </div>
            <Button to="/guide" variant="ghost">
              All guides <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>
          <div className="grid grid--3">
            {guides.slice(0, 6).map((g, i) => (
              <GuideCard key={g.slug} guide={g} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-preview-title">
        <div className="container faq-preview">
          <div>
            <span className="eyebrow">FAQ</span>
            <h2 id="faq-preview-title" className="section__title">
              Common questions
            </h2>
            <p className="section__subtitle">
              Quick answers about Y999 Game, the categories we cover and how this website works.
            </p>
            <Button to="/faq" variant="outline">
              View all FAQs
            </Button>
          </div>
          <MiniAccordion items={faqs.slice(0, 4)} />
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="rg-title">
        <div className="container">
          <div className="rg-banner">
            <span className="rg-banner__icon" aria-hidden="true">
              <ShieldCheck size={36} />
            </span>
            <div className="rg-banner__text">
              <h2 id="rg-title">Play Responsibly</h2>
              <p>Gaming should always be fun. Set limits, take breaks and keep your personal information safe.</p>
            </div>
            <Button to="/safety">Responsible Gaming</Button>
          </div>
        </div>
      </section>
    </>
  );
}

function MiniAccordion({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="accordion">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.question} className={`accordion__item ${isOpen ? 'is-open' : ''}`}>
            <h3 className="accordion__heading">
              <button
                id={`home-faq-${i}`}
                type="button"
                className="accordion__trigger"
                aria-expanded={isOpen}
                aria-controls={`home-faq-panel-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{item.question}</span>
                <ChevronDown size={20} aria-hidden="true" className="accordion__chevron" />
              </button>
            </h3>
            <div
              id={`home-faq-panel-${i}`}
              role="region"
              aria-labelledby={`home-faq-${i}`}
              className="accordion__panel"
              hidden={!isOpen}
            >
              <p>{item.answer}</p>
            </div>
          </div>
        );
      })}
      <p className="faq-preview__more">
        More questions? <Link to="/faq">See the full FAQ</Link> or <Link to="/contact">contact us</Link>.
      </p>
    </div>
  );
}
