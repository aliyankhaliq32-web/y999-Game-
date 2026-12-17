import { Target, LayoutGrid, MousePointerClick, Smartphone, CheckCircle2 } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import { AboutArt } from '../components/Illustrations';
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

export default function About() {
  usePageMeta({
    title: 'About Y999 Game – Our Purpose & Online Gaming Platform Guide',
    description:
      'Learn about Y999 Game: our purpose, the gaming categories we cover, our focus on user experience and mobile accessibility, and our commitment to responsible gaming.',
    path: '/about',
  });

  return (
    <>
      <PageHeader
        eyebrow="Who we are"
        title="About Y999 Game"
        subtitle="Y999 Game is a modern, easy-to-use guide to online gaming entertainment, built to help players explore categories, learn the basics and play responsibly."
        art={<AboutArt className="page-hero__svg" />}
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
        </div>
      </section>
    </>
  );
}
