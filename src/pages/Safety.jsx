import { Clock, Heart, Lock, FileText, DownloadCloud, LifeBuoy, AlertTriangle, CheckSquare, Users, Timer } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import { ArtImage } from '../components/Illustrations';
import usePageMeta from '../hooks/usePageMeta';
import { autoLink } from '../seo/autoLink';

const TIPS = [
  {
    icon: Clock,
    title: 'Set Your Limits',
    text: 'Decide how much time and money you are willing to spend before you start, and stop when you reach that limit. Never play with money meant for bills, food or savings.',
  },
  {
    icon: Heart,
    title: 'Play for Entertainment',
    text: 'Gaming is a form of entertainment, not a way to earn income. Take regular breaks, never chase losses and stop if playing stops being fun.',
  },
  {
    icon: Lock,
    title: 'Protect Your Information',
    text: 'Use strong, unique passwords and never share one-time codes, banking details or ID documents through chats, social media or unknown websites.',
  },
  {
    icon: FileText,
    title: 'Understand Platform Rules',
    text: 'Before using any gaming platform, read its terms, age requirements and local laws that apply to you. If anything is unclear, ask before you continue.',
  },
  {
    icon: DownloadCloud,
    title: 'Avoid Unofficial Downloads',
    text: 'Only use trusted, official sources. Modified apps and APK files shared through unknown links can contain malware or steal your personal data.',
  },
];

const WARNING_SIGNS = [
  'Spending more time or money than you planned',
  'Trying to win back money you have lost',
  'Borrowing money or selling things to keep playing',
  'Feeling anxious, irritable or low when you are not playing',
  'Hiding how much you play from family or friends',
  'Missing sleep, work, study or important plans because of gaming',
];

const CHECKLIST = [
  'I have decided on a time limit for this session',
  'I have set a spending limit I can afford to lose',
  'I am playing for fun, not to solve money problems',
  'I feel calm and rested, not stressed or upset',
  'I will take a break at least every hour',
  'I know when I will stop today',
];

const TOOLS = [
  {
    icon: Timer,
    title: 'Use timers and reminders',
    text: 'Set an alarm on your phone before you start. Many phones also have built-in screen-time tools that show how long you spend in each app or website.',
  },
  {
    icon: CheckSquare,
    title: 'Use platform limit tools',
    text: 'Many gaming platforms offer deposit limits, session reminders, cool-off periods or self-exclusion. Check the official settings of any platform you use and turn them on.',
  },
  {
    icon: Users,
    title: 'Talk to someone',
    text: 'Sharing your limits with a friend or family member makes them easier to keep, and gives you someone to talk to if gaming starts to feel like a problem.',
  },
];

const TIP_TEXTS = autoLink(TIPS.map((t) => t.text), { self: '/safety' });

const BREADCRUMBS = [{ name: 'Responsible Gaming', path: '/safety' }];

