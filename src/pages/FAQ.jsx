import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import usePageMeta from '../hooks/usePageMeta';
import { faqs } from '../data/faqs';

export default function FAQ() {
  usePageMeta({
    title: 'FAQ – Frequently Asked Questions | Y999 Game',
    description:
      'Answers to common questions about Y999 Game: exploring game categories, mobile access, registration, contacting support and playing responsibly.',
    path: '/faq',
  });

  const [openIndex, setOpenIndex] = useState(0);
  const toggle = (i) => setOpenIndex((cur) => (cur === i ? null : i));

  return (
    <>
      <PageHeader
        eyebrow="Help centre"
        title="Frequently Asked Questions"
        subtitle="Quick answers about this website, how to explore Y999 gaming categories and how to play responsibly."
      />
      <section className="section section--top-tight" aria-label="Questions and answers">
        <div className="container container--narrow">
          <div className="accordion">
            {faqs.map((item, i) => {
              const isOpen = openIndex === i;
              const btnId = `faq-btn-${i}`;
              const panelId = `faq-panel-${i}`;
              return (
                <div key={item.question} className={`accordion__item ${isOpen ? 'is-open' : ''}`}>
                  <h2 className="accordion__heading">
                    <button
                      id={btnId}
                      type="button"
                      className="accordion__trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(i)}
                    >
                      <span>{item.question}</span>
                      <ChevronDown size={20} aria-hidden="true" className="accordion__chevron" />
                    </button>
                  </h2>
                  <div id={panelId} role="region" aria-labelledby={btnId} className="accordion__panel" hidden={!isOpen}>
                    <p>{item.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="faq-cta card">
            <h2 className="card__title">Still have a question?</h2>
            <p className="card__text">Send us a message and we will point you in the right direction.</p>
            <Button to="/contact">Contact Us</Button>
          </div>
        </div>
      </section>
    </>
  );
}
