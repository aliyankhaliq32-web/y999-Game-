import Breadcrumbs from './Breadcrumbs';

/** Two-column page intro: heading/text on the left, illustration on the right. */
export default function PageHeader({ eyebrow, title, subtitle, breadcrumbs, art = null, narrow = false }) {
  return (
    <section className={`page-hero ${art ? 'page-hero--art' : ''}`}>
      <div className={`container page-hero__inner ${narrow ? 'container--narrow' : ''}`}>
        <div className="page-hero__content">
          {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1 className="page-hero__title">{title}</h1>
          {subtitle && <p className="page-hero__subtitle">{subtitle}</p>}
        </div>
        {art && <div className="page-hero__art">{art}</div>}
      </div>
    </section>
  );
}