export default function Safety() {
  usePageMeta({
    title: 'Responsible Gaming: Limits & Safety Tips | Y999 Game',
    description:
      'Responsible gaming made simple: set time and spending limits, spot the warning signs early, protect your information and use tools that keep you in control.',
    path: '/safety',
    breadcrumbs: BREADCRUMBS,
  });

  return (
    <>
      <PageHeader
        breadcrumbs={BREADCRUMBS}
        eyebrow="Safety first"
        title="Responsible Gaming"
        subtitle="Online gaming should always be safe, balanced and enjoyable. These simple habits help you stay in control."
        art={
          <ArtImage
            name="safety-shield"
            alt="Green shield with a checkmark, padlock and clock representing responsible gaming"
            width={358}
            height={486}
            eager
            className="page-hero__img"
          />
        }
      />

      <section className="section section--top-tight" aria-label="Responsible gaming tips">
        <div className="container">
          <div className="prose safety-intro">
            <h2 className="section__title">What responsible gaming means</h2>
            <p>
              Responsible gaming is about keeping play enjoyable and balanced. It means understanding that results
              in games of chance are random, deciding your limits before you start and making sure gaming never
              affects your health, finances, work or relationships. The five principles below are a simple
              foundation for safe play on any platform.
            </p>
          </div>
          <div className="safety-list">
            {TIPS.map(({ icon: Icon, title }, i) => (
              <article key={title} className="card safety-item">
                <span className="icon-tile" aria-hidden="true">
                  <Icon size={24} />
                </span>
                <div>
                  <span className="safety-item__num">0{i + 1}</span>
                  <h2 className="safety-item__title">{title}</h2>
                  <p className="card__text">{TIP_TEXTS[i]}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="safety-split">
            <section className="card safety-panel" aria-labelledby="signs-title">
              <div className="safety-panel__head">
                <span className="icon-tile icon-tile--warn" aria-hidden="true">
                  <AlertTriangle size={24} />
                </span>
                <h2 id="signs-title">Warning signs to watch for</h2>
              </div>
              <p className="card__text">
                Gaming is a problem when it stops being fun and starts causing harm. Be honest with yourself if any of
                these sound familiar:
              </p>
              <ul className="mini-list mini-list--warn">
                {WARNING_SIGNS.map((w) => (
                  <li key={w}>
                    <AlertTriangle size={15} aria-hidden="true" /> {w}
                  </li>
                ))}
              </ul>
            </section>

            <section className="card safety-panel" aria-labelledby="check-title">
              <div className="safety-panel__head">
                <span className="icon-tile" aria-hidden="true">
                  <CheckSquare size={24} />
                </span>
                <h2 id="check-title">Healthy gaming checklist</h2>
              </div>
              <p className="card__text">Run through this quick list before every session:</p>
              <ul className="mini-list">
                {CHECKLIST.map((c) => (
                  <li key={c}>
                    <CheckSquare size={15} aria-hidden="true" /> {c}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className="section__head section__head--spaced">
            <div>
              <h2 className="section__title">Tools that help you stay in control</h2>
              <p className="section__subtitle">Simple, practical ways to make your limits easier to keep.</p>
            </div>
          </div>
          <div className="grid grid--3">
            {TOOLS.map(({ icon: Icon, title, text }) => (
              <article key={title} className="card feature-card">
                <span className="icon-tile" aria-hidden="true">
                  <Icon size={24} />
                </span>
                <h3 className="card__title">{title}</h3>
                <p className="card__text">{text}</p>
              </article>
            ))}
          </div>

          <section className="prose prose--boxed" aria-labelledby="minors-title">
            <h2 id="minors-title">Protecting young people</h2>
            <p>
              Online gaming with real money is for adults only. If children or teenagers use your devices, keep your
              accounts logged out, do not save passwords in shared browsers and use parental controls offered by
              your phone, computer or internet provider. Talk openly with young people about online safety and the
              difference between games played for fun and gambling.
            </p>
            <p>
              Want to learn more? Read our guides on <Link to="/guide/responsible-gaming">responsible gaming habits</Link>,{' '}
              <Link to="/guide/online-gaming-tips">online gaming tips</Link>,{' '}
              <Link to="/guide/how-to-deposit-safely">safe deposits</Link>,{' '}
              <Link to="/guide/account-security-basics">account security</Link> and{' '}
              <Link to="/guide/spotting-scams-and-fake-apps">spotting scams and fake apps</Link>.
            </p>
          </section>

          <div className="rg-banner rg-banner--help">
            <span className="rg-banner__icon" aria-hidden="true">
              <LifeBuoy size={34} />
            </span>
            <div className="rg-banner__text">
              <h2>Need someone to talk to?</h2>
              <p>
                If gaming is affecting your health, finances or relationships, reach out to someone you trust or a
                local support organisation in your country. You are not alone. This website is intended for adults
                aged 18 and over.
              </p>
            </div>
            <Button to="/contact" variant="outline">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
