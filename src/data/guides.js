import {
  Rocket,
  Cherry,
  Lightbulb,
  Smartphone,
  LayoutGrid,
  ShieldCheck,
  Spade,
  Fish,
  Gamepad2,
  KeyRound,
  AlertTriangle,
  BookA,
  Gift,
  Download,
  UserPlus,
  LogIn,
  Wallet,
} from 'lucide-react';

/**
 * Guide articles. Content is general, educational information about online
 * gaming. It does not describe platform-specific rules, bonuses or payments.
 */
export const guides = [
  {
    slug: 'how-to-get-started',
    image: 'guide-get-started',
    title: 'How to Get Started',
    icon: Rocket,
    topic: 'Basics',
    readTime: '5 min read',
    excerpt: 'A simple walkthrough of the Y999 Game website: where things are and how to find what you need.',
    intro:
      'New to Y999 Game? This guide walks you through the website step by step so you can find game categories, read helpful articles and get answers without wasting time.',
    sections: [
      {
        heading: 'Find your way around',
        body: 'The main menu at the top of every page links to Games, Guide, Safety, FAQ, About and Contact. On phones and small tablets, tap the menu icon in the top-right corner to open the same links. The Y999 logo always takes you back to the homepage.',
      },
      {
        heading: 'Use search to save time',
        body: 'Tap the search icon in the header and type a word such as “slot”, “card” or “puzzle”. You will be taken straight to the Games page with matching results already filtered.',
      },
      {
        heading: 'Browse game categories',
        body: 'The Games page groups content into eight categories: Hot, Slot, Mini, Card, Fishing, Arcade, Adventure and Puzzle games. Use the filter buttons to show one category at a time, or combine a filter with a search term to narrow things down further.',
      },
      {
        heading: 'Learn before you play',
        body: 'Each game type works differently. Some are based purely on chance, while others reward practice and strategy. Reading the matching guide first helps you understand what to expect and choose games you will genuinely enjoy.',
      },
      {
        heading: 'Set your limits from day one',
        body: 'Before playing on any gaming platform, decide how much time and money you are comfortable spending. Our Responsible Gaming page explains simple habits that keep gaming fun and under your control.',
      },
    ],
    takeaways: [
      'Use the main menu or the search icon to move around quickly.',
      'Filter the Games page by category to focus on what interests you.',
      'Read the guide for a game type before you try it.',
      'Set time and spending limits before you start.',
    ],
  },
  {
    slug: 'understanding-slot-games',
    image: 'guide-slot-games',
    title: 'Understanding Slot Games',
    icon: Cherry,
    topic: 'Game types',
    readTime: '6 min read',
    excerpt: 'Reels, paylines, symbols and features: the basic ideas behind slot games, explained clearly.',
    intro:
      'Slot games are one of the most recognisable types of online game. They are simple to start, but it helps to understand the main terms and, most importantly, that every result is random.',
    sections: [
      {
        heading: 'Reels and symbols',
        body: 'A slot game shows columns of symbols, called reels, that spin and stop. Classic designs use symbols such as 7s, cherries, bells and BAR icons, while modern slots usually follow a theme like adventure, fruit, space or mythology.',
      },
      {
        heading: 'Paylines and ways to win',
        body: 'A payline is a line across the reels. A result is decided by which symbols land on those lines. Some games have a few fixed lines, others have dozens, and some use a “ways” system where matching symbols on neighbouring reels count in any position.',
      },
      {
        heading: 'Special symbols and features',
        body: 'Many slots include special symbols. A wild usually substitutes for other symbols, while a scatter can trigger a feature no matter where it lands. Features such as free spins or bonus rounds vary from game to game, so always read the game’s own information screen.',
      },
      {
        heading: 'Volatility and RTP',
        body: 'Volatility describes how a game tends to behave: low-volatility games give smaller results more often, high-volatility games give larger results less often. RTP (return to player) is a long-term theoretical percentage calculated over a very large number of spins. It does not predict what happens in a single session.',
      },
      {
        heading: 'Results are random',
        body: 'Slot outcomes are produced randomly. There is no pattern, timing trick, “hot” machine or betting system that can predict or change the next result. Treat every spin as entertainment, never as a way to make money.',
      },
    ],
    takeaways: [
      'Reels, symbols and paylines decide each result.',
      'Wilds, scatters and features differ between games: read the info screen.',
      'RTP is a long-term average, not a promise for one session.',
      'No strategy can predict a random result.',
    ],
  },
  {
    slug: 'online-gaming-tips',
    image: 'guide-gaming-tips',
    title: 'Online Gaming Tips',
    icon: Lightbulb,
    topic: 'Tips',
    readTime: '5 min read',
    excerpt: 'Practical habits that keep online gaming fun, safe and under your control.',
    intro:
      'A few simple habits make a big difference to how enjoyable online gaming feels. These tips apply to any platform and any type of game.',
    sections: [
      {
        heading: 'Plan your session',
        body: 'Decide in advance how long you will play and stop when that time is up. Setting a phone timer or alarm is an easy way to stay on track, especially late at night when time passes quickly.',
      },
      {
        heading: 'Start with games you understand',
        body: 'Choose games whose rules you already know, or take a few minutes to read how they work first. Understanding a game makes it more enjoyable and helps you avoid surprises.',
      },
      {
        heading: 'Keep your accounts secure',
        body: 'Use strong, unique passwords and turn on two-step verification wherever it is offered. Never share login codes with anyone, including people claiming to be support staff.',
      },
      {
        heading: 'Take regular breaks',
        body: 'Short breaks help you stay focused and make clear decisions. Every 30 to 60 minutes, step away from the screen, stretch, rest your eyes and drink some water.',
      },
      {
        heading: 'Play when you feel good',
        body: 'Avoid gaming when you are tired, stressed, upset or have been drinking alcohol. These states make it harder to keep to your limits and enjoy the experience.',
      },
    ],
    takeaways: [
      'Set a time limit and use an alarm to stick to it.',
      'Learn a game’s rules before you play.',
      'Protect accounts with strong passwords and two-step verification.',
      'Take breaks and avoid playing when tired or upset.',
    ],
  },
  {
    slug: 'mobile-gaming-guide',
    image: 'guide-mobile',
    title: 'Mobile Gaming Guide',
    icon: Smartphone,
    topic: 'Mobile',
    readTime: '5 min read',
    excerpt: 'How to get a smooth, secure gaming experience on your phone or tablet.',
    intro:
      'Most people now browse and play on their phones. This guide covers how to keep mobile gaming smooth, secure and comfortable.',
    sections: [
      {
        heading: 'Use a modern, updated browser',
        body: 'Keep your phone’s operating system and browser updated for the best performance and the latest security fixes. This website works in any modern mobile browser without installing an app.',
      },
      {
        heading: 'Avoid unofficial downloads',
        body: 'Do not install APK files or apps shared through unknown links, chat groups or pop-up ads. Unofficial downloads can contain malware, show fake login screens or steal personal information.',
      },
      {
        heading: 'Use trusted networks',
        body: 'Public Wi-Fi in cafés, stations or hotels can be insecure. Use mobile data or a trusted home network whenever you log in to an account or enter personal details.',
      },
      {
        heading: 'Watch your data and battery',
        body: 'Games with rich graphics can use a lot of mobile data and battery. Lower the screen brightness, close apps you are not using and check your data usage in your phone settings.',
      },
      {
        heading: 'Look after your comfort',
        body: 'Hold your phone at eye level when you can, use a comfortable grip and take regular breaks to rest your eyes, hands and neck. Turning on night mode in the evening can also reduce eye strain.',
      },
    ],
    takeaways: [
      'Keep your phone and browser up to date.',
      'Never install apps or APKs from unknown links.',
      'Avoid public Wi-Fi for logins and personal details.',
      'Manage data, battery and screen time.',
    ],
  },
  {
    slug: 'exploring-game-categories',
    image: 'guide-categories',
    title: 'Exploring Game Categories',
    icon: LayoutGrid,
    topic: 'Game types',
    readTime: '6 min read',
    excerpt: 'From slots to puzzles, a quick look at what makes each gaming category different.',
    intro:
      'Y999 Game organises content into eight categories. Knowing what makes each one different helps you pick games that match your mood and the time you have.',
    sections: [
      {
        heading: 'Chance-based categories',
        body: 'Slot games and many titles in Hot Games are mostly chance-based. They are quick to learn and fast-paced, and skill does not change the outcome. They suit players who want simple, light entertainment.',
      },
      {
        heading: 'Skill and strategy categories',
        body: 'Card games, puzzle games and many arcade games reward focus, planning and practice. If you enjoy thinking ahead, learning patterns and improving over time, these categories are a good fit.',
      },
      {
        heading: 'Casual and quick categories',
        body: 'Mini games are designed for short sessions with simple controls, making them ideal for a quick break. Fishing games combine colourful visuals with easy, arcade-style shooting action.',
      },
      {
        heading: 'Story and exploration',
        body: 'Adventure games focus on progress: exploring new areas, completing quests and unlocking levels. They usually take longer to play, so they suit relaxed sessions when you have more time.',
      },
      {
        heading: 'Finding what suits you',
        body: 'Try a few categories and notice which ones you genuinely enjoy. There is no “best” category: the right choice is the one that feels fun and fits comfortably within your limits.',
      },
    ],
    takeaways: [
      'Slot and hot games are mostly chance-based.',
      'Card, puzzle and arcade games reward skill and practice.',
      'Mini and fishing games are built for short, casual sessions.',
      'Adventure games suit longer, relaxed play.',
    ],
  },
  {
    slug: 'responsible-gaming',
    image: 'guide-responsible',
    title: 'Responsible Gaming',
    icon: ShieldCheck,
    topic: 'Safety',
    readTime: '5 min read',
    excerpt: 'Why limits matter and the simple steps that keep gaming a healthy form of entertainment.',
    intro:
      'Responsible gaming means keeping gaming fun, balanced and within limits you have chosen. These steps help you stay in control.',
    sections: [
      {
        heading: 'Entertainment first',
        body: 'Gaming should be fun. If it stops feeling like entertainment, starts causing stress or becomes the main way you deal with boredom or worry, it is a good moment to pause.',
      },
      {
        heading: 'Set clear limits',
        body: 'Decide on a time and spending limit before you start, and stick to it. Never play with money you need for rent, bills, food or savings, and never borrow money to play.',
      },
      {
        heading: 'Never chase losses',
        body: 'Trying to win back money you have lost usually leads to spending more than planned. Accept losses as the cost of entertainment and end the session when you reach your limit.',
      },
      {
        heading: 'Keep a balance',
        body: 'Make sure gaming does not replace sleep, work, study, exercise or time with family and friends. A healthy routine leaves room for many different activities.',
      },
      {
        heading: 'Know when to ask for help',
        body: 'If gaming is affecting your health, finances or relationships, talk to someone you trust or contact a local support organisation. Asking for help early is a sign of strength.',
      },
    ],
    takeaways: [
      'Play for fun, not to make money.',
      'Set time and money limits before you start.',
      'Never chase losses or borrow to play.',
      'Reach out for support if gaming stops being fun.',
    ],
  },
  {
    slug: 'card-games-explained',
    image: 'guide-card-games',
    title: 'Card Games Explained',
    icon: Spade,
    topic: 'Game types',
    readTime: '5 min read',
    excerpt: 'Hands, rankings and table basics: a beginner-friendly introduction to online card games.',
    intro:
      'Card games are among the oldest forms of entertainment. Online versions keep the familiar rules while adding clear layouts and helpful prompts.',
    sections: [
      {
        heading: 'The standard deck',
        body: 'Most card games use a standard 52-card deck with four suits: spades, hearts, diamonds and clubs. Each suit has cards from 2 to 10 plus the Jack, Queen, King and Ace. Some games add jokers or use several decks.',
      },
      {
        heading: 'Hands and rankings',
        body: 'Many card games are about building the best “hand”, a group of cards that follow a ranking. Learning which hands beat others is the first step to understanding any card game.',
      },
      {
        heading: 'Luck and skill together',
        body: 'The cards you receive are random, but decisions such as which cards to keep or when to fold can matter. This mix of luck and skill is what makes card games interesting.',
      },
      {
        heading: 'Learn one game at a time',
        body: 'Rules differ between card games, even ones that look similar. Focus on one game, read its rules carefully and practise in a relaxed way before trying another.',
      },
      {
        heading: 'Keep it friendly',
        body: 'If a card game includes chat or other players, stay respectful, never share personal information and report anyone who behaves inappropriately.',
      },
    ],
    takeaways: [
      'A standard deck has 52 cards in four suits.',
      'Learn hand rankings before playing.',
      'Card games mix random deals with player decisions.',
      'Master one game’s rules before moving to another.',
    ],
  },
  {
    slug: 'fishing-games-explained',
    image: 'guide-fishing',
    title: 'Fishing Games Explained',
    icon: Fish,
    topic: 'Game types',
    readTime: '4 min read',
    excerpt: 'Colourful underwater worlds and arcade-style action: how fishing games usually work.',
    intro:
      'Fishing games are arcade-style games set in bright underwater scenes. They are easy to pick up and popular for their colourful visuals.',
    sections: [
      {
        heading: 'The basic idea',
        body: 'In most fishing games you control a cannon or similar tool at the edge of the screen and aim at fish and sea creatures swimming past. Different creatures have different values and behaviours.',
      },
      {
        heading: 'Simple controls',
        body: 'Aiming is usually done by tapping or clicking where you want to shoot. Many games also let you change the power of each shot, which affects how much each shot costs in that game.',
      },
      {
        heading: 'Special creatures and events',
        body: 'Larger creatures and “boss” characters often appear for a limited time. Some games include special events or effects. Every game is different, so check its own rules screen.',
      },
      {
        heading: 'Watch your pace',
        body: 'Fishing games are fast and it is easy to keep tapping without noticing how much you are using. Keep an eye on your balance and session time, and stop when you reach your limit.',
      },
    ],
    takeaways: [
      'Aim at swimming creatures with simple tap or click controls.',
      'Creatures have different values and behaviours.',
      'Read each game’s rules screen for its specific features.',
      'The fast pace makes limits especially important.',
    ],
  },
  {
    slug: 'mini-games-quick-guide',
    image: 'guide-mini-games',
    title: 'Mini Games Quick Guide',
    icon: Gamepad2,
    topic: 'Game types',
    readTime: '4 min read',
    excerpt: 'Short, simple and fun: what mini games are and how to enjoy them in a few minutes.',
    intro:
      'Mini games are small games built for short sessions. They are a great choice when you only have a few minutes to relax.',
    sections: [
      {
        heading: 'What makes a mini game',
        body: 'Mini games usually have one simple goal, a few clear rules and rounds that last seconds or minutes. Common styles include tapping, matching, guessing and timing challenges.',
      },
      {
        heading: 'Easy to learn',
        body: 'Because the rules are simple, you can usually understand a mini game within a round or two. This makes them friendly for beginners and players who prefer light entertainment.',
      },
      {
        heading: 'Quick rounds add up',
        body: 'Short rounds can make it easy to keep playing “just one more”. Decide on a number of rounds or a time limit before you begin.',
      },
      {
        heading: 'Perfect for breaks',
        body: 'Mini games fit naturally into short breaks, but they work best as a break from other activities, not a replacement for rest, sleep or time with others.',
      },
    ],
    takeaways: [
      'Mini games have simple goals and short rounds.',
      'They are beginner-friendly and quick to learn.',
      'Set a round or time limit to avoid “just one more”.',
    ],
  },
  {
    slug: 'account-security-basics',
    image: 'guide-security',
    title: 'Account Security Basics',
    icon: KeyRound,
    topic: 'Safety',
    readTime: '5 min read',
    excerpt: 'Strong passwords, two-step verification and other simple ways to protect your gaming accounts.',
    intro:
      'Your gaming accounts can hold personal details and payment information. A few security basics go a long way in keeping them safe.',
    sections: [
      {
        heading: 'Create strong, unique passwords',
        body: 'Use a long password, ideally 12 characters or more, that mixes words, numbers and symbols. Never reuse the same password across different websites, so one leak cannot unlock everything.',
      },
      {
        heading: 'Use a password manager',
        body: 'A password manager can create and remember strong passwords for you. Many phones and browsers include one built in.',
      },
      {
        heading: 'Turn on two-step verification',
        body: 'Two-step verification adds a second check, such as a code sent to your phone, when you log in. Even if someone learns your password, they still cannot get in without that code.',
      },
      {
        heading: 'Never share codes',
        body: 'Real support teams will never ask for your password or one-time codes. If someone asks, even if they say they are from a gaming platform, stop and do not reply.',
      },
      {
        heading: 'Log out on shared devices',
        body: 'Always log out when using a shared or public computer or phone, and do not let browsers save your password on devices other people use.',
      },
    ],
    takeaways: [
      'Use long, unique passwords for every account.',
      'Turn on two-step verification wherever possible.',
      'Never share passwords or one-time codes with anyone.',
      'Log out on shared devices.',
    ],
  },
  {
    slug: 'spotting-scams-and-fake-apps',
    image: 'guide-scams',
    title: 'Spotting Scams and Fake Apps',
    icon: AlertTriangle,
    topic: 'Safety',
    readTime: '5 min read',
    excerpt: 'Learn the warning signs of fake gaming apps, phishing links and “guaranteed win” offers.',
    intro:
      'Scammers often target gaming fans with fake apps, copycat websites and unrealistic promises. Knowing the warning signs helps you stay safe.',
    sections: [
      {
        heading: '“Guaranteed wins” are always fake',
        body: 'No one can guarantee wins, sell “winning patterns” or predict random results. Anyone offering hacks, tricks or secret methods for money is running a scam.',
      },
      {
        heading: 'Check website addresses carefully',
        body: 'Copycat websites often use addresses that look almost right, with an extra letter, a dash or a different ending. Type addresses yourself or use saved bookmarks instead of clicking links in messages.',
      },
      {
        heading: 'Be wary of APK links',
        body: 'Apps shared as APK files through chat groups, social media or pop-up ads are a common way to spread malware. Only download from official, trusted sources.',
      },
      {
        heading: 'Watch for pressure and urgency',
        body: 'Messages that say “act now”, “your account will be blocked” or “limited offer, pay today” are designed to rush you. Slow down, and check through official channels before doing anything.',
      },
      {
        heading: 'What to do if something feels wrong',
        body: 'Stop, do not send money or codes, change your passwords and contact the official platform through its verified website. If you have lost money, contact your bank and local authorities.',
      },
    ],
    takeaways: [
      'Anyone promising guaranteed wins is a scammer.',
      'Double-check website addresses before logging in.',
      'Avoid APK files from unknown links.',
      'Urgency and pressure are warning signs.',
    ],
  },
  {
    slug: 'gaming-terms-glossary',
    image: 'guide-glossary',
    title: 'Gaming Terms Glossary',
    icon: BookA,
    topic: 'Basics',
    readTime: '6 min read',
    excerpt: 'Simple explanations of common online gaming terms, from RTP and volatility to wilds and scatters.',
    intro:
      'Online gaming has its own vocabulary. This glossary explains common terms in plain language so you can understand game information screens with confidence.',
    sections: [
      {
        heading: 'RTP (Return to Player)',
        body: 'A theoretical percentage that shows how a game is designed to behave over a very large number of plays. It is a long-term average and does not predict the result of any single session.',
      },
      {
        heading: 'Volatility',
        body: 'Describes how results tend to be spread out. Low volatility means smaller, more frequent results; high volatility means larger, less frequent results.',
      },
      {
        heading: 'Payline',
        body: 'A line across the reels of a slot game. Matching symbols along a payline decide the result of a spin.',
      },
      {
        heading: 'Wild and Scatter',
        body: 'A wild symbol usually substitutes for other symbols. A scatter symbol can often trigger a feature wherever it lands on the reels.',
      },
      {
        heading: 'RNG (Random Number Generator)',
        body: 'The system that produces random results in digital games. It makes sure each outcome is independent of the ones before it.',
      },
      {
        heading: 'Session',
        body: 'One continuous period of play, from when you start to when you stop. Setting session limits is a key part of responsible gaming.',
      },
    ],
    takeaways: [
      'RTP and volatility describe long-term behaviour only.',
      'Wilds substitute; scatters often trigger features.',
      'RNG means every result is independent and random.',
    ],
  },
  {
    slug: 'understanding-game-bonuses',
    image: 'guide-bonuses',
    title: 'Understanding Game Bonuses',
    icon: Gift,
    topic: 'Basics',
    readTime: '6 min read',
    excerpt: 'Welcome offers, free spins, wagering requirements and fake bonus scams: how gaming bonuses generally work.',
    intro:
      'Many online gaming platforms advertise bonuses and promotions. This guide explains the common types in general terms, what to check in the terms, and how to spot bonus offers that are too good to be true. At the end you will find the offers currently shown inside the Y999 app.',
    sections: [
      {
        heading: 'Common types of bonuses',
        body: 'Platforms often use a few familiar bonus types: welcome bonuses for new players, deposit match offers that add a percentage on top of a deposit, free spins on selected slot games, cashback that returns a small share of losses over a period, and loyalty or VIP rewards for regular players. Each platform decides its own offers, and they can change at any time.',
      },
      {
        heading: 'Wagering requirements',
        body: 'Most bonuses come with wagering (or “playthrough”) requirements. This means bonus funds must be played a set number of times before any winnings can be withdrawn. For example, a 20x requirement on a 100 bonus means 2,000 must be wagered first. High requirements make a bonus much harder to use than it first appears.',
      },
      {
        heading: 'Other terms to check',
        body: 'Before accepting any bonus, read the full terms: the minimum deposit, the expiry date, which games count towards wagering, the maximum bet allowed while the bonus is active, and any cap on how much can be won or withdrawn. If the terms are missing or unclear, it is safer to skip the offer.',
      },
      {
        heading: 'Where to find real bonus information',
        body: 'Only trust bonus details shown on a platform’s official website or official app. Offers posted by unknown pages, social media accounts or chat groups may be outdated, exaggerated or completely fake.',
      },
      {
        heading: 'Spotting fake bonus offers',
        body: 'Be very careful with messages promising huge free bonuses, “guaranteed” winnings or bonuses that require you to share your password, one-time code or to pay a “release fee” first. These are classic scam tactics. A real bonus never requires you to hand over login codes.',
      },
      {
        heading: 'Bonuses and responsible gaming',
        body: 'A bonus is a marketing tool, not free money. Never deposit more than you planned just to unlock an offer, and do not let a bonus encourage you to play longer than you intended.',
      },
    ],
    appGuide: {
      title: 'Offers shown in the Y999 app',
      images: [
        { name: 'app-register-bonus', alt: 'Y999 app banner: invite a friend bonus Rs600, download the app bonus Rs100–999', wide: true },
        { name: 'app-wallet-promo', alt: 'Y999 promo banners for NO Wallet deposits and exclusive perks up to Rs 99,999', wide: true },
      ],
      steps: [
        'Invite a friend: the register screen advertises a bonus of Rs600.',
        'Download the app: a bonus of Rs100–999.',
        'Register: a “15–999” gift badge is shown next to the Register button.',
        'Binding registration (for example NO Wallet): a “20–999” gift badge.',
        'NO Wallet deposits: a promo banner advertises “Exclusive perks upon deposit, get Rs 99,999”. Amounts like this are usually the maximum possible, not what every player receives.',
      ],
      note: 'Based on screenshots of the Y999 app taken in December 2026. Screens, steps and offers can change at any time, so always check the app itself. The screenshots do not show wagering requirements or other conditions. Read the full terms in the app’s Promo section and User Agreement before accepting any offer. NO Wallet uses cryptocurrency, which can change in value quickly.',
    },
    takeaways: [
      'Common bonuses include welcome, deposit match, free spins, cashback and loyalty rewards.',
      'Wagering requirements decide how hard a bonus is to use: always check them.',
      'Only trust bonus details from official platform sources.',
      'Offers asking for codes, passwords or “release fees” are scams.',
    ],
  },
  {
    slug: 'how-to-download-safely',
    image: 'guide-download',
    title: 'Y999 App Download: How to Install It Safely',
    icon: Download,
    topic: 'Account',
    readTime: '5 min read',
    excerpt: 'Step by step: how to find the official app, check it is genuine and avoid fake APK downloads.',
    intro:
      'Planning a Y999 app download? Fake gaming apps are one of the most common ways people lose accounts and money, so follow these steps before you install the Y999 APK or any other gaming app on your phone. We do not list platform-specific steps, buttons or payment methods because we only publish information we can verify. Always follow the instructions shown on the official platform.',
    sections: [
      {
        heading: 'Step 1: Start from the official source',
        body: 'Only download from the platform’s official website or from an official app store such as Google Play or the Apple App Store. Type the website address yourself or use a saved bookmark. Never download from links shared in chat groups, comments, pop-up ads or messages from strangers.',
      },
      {
        heading: 'Step 2: Check the website address',
        body: 'Look carefully at the address bar before you tap any download button. Fake sites often copy the design of real ones and use addresses with an extra letter, a dash or a different ending. Make sure the address starts with https and shows a padlock.',
      },
      {
        heading: 'Step 3: Check the app details',
        body: 'In an app store, check the developer name, the number of downloads, recent reviews and the date of the last update. An app with very few downloads, copied screenshots or reviews that all sound the same is a warning sign.',
      },
      {
        heading: 'Step 4: Be careful with APK files',
        body: 'Some platforms offer an Android app file (APK) directly from their website. Only install an APK from the verified official website. Android will ask you to allow “install unknown apps” for your browser. Turn this setting back off as soon as the installation is finished.',
      },
      {
        heading: 'Step 5: Review the permissions',
        body: 'A gaming app does not need access to your contacts, SMS messages or call logs. If an app asks for permissions that have nothing to do with gaming, do not allow them. Uninstall the app if it insists.',
      },
      {
        heading: 'Step 6: Keep it updated',
        body: 'Install updates only through the same official source you used to download the app. An “update” message that arrives by chat or pop-up and asks you to download a new file is a common trick.',
      },
    ],
    takeaways: [
      'Download only from the official website or an official app store.',
      'Check the address, the developer name and the reviews first.',
      'Turn “install unknown apps” off again after installing an APK.',
      'Refuse permissions a game does not need, like contacts or SMS.',
    ],
  },
  {
    slug: 'how-to-register-an-account',
    image: 'guide-register',
    title: 'Y999 Register: How to Create an Account Safely',
    icon: UserPlus,
    topic: 'Account',
    readTime: '5 min read',
    excerpt: 'The usual steps to create a gaming account, plus how to protect your details from the very first day.',
    intro:
      'Creating a Y999 account takes only a few minutes, and most online gaming platforms follow a similar sign-up process. This guide walks through the usual steps and the safety checks that matter most, followed by the exact steps shown in the Y999 app.',
    sections: [
      {
        heading: 'Step 1: Check you are allowed to play',
        body: 'Real-money gaming is for adults only, usually 18 or over, and is not legal everywhere. Check the platform’s age rules and the laws where you live before you create any account.',
      },
      {
        heading: 'Step 2: Open the official sign-up page',
        body: 'Go to the official website or app and look for a button such as “Register” or “Sign up”. Do not register through links sent by “agents”, chat groups or social media pages that are not the verified official account.',
      },
      {
        heading: 'Step 3: Enter accurate details',
        body: 'Platforms usually ask for a phone number or email address, and sometimes your name and date of birth. Use your real details: many platforms check them later before allowing withdrawals, and false details can lock you out of your own account.',
      },
      {
        heading: 'Step 4: Create a strong password',
        body: 'Choose a long password of at least 12 characters that you do not use anywhere else. A password manager can create and remember it for you. Never use your phone number, birthday or name as a password.',
      },
      {
        heading: 'Step 5: Verify your phone or email',
        body: 'You will often receive a one-time code by SMS or email. Type it only into the official sign-up page. Nobody else, including anyone claiming to be support staff, ever needs this code.',
      },
      {
        heading: 'Step 6: Set your limits straight away',
        body: 'Before your first game, look in the account settings for responsible gaming tools such as deposit limits, session reminders or time-outs, and turn them on. It is much easier to set limits before you start playing.',
      },
    ],
    appGuide: {
      title: 'Registering in the Y999 app',
      images: [{ name: 'app-register', alt: 'Y999 app register screen with phone number, password and 18+ agreement fields' }],
      steps: [
        'Open the Y999 app and tap Register at the top right. The register screen has two tabs: Register and Login.',
        'Enter your phone number or email. For Pakistan the +92 country code is already selected.',
        'Choose how to register: “Password registration” (you create a password) or “Code register” (you receive a one-time code).',
        'For password registration, enter a password, check the strength bar, then enter the same password again.',
        'Read the User Agreement, then tick “I am over 18 years old and have read and agreed to the User Agreement”.',
        'Tap the green Register button. The app also offers “Binding registration” with NO Wallet, Google, Facebook or Telegram, plus Customer Service and Demo links below the button.',
      ],
      note: 'Based on screenshots of the Y999 app taken in December 2026. Screens, steps and offers can change at any time, so always check the app itself.',
    },
    takeaways: [
      'Check the age rules and local laws before registering.',
      'Sign up only on the official website or app.',
      'Use real details and a strong, unique password.',
      'Never share your verification code, and set limits on day one.',
    ],
  },
  {
    slug: 'how-to-login-securely',
    image: 'guide-login',
    title: 'Y999 Login: How to Log In Securely',
    icon: LogIn,
    topic: 'Account',
    readTime: '4 min read',
    excerpt: 'Safe login habits, what to do if you forget your password, and how to spot fake login pages.',
    intro:
      'A Y999 login takes seconds, but it is also the moment scammers try hardest to steal accounts. These habits keep your login safe on any gaming platform, and the Y999 section below shows what to expect in the app.',
    sections: [
      {
        heading: 'Step 1: Use the official login page',
        body: 'Open the official app or type the official website address yourself. Do not log in through links in messages, even if they look urgent or say your account will be blocked.',
      },
      {
        heading: 'Step 2: Check before you type',
        body: 'Look at the address bar before entering your password. If the address looks even slightly different from the one you normally use, close the page.',
      },
      {
        heading: 'Step 3: Turn on two-step verification',
        body: 'If the platform offers two-step verification, switch it on. Then, even if someone learns your password, they still cannot log in without the code sent to your phone.',
      },
      {
        heading: 'If you forget your password',
        body: 'Use the “Forgot password” option on the official login page. Never pay anyone who offers to “recover” or “unlock” your account for a fee: genuine password resets are free.',
      },
      {
        heading: 'On shared or public devices',
        body: 'Avoid logging in on shared computers. If you must, do not let the browser save your password, and always log out when you finish.',
      },
      {
        heading: 'If you notice strange activity',
        body: 'If you see logins, deposits or changes you did not make, change your password immediately, log out of all devices if that option exists, and contact the platform’s official support.',
      },
    ],
    appGuide: {
      title: 'Logging in and linking your phone in the Y999 app',
      images: [{ name: 'app-link-phone', alt: 'Y999 app Linked Phone Number window with phone number and password fields' }],
      steps: [
        'Tap Login at the top right of the Y999 app, or open the Login tab on the register screen.',
        'Enter your phone number or email and your password, then sign in.',
        'Some features ask you to link a phone number first. A “Linked Phone Number” window appears asking for your +92 number and a password.',
        'Tap “Link Now” to link your phone, “Let me think” to do it later, or “I already have another account” if you registered before.',
        'Use the strength bar under the password field: aim for a long password that fills the bar, and never reuse a password from another site.',
      ],
      note: 'Based on screenshots of the Y999 app taken in December 2026. Screens, steps and offers can change at any time, so always check the app itself.',
    },
    takeaways: [
      'Log in only through the official app or a typed address.',
      'Turn on two-step verification.',
      'Password resets are free: never pay to “unlock” an account.',
      'Act quickly if you see activity you do not recognise.',
    ],
  },
  {
    slug: 'how-to-deposit-safely',
    image: 'guide-deposit',
    title: 'How to Deposit Safely',
    icon: Wallet,
    topic: 'Account',
    readTime: '6 min read',
    excerpt: 'How deposits usually work on gaming platforms, the checks to make first, and the payment scams to avoid.',
    intro:
      'Adding money to a gaming account, on Y999 or anywhere else, is where mistakes and scams cost the most. This guide explains how deposits usually work and how to protect yourself. Payment methods, minimum amounts and fees differ between platforms and can change. We do not list platform-specific steps, buttons or payment methods because we only publish information we can verify. Always follow the instructions shown on the official platform.',
    sections: [
      {
        heading: 'Step 1: Decide your limit first',
        body: 'Before you deposit anything, decide how much you can afford to lose without it affecting bills, food, savings or family. Only deposit money meant for entertainment, and never borrow money to play.',
      },
      {
        heading: 'Step 2: Use the official deposit page only',
        body: 'Deposits should be made only from the deposit or cashier section inside your account on the official website or app. Never send money to a personal bank account, mobile wallet number or “agent” who contacts you on WhatsApp, Telegram or social media.',
      },
      {
        heading: 'Step 3: Read the payment details',
        body: 'Check the payment method, the minimum and maximum amounts, any fees and how long the deposit takes to appear. If anything is unclear, contact official support before you pay.',
      },
      {
        heading: 'Step 4: Keep a record',
        body: 'Save the transaction ID, screenshot or receipt for every deposit. If a deposit does not appear in your account, you will need this record when you contact official support.',
      },
      {
        heading: 'Step 5: Set a deposit limit',
        body: 'Many platforms let you set a daily, weekly or monthly deposit limit in your account settings. Turn it on after your first deposit so your plan stays in place even on a bad day.',
      },
      {
        heading: 'Warning signs of a payment scam',
        body: 'Be very careful if someone asks you to pay a “fee”, “tax” or “unlock payment” before you can withdraw, offers a bonus in exchange for sending money to them directly, or rushes you to pay quickly. These are classic fraud patterns. Stop, do not pay, and contact the platform through its official website.',
      },
    ],
    takeaways: [
      'Decide your budget before every deposit, and never borrow to play.',
      'Deposit only through the official cashier inside your account.',
      'Never send money to “agents” or personal accounts.',
      'Keep receipts and turn on a deposit limit.',
    ],
  },
  {
    slug: 'y999-jazzcash-easypaisa-deposit',
    image: 'guide-deposit',
    title: 'Y999 JazzCash and Easypaisa Deposit Guide',
    icon: Wallet,
    topic: 'Account',
    readTime: '6 min read',
    excerpt: 'How to check which wallets Y999 accepts, the usual steps to deposit with JazzCash or Easypaisa, and how to avoid wallet scams.',
    intro:
      'JazzCash and Easypaisa are the mobile wallets most people in Pakistan use every day, so they are the first thing many players look for when making a Y999 deposit. This guide shows you how to check which payment methods the Y999 app accepts, the usual steps for paying from a mobile wallet, what to do if a payment does not show up, and the wallet scams to watch out for.',
    sections: [
      {
        heading: 'First, check which methods Y999 accepts',
        body: 'Payment methods can change, so do not rely on social media posts or chat messages. Log in to the Y999 app and open the deposit or wallet section to see the methods currently listed. Our screenshots of the app (December 2026) show promotions for NO Wallet deposits, and we have not yet confirmed JazzCash or Easypaisa inside the app. Only use JazzCash or Easypaisa if you can see it listed there.',
      },
      {
        heading: 'Before you deposit',
        body: 'Decide your spending limit first and only use money meant for entertainment. Make sure your JazzCash or Easypaisa account is active, has enough balance and is registered in your own name. Online gaming is for adults only, and the laws and your wallet’s own terms may limit payments for gaming, so check them before you pay.',
      },
      {
        heading: 'Step 1: Open the deposit page in the Y999 app',
        body: 'Log in to your Y999 account in the official app or website and open the deposit section from your wallet or balance. Never start a deposit from a link someone sends you on WhatsApp, Telegram or social media.',
      },
      {
        heading: 'Step 2: Choose JazzCash or Easypaisa and enter the amount',
        body: 'Pick your wallet from the list and type the amount. Check the minimum and maximum amounts, any fee and how long the deposit should take, as shown on the screen. If anything is unclear, ask Customer Service inside the app before you pay.',
      },
      {
        heading: 'Step 3: Approve the payment in your own wallet app',
        body: 'Mobile wallet payments are usually confirmed in your JazzCash or Easypaisa app, or with a PIN on a payment screen. Type your wallet PIN only in the official JazzCash or Easypaisa app, never in a chat or a form someone sends you, and check the amount and the receiver before you approve.',
      },
      {
        heading: 'Step 4: Save your transaction ID',
        body: 'After paying, your wallet shows a transaction ID (TID) and usually sends an SMS. Take a screenshot and keep both. Then check that the deposit appears in your Y999 balance.',
      },
      {
        heading: 'Deposit not showing in your balance?',
        body: 'Wait a few minutes and refresh, then check your JazzCash or Easypaisa history to confirm the money actually left your wallet. If it did, contact Customer Service from inside the Y999 app and share the transaction ID and screenshot. Do not pay again while you wait, and never pay anyone who offers to “release” your deposit for a fee.',
      },
      {
        heading: 'JazzCash and Easypaisa scams to avoid',
        body: 'Never send money to a personal JazzCash or Easypaisa number given by an “agent”, even if they offer a bonus. Never share your wallet PIN or one-time code with anyone. Be careful with fake “you have received money” SMS messages and callers asking you to send it back: always check your balance in the official wallet app first.',
      },
    ],
    takeaways: [
      'Check the deposit page inside the Y999 app to see which methods are accepted today.',
      'Approve payments only in the official JazzCash or Easypaisa app, and never share your PIN.',
      'Keep the transaction ID and a screenshot of every deposit.',
      'Never pay personal wallet numbers or “agents”, and set your limit before you deposit.',
    ],
    appGuide: {
      title: 'What the Y999 app shows about wallet deposits',
      images: [{ name: 'app-wallet-promo', alt: 'Y999 promo banners for NO Wallet deposits and exclusive perks up to Rs 99,999', wide: true }],
      steps: [
        'The Y999 app shows promotion banners for deposits made with NO Wallet.',
        'NO Wallet also appears as a “Binding registration” option on the sign-up screen.',
        'To see whether JazzCash or Easypaisa is available, open the deposit section after you log in.',
      ],
      note: 'Based on screenshots of the Y999 app taken in December 2026. We have not confirmed JazzCash or Easypaisa in the app yet. Payment methods, limits and offers can change, so always check the app itself.',
    },
  },
];

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
export const guideTopics = ['All', ...new Set(guides.map((g) => g.topic))];
