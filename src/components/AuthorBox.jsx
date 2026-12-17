import { BadgeCheck, BookOpen, Download, ShieldCheck, Sparkles, Youtube, Send, Globe } from 'lucide-react';
import { AUTHOR } from '../data/site';
import { img } from '../data/images';

const HIGHLIGHTS = [
  { icon: BookOpen, label: 'Game Guides & Reviews' },
  { icon: Download, label: 'Download & Registration Help' },
  { icon: ShieldCheck, label: 'Safe & Trusted Information' },
  { icon: Sparkles, label: 'Latest Updates & Features' },
];

// X has no icon in lucide, so it uses a small inline logo.
const XIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.36 5.77L17.75 3Zm-1.08 16.17h1.7L7.4 4.74H5.58l11.09 14.43Z" />
  </svg>
);

const SOCIALS = [
  { key: 'youtube', label: 'YouTube', icon: Youtube },
  { key: 'x', label: 'X', icon: XIcon },
  { key: 'telegram', label: 'Telegram', icon: Send },
  { key: 'website', label: 'Website', icon: Globe },
];

export default function AuthorBox() {
  const fullName = `${AUTHOR.firstName} ${AUTHOR.lastName}`;
  const socials = SOCIALS.filter((s) => AUTHOR.socials[s.key]);

  return (
    <section className="section section--tight" aria-labelledby="author-title">
      <div className="container">
        <article className="author-box">
          <div className="author-box__top">
            <div className="author-box__photo">
              <div className="author-box__frame">
                {AUTHOR.photo ? (
                  <img src={img(AUTHOR.photo)} alt={`${fullName}, ${AUTHOR.role}`} loading="lazy" decoding="async" />
                ) : (
                  <PortraitPlaceholder label={fullName} />
                )}
              </div>
            </div>

            <div className="author-box__content">
              <p id="author-title" className="author-box__eyebrow">
                About the Author
              </p>
              <h2 className="author-box__name">
                <span>{AUTHOR.firstName.toUpperCase()}</span>{' '}
                <span className="text-green">{AUTHOR.lastName.toUpperCase()}</span>
                <BadgeCheck className="author-box__badge" size={26} aria-label="Verified author" />
              </h2>
              <p className="author-box__role">{AUTHOR.role}</p>
              <p className="author-box__bio">{AUTHOR.bio}</p>
              {socials.length > 0 && (
                <ul className="author-box__socials" aria-label={`${fullName} on social media`}>
                  {socials.map(({ key, label, icon: Icon }) => (
                    <li key={key}>
                      <a href={AUTHOR.socials[key]} target="_blank" rel="noopener noreferrer me" aria-label={`${fullName} on ${label}`}>
                        <Icon width={18} height={18} />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="author-box__art" aria-hidden="true">
              <CasinoArt />
            </div>
          </div>

          <ul className="author-box__highlights">
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <li key={label}>
                <span className="icon-tile">
                  <Icon size={20} aria-hidden="true" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}

function PortraitPlaceholder({ label }) {
  return (
    <svg viewBox="0 0 300 360" role="img" aria-label={`${label} portrait placeholder`} className="author-box__placeholder">
      <defs>
        <radialGradient id="pp-bg" cx="50%" cy="30%" r="80%">
          <stop offset="0" stopColor="#1c4a22" />
          <stop offset="1" stopColor="#050907" />
        </radialGradient>
        <linearGradient id="pp-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a221d" />
          <stop offset="1" stopColor="#0a0f0c" />
        </linearGradient>
      </defs>
      <rect width="300" height="360" fill="url(#pp-bg)" />
      <circle cx="150" cy="135" r="62" fill="#2a3a2f" />
      <path d="M40 360c6-78 52-120 110-120s104 42 110 120Z" fill="url(#pp-body)" stroke="#39FF14" strokeOpacity="0.35" strokeWidth="2" />
      <path d="M128 242l22 34 22-34" fill="none" stroke="#39FF14" strokeOpacity="0.5" strokeWidth="3" />
      <text x="150" y="150" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="44" fill="#39FF14">
        SA
      </text>
    </svg>
  );
}

function CasinoArt() {
  return (
    <svg viewBox="0 0 320 300">
      <defs>
        <linearGradient id="ca-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe27a" />
          <stop offset="1" stopColor="#c8901c" />
        </linearGradient>
        <filter id="ca-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <circle cx="170" cy="160" r="120" fill="#39FF14" opacity="0.08" filter="url(#ca-glow)" />
      {/* crown */}
      <g className="float-slow">
        <path d="M120 78 L132 38 L152 62 L170 26 L188 62 L208 38 L220 78 Z" fill="url(#ca-gold)" stroke="#8a5d0f" strokeWidth="2" strokeLinejoin="round" />
        <rect x="118" y="76" width="104" height="14" rx="4" fill="url(#ca-gold)" stroke="#8a5d0f" strokeWidth="2" />
        <circle cx="170" cy="83" r="5" fill="#39FF14" />
      </g>
      {/* cards */}
      <g className="float-mid">
        <g transform="rotate(-14 130 180)">
          <rect x="88" y="112" width="84" height="118" rx="10" fill="#fff" />
          <text x="100" y="138" fontFamily="Arial" fontWeight="900" fontSize="20" fill="#111">A</text>
          <text x="130" y="192" textAnchor="middle" fontSize="44" fill="#111">♠</text>
        </g>
        <g transform="rotate(10 200 180)">
          <rect x="160" y="116" width="84" height="118" rx="10" fill="#fff" stroke="#39FF14" strokeWidth="2" />
          <text x="172" y="142" fontFamily="Arial" fontWeight="900" fontSize="20" fill="#d4202a">A</text>
          <text x="202" y="196" textAnchor="middle" fontSize="44" fill="#d4202a">♥</text>
        </g>
      </g>
      {/* chips */}
      <g className="float-fast">
        {[0, 9, 18].map((dy) => (
          <g key={dy} transform={`translate(70 ${246 - dy})`}>
            <ellipse rx="34" ry="11" fill="#1d7a10" stroke="#39FF14" strokeWidth="2" />
            <ellipse rx="34" ry="11" fill="none" stroke="#fff" strokeWidth="4" strokeDasharray="8 10" opacity="0.8" />
          </g>
        ))}
      </g>
      {/* spade token */}
      <g transform="translate(262 230)">
        <circle r="30" fill="#0e2a12" stroke="#39FF14" strokeWidth="3" />
        <circle r="22" fill="none" stroke="#39FF14" strokeWidth="1.5" strokeDasharray="4 5" />
        <text y="11" textAnchor="middle" fontSize="30" fill="#39FF14">♠</text>
      </g>
      {/* coins */}
      <circle cx="248" cy="88" r="12" fill="url(#ca-gold)" stroke="#8a5d0f" strokeWidth="1.5" />
      <circle cx="270" cy="110" r="8" fill="url(#ca-gold)" stroke="#8a5d0f" strokeWidth="1.5" />
      <circle cx="58" cy="120" r="9" fill="url(#ca-gold)" stroke="#8a5d0f" strokeWidth="1.5" />
    </svg>
  );
}
