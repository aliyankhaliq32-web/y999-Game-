import { Link } from 'react-router-dom';

const g = (slug) => `/guide/${slug}`;

// Phrase → page. Earlier rules win when two could match the same words.
const RULES = [
  [/Responsible Gaming page/, '/safety'],
  [/Games page/, '/games'],
  [/Contact Us page/, '/contact'],
  [/Privacy Policy/, '/privacy'],
  [/Our Game Guide/, '/guide'],
  [/Understanding Game Bonuses/, g('understanding-game-bonuses')],
  [/Spotting Scams and Fake Apps/, g('spotting-scams-and-fake-apps')],
  [/two-step verification/i, g('account-security-basics')],
  [/(strong, unique|strong|long) passwords?/i, g('account-security-basics')],
  [/APK (files|links|download)|unofficial downloads|download unknown apps/i, g('how-to-download-safely')],
  [/create any account|sign-up page/i, g('how-to-register-an-account')],
  [/official login page|log in to an account|when you log in|fake login screens/i, g('how-to-login-securely')],
  [/deposit limits?|deposit match offers|payments, deposits or withdrawals|spending limits?/i, g('how-to-deposit-safely')],
  [/scam tactics|links shared in chat groups|fraud patterns|running a scam|clicking links in messages|steal personal information/i, g('spotting-scams-and-fake-apps')],
  [/JazzCash|Easypaisa/, g('y999-jazzcash-easypaisa-deposit')],
  [/free spins|loyalty or VIP rewards/i, g('understanding-game-bonuses')],
  [/slot games?/i, g('understanding-slot-games')],
  [/card games?/i, g('card-games-explained')],
  [/fishing games?/i, g('fishing-games-explained')],
  [/mini games?/i, g('mini-games-quick-guide')],
  [/RTP|results are random|random results|produced randomly/i, g('gaming-terms-glossary')],
  [/eight categories|mix of luck and skill|game categories|gaming categories/i, g('exploring-game-categories')],
  [/chase losses|responsible gaming(?! page)|borrow money to play/i, g('responsible-gaming')],
  [/regular breaks|session time|time limit|phone timer/i, g('online-gaming-tips')],
  [/mobile data|mobile browsers?|on their phones/i, g('mobile-gaming-guide')],
];

/**
 * Adds internal links to a page's paragraphs. Each page is linked once at most,
 * a page never links to itself, and `max` / `perText` keep the text readable.
 * Returns one React node per input text.
 */
export function autoLink(texts, { self, max = 6, perText = 2 } = {}) {
  const used = new Set([self]);
  let total = 0;

  return texts.map((text) => {
    const hits = [];
    for (const [pattern, to] of RULES) {
      if (total >= max || hits.length >= perText) break;
      if (used.has(to)) continue;
      const m = new RegExp(`(?<![\\w-])(?:${pattern.source})(?![\\w-])`, pattern.flags).exec(text);
      if (!m) continue;
      const start = m.index;
      const end = start + m[0].length;
      if (hits.some((h) => start < h.end && end > h.start)) continue;
      hits.push({ start, end, to });
      used.add(to);
      total += 1;
    }
    if (!hits.length) return text;

    hits.sort((a, b) => a.start - b.start);
    const nodes = [];
    let pos = 0;
    hits.forEach(({ start, end, to }) => {
      nodes.push(text.slice(pos, start));
      nodes.push(
        <Link key={to} to={to} className="inline-link">
          {text.slice(start, end)}
        </Link>
      );
      pos = end;
    });
    nodes.push(text.slice(pos));
    return nodes;
  });
}
