import { Flame, Cherry, Gamepad2, Spade, Fish, Joystick, Compass, Puzzle } from 'lucide-react';

/**
 * Game categories shown across the site.
 * `featured: true` categories appear in the homepage "Popular Games" section.
 */
export const categories = [
  {
    id: 'hot',
    image: 'cat-hot',
    name: 'Hot Games',
    icon: Flame,
    featured: true,
    description: 'The categories players browse most often, gathered in one place.',
    longDescription:
      'Hot Games brings together the categories and styles that players explore most often. It is a good starting point if you are new and want a quick overview of what is popular, with a mix of fast-paced, easy-to-learn formats.',
    goodFor: ['New visitors who want a quick overview', 'Players who like popular, fast-paced formats', 'Short and medium sessions'],
  },
  {
    id: 'slot',
    image: 'cat-slot',
    name: 'Slot Games',
    icon: Cherry,
    featured: true,
    description: 'Reel-based games with classic symbols, paylines and bonus features.',
    longDescription:
      'Slot games use spinning reels, symbols and paylines. Classic slots feature 7s, cherries and BAR icons, while modern slots follow themes and may include wilds, scatters and bonus features. Every result is random, so slots are best enjoyed as light entertainment.',
    goodFor: ['Players who enjoy simple, quick rounds', 'Fans of themed visuals and sound', 'Anyone who wants no-strategy entertainment'],
  },
  {
    id: 'mini',
    image: 'cat-mini',
    name: 'Mini Games',
    icon: Gamepad2,
    featured: true,
    description: 'Quick, simple games you can enjoy in a few minutes.',
    longDescription:
      'Mini games are small games built around one simple goal, such as tapping, matching or timing. Rounds last seconds or minutes, which makes them perfect for short breaks and easy for beginners to learn.',
    goodFor: ['Beginners', 'Short breaks of a few minutes', 'Players who like simple controls'],
  },
  {
    id: 'card',
    image: 'cat-card',
    name: 'Card Games',
    icon: Spade,
    featured: true,
    description: 'Strategy and luck combined in familiar card-based formats.',
    longDescription:
      'Card games use a deck of cards and familiar rules, such as building the best hand. They combine random deals with player decisions, so learning the rules and practising can make them more rewarding.',
    goodFor: ['Players who enjoy strategy and decisions', 'Fans of classic table games', 'Longer, focused sessions'],
  },
  {
    id: 'fishing',
    image: 'cat-fishing',
    name: 'Fishing Games',
    icon: Fish,
    featured: true,
    description: 'Arcade-style shooting games set in colourful underwater worlds.',
    longDescription:
      'Fishing games are arcade-style shooting games set in colourful underwater worlds. You aim at swimming creatures using simple tap or click controls. They are fast and visual, so keeping an eye on your pace is important.',
    goodFor: ['Players who like bright, animated visuals', 'Arcade-style action fans', 'Casual sessions'],
  },
  {
    id: 'arcade',
    image: 'cat-arcade',
    name: 'Arcade Games',
    icon: Joystick,
    featured: false,
    description: 'Fast reflex challenges inspired by classic arcade cabinets.',
    longDescription:
      'Arcade games are inspired by classic arcade cabinets: quick reflexes, high scores and simple controls. Practice usually helps you improve, which makes them satisfying for players who enjoy getting better over time.',
    goodFor: ['Players who enjoy reflex challenges', 'Fans of retro styles', 'Beating personal best scores'],
  },
  {
    id: 'adventure',
    image: 'cat-adventure',
    name: 'Adventure Games',
    icon: Compass,
    featured: false,
    description: 'Story-driven quests, exploration and level-based progress.',
    longDescription:
      'Adventure games focus on exploration, quests and progress through levels or stories. They usually take longer to enjoy, so they suit relaxed sessions when you have more time.',
    goodFor: ['Players who enjoy stories and exploration', 'Longer, relaxed sessions', 'Level-by-level progress'],
  },
  {
    id: 'puzzle',
    image: 'cat-puzzle',
    name: 'Puzzle Games',
    icon: Puzzle,
    featured: false,
    description: 'Logic, matching and brain-teasing challenges.',
    longDescription:
      'Puzzle games challenge your logic and pattern recognition with matching, sorting and block-fitting challenges. They reward patience and thinking ahead, and are a calm, beginner-friendly choice.',
    goodFor: ['Players who enjoy thinking and logic', 'Calm, low-pressure play', 'All experience levels'],
  },
];

