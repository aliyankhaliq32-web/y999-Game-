import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Clock } from 'lucide-react';
import GuideCard from '../components/GuideCard';
import { Thumb } from '../components/Illustrations';
import usePageMeta from '../hooks/usePageMeta';
import { getGuide, guides } from '../data/guides';
import NotFound from './NotFound';

export default function GuideArticle() {
  const { slug } = useParams();
  const guide = getGuide(slug);

  usePageMeta({
    title: guide ? `${guide.title} – Y999 Game Guide` : 'Guide not found – Y999 Game',
    description: guide ? guide.excerpt : 'The guide you are looking for could not be found.',
    path: `/guide/${slug}`,
  });

  if (!guide) return <NotFound />;

  const related = guides.filter((g) => g.slug !== slug).slice(0, 3);

  return (
    <>
      <article className="section article">
        <div className="container container--narrow">
          <Link to="/guide" className="text-link back-link">
            <ArrowLeft size={16} aria-hidden="true" /> Back to Game Guide
          </Link>
          <header className="article__header">
            <Thumb icon={guide.icon} label={`${guide.title} illustration`} />
            <div>
              <span className="guide-card__meta">
                <Clock size={14} aria-hidden="true" /> {guide.readTime}
              </span>
              <h1 className="article__title">{guide.title}</h1>
              <p className="article__lead">{guide.excerpt}</p>
            </div>
          </header>
          {guide.sections.map((s) => (
            <section key={s.heading} className="article__section">
              <h2>{s.heading}</h2>
              <p>{s.body}</p>
            </section>
          ))}
        </div>
      </article>

      <section className="section section--alt" aria-labelledby="related-title">
        <div className="container">
          <h2 id="related-title" className="section__title">
            More Guides
          </h2>
          <div className="grid grid--3">
            {related.map((g, i) => (
              <GuideCard key={g.slug} guide={g} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
