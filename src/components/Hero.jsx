import { ArrowRight, Download, Sparkles } from 'lucide-react';
import Button from './Button';
import DownloadLink from './DownloadLink';
import { ArtImage } from './Illustrations';
import { categories } from '../data/games';
import { guides } from '../data/guides';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__content">
          <span className="eyebrow">
            <Sparkles size={14} aria-hidden="true" /> Y999 Online Game Guide
          </span>
          <h1 id="hero-title" className="hero__title">
            Welcome to <span className="text-green">Y999 Game</span>
          </h1>
          <p className="hero__subtitle">Play, Explore, Enjoy.</p>
          <p className="hero__text">
            Discover gaming categories and explore online entertainment through a simple and user-friendly
            experience.
          </p>
          <div className="hero__actions">
            <Button to="/games" size="lg">
              Explore Games <ArrowRight size={18} aria-hidden="true" />
            </Button>
            <DownloadLink className="btn btn--download btn--lg" label="Download the Y999 app">
              <Download size={18} aria-hidden="true" /> Download App
            </DownloadLink>
            <Button to="/about" variant="outline" size="lg">
              Learn More
            </Button>
          </div>
          <ul className="hero__stats" aria-label="Highlights">
            <li>
              <strong>{categories.length}</strong> Game categories
            </li>
            <li>
              <strong>{guides.length}</strong> Helpful guides
            </li>
            <li>
              <strong>100%</strong> Mobile-friendly
            </li>
          </ul>
        </div>
        <div className="hero__art">
          <ArtImage
            name="hero"
            alt="Y999 Game logo with a crown in front of a smartphone showing game categories, with dice, a chip and a game controller"
            width={1200}
            height={800}
            eager
            className="hero__img"
          />
        </div>
      </div>
    </section>
  );
}
