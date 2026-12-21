import { useState } from 'react';
import { Mail, Clock, HelpCircle, CheckCircle2, AlertCircle, Send, ShieldAlert, BookOpen, LayoutGrid, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { ArtImage } from '../components/Illustrations';
import Button from '../components/Button';
import usePageMeta from '../hooks/usePageMeta';

const EMPTY = { name: '', email: '', subject: '', message: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your full name.';
  else if (values.name.trim().length < 2) errors.name = 'Name must be at least 2 characters.';

  if (!values.email.trim()) errors.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Please enter a valid email address.';

  if (!values.subject.trim()) errors.subject = 'Please enter a subject.';

  if (!values.message.trim()) errors.message = 'Please enter your message.';
  else if (values.message.trim().length < 10) errors.message = 'Message must be at least 10 characters.';
  return errors;
}

const BREADCRUMBS = [{ name: 'Contact Us', path: '/contact' }];

export default function Contact() {
  usePageMeta({
    title: 'Contact Y999 Game: Questions About Our Guides',
    description:
      'Contact Y999 Game with questions about our gaming categories, guides or responsible gaming information, and see which guide may already have your answer.',
    path: '/contact',
    breadcrumbs: BREADCRUMBS,
  });

  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) setErrors(validate(next));
  };

  const onBlur = (e) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
    setErrors(validate(values));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(errs).length > 0) {
      const first = e.currentTarget.querySelector(`[name="${Object.keys(errs)[0]}"]`);
      first?.focus();
      return;
    }
    // No backend is connected, so nothing is sent anywhere.
    setSubmitted(true);
  };

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setTouched({});
    setSubmitted(false);
  };

  const field = (name, label, props = {}) => {
    const hasError = touched[name] && errors[name];
    const Tag = props.as === 'textarea' ? 'textarea' : 'input';
    const { as, ...rest } = props;
    return (
      <div className={`field ${hasError ? 'field--error' : ''}`}>
        <label htmlFor={`contact-${name}`}>
          {label} <span aria-hidden="true">*</span>
        </label>
        <Tag
          id={`contact-${name}`}
          name={name}
          value={values[name]}
          onChange={onChange}
          onBlur={onBlur}
          required
          aria-invalid={Boolean(hasError)}
          aria-describedby={hasError ? `contact-${name}-error` : undefined}
          {...rest}
        />
        {hasError && (
          <p id={`contact-${name}-error`} className="field__error">
            <AlertCircle size={14} aria-hidden="true" /> {errors[name]}
          </p>
        )}
      </div>
    );
  };

  return (
    <>
      <PageHeader
        breadcrumbs={BREADCRUMBS}
        eyebrow="Get in touch"
        title="Contact Us"
        subtitle="Have a question about Y999 Game, our guides or responsible gaming? Fill in the form below."
        art={
          <ArtImage
            name="contact"
            alt="Envelope with a paper plane, chat bubble and headset for Y999 Game support"
            width={300}
            height={486}
            eager
            className="page-hero__img"
          />
        }
      />
      <section className="section section--top-tight" aria-label="Contact form">
        <div className="container contact-grid">
          <div className="card contact-form-card">
            {submitted ? (
              <div className="success" role="status">
                <CheckCircle2 size={44} aria-hidden="true" />
                <h2>Thanks, {values.name.trim().split(' ')[0]}!</h2>
                <p>Your message passed validation.</p>
                <p className="notice">
                  <AlertCircle size={18} aria-hidden="true" />
                  <span>
                    <strong>Demo mode:</strong> this form is not connected to a backend yet, so your message has not
                    been sent or stored anywhere.
                  </span>
                </p>
                <Button variant="outline" onClick={reset}>
                  Send another message
                </Button>
              </div>
            ) : (
              <form noValidate onSubmit={onSubmit} className="form">
                <h2 className="card__title">Send a message</h2>
                <div className="form__row">
                  {field('name', 'Full Name', { type: 'text', autoComplete: 'name', placeholder: 'Your full name' })}
                  {field('email', 'Email Address', {
                    type: 'email',
                    autoComplete: 'email',
                    placeholder: 'you@example.com',
                  })}
                </div>
                {field('subject', 'Subject', { type: 'text', placeholder: 'What is this about?' })}
                {field('message', 'Message', { as: 'textarea', rows: 6, placeholder: 'Write your message…' })}
                <p className="form__hint">
                  Fields marked * are required. Demo form: messages are validated but not sent.
                </p>
                <Button type="submit" size="lg" className="form__submit">
                  <Send size={18} aria-hidden="true" /> Submit
                </Button>
              </form>
            )}
          </div>

          <aside className="contact-aside" aria-label="Contact information">
            <div className="card info-card">
              <span className="icon-tile" aria-hidden="true">
                <Mail size={22} />
              </span>
              <div>
                <h2 className="card__title">Message us</h2>
                <p className="card__text">Use the form to send general questions or feedback about this website.</p>
              </div>
            </div>
            <div className="card info-card">
              <span className="icon-tile" aria-hidden="true">
                <Clock size={22} />
              </span>
              <div>
                <h2 className="card__title">Response time</h2>
                <p className="card__text">Replies will be available once the form is connected to a support inbox.</p>
              </div>
            </div>
            <div className="card info-card">
              <span className="icon-tile" aria-hidden="true">
                <HelpCircle size={22} />
              </span>
              <div>
                <h2 className="card__title">Quick answers</h2>
                <p className="card__text">
                  Many common questions are already answered on our <Link to="/faq">FAQ page</Link>.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="before-title">
        <div className="container">
          <div className="section__head">
            <div>
              <span className="eyebrow">Helpful links</span>
              <h2 id="before-title" className="section__title">
                Before you get in touch
              </h2>
              <p className="section__subtitle">Your answer may already be on the site. These pages cover the most common topics.</p>
            </div>
          </div>
          <div className="grid grid--4">
            {HELP_LINKS.map(({ icon: Icon, title, text, to }) => (
              <Link key={title} to={to} className="card feature-card help-link">
                <span className="icon-tile" aria-hidden="true">
                  <Icon size={24} />
                </span>
                <h3 className="card__title">{title}</h3>
                <p className="card__text">{text}</p>
                <span className="text-link">
                  Open <ArrowRight size={16} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>

          <div className="prose prose--boxed">
            <h2>Tips for a helpful message</h2>
            <ul className="mini-list">
              <li>
                <CheckCircle2 size={15} aria-hidden="true" /> Use a clear subject, for example “Question about slot game guide”.
              </li>
              <li>
                <CheckCircle2 size={15} aria-hidden="true" /> Describe your question in a few sentences and mention the page it relates to.
              </li>
              <li>
                <CheckCircle2 size={15} aria-hidden="true" /> Never include passwords, one-time codes, bank details or ID documents.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

const HELP_LINKS = [
  { icon: HelpCircle, title: 'FAQ', text: 'Answers about the site, game categories, accounts, privacy and safety.', to: '/faq' },
  { icon: BookOpen, title: 'Game Guide', text: 'Step-by-step articles on game types, mobile gaming and security.', to: '/guide' },
  { icon: ShieldAlert, title: 'Spotting scams', text: 'Learn how to recognise fake apps, phishing links and false promises.', to: '/guide/spotting-scams-and-fake-apps' },
  { icon: LayoutGrid, title: 'Game categories', text: 'Explore every Y999 gaming category with clear explanations.', to: '/games' },
];
