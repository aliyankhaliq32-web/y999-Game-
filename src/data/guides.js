import { Rocket, Cherry, Lightbulb, Smartphone, LayoutGrid, ShieldCheck } from 'lucide-react';

export const guides = [
  {
    slug: 'how-to-get-started',
    title: 'How to Get Started',
    icon: Rocket,
    readTime: '3 min read',
    excerpt: 'A simple walkthrough of the Y999 Game website: where things are and how to find what you need.',
    sections: [
      {
        heading: 'Find your way around',
        body: 'The main menu at the top of every page links to Games, Guide, Safety, FAQ, About and Contact. On phones, tap the menu icon in the top-right corner to open the same links.',
      },
      {
        heading: 'Browse game categories',
        body: 'The Games page groups content into categories such as Slot, Mini, Card and Fishing games. Use the search box or the filter buttons to narrow the list quickly.',
      },
      {
        heading: 'Learn before you play',
        body: 'Read the guides in this section to understand how each game type works, and review the Responsible Gaming page so you can set sensible limits from day one.',
      },
    ],
  },
  {
    slug: 'understanding-slot-games',
    title: 'Understanding Slot Games',
    icon: Cherry,
    readTime: '4 min read',
    excerpt: 'Reels, paylines, symbols and features: the basic ideas behind slot games, explained clearly.',
    sections: [
      {
        heading: 'Reels and symbols',
        body: 'A slot game shows rows of symbols on spinning reels. Classic designs use symbols like 7s, cherries and BAR icons, while modern designs often follow a theme.',
      },
      {
        heading: 'Paylines',
        body: 'A payline is a pattern across the reels. A result is decided by which symbols land on those lines. The number and shape of paylines differ between games.',
      },
      {
        heading: 'Results are random',
        body: 'Slot outcomes are random. There is no pattern, timing trick or system that can predict the next result, so treat every spin as entertainment, not income.',
      },
    ],
  },
  {
    slug: 'online-gaming-tips',
    title: 'Online Gaming Tips',
    icon: Lightbulb,
    readTime: '3 min read',
    excerpt: 'Practical habits that keep online gaming fun, safe and under your control.',
    sections: [
      {
        heading: 'Plan your session',
        body: 'Decide in advance how long you will play and stop when that time is up. Setting a phone timer is a simple way to stay on track.',
      },
      {
        heading: 'Keep your accounts secure',
        body: 'Use strong, unique passwords, never share login codes and be cautious with links sent through messages or social media.',
      },
      {
        heading: 'Take regular breaks',
        body: 'Short breaks help you stay focused and make better decisions. Step away from the screen, stretch and drink some water.',
      },
    ],
  },
  {
    slug: 'mobile-gaming-guide',
    title: 'Mobile Gaming Guide',
    icon: Smartphone,
    readTime: '3 min read',
    excerpt: 'How to get a smooth, secure gaming experience on your phone or tablet.',
    sections: [
      {
        heading: 'Use a modern browser',
        body: 'Keep your mobile browser updated for the best performance and the latest security fixes. This website works in any modern browser without an app.',
      },
      {
        heading: 'Avoid unofficial downloads',
        body: 'Do not install APK files or apps shared through unknown links. Unofficial downloads can contain malware or steal personal information.',
      },
      {
        heading: 'Watch your data and battery',
        body: 'Games can use a lot of data and battery. Connect to trusted Wi-Fi when possible and avoid public networks for anything involving personal details.',
      },
    ],
  },
  {
    slug: 'exploring-game-categories',
    title: 'Exploring Game Categories',
    icon: LayoutGrid,
    readTime: '4 min read',
    excerpt: 'From slots to puzzles, a quick look at what makes each gaming category different.',
    sections: [
      {
        heading: 'Luck-based categories',
        body: 'Slot games and many hot games are mostly chance-based. They are quick to learn, and results cannot be influenced by skill.',
      },
      {
        heading: 'Skill and strategy',
        body: 'Card, puzzle and some arcade games reward focus, planning and practice. They are a good fit if you enjoy thinking ahead.',
      },
      {
        heading: 'Casual fun',
        body: 'Mini games and fishing games are designed for short, light sessions with simple controls and colourful visuals.',
      },
    ],
  },
  {
    slug: 'responsible-gaming',
    title: 'Responsible Gaming',
    icon: ShieldCheck,
    readTime: '3 min read',
    excerpt: 'Why limits matter and the simple steps that keep gaming a healthy form of entertainment.',
    sections: [
      {
        heading: 'Entertainment first',
        body: 'Gaming should be fun. If it stops feeling like entertainment, or starts to cause stress, it is a good moment to pause.',
      },
      {
        heading: 'Set clear limits',
        body: 'Decide on a time and spending limit before you start and stick to it. Never play with money you need for everyday costs.',
      },
      {
        heading: 'Know when to ask for help',
        body: 'If gaming is affecting your health, finances or relationships, talk to someone you trust or contact a local support organisation.',
      },
    ],
  },
];

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
