// Answers describe this website and general gaming safety only. They
// intentionally avoid platform-specific policies (bonuses, payments, limits)
// that are not verified.
export const faqGroups = [
  {
    title: 'General',
    items: [
      {
        question: 'What is Y999 Game?',
        answer:
          'This website is an informational guide for Y999 Game. It introduces different gaming categories, explains how common game types work and shares responsible gaming tips. The site itself does not host real-money games, accounts or payments.',
      },
      {
        question: 'Is this website free to use?',
        answer:
          'Yes. Every page, guide and article on this website is free to read. You do not need to pay, download anything or sign up to read it.',
      },
      {
        question: 'Who is this website for?',
        answer:
          'It is for adults aged 18 and over who want clear, simple information about online gaming categories, how games work and how to play responsibly.',
      },
      {
        question: 'Is this an official app or download page?',
        answer:
          'No. This website is a guide and does not host any app or APK files. The Download buttons open the external Y999 site in a new tab. Before you install anything, read our safety steps for APK files and never use links sent by strangers.',
      },
      {
        question: 'Is Y9999 or Y 999 the same as Y999?',
        answer:
          '“Y 999” is usually just Y999 typed with a space. “Y9999” is often a typing mistake, but it could also be a different app or website that we have not checked. This website covers Y999 only, so always check the exact name and web address before you download or log in.',
      },
    ],
  },
  {
    title: 'Games & Categories',
    items: [
      {
        question: 'How can I explore Y999 Games?',
        answer:
          'Open the Games page from the main menu. You can search by name or use the category filter buttons to browse Hot, Slot, Mini, Card, Fishing, Arcade, Adventure and Puzzle categories.',
      },
      {
        question: 'What types of games are available?',
        answer:
          'This guide covers eight categories: Hot Games, Slot Games, Mini Games, Card Games, Fishing Games, Arcade Games, Adventure Games and Puzzle Games. Individual titles listed on this site are placeholders for demonstration and are not a list of officially available games.',
      },
      {
        question: 'Why are games labelled “Demo”?',
        answer:
          'The game titles on this website are example entries used to show how categories, search and filters work. They are clearly labelled so nobody mistakes them for real, playable games.',
      },
      {
        question: 'Can I play games directly on this website?',
        answer:
          'No. This website is a guide. It explains game categories and gaming basics but does not launch or host any games.',
      },
      {
        question: 'Which category is best for beginners?',
        answer:
          'Mini games and puzzle games are usually the easiest to understand because their rules are simple. Our Game Guide explains each category so you can choose what suits you.',
      },
    ],
  },
  {
    title: 'Account & Access',
    items: [
      {
        question: 'Can I access Y999 on mobile?',
        answer:
          'Yes. This website is fully responsive and works in modern mobile browsers on phones and tablets without installing anything.',
      },
      {
        question: 'Do I need to register?',
        answer:
          'No. You can read every page of this website without an account. The Login and Register buttons open the external Y999 site in a new tab, and any account is created there, not on this website. This website does not collect or store your login details.',
      },
      {
        question: 'Does Y999 Game offer bonuses?',
        answer:
          'This website does not offer bonuses itself. Screenshots of the Y999 app (December 2026) show offers such as an invite-a-friend bonus of Rs600, an app download bonus of Rs100–999 and gift badges on registration. Our guide “Understanding Game Bonuses” lists them with screenshots. Offers can change, and their conditions are set by the app, so always read the full terms there first.',
      },
      {
        question: 'Does this website handle deposits or withdrawals?',
        answer:
          'No. This website does not process any payments, deposits or withdrawals. Never send money to anyone who claims to be acting for this website.',
      },
    ],
  },
  {
    title: 'Safety & Support',
    items: [
      {
        question: 'How can I contact support?',
        answer:
          'Use the form on the Contact Us page. Please note the form currently runs in demo mode: it checks your details but does not send messages until a real backend service is connected.',
      },
      {
        question: 'How can I play responsibly?',
        answer:
          'Treat gaming as entertainment, set time and spending limits before you start, take regular breaks and never chase losses. Visit our Responsible Gaming page for more practical tips.',
      },
      {
        question: 'How do I recognise a gaming scam?',
        answer:
          'Warning signs include promises of guaranteed wins, requests for passwords or one-time codes, pressure to pay quickly and links to download unknown apps. Read our guide “Spotting Scams and Fake Apps” for more detail.',
      },
      {
        question: 'Does this website collect my personal data?',
        answer:
          'No. There are no accounts, and the contact form is in demo mode, so the details you type are checked in your browser and not sent or stored anywhere. See our Privacy Policy for details.',
      },
    ],
  },
];

// Flat list, used for the homepage FAQ preview.
export const faqs = faqGroups.flatMap((g) => g.items);
