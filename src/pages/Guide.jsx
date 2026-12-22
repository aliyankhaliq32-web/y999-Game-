import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, ShieldCheck, ArrowRight, Info } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import GuideCard from '../components/GuideCard';
import Button from '../components/Button';
import { ArtImage } from '../components/Illustrations';
import usePageMeta from '../hooks/usePageMeta';
import { guides, guideTopics } from '../data/guides';

const START_HERE = ['how-to-get-started', 'exploring-game-categories', 'responsible-gaming'];
const ACCOUNT_GUIDES = ['how-to-download-safely', 'how-to-register-an-account', 'how-to-login-securely', 'how-to-deposit-safely'];

const HUB = '/y999-login-register';

const BREADCRUMBS = [{ name: 'Game Guide', path: '/guide' }];

export default function Guide() {
  usePageMeta({
    title: 'Y999 Game Guide: Login, Register, Download & Tips',
    description:
      'All Y999 Game guides in one place: app download, registration, login, deposits, bonuses, slot and card games explained, plus security and safety tips.',
    path: '/guide',
    breadcrumbs: BREADCRUMBS,
  });

  const [topic, setTopic] = useState('All');
  const shown = topic === 'All' ? guides : guides.filter((g) => g.topic === topic);
  const starters = START_HERE.map((s) => guides.find((g) => g.slug === s));
  const accountGuides = ACCOUNT_GUIDES.map((s) => guides.find((g) => g.slug === s));

  return (
    <>
      <PageHeader
        breadcrumbs={BREADCRUMBS}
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

      <section className="section section--top-tight" aria-labelledby="account-title">
        <div className="container">
          <div className="section__head">
            <div>
              <span className="eyebrow">Account & payments</span>
              <h2 id="account-title" className="section__title">
                Download, register, log in and deposit safely
              </h2>
              <p className="section__subtitle">
                Step-by-step safety guides for the four things every new player does first on any gaming platform.
                Want login and sign-up together? See the <Link to={HUB} className="inline-link">Y999 login and register guide</Link>.
              </p>
            </div>
          </div>
          <ol className="steps account-steps">
            {accountGuides.map((g, i) => (
              <li key={g.slug}>
                <Link to={`/guide/${g.slug}`} className="card step account-step">
                  <span className="step__num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span className="icon-tile" aria-hidden="true">
                    <g.icon size={24} />
                  </span>
                  <h3 className="card__title">{g.title}</h3>
                  <p className="card__text">{g.excerpt}</p>
                  <span className="text-link">
                    Read guide <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
          <div className="notice notice--spaced">
            <Info size={18} aria-hidden="true" />
            <p>
              These guides explain safe, general steps that apply to most gaming platforms. Exact buttons, payment
              methods and amounts differ between platforms, so always follow the instructions on the official
              website or app. <strong>Never send money to “agents” or personal accounts.</strong>
            </p>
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
