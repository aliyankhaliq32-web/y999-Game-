import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { Thumb } from './Illustrations';

export default function GuideCard({ guide, index = 0, headingLevel = 3 }) {
  const Heading = `h${headingLevel}`;
  return (
    <article className="card guide-card">
      <Thumb icon={guide.icon} image={guide.image} label={`${guide.title} illustration`} variant={index} />
      <div className="guide-card__body">
        <span className="guide-card__meta">
          <Clock size={14} aria-hidden="true" /> {guide.readTime}
        </span>
        <Heading className="card__title">
          <Link to={`/guide/${guide.slug}`}>{guide.title}</Link>
        </Heading>
        <p className="card__text">{guide.excerpt}</p>
        <Link to={`/guide/${guide.slug}`} className="text-link" tabIndex={-1} aria-hidden="true">
          Read More <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
