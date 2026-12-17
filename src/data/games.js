import { Flame, Cherry, Gamepad2, Spade, Fish, Joystick, Compass, Puzzle } from 'lucide-react';

/**
 * Game categories shown across the site.
 * `featured: true` categories appear in the homepage "Popular Games" section.
 */
export const categories = [
  {
    id: 'hot',
    name: 'Hot Games',
    icon: Flame,
    featured: true,
    description: 'The categories players browse most often, gathered in one place.',
  },
  {
    id: 'slot',
    name: 'Slot Games',
    icon: Cherry,
    featured: true,
    description: 'Reel-based games with classic symbols, paylines and bonus features.',
  },
  {
    id: 'mini',
    name: 'Mini Games',
    icon: Gamepad2,
    featured: true,
    description: 'Quick, simple games you can enjoy in a few minutes.',
  },
  {
    id: 'card',
    name: 'Card Games',
    icon: Spade,
    featured: true,
    description: 'Strategy and luck combined in familiar card-based formats.',
  },
  {
    id: 'fishing',
    name: 'Fishing Games',
    icon: Fish,
    featured: true,
    description: 'Arcade-style shooting games set in colourful underwater worlds.',
  },
  {
    id: 'arcade',
    name: 'Arcade Games',
    icon: Joystick,
    featured: false,
    description: 'Fast reflex challenges inspired by classic arcade cabinets.',
  },
  {
    id: 'adventure',
    name: 'Adventure Games',
    icon: Compass,
    featured: false,
    description: 'Story-driven quests, exploration and level-based progress.',
  },
  {
    id: 'puzzle',
    name: 'Puzzle Games',
    icon: Puzzle,
    featured: false,
    description: 'Logic, matching and brain-teasing challenges.',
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
];
