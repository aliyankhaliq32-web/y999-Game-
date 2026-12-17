import PageHeader from '../components/PageHeader';
import GuideCard from '../components/GuideCard';
import { ControllerArt } from '../components/Illustrations';
import usePageMeta from '../hooks/usePageMeta';
import { guides } from '../data/guides';

export default function Guide() {
  usePageMeta({
    title: 'Y999 Game Guide – Tips, Slot Basics & Mobile Gaming',
    description:
      'Read the Y999 Game Guide: how to get started, understanding slot games, online gaming tips, mobile gaming and responsible gaming advice.',
    path: '/guide',
  });

  return (
    <>
      <PageHeader
        eyebrow="Y999 Game Guide"
        title="Game Guide"
        subtitle="Clear, beginner-friendly articles that explain gaming categories, share practical tips and help you play smarter and safer."
        art={<ControllerArt className="page-hero__svg" />}
      />
      <section className="section section--top-tight" aria-labelledby="guide-list-title">
        <div className="container">
          <h2 id="guide-list-title" className="section__title">
            All Guides
          </h2>
          <div className="grid grid--3">
            {guides.map((g, i) => (
              <GuideCard key={g.slug} guide={g} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
