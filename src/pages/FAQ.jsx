import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { ArtImage } from '../components/Illustrations';
import Button from '../components/Button';
import usePageMeta from '../hooks/usePageMeta';
import { faqGroups, faqs } from '../data/faqs';
import { autoLink } from '../seo/autoLink';

const linked = autoLink(faqs.map((f) => f.answer), { self: '/faq', max: 14 });
const ANSWERS = new Map(faqs.map((f, i) => [f.question, linked[i]]));

const BREADCRUMBS = [{ name: 'FAQ', path: '/faq' }];

export default function FAQ() {
  usePageMeta({
    title: 'Y999 Game FAQ: Registration, Bonus, App & Safety',
    description:
      'Answers to common Y999 Game questions about game categories, mobile access, registration, bonuses, payments, scams, privacy and responsible gaming.',
    path: '/faq',
    breadcrumbs: BREADCRUMBS,
    schema: [
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  });

  const [openId, setOpenId] = useState('0-0');
  const toggle = (id) => setOpenId((cur) => (cur === id ? null : id));

  return (
    <>
      <PageHeader
        breadcrumbs={BREADCRUMBS}
        eyebrow="Help centre"
        title="Frequently Asked Questions"
        subtitle="Quick answers about this website, how to explore Y999 gaming categories, staying safe online and playing responsibly."
        art={
          <ArtImage
            name="faq-banner"
            alt="Glowing green question mark with a crown and chat bubbles"
            width={298}
            height={486}
            eager
            className="page-hero__img"
          />
        }
      />
      <section className="section section--top-tight" aria-label="Questions and answers">
        <div className="container faq-layout">
          <nav className="faq-nav card" aria-label="FAQ topics">
            <p className="faq-nav__title">Topics</p>
            <ul>
              {faqGroups.map((g, gi) => (
                <li key={g.title}>
                  <a href={`#faq-group-${gi}`}>
                    {g.title} <span>{g.items.length}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            {faqGroups.map((group, gi) => (
              <section key={group.title} id={`faq-group-${gi}`} className="faq-group" aria-labelledby={`faq-g-${gi}`}>
                <h2 id={`faq-g-${gi}`} className="faq-group__title">
                  {group.title}
                </h2>
                <div className="accordion">
                  {group.items.map((item, i) => {
                    const id = `${gi}-${i}`;
                    const isOpen = openId === id;
                    return (
                      <div key={item.question} className={`accordion__item ${isOpen ? 'is-open' : ''}`}>
                        <h3 className="accordion__heading">
                          <button
                            id={`faq-btn-${id}`}
                            type="button"
                            className="accordion__trigger"
                            aria-expanded={isOpen}
                            aria-controls={`faq-panel-${id}`}
                            onClick={() => toggle(id)}
                          >
                            <span>{item.question}</span>
                            <ChevronDown size={20} aria-hidden="true" className="accordion__chevron" />
                          </button>
                        </h3>
                        <div
                          id={`faq-panel-${id}`}
                          role="region"
                          aria-labelledby={`faq-btn-${id}`}
                          className="accordion__panel"
                          hidden={!isOpen}
                        >
                          <p>{ANSWERS.get(item.question)}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}

            <div className="faq-cta card">
              <h2 className="card__title">Still have a question?</h2>
              <p className="card__text">Send us a message and we will point you in the right direction.</p>
              <Button to="/contact">Contact Us</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
