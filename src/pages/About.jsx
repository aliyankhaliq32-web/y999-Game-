import { Target, LayoutGrid, MousePointerClick, Smartphone, CheckCircle2, Eye, Scale, ShieldCheck, Zap } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import { ArtImage } from '../components/Illustrations';
import usePageMeta from '../hooks/usePageMeta';
import { categories } from '../data/games';

const BLOCKS = [
  {
    icon: Target,
    title: 'Our Purpose',
    text: 'This website exists to make online gaming easier to understand. We explain how different game types work, organise them into clear categories and share practical advice so visitors can make informed, responsible choices.',
  },
  {
    icon: MousePointerClick,
    title: 'User Experience',
    text: 'We focus on simplicity: a clean dark interface, readable text, fast-loading pages and consistent navigation. Every page is designed so you can find what you need in just a few clicks.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Accessibility',
    text: 'Most people browse on their phones, so every page is built mobile-first. The layout adapts to any screen size and works in modern browsers without downloading an app.',
  },
];

const VALUES = [
  { icon: Eye, title: 'Clarity', text: 'Plain language, simple layouts and no clutter, so information is easy to find and understand.' },
  { icon: Scale, title: 'Honesty', text: 'We clearly label demo content and never promise wins, bonuses or results we cannot verify.' },
  { icon: ShieldCheck, title: 'Safety', text: 'Responsible gaming and online safety advice are part of every section of the site.' },
  { icon: Zap, title: 'Speed', text: 'Lightweight pages and graphics mean the site loads quickly, even on slower mobile connections.' },
];

const PROCESS = [
  { title: 'Research', text: 'We start with common questions players ask and the basics every beginner should know.' },
  { title: 'Write simply', text: 'Each guide is written in short sections with clear headings and key takeaways.' },
  { title: 'Check for honesty', text: 'We avoid platform-specific claims we cannot verify and label all example content.' },
  { title: 'Keep it updated', text: 'Guides are reviewed and improved over time as gaming and online safety advice evolves.' },
];

const BREADCRUMBS = [{ name: 'About Us', path: '/about' }];

export default function About() {
  usePageMeta({
    title: 'About Y999 Game: Our Purpose and How We Write Guides',
    description:
      'Learn what Y999 Game is, which gaming categories we cover, how our guides are written and checked, and why responsible gaming comes first on this site.',
    path: '/about',
    breadcrumbs: BREADCRUMBS,
  });

  return (
    <>
      <PageHeader
        breadcrumbs={BREADCRUMBS}
        eyebrow="Who we are"
        title="About Y999 Game"
        subtitle="Y999 Game is a modern, easy-to-use guide to online gaming entertainment, built to help players explore categories, learn the basics and play responsibly."
        art={
          <ArtImage
            name="about"
            alt="Smartphone showing Y999 Game categories with playing cards, chips and dice"
            width={356}
            height={486}
            eager
            className="page-hero__img"
          />
        }
      />

      <section className="section section--top-tight" aria-labelledby="intro-title">
        <div className="container about-intro">
          <div>
            <h2 id="intro-title" className="section__title">
              An introduction to Y999 Game
            </h2>
            <p className="lead">
              Y999 Game brings together information about popular gaming categories in one clean, organised place.
              Whether you are new to online gaming or simply looking for clear explanations, our goal is to make the
              experience straightforward, transparent and enjoyable.
            </p>
            <p className="lead">
              We started with a simple idea: online gaming information should be easy to read, honest and safe.
              Many gaming websites are crowded with pop-ups and bold promises. We wanted the opposite, a calm, fast
              and well-organised place to learn.
            </p>
            <p className="muted">
              This website is informational. It does not host real-money games, process payments or create user
              accounts, and game titles shown on the Games page are labelled demo entries.
            </p>
          </div>
          <ul className="check-list">
            <li>
              <CheckCircle2 size={20} aria-hidden="true" /> Clear, beginner-friendly content
            </li>
            <li>
              <CheckCircle2 size={20} aria-hidden="true" /> Organised gaming categories
            </li>
            <li>
              <CheckCircle2 size={20} aria-hidden="true" /> Responsible gaming guidance
            </li>
            <li>
              <CheckCircle2 size={20} aria-hidden="true" /> Fast and mobile-friendly
            </li>
          </ul>
        </div>
      </section>

      <section className="section section--alt" aria-label="What we focus on">
        <div className="container grid grid--3">
          {BLOCKS.map(({ icon: Icon, title, text }) => (
            <article key={title} className="card feature-card">
              <span className="icon-tile" aria-hidden="true">
                <Icon size={24} />
              </span>
              <h2 className="card__title">{title}</h2>
              <p className="card__text">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="values-title">
        <div className="container">
          <div className="section__head section__head--center">
            <div>
              <span className="eyebrow">Our values</span>
              <h2 id="values-title" className="section__title">
                What we stand for
              </h2>
              <p className="section__subtitle">Four principles guide every page we build and every guide we write.</p>
            </div>
          </div>
          <div className="grid grid--4">
            {VALUES.map(({ icon: Icon, title, text }) => (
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

      <section className="section section--alt" aria-labelledby="process-title">
        <div className="container">
          <div className="section__head">
            <div>
              <span className="eyebrow">Our content</span>
              <h2 id="process-title" className="section__title">
                How we create our guides
              </h2>
              <p className="section__subtitle">
                Every Y999 game guide follows the same simple process to keep it useful and trustworthy.
              </p>
            </div>
          </div>
          <ol className="steps">
            {PROCESS.map((p, i) => (
              <li key={p.title} className="card step">
                <span className="step__num" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="card__title">{p.title}</h3>
                <p className="card__text">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="cats-title">
        <div className="container">
          <div className="section__head">
            <div>
              <span className="eyebrow">
                <LayoutGrid size={14} aria-hidden="true" /> Categories
              </span>
              <h2 id="cats-title" className="section__title">
                Gaming categories we cover
              </h2>
            </div>
            <Button to="/games" variant="ghost">
              Browse games
            </Button>
          </div>
          <ul className="tag-list">
            {categories.map((c) => (
              <li key={c.id}>
                <c.icon size={18} aria-hidden="true" />
                <div>
                  <h3>{c.name}</h3>
                  <p>{c.description}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="tag-list__more">
            Not sure which one suits you? <Link to="/guide/exploring-game-categories" className="inline-link">Compare all game categories</Link>,
            look up a word in the <Link to="/guide/gaming-terms-glossary" className="inline-link">gaming terms glossary</Link> or
            start with our <Link to="/guide/how-to-get-started" className="inline-link">beginner guide to Y999 Game</Link>.
          </p>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="commit-title">
        <div className="container">
          <div className="rg-banner">
            <span className="rg-banner__icon" aria-hidden="true">
              <ShieldCheck size={36} />
            </span>
            <div className="rg-banner__text">
              <h2 id="commit-title">Our commitment to responsible gaming</h2>
              <p>
                We believe gaming should always be entertainment for adults, played within clear limits. That belief
                shapes everything on Y999 Game.
              </p>
            </div>
            <Button to="/safety">Learn more</Button>
          </div>
        </div>
      </section>
    </>
  );
}
