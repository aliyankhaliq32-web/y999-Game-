// Lightweight inline SVG illustrations (no image downloads needed).
const G = '#39FF14';
const CARD = '#101713';
const DARK = '#102014';
const BORDER = '#25352A';

export function HeroArt({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 520 460"
      role="img"
      aria-labelledby="hero-art-title"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id="hero-art-title">
        Y999 Game illustration with a slot machine, crown, playing cards, dice and a gaming controller
      </title>
      {/* backdrop */}
      <circle cx="260" cy="230" r="200" fill={DARK} />
      <circle cx="260" cy="230" r="200" fill="none" stroke={BORDER} strokeWidth="2" />
      <circle cx="260" cy="230" r="150" fill="none" stroke={BORDER} strokeDasharray="4 10" />

      {/* crown */}
      <g className="float-slow">
        <path
          d="M205 92 L220 42 L245 74 L260 30 L275 74 L300 42 L315 92 Z"
          fill={G}
          stroke="#0a1a0c"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <rect x="203" y="90" width="114" height="14" rx="4" fill={G} />
        <circle cx="220" cy="40" r="6" fill="#fff" />
        <circle cx="260" cy="28" r="7" fill="#fff" />
        <circle cx="300" cy="40" r="6" fill="#fff" />
      </g>

      {/* slot machine */}
      <g>
        <rect x="160" y="118" width="200" height="220" rx="22" fill={CARD} stroke={G} strokeWidth="3" />
        <rect x="178" y="134" width="164" height="34" rx="10" fill={DARK} stroke={BORDER} />
        <text x="260" y="158" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="20" fill="#fff">
          Y<tspan fill={G}>999</tspan>
        </text>
        {/* reels */}
        <rect x="178" y="182" width="164" height="86" rx="12" fill="#050907" stroke={BORDER} />
        <rect x="186" y="190" width="46" height="70" rx="8" fill={DARK} />
        <rect x="237" y="190" width="46" height="70" rx="8" fill={DARK} />
        <rect x="288" y="190" width="46" height="70" rx="8" fill={DARK} />
        <text x="209" y="238" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="34" fill={G}>
          7
        </text>
        {/* cherry */}
        <path d="M262 208 Q268 214 266 226 M262 208 Q256 216 252 228" stroke={G} strokeWidth="2.5" fill="none" />
        <circle cx="251" cy="234" r="8" fill="#fff" />
        <circle cx="268" cy="232" r="8" fill={G} />
        <text x="311" y="232" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="15" fill="#fff">
          BAR
        </text>
        <line x1="178" y1="225" x2="342" y2="225" stroke={G} strokeOpacity="0.35" strokeWidth="2" />
        {/* buttons */}
        <rect x="186" y="284" width="148" height="34" rx="10" fill={DARK} stroke={BORDER} />
        <circle cx="210" cy="301" r="8" fill={G} />
        <circle cx="236" cy="301" r="8" fill="#fff" fillOpacity="0.8" />
        <rect x="258" y="294" width="64" height="14" rx="7" fill={G} />
        {/* lever */}
        <path d="M360 230 H382 V160" stroke={BORDER} strokeWidth="8" strokeLinecap="round" fill="none" />
        <circle cx="382" cy="152" r="12" fill={G} />
      </g>

      {/* playing cards */}
      <g className="float-mid">
        <g transform="rotate(-18 92 250)">
          <rect x="52" y="190" width="80" height="112" rx="10" fill="#fff" />
          <text x="66" y="216" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="20" fill="#050907">
            K
          </text>
          <text x="92" y="268" textAnchor="middle" fontSize="36" fill="#050907">
            ♣
          </text>
        </g>
        <g transform="rotate(-4 120 260)">
          <rect x="84" y="200" width="80" height="112" rx="10" fill={CARD} stroke={G} strokeWidth="3" />
          <text x="98" y="226" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="20" fill={G}>
            A
          </text>
          <text x="124" y="280" textAnchor="middle" fontSize="38" fill={G}>
            ♠
          </text>
        </g>
      </g>

      {/* dice */}
      <g className="float-fast">
        <g transform="rotate(14 420 330)">
          <rect x="386" y="296" width="68" height="68" rx="14" fill={G} />
          <circle cx="404" cy="314" r="6" fill="#050907" />
          <circle cx="420" cy="330" r="6" fill="#050907" />
          <circle cx="436" cy="346" r="6" fill="#050907" />
        </g>
        <g transform="rotate(-12 448 248)">
          <rect x="422" y="222" width="52" height="52" rx="11" fill="#fff" />
          <circle cx="436" cy="236" r="5" fill="#050907" />
          <circle cx="460" cy="236" r="5" fill="#050907" />
          <circle cx="436" cy="260" r="5" fill="#050907" />
          <circle cx="460" cy="260" r="5" fill="#050907" />
        </g>
      </g>

      {/* controller */}
      <g className="float-mid">
        <path
          d="M118 360 Q118 338 142 338 H250 Q274 338 274 360 L284 404 Q288 428 266 430 Q252 431 240 414 L228 398 H164 L152 414 Q140 431 126 430 Q104 428 108 404 Z"
          fill={CARD}
          stroke={G}
          strokeWidth="3"
        />
        <rect x="140" y="368" width="30" height="10" rx="3" fill="#fff" />
        <rect x="150" y="358" width="10" height="30" rx="3" fill="#fff" />
        <circle cx="236" cy="364" r="6" fill={G} />
        <circle cx="250" cy="378" r="6" fill={G} />
        <circle cx="222" cy="378" r="6" fill="#fff" fillOpacity="0.8" />
        <circle cx="236" cy="392" r="6" fill="#fff" fillOpacity="0.8" />
      </g>

      {/* sparkles */}
      <g fill={G}>
        <path d="M440 120 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z" />
        <path d="M80 130 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" opacity="0.7" />
        <circle cx="470" cy="190" r="3" />
        <circle cx="60" cy="330" r="3" opacity="0.6" />
      </g>
    </svg>
  );
}

