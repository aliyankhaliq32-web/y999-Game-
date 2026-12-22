import { Link } from 'react-router-dom';
import { LogIn, UserPlus, Download, Info, ShieldCheck, Wrench, KeyRound, CheckCircle2 } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import DownloadLink from '../components/DownloadLink';
import GuideCard from '../components/GuideCard';
import usePageMeta from '../hooks/usePageMeta';
import { img } from '../data/images';
import { getGuide } from '../data/guides';
import { LOGIN_URL, REGISTER_URL } from '../data/site';
import { autoLink } from '../seo/autoLink';

const PATH = '/y999-login-register';
const BREADCRUMBS = [{ name: 'Y999 Login & Register', path: PATH }];

// Steps come from screenshots of the Y999 app (December 2026). Screens can change.
const REGISTER_STEPS = [
  'Open the Y999 app or website and tap Register at the top right. The sign-up screen has two tabs: Register and Login.',
  'Enter your phone number or email address. For Pakistan, the +92 country code is already selected, so type the rest of your mobile number.',
  'Choose how to sign up: “Password registration” lets you create a password, while “Code register” sends you a one-time code instead.',
  'If you chose a password, type it, watch the strength bar fill up, then enter the same password again to confirm it.',
  'Read the User Agreement and tick “I am over 18 years old and have read and agreed to the User Agreement”.',
  'Tap the green Register button. Below it you can also see “Binding registration” with NO Wallet, Google, Facebook or Telegram, plus Customer Service and Demo links.',
];

const LOGIN_STEPS = [
  'Open the Y999 app or website and tap Login at the top right, or switch to the Login tab on the sign-up screen.',
  'Enter the phone number or email you registered with, then your password.',
  'Sign in. Some features first ask you to link a phone number: a “Linked Phone Number” window asks for your +92 number and a password.',
  'Tap “Link Now” to link it, “Let me think” to do it later, or “I already have another account” if you registered before.',
];

const PROBLEMS = [
  {
    q: 'One-time code (OTP) not arriving?',
    a: 'Check that the number after +92 is correct and that your phone has signal. Wait a full minute before asking for a new code, because SMS can be slow at busy times. Never share the code with anyone.',
  },
  {
    q: 'Wrong password or forgot your password?',
    a: 'Check that Caps Lock is off and that you are using the phone number or email you signed up with. If you still cannot get in, use the password reset option if the login screen shows one, or ask Customer Service from inside the app. Never pay anyone to “unlock” an account.',
  },
  {
    q: 'Registration will not go through?',
    a: 'Make sure every field is filled, both passwords match and the 18+ box is ticked. A weak connection can also stop the form, so try again on stable mobile data or Wi-Fi.',
  },
  {
    q: 'App will not install or open?',
    a: 'Free up some storage, restart your phone and download again from the official source only. Do not install APK files sent in chat groups or by strangers.',
  },
  {
    q: 'Already have an account?',
    a: 'Do not create a second one. Use the Login tab, or choose “I already have another account” when the app asks you to link a phone number.',
  },
  {
    q: 'Still stuck?',
    a: 'Use the Customer Service link shown under the Register button in the Y999 app. Only trust help that comes from inside the official app, not from people who message you first.',
  },
];

const SAFETY = [
  'Use a long password that you do not use anywhere else, and let a password manager remember it.',
  'Type the Y999 address yourself or use the buttons on this page, never links from unknown messages.',
  'Real support will never ask for your password or one-time code.',
  'Log out on shared phones, and keep your account to yourself.',
  'Set a time and spending limit before your first game. Y999 is for adults aged 18 and over only.',
];

const FAQ = [
  {
    q: 'Can I register on Y999 with an email address?',
    a: 'Yes. The Y999 sign-up screen accepts a phone number or an email address. In Pakistan the +92 code is already selected for phone numbers.',
  },
  {
    q: 'Do I need a password to sign up?',
    a: 'Not always. You can choose “Password registration” to set a password, or “Code register” to sign up with a one-time code.',
  },
  {
    q: 'How old do I need to be to register?',
    a: 'You must be over 18. The register form asks you to confirm this and agree to the User Agreement before you can continue.',
  },
  {
    q: 'Is Y 999 or Y9999 the same as Y999?',
    a: '“Y 999” is usually Y999 typed with a space. “Y9999” is often a typing mistake but could be a different app that we have not checked, so always confirm the exact name and web address before you log in.',
  },
];

const RELATED = ['how-to-register-an-account', 'how-to-login-securely', 'account-security-basics'];

function AuthButtons() {
  return (
    <div className="auth-cta">
      <DownloadLink href={LOGIN_URL} className="btn btn--outline btn--lg" label="Login to Y999">
        <LogIn size={18} aria-hidden="true" /> Y999 Login
      </DownloadLink>
      <DownloadLink href={REGISTER_URL} className="btn btn--primary btn--lg" label="Register a Y999 account">
        <UserPlus size={18} aria-hidden="true" /> Y999 Register
      </DownloadLink>
    </div>
  );
}

