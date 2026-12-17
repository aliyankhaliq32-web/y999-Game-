import { Clock, Heart, Lock, FileText, DownloadCloud, LifeBuoy } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import { ShieldArt } from '../components/Illustrations';
import usePageMeta from '../hooks/usePageMeta';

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

export default function Safety() {
  usePageMeta({
    title: 'Responsible Gaming – Y999 Game Safety Tips',
    description:
      'Responsible gaming at Y999 Game: set limits, play for entertainment, protect your information, understand platform rules and avoid unofficial downloads.',
    path: '/safety',
  });

  return (
    <>
      <PageHeader
        eyebrow="Safety first"
        title="Responsible Gaming"
        subtitle="Online gaming should always be safe, balanced and enjoyable. These simple habits help you stay in control."
        art={<ShieldArt className="page-hero__svg page-hero__svg--sm" />}
      />

      <section className="section section--top-tight" aria-label="Responsible gaming tips">
        <div className="container">
          <div className="safety-list">
            {TIPS.map(({ icon: Icon, title, text }, i) => (
              <article key={title} className="card safety-item">
                <span className="icon-tile" aria-hidden="true">
                  <Icon size={24} />
                </span>
                <div>
                  <span className="safety-item__num">0{i + 1}</span>
                  <h2 className="safety-item__title">{title}</h2>
                  <p className="card__text">{text}</p>
                </div>
              </article>
            ))}
          </div>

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