export function ControllerArt({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 420 300" role="img" aria-labelledby="ctrl-title" xmlns="http://www.w3.org/2000/svg">
      <title id="ctrl-title">Gaming controller illustration for the Y999 Game Guide</title>
      <ellipse cx="210" cy="160" rx="190" ry="120" fill={DARK} />
      <g className="float-slow">
        <path
          d="M80 120 Q80 80 125 80 H295 Q340 80 340 120 L360 200 Q368 250 326 252 Q298 254 278 222 L262 196 H158 L142 222 Q122 254 94 252 Q52 250 60 200 Z"
          fill={CARD}
          stroke={G}
          strokeWidth="4"
        />
        <rect x="108" y="128" width="52" height="16" rx="5" fill="#fff" />
        <rect x="126" y="110" width="16" height="52" rx="5" fill="#fff" />
        <circle cx="290" cy="116" r="11" fill={G} />
        <circle cx="314" cy="140" r="11" fill={G} />
        <circle cx="266" cy="140" r="11" fill="#fff" fillOpacity="0.85" />
        <circle cx="290" cy="164" r="11" fill="#fff" fillOpacity="0.85" />
        <circle cx="178" cy="182" r="18" fill={DARK} stroke={BORDER} strokeWidth="3" />
        <circle cx="242" cy="182" r="18" fill={DARK} stroke={BORDER} strokeWidth="3" />
        <rect x="190" y="118" width="40" height="10" rx="5" fill={BORDER} />
      </g>
      <g fill={G}>
        <path d="M370 60 l5 12 12 5 -12 5 -5 12 -5 -12 -12 -5 12 -5z" />
        <path d="M44 70 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" opacity="0.7" />
      </g>
    </svg>
  );
}

export function ShieldArt({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 360 380" role="img" aria-labelledby="shield-title" xmlns="http://www.w3.org/2000/svg">
      <title id="shield-title">Green shield illustration representing responsible and safe gaming</title>
      <circle cx="180" cy="190" r="170" fill={DARK} />
      <circle cx="180" cy="190" r="170" fill="none" stroke={BORDER} strokeWidth="2" />
      <g className="float-slow">
        <path
          d="M180 50 L290 92 V180 Q290 270 180 330 Q70 270 70 180 V92 Z"
          fill={CARD}
          stroke={G}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <path
          d="M180 82 L262 113 V182 Q262 250 180 296 Z"
          fill={G}
          fillOpacity="0.12"
        />
        <path
          d="M132 190 L166 224 L232 154"
          fill="none"
          stroke={G}
          strokeWidth="16"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

export function AboutArt({ className = '' }) {
  const tiles = [
    [0, 0, true],
    [1, 0, false],
    [0, 1, false],
    [1, 1, true],
    [0, 2, true],
    [1, 2, false],
  ];
  return (
    <svg className={className} viewBox="0 0 420 380" role="img" aria-labelledby="about-title" xmlns="http://www.w3.org/2000/svg">
      <title id="about-title">Mobile phone showing Y999 Game categories, with a playing card and dice</title>
      <circle cx="210" cy="190" r="175" fill={DARK} />
      {/* phone */}
      <g className="float-slow">
        <rect x="140" y="30" width="140" height="290" rx="24" fill={CARD} stroke={G} strokeWidth="4" />
        <rect x="186" y="42" width="48" height="8" rx="4" fill={BORDER} />
        <text x="160" y="82" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="16" fill="#fff">
          Y<tspan fill={G}>999</tspan>
        </text>
        {tiles.map(([cx, cy, on]) => (
          <rect
            key={`${cx}-${cy}`}
            x={156 + cx * 56}
            y={98 + cy * 62}
            width="50"
            height="54"
            rx="10"
            fill={on ? G : DARK}
            fillOpacity={on ? 0.9 : 1}
            stroke={on ? G : BORDER}
          />
        ))}
        <rect x="156" y="290" width="106" height="14" rx="7" fill={G} />
      </g>
      {/* card */}
      <g transform="rotate(-16 80 220)" className="float-mid">
        <rect x="40" y="170" width="76" height="104" rx="10" fill="#fff" />
        <text x="78" y="236" textAnchor="middle" fontSize="38" fill="#050907">
          ♥
        </text>
      </g>
      {/* die */}
      <g transform="rotate(14 340 250)" className="float-fast">
        <rect x="308" y="218" width="64" height="64" rx="14" fill={G} />
        <circle cx="326" cy="236" r="6" fill="#050907" />
        <circle cx="354" cy="236" r="6" fill="#050907" />
        <circle cx="340" cy="250" r="6" fill="#050907" />
        <circle cx="326" cy="264" r="6" fill="#050907" />
        <circle cx="354" cy="264" r="6" fill="#050907" />
      </g>
    </svg>
  );
}

/** Square thumbnail used for game and guide cards. */
export function Thumb({ icon: Icon, label, variant = 0 }) {
  return (
    <div className={`thumb thumb--v${variant % 3}`} role="img" aria-label={label}>
      <span className="thumb__ring" aria-hidden="true" />
      <Icon className="thumb__icon" aria-hidden="true" strokeWidth={1.6} />
    </div>
  );
}