function Steps({ id, title, steps, image, alt, width, height, children }) {
  return (
    <section className="app-guide auth-steps" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <div className="app-guide__body">
        <div className="app-guide__shots">
          <figure className="app-shot">
            <img src={img(image)} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
          </figure>
        </div>
        <ol className="app-guide__steps">
          {steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </div>
      {children}
    </section>
  );
}

export default function LoginRegister() {
  usePageMeta({
    title: 'Y999 Login & Register: Create Your Account (2026)',
    description:
      'Y999 login and register guide for Pakistan: sign up with your +92 number or email, log in to your Y999 account, fix OTP and password problems and stay safe.',
    path: PATH,
    breadcrumbs: BREADCRUMBS,
    image: img('app-register'),
    schema: [
      {
        '@type': 'FAQPage',
        mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  });

  const [intro, fix] = autoLink(
    [
      'Whether you want to create a new Y999 account or get back into an existing one, this page covers it in plain steps. It is based on real screenshots of the Y999 app, works for the app and the mobile website, and is written for players in Pakistan. Before you start, make sure you only use the official Y999 app and read our guide to avoid unofficial downloads.',
      'If something goes wrong, the fixes below solve most problems. Many of them come down to a typo in your number, a weak connection or reusing an old password, so follow our account security basics once you are in.',
    ],
    { self: PATH }
  );

  return (
    <>
      <PageHeader
        narrow
        breadcrumbs={BREADCRUMBS}
        eyebrow="Y999 account"
        title="Y999 Login and Registration Guide"
        subtitle="Create your Y999 account in a few minutes and log in safely every time, with step-by-step help from real app screenshots."
      />

      <section className="section section--top-tight">
        <div className="container container--narrow">
          <AuthButtons />
          <p className="auth-cta__note">
            <Info size={16} aria-hidden="true" /> Buttons open the Y999 site in a new tab. 18+ only. Play within your limits.
          </p>

          <div className="prose auth-intro">
            <p>{intro}</p>
          </div>

          <Steps
            id="register-title"
            title="How to register a Y999 account"
            steps={REGISTER_STEPS}
            image="app-register"
            alt="Y999 register screen with +92 phone number, password, confirm password and 18+ agreement"
            width={600}
            height={978}
          >
            <DownloadLink href={REGISTER_URL} className="btn btn--primary btn--md auth-steps__btn" label="Register a Y999 account">
              <UserPlus size={18} aria-hidden="true" /> Create my Y999 account
            </DownloadLink>
          </Steps>

          <Steps
            id="login-title"
            title="How to log in to Y999"
            steps={LOGIN_STEPS}
            image="app-link-phone"
            alt="Y999 Linked Phone Number window asking for a +92 number and password"
            width={600}
            height={615}
          >
            <DownloadLink href={LOGIN_URL} className="btn btn--outline btn--md auth-steps__btn" label="Login to Y999">
              <LogIn size={18} aria-hidden="true" /> Go to Y999 login
            </DownloadLink>
          </Steps>

          <p className="app-guide__note">
            <Info size={16} aria-hidden="true" />
            <span>
              Based on screenshots of the Y999 app taken in December 2026. Screens, steps and offers can change at any
              time, so always check the app itself.
            </span>
          </p>

          <section className="article__section" aria-labelledby="fix-title">
            <h2 id="fix-title">
              <Wrench size={22} aria-hidden="true" className="auth-h2-icon" /> Fixing common Y999 login and register problems
            </h2>
            <p>{fix}</p>
            <div className="auth-problems">
              {PROBLEMS.map((p) => (
                <article key={p.q} className="card auth-problem">
                  <h3 className="card__title">{p.q}</h3>
                  <p className="card__text">{p.a}</p>
                </article>
              ))}
            </div>
          </section>

          <aside className="takeaways" aria-labelledby="safe-title">
            <h2 id="safe-title">
              <KeyRound size={22} aria-hidden="true" className="auth-h2-icon" /> Keep your Y999 account safe
            </h2>
            <ul>
              {SAFETY.map((t) => (
                <li key={t}>
                  <CheckCircle2 size={18} aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
          </aside>

          <section className="article__section" aria-labelledby="lr-faq-title">
            <h2 id="lr-faq-title">Y999 login and register FAQ</h2>
            {FAQ.map((f) => (
              <div key={f.q} className="auth-faq">
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </section>

          <div className="rg-banner auth-final">
            <span className="rg-banner__icon" aria-hidden="true">
              <ShieldCheck size={34} />
            </span>
            <div className="rg-banner__text">
              <h2>Ready to start?</h2>
              <p>
                New here? Register first. No app yet? Read the <Link to="/guide/how-to-download-safely">Y999 download guide</Link>{' '}
                before you install anything.
              </p>
            </div>
            <div className="auth-final__actions">
              <AuthButtons />
              <DownloadLink className="btn btn--download btn--md" label="Download the Y999 app">
                <Download size={18} aria-hidden="true" /> Download App
              </DownloadLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="lr-related-title">
        <div className="container">
          <h2 id="lr-related-title" className="section__title">
            Detailed Y999 account guides
          </h2>
          <div className="grid grid--3">
            {RELATED.map((slug, i) => (
              <GuideCard key={slug} guide={getGuide(slug)} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
