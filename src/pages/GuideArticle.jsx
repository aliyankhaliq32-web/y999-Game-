import { Link, useParams } from 'react-router-dom';
import { Clock, CheckCircle2, ShieldCheck, Smartphone, Info } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import GuideCard from '../components/GuideCard';
import { Thumb } from '../components/Illustrations';
import usePageMeta from '../hooks/usePageMeta';
import { getGuide } from '../data/guides';
import { guideSeo } from '../data/guideSeo';
import { SITE } from '../data/site';
import { autoLink } from '../seo/autoLink';
import { img } from '../data/images';
import NotFound from './NotFound';

const toId = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export default function GuideArticle() {
  const { slug } = useParams();
  const guide = getGuide(slug);

  const path = `/guide/${slug}`;
  const seo = guideSeo[slug];
  const breadcrumbs = guide && [
    { name: 'Game Guide', path: '/guide' },
    { name: guide.title, path },
  ];

  usePageMeta(
    guide
      ? {
          title: seo.title,
          description: seo.description,
          path,
          type: 'article',
          image: img(guide.image),
          breadcrumbs,
          schema: [
            {
              '@type': 'Article',
              headline: guide.title,
              description: seo.description,
              image: `${SITE.url}${img(guide.image)}`,
              mainEntityOfPage: `${SITE.url}${path}`,
              articleSection: guide.topic,
              inLanguage: 'en',
              author: { '@type': 'Organization', name: SITE.name, url: `${SITE.url}/` },
              publisher: { '@type': 'Organization', name: SITE.name, url: `${SITE.url}/` },
            },
          ],
        }
      : {
          title: 'Guide not found – Y999 Game',
          description: 'The guide you are looking for could not be found.',
          path,
          noindex: true,
        }
  );

  if (!guide) return <NotFound />;

  const related = seo.related.map(getGuide);
  const [intro, ...bodies] = autoLink([guide.intro, ...guide.sections.map((s) => s.body)], { self: path });

  return (
    <>
      <article className="section article">
        <div className="container container--narrow">
          <Breadcrumbs items={breadcrumbs} />
          <header className="article__header">
            <Thumb icon={guide.icon} image={guide.image} label={`${guide.title} illustration`} />
            <div>
              <span className="guide-card__meta">
                <span className="article__topic">{guide.topic}</span>
                <Clock size={14} aria-hidden="true" /> {guide.readTime}
              </span>
              <h1 className="article__title">{guide.title}</h1>
              <p className="article__lead">{intro}</p>
            </div>
          </header>

          <nav className="toc card" aria-label="In this guide">
            <h2 className="toc__title">In this guide</h2>
            <ol>
              {guide.sections.map((s) => (
                <li key={s.heading}>
                  <a href={`#${toId(s.heading)}`}>{s.heading}</a>
                </li>
              ))}
            </ol>
          </nav>

          {guide.sections.map((s, i) => (
            <section key={s.heading} id={toId(s.heading)} className="article__section">
              <h2>{s.heading}</h2>
              <p>{bodies[i]}</p>
            </section>
          ))}

          {guide.appGuide && (
            <section className="app-guide" aria-labelledby="app-guide-title">
              <h2 id="app-guide-title">
                <Smartphone size={22} aria-hidden="true" /> {guide.appGuide.title}
              </h2>
              <div className={`app-guide__body ${guide.appGuide.images.some((i) => i.wide) ? 'app-guide__body--wide' : ''}`}>
                <div className="app-guide__shots">
                  {guide.appGuide.images.map((im) => (
                    <figure key={im.name} className={im.wide ? 'app-shot app-shot--wide' : 'app-shot'}>
                      <img src={img(im.name)} alt={im.alt} loading="lazy" decoding="async" />
                    </figure>
                  ))}
                </div>
                <ol className="app-guide__steps">
                  {guide.appGuide.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
              <p className="app-guide__note">
                <Info size={16} aria-hidden="true" />
                <span>{guide.appGuide.note}</span>
              </p>
            </section>
          )}

          <aside className="takeaways" aria-labelledby="takeaways-title">
            <h2 id="takeaways-title">Key takeaways</h2>
            <ul>
              {guide.takeaways.map((t) => (
                <li key={t}>
                  <CheckCircle2 size={18} aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
          </aside>

          <p className="article__note">
            <ShieldCheck size={18} aria-hidden="true" />
            <span>
              This guide offers general information only. Always read the rules of any game or platform you use, and
              play within the limits you set. See our <Link to="/safety">Responsible Gaming</Link> page for more.
            </span>
          </p>
        </div>
      </article>

      <section className="section section--alt" aria-labelledby="related-title">
        <div className="container">
          <h2 id="related-title" className="section__title">
            Related guides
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