export const getCategory = (id) => categories.find((c) => c.id === id);

/**
 * DEMO ENTRIES ONLY.
 * These are placeholder titles used to demonstrate layout, search and filtering.
 * They are not real or officially available Y999 games.
 */
export const games = [
  { id: 1, title: 'Neon Rush', category: 'hot', description: 'A sample trending title used to preview the Hot Games layout.' },
  { id: 2, title: 'Green Fortune', category: 'hot', description: 'Placeholder entry showing how popular titles are highlighted.' },
  { id: 3, title: 'Lucky Sevens', category: 'slot', description: 'Demo slot entry with classic 7, cherry and BAR style symbols.' },
  { id: 4, title: 'Emerald Reels', category: 'slot', description: 'Placeholder five-reel slot used to illustrate slot game cards.' },
  { id: 5, title: 'Quick Tap', category: 'mini', description: 'Demo mini game concept built around short, simple rounds.' },
  { id: 6, title: 'Color Dash', category: 'mini', description: 'Placeholder mini game about matching colours against the clock.' },
  { id: 7, title: 'Royal Table', category: 'card', description: 'Demo card game entry showing a classic table-style layout.' },
  { id: 8, title: 'Ace Match', category: 'card', description: 'Placeholder card matching game for layout demonstration.' },
  { id: 9, title: 'Deep Sea Hunt', category: 'fishing', description: 'Demo fishing game set in a glowing underwater scene.' },
  { id: 10, title: 'Ocean King', category: 'fishing', description: 'Placeholder fishing title used to preview category cards.' },
  { id: 11, title: 'Pixel Blaster', category: 'arcade', description: 'Demo arcade shooter entry inspired by retro cabinets.' },
  { id: 12, title: 'Retro Racer', category: 'arcade', description: 'Placeholder arcade racing concept for layout testing.' },
  { id: 13, title: 'Lost Temple', category: 'adventure', description: 'Demo adventure entry about exploring an ancient temple.' },
  { id: 14, title: 'Sky Quest', category: 'adventure', description: 'Placeholder adventure title with level-based exploration.' },
  { id: 15, title: 'Block Logic', category: 'puzzle', description: 'Demo puzzle entry built around fitting blocks together.' },
  { id: 16, title: 'Mind Grid', category: 'puzzle', description: 'Placeholder logic grid puzzle for search and filter demos.' },
  { id: 17, title: 'Jungle Blaze', category: 'hot', description: 'Placeholder hot game with a bright jungle theme.' },
  { id: 18, title: 'Crown Classic', category: 'slot', description: 'Demo three-reel classic slot with crown and BAR symbols.' },
  { id: 19, title: 'Number Pop', category: 'mini', description: 'Demo mini game about tapping numbers in the right order.' },
  { id: 20, title: 'High Card Duel', category: 'card', description: 'Placeholder card game where the higher card wins each round.' },
  { id: 21, title: 'Coral Cannon', category: 'fishing', description: 'Demo fishing game set around a glowing coral reef.' },
  { id: 22, title: 'Neon Runner', category: 'arcade', description: 'Placeholder endless runner with neon city visuals.' },
  { id: 23, title: 'Desert Relic', category: 'adventure', description: 'Demo adventure about finding relics in a desert ruin.' },
  { id: 24, title: 'Tile Twist', category: 'puzzle', description: 'Placeholder tile-rotating puzzle for layout demonstration.' },
];
