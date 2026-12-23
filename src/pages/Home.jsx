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
  Joystick,
  Compass,
  Puzzle,
  Layers,
  Tag,
  Gauge,
  RefreshCw,
  ListChecks,
  ShieldAlert,
  Sparkles,
  CalendarDays,
  LogIn,
  UserPlus,
  Download,
} from 'lucide-react';
import Hero from '../components/Hero';
import AuthorBox from '../components/AuthorBox';
import DownloadLink from '../components/DownloadLink';
import { LOGIN_URL, REGISTER_URL } from '../data/site';
import ScrollTopFab from '../components/ScrollTopFab';
import CategoryCard from '../components/CategoryCard';
import GuideCard from '../components/GuideCard';
import Button from '../components/Button';
import usePageMeta from '../hooks/usePageMeta';
import { categories } from '../data/games';
import { guides } from '../data/guides';
import { faqs } from '../data/faqs';
import { img } from '../data/images';
import { SITE } from '../data/site';
import { autoLink } from '../seo/autoLink';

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

const APP_SHOTS = [
  {
    name: 'app-home',
    title: 'Home screen',
    text: 'Login and Register at the top, a featured banner, and quick links to Hot, Mini Games, Slot, Cards and Fishing.',
    alt: 'Y999 app home screen with banner and game category shortcuts',
  },
  {
    name: 'app-slots',
    title: 'Slot lobby',
    text: 'Slot games grouped by provider, with arrows and an All button to browse each section.',
    alt: 'Y999 app slot lobby showing slot game providers',
  },
  {
    name: 'app-register',
    title: 'Register screen',
    text: 'Sign up with a +92 phone number or email, a password or one-time code, and an 18+ agreement.',
    alt: 'Y999 app register screen with phone number and password fields',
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

const DIFFERENT = [
  {
    icon: Layers,
    title: 'One page per purpose',
    text: 'Games, guides, safety and help each live on their own clear page. You never have to dig through pop-ups or crowded menus to find a simple answer.',
  },
  {
    icon: Tag,
    title: 'Clear labels, no surprises',
    text: 'Example content is always marked as a demo, and we never present guesses as facts. What you read on Y999 Game is written to inform, not to pressure you.',
  },
  {
    icon: Gauge,
    title: 'Built to load fast',
    text: 'Illustrations are drawn in lightweight code instead of heavy images, so pages open quickly even on a slow mobile connection or an older phone.',
  },
  {
    icon: RefreshCw,
    title: 'Guides that keep growing',
    text: 'The Y999 game guide library is reviewed and expanded over time, covering new topics as players ask new questions about online gaming.',
  },
];

const GAME_TYPES = [
  {
    id: 'arcade',
    icon: Joystick,
    title: 'Arcade games',
    text: 'Arcade games carry the spirit of the coin-operated machines found in game halls decades ago. The goal is usually simple: survive longer, react faster or beat a high score. Because the controls are easy but the timing is demanding, arcade titles are great for players who like to improve with practice and enjoy a short burst of focused action.',
  },
  {
    id: 'adventure',
    icon: Compass,
    title: 'Adventure games',
    text: 'Adventure games are about the journey. You move through maps, uncover new areas and complete quests that unlock the next chapter. Progress is often saved between visits, so these games reward patience rather than speed. They suit relaxed evenings when you want a story to follow rather than a quick round.',
  },
  {
    id: 'puzzle',
    icon: Puzzle,
    title: 'Puzzle games',
    text: 'Puzzle games test logic, memory and pattern spotting. Typical challenges include sliding tiles, fitting shapes, matching colours or solving number grids. There is rarely any time pressure, which makes puzzles one of the calmest categories on any online gaming platform and a good choice for beginners of every age group.',
  },
];

const GLOSSARY = [
  { term: 'RTP', def: 'Return to Player: a long-term theoretical percentage that describes how a game is designed over millions of plays, never a single session.' },
  { term: 'Volatility', def: 'How results are spread out. Low means frequent small outcomes; high means rare but larger ones.' },
  { term: 'Payline', def: 'A path across the reels of a slot game. Matching symbols on an active line decide the result.' },
  { term: 'Wild', def: 'A symbol that can stand in for other symbols to help complete a line.' },
  { term: 'Scatter', def: 'A symbol that usually counts wherever it lands and may start a special feature.' },
  { term: 'RNG', def: 'Random Number Generator: the software that makes every digital result independent and unpredictable.' },
];

const RG_CHECKLIST = [
  'I know exactly how long I plan to play today',
  'The money I use is spare money, not for bills or savings',
  'I will walk away at my limit, win or lose',
  'I am not playing to escape stress or a bad mood',
  'Gaming is not replacing sleep, meals or time with people',
  'I would be comfortable telling family how much I play',
];

const SCAM_TIPS = [
  {
    title: '“Secret winning tricks” for sale',
    text: 'Results in games of chance are random. Anyone selling patterns, hacks or prediction tools is selling a lie.',
  },
  {
    title: 'Look-alike website addresses',
    text: 'Scammers copy designs and use addresses with one extra letter or symbol. Check the address bar every time you log in.',
  },
  {
    title: 'Agents asking for codes',
    text: 'No genuine support team needs your one-time code or password. Anyone who asks for it wants your account.',
  },
  {
    title: 'Pay first to “unlock” winnings',
    text: 'Requests for a release fee, tax or unlock payment before you can withdraw are a well-known fraud pattern.',
  },
];

const UPDATES = [
  {
    date: 'December 2026',
    title: 'Guide library grows to 13 articles',
    text: 'New beginner guides cover card games, fishing games, mini games, account security, scam awareness, gaming bonuses and a full glossary of gaming terms.',
  },
  {
    date: 'December 2026',
    title: 'Eight game categories, explained',
    text: 'Every category on the Games page now includes a detailed explanation and a “good for” list, so you can quickly see which style suits you best.',
  },
  {
    date: 'December 2026',
    title: 'Smoother mobile experience',
    text: 'Swipeable category filters, compact two-column game cards and larger tap areas make browsing Y999 Game on a phone faster and easier.',
  },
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

const QUICK_LINKS = [
  {
    icon: Download,
    title: 'Y999 Download',
    text: 'Follow six quick checks before a Y999 app download, from the web address to the permissions the app asks for.',
    to: '/guide/how-to-download-safely',
    link: 'Y999 download guide',
  },
  {
    icon: Smartphone,
    title: 'Y999 APK for Android',
    text: 'Installing a Y999 APK on Android? Learn how fake files spread, which warning signs to look for and what to do if something feels wrong.',
    to: '/guide/spotting-scams-and-fake-apps',
    link: 'Spot fake APK files',
  },
  {
    icon: LogIn,
    title: 'Y999 Login',
    text: 'See how to log in to Y999 securely, what to do about a forgotten password and how to keep your codes private.',
    to: '/y999-login-register',
    link: 'Y999 login guide',
  },
  {
    icon: UserPlus,
    title: 'Y999 Register',
    text: 'Create a Y999 account step by step, with screenshots of the sign-up screen and tips for a strong password.',
    to: '/y999-login-register',
    link: 'Y999 register guide',
  },
  {
    icon: Gift,
    title: 'Y999 Bonus',
    text: 'Look at the offers shown in the Y999 app and understand wagering rules before you accept any bonus.',
    to: '/guide/understanding-game-bonuses',
    link: 'Y999 bonus guide',
  },
  {
    icon: Joystick,
    title: 'Y999 Games',
    text: 'Compare slot, card, fishing, mini and arcade games, and find out which type suits the way you like to play.',
    to: '/games',
    link: 'Browse Y999 games',
  },
];

// Each keyword links to the page that answers it.
const KEYWORDS = [
  { label: 'Y999', to: '/about' },
  { label: 'Y9999', to: '/faq' },
  { label: 'Y 999', to: '/faq' },
  { label: 'Y999 download', to: '/guide/how-to-download-safely' },
  { label: 'Y999 Game', to: '/about' },
  { label: 'Y999 app', to: '/guide/mobile-gaming-guide' },
  { label: 'Y999 APK', to: '/guide/how-to-download-safely' },
  { label: 'Y999 login', to: '/y999-login-register' },
  { label: 'Y999 register', to: '/y999-login-register' },
  { label: 'Y999 sign up', to: '/guide/how-to-register-an-account' },
  { label: 'Y999 forgot password', to: '/guide/how-to-login-securely' },
  { label: 'Y999 bonus', to: '/guide/understanding-game-bonuses' },
  { label: 'Y999 deposit', to: '/guide/how-to-deposit-safely' },
  { label: 'Y999 JazzCash deposit', to: '/guide/y999-jazzcash-easypaisa-deposit' },
  { label: 'Y999 Easypaisa deposit', to: '/guide/y999-jazzcash-easypaisa-deposit' },
  { label: 'Y999 games', to: '/games' },
  { label: 'Y999 slot games', to: '/guide/understanding-slot-games' },
  { label: 'Y999 card games', to: '/guide/card-games-explained' },
  { label: 'Y999 fishing games', to: '/guide/fishing-games-explained' },
  { label: 'Y999 mini games', to: '/guide/mini-games-quick-guide' },
  { label: 'Y999 account security', to: '/guide/account-security-basics' },
  { label: 'Y999 guide', to: '/guide' },
];

export default function Home() {
  usePageMeta({
    title: 'Y999 Game – App Download, Login & Registration Guide',
    description:
      'Y999 Game guide for Pakistan: learn to download the app safely, register, log in and deposit, explore slot, card and fishing games, and play responsibly.',
    path: '/',
    schema: [
      {
        '@type': 'WebSite',
        name: SITE.name,
        url: `${SITE.url}/`,
        description: SITE.description,
        inLanguage: 'en',
      },
    ],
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
              Browse popular categories such as Y999{' '}
              <Link to="/guide/understanding-slot-games" className="inline-link">slot games</Link>, Y999{' '}
              <Link to="/guide/mini-games-quick-guide" className="inline-link">mini games</Link>,{' '}
              <Link to="/guide/card-games-explained" className="inline-link">card games</Link> and{' '}
              <Link to="/guide/fishing-games-explained" className="inline-link">fishing games</Link>, then read practical
              guides on <Link to="/guide/how-to-get-started" className="inline-link">getting started</Link>,{' '}
              <Link to="/guide/mobile-gaming-guide" className="inline-link">mobile gaming</Link> and{' '}
              <Link to="/guide/account-security-basics" className="inline-link">account security</Link>. Every page is designed
              to load quickly and look great on phones, tablets and desktops.
            </p>
            <p>
              New players in Pakistan can start with our step-by-step guides to the{' '}
              <Link to="/guide/how-to-download-safely" className="inline-link">Y999 app download</Link>, how to{' '}
              <Link to="/guide/how-to-register-an-account" className="inline-link">register a Y999 account</Link>, a secure{' '}
              <Link to="/guide/how-to-login-securely" className="inline-link">Y999 login</Link> and{' '}
              <Link to="/guide/how-to-deposit-safely" className="inline-link">safe deposits</Link>. Check the age rules and
              local laws where you live before you play.
            </p>
            <p>
              Most importantly, we believe gaming should always be entertainment. That is why{' '}
              <Link to="/safety" className="inline-link">responsible gaming</Link> tips are part of every section of the site, not hidden away at the bottom.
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

      <section className="section" aria-labelledby="quick-title">
        <div className="container">
          <div className="section__head">
            <div>
              <span className="eyebrow">Quick links</span>
              <h2 id="quick-title" className="section__title">
                Y999 download, login and register
              </h2>
              <p className="section__subtitle">The main Y999 topics in one place, with a simple guide to each for players in Pakistan.</p>
            </div>
          </div>
          <div className="grid grid--3">
            {QUICK_LINKS.map(({ icon: Icon, title, text, to, link }) => (
              <article key={title} className="card feature-card">
                <span className="icon-tile" aria-hidden="true">
                  <Icon size={24} />
                </span>
                <h3 className="card__title">{title}</h3>
                <p className="card__text">{text}</p>
                <Link to={to} className="text-link quick-link">
                  {link} <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
          <p className="quick-hub">
            Want both in one place? Read the full{' '}
            <Link to="/y999-login-register" className="inline-link">Y999 login and registration guide</Link>, with Login and
            Register buttons.
          </p>
          <p className="spelling-note">
            <strong>Y999, Y 999 or Y9999?</strong> People type the name in different ways, such as “Y 999”, “Y9999” or
            “Y999 Game”. This website is about Y999. Apps and sites with a similar name may be run by someone else, so check
            the spelling and web address before you download, register or log in.
          </p>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="popular-title">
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

      <section className="section" aria-labelledby="app-title">
        <div className="container">
          <div className="app-showcase">
            <div className="section__head">
              <div>
                <span className="eyebrow">
                  <Smartphone size={14} aria-hidden="true" /> Real screenshots
                </span>
                <h2 id="app-title" className="section__title">
                  Inside the Y999 app
                </h2>
                <p className="section__subtitle">
                  A first look at the Y999 app, so you know what to expect before you sign up. Screenshots taken in
                  December 2026; the app may look different after updates.
                </p>
              </div>
              <Button to="/guide/how-to-register-an-account" variant="ghost">
                How to register <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </div>
            <div className="app-showcase__grid">
              {APP_SHOTS.map((s) => (
                <figure key={s.name} className="app-showcase__item">
                  <div className="phone-frame">
                    <img src={img(s.name)} alt={s.alt} loading="lazy" decoding="async" />
                  </div>
                  <figcaption>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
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

      <section className="section" aria-labelledby="types-title">
        <div className="container">
          <div className="section__head">
            <div>
              <span className="eyebrow">More categories</span>
              <h2 id="types-title" className="section__title">
                Popular game types explained
              </h2>
              <p className="section__subtitle">
                Beyond slots and cards, Y999 Game also covers three categories that reward skill, curiosity and patience.
              </p>
            </div>
          </div>
          <div className="grid grid--3">
            {GAME_TYPES.map(({ id, icon: Icon, title, text }) => (
              <article key={id} className="card feature-card type-card">
                <span className="icon-tile" aria-hidden="true">
                  <Icon size={24} />
                </span>
                <h3 className="card__title">{title}</h3>
                <p className="card__text">{text}</p>
                <Link to={`/games?category=${id}`} className="text-link">
                  Browse {title.toLowerCase()} <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="why-title">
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

      <section className="section" aria-labelledby="diff-title">
        <div className="container">
          <div className="section__head section__head--center">
            <div>
              <span className="eyebrow">Our approach</span>
              <h2 id="diff-title" className="section__title">
                What makes Y999 Game different
              </h2>
              <p className="section__subtitle">
                Plenty of gaming sites shout for attention. We chose a quieter route: clear pages, honest labels and
                content that respects your time.
              </p>
            </div>
          </div>
          <div className="grid grid--4">
            {DIFFERENT.map(({ icon: Icon, title, text }) => (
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

      <section className="section section--tight" aria-labelledby="account-banner-title">
        <div className="container">
          <div className="account-banner">
            <span className="account-banner__icon" aria-hidden="true">
              <UserPlus size={32} />
            </span>
            <div className="account-banner__text">
              <span className="eyebrow">New guide</span>
              <h2 id="account-banner-title">Y999 Login and Registration Guide</h2>
              <p>
                Create your Y999 account and log in safely, with steps from real app screenshots and fixes for OTP and
                password problems.
              </p>
              <Link to="/y999-login-register" className="text-link">
                Read the full guide <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div className="account-banner__actions">
              <DownloadLink href={LOGIN_URL} className="btn btn--outline btn--md" label="Login to Y999">
                <LogIn size={18} aria-hidden="true" /> Y999 Login
              </DownloadLink>
              <DownloadLink href={REGISTER_URL} className="btn btn--primary btn--md" label="Register a Y999 account">
                <UserPlus size={18} aria-hidden="true" /> Y999 Register
              </DownloadLink>
            </div>
          </div>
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
              <strong>Current Y999 offers:</strong> the offers shown inside the Y999 app, such as the Rs600 invite bonus
              and the Rs100–999 app download bonus, are listed with screenshots in our{' '}
              <Link to="/guide/understanding-game-bonuses">bonus guide</Link>. Always read the full terms in the app
              before accepting any offer.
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

      <section className="section" aria-labelledby="glossary-title">
        <div className="container">
          <div className="section__head">
            <div>
              <span className="eyebrow">Learn the language</span>
              <h2 id="glossary-title" className="section__title">
                Gaming glossary for beginners
              </h2>
              <p className="section__subtitle">
                Game information screens are full of short terms. These six come up most often in Y999 slot games and
                other online games.
              </p>
            </div>
            <Button to="/guide/gaming-terms-glossary" variant="ghost">
              Full glossary <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>
          <dl className="glossary">
            {GLOSSARY.map((g) => (
              <div key={g.term} className="card glossary__item">
                <dt>{g.term}</dt>
                <dd>{g.def}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section--alt" aria-label="Responsible gaming and scam safety">
        <div className="container split">
          <div className="card split__panel">
            <div className="split__head">
              <span className="icon-tile" aria-hidden="true">
                <ListChecks size={24} />
              </span>
              <h2 className="split__title">Responsible gaming checklist</h2>
            </div>
            <p className="card__text">
              Ask yourself these six questions before any session. If you cannot tick every box, today may be a good
              day to skip playing.
            </p>
            <ul className="mini-list">
              {RG_CHECKLIST.map((c) => (
                <li key={c}>
                  <CheckCircle2 size={16} aria-hidden="true" /> {c}
                </li>
              ))}
            </ul>
            <Button to="/safety" variant="outline" size="sm">
              More safety tips
            </Button>
          </div>
          <div className="card split__panel">
            <div className="split__head">
              <span className="icon-tile icon-tile--warn" aria-hidden="true">
                <ShieldAlert size={24} />
              </span>
              <h2 className="split__title">How to stay safe from gaming scams</h2>
            </div>
            <p className="card__text">
              Fraudsters target gaming fans because excitement makes people act fast. Watch for these four warning
              signs.
            </p>
            <div className="scam-list">
              {SCAM_TIPS.map((t) => (
                <div key={t.title} className="scam-list__item">
                  <AlertTriangle size={18} aria-hidden="true" />
                  <div>
                    <h3>{t.title}</h3>
                    <p>{t.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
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

      <section className="section" aria-labelledby="updates-title">
        <div className="container">
          <div className="section__head">
            <div>
              <span className="eyebrow">
                <Sparkles size={14} aria-hidden="true" /> What’s new
              </span>
              <h2 id="updates-title" className="section__title">
                Latest updates
              </h2>
              <p className="section__subtitle">Recent improvements to the Y999 Game website.</p>
            </div>
          </div>
          <div className="grid grid--3">
            {UPDATES.map((u) => (
              <article key={u.title} className="card feature-card update-card">
                <span className="update-card__date">
                  <CalendarDays size={14} aria-hidden="true" /> {u.date}
                </span>
                <h3 className="card__title">{u.title}</h3>
                <p className="card__text">{u.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="faq-preview-title">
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

      <section className="section section--tight" aria-labelledby="keywords-title">
        <div className="container">
          <h2 id="keywords-title" className="section__title">
            Y999 keywords and topics
          </h2>
          <p className="section__subtitle">Tap what you were searching for and go straight to the page that covers it.</p>
          <ul className="keyword-list">
            {KEYWORDS.map(({ label, to }) => (
              <li key={label}>
                <Link to={to}>
                  <Search size={15} aria-hidden="true" /> {label}
                </Link>
              </li>
            ))}
          </ul>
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

      <section className="section section--tight download-cta-section" aria-labelledby="dl-title">
        <div className="container">
          <div className="download-cta">
            <span className="download-cta__icon" aria-hidden="true">
              <Download size={34} />
            </span>
            <div className="download-cta__text">
              <h2 id="dl-title">Download the Y999 App</h2>
              <p>
                Get the app on your phone and play anytime. Download Now opens the Y999 site in a new tab. New to
                installing apps? Read our{' '}
                <Link to="/guide/how-to-download-safely" className="text-link">
                  safe download guide
                </Link>{' '}
                first.
              </p>
            </div>
            <DownloadLink className="btn btn--primary btn--lg download-cta__btn" label="Download the Y999 app">
              <Download size={20} aria-hidden="true" />
              Download Now
            </DownloadLink>
          </div>
        </div>
      </section>

      <AuthorBox />

      <ScrollTopFab />
    </>
  );
}

function MiniAccordion({ items }) {
  const [open, setOpen] = useState(0);
  const answers = autoLink(items.map((item) => item.answer), { self: '/' });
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
              <p>{answers[i]}</p>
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
