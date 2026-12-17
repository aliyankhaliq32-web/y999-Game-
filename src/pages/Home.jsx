import { Navigation, Smartphone, LayoutGrid, BookOpen, ShieldCheck, ArrowRight } from 'lucide-react';
import Hero from '../components/Hero';
import CategoryCard from '../components/CategoryCard';
import GuideCard from '../components/GuideCard';
import Button from '../components/Button';
import usePageMeta from '../hooks/usePageMeta';
import { categories } from '../data/games';
import { guides } from '../data/guides';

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

  return (
    <>
      <Hero />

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

      <section className="section" aria-labelledby="guides-title">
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
            {guides.slice(0, 3).map((g, i) => (
              <GuideCard key={g.slug} guide={g} index={i} />
            ))}
          </div>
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
