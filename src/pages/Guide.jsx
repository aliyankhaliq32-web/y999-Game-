import { useState } from 'react';
import { BookOpen, Clock, ShieldCheck } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import GuideCard from '../components/GuideCard';
import Button from '../components/Button';
import { ArtImage } from '../components/Illustrations';
import usePageMeta from '../hooks/usePageMeta';
import { guides, guideTopics } from '../data/guides';

const START_HERE = ['how-to-get-started', 'exploring-game-categories', 'responsible-gaming'];

export default function Guide() {
  usePageMeta({
    title: 'Y999 Game Guide – Tips, Slot Basics, Safety & Mobile Gaming',
    description:
      'Read the Y999 Game Guide: getting started, slot, card, fishing and mini games explained, online gaming tips, mobile gaming, account security, scam warnings and a gaming glossary.',
    path: '/guide',
  });

  const [topic, setTopic] = useState('All');
  const shown = topic === 'All' ? guides : guides.filter((g) => g.topic === topic);
  const starters = START_HERE.map((s) => guides.find((g) => g.slug === s));

  return (
    <>
      <PageHeader
        eyebrow="Y999 Game Guide"
        title="Game Guide"
        subtitle="Clear, beginner-friendly articles that explain gaming categories, share practical tips and help you play smarter and safer."
        art={
          <ArtImage
            name="guide-controller"
            alt="Open Y999 game guide book with a lightbulb and gaming chip"
            width={360}
            height={486}
            eager
            className="page-hero__img"
          />
        }
      />

      <section className="section section--top-tight" aria-labelledby="start-title">
        <div className="container">
          <div className="start-here card">
            <div className="start-here__intro">
              <span className="icon-tile" aria-hidden="true">
                <BookOpen size={24} />
              </span>
              <div>
                <h2 id="start-title" className="card__title">
                  New here? Start with these
                </h2>
                <p className="card__text">Three short reads that cover everything a beginner needs to know.</p>
              </div>
            </div>
            <ol className="start-here__list">
              {starters.map((g, i) => (
                <li key={g.slug}>
                  <span className="start-here__num">{i + 1}</span>
                  <Button to={`/guide/${g.slug}`} variant="ghost">
                    {g.title}
                  </Button>
                  <span className="start-here__time">
                    <Clock size={13} aria-hidden="true" /> {g.readTime}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section section--top-tight" aria-labelledby="guide-list-title">
        <div className="container">
          <div className="section__head">
            <div>
              <h2 id="guide-list-title" className="section__title">
                All Guides
              </h2>
              <p className="section__subtitle">
                {guides.length} free articles covering the basics, game types, mobile play and online safety.
              </p>
            </div>
          </div>
          <div className="filters filters--spaced" role="group" aria-label="Filter guides by topic">
            {guideTopics.map((t) => (
              <button
                key={t}
                type="button"
                className={`chip ${topic === t ? 'is-active' : ''}`}
                aria-pressed={topic === t}
                onClick={() => setTopic(t)}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="grid grid--3">
            {shown.map((g, i) => (
              <GuideCard key={g.slug} guide={g} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="guide-rg-title">
        <div className="container">
          <div className="rg-banner">
            <span className="rg-banner__icon" aria-hidden="true">
              <ShieldCheck size={36} />
            </span>
            <div className="rg-banner__text">
              <h2 id="guide-rg-title">Knowledge plus limits</h2>
              <p>
                Understanding games is great, but no guide can change random results. Always play within limits you
                have set in advance.
              </p>
            </div>
            <Button to="/safety">Safety tips</Button>
          </div>
        </div>
      </section>
    </>
  );
}
