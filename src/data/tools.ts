export type ToolCategory = 'classroom' | 'streamer' | 'games' | 'work';

export interface ToolDef {
  slug: string;
  name: string;
  shortName: string;
  title: string;
  description: string;
  category: ToolCategory;
  categoryLabel: string;
  icon:
    | 'disc'
    | 'user-check'
    | 'users'
    | 'hash'
    | 'help-circle'
    | 'dices'
    | 'coins'
    | 'type'
    | 'timer';
  badge: string;
  howTo: string[];
  whyUse?: string;
  faq: { q: string; a: string }[];
  related: string[];
}

export const TOOLS: ToolDef[] = [
  {
    slug: 'wheel-spinner',
    name: 'Wheel Spinner',
    shortName: 'Wheel Spinner',
    title: 'Free Wheel Spinner — Custom Random Decision Wheel',
    description: 'Spin a custom wheel with your own entries, share via URL hash, celebrate with confetti, and optionally remove winners.',
    category: 'streamer',
    categoryLabel: 'Streaming & Raffles',
    icon: 'disc',
    badge: 'URL Share',
    howTo: [
      'Type or paste one entry per line in the Entries box, or pick a quick preset.',
      'Press Spin the Wheel (or Spacebar) to run an unbiased crypto.getRandomValues draw.',
      'Toggle Remove Winner for raffles without repeats, or Share Link to save entries in the URL hash.'
    ],
    faq: [
      { q: 'How are wheel entries saved?', a: 'Entries save automatically in your browser localStorage and can be encoded into the URL hash (#entries=...) when you click Share Link.' },
      { q: 'Is the wheel spin genuinely random?', a: 'Yes. Each spin angle uses window.crypto.getRandomValues() rather than predictable Math.random().' },
      { q: 'Can I use this on a smartboard or OBS stream?', a: 'Yes. Click Fullscreen for a clean view with zero login or server delay.' }
    ],
    related: ['name-picker', 'yes-no-wheel', 'team-generator']
  },
  {
    slug: 'name-picker',
    name: 'Random Name Picker',
    shortName: 'Name Picker',
    title: 'Random Name Picker — Fair Classroom & Raffle Draw',
    description: 'Pick one or multiple random names from a list with anti-repeat mode, draw history, and confetti.',
    category: 'classroom',
    categoryLabel: 'Classroom & Education',
    icon: 'user-check',
    badge: 'No Repeats',
    howTo: [
      'Paste student or participant names (one per line) into the list.',
      'Choose how many names to draw at once and keep No Repeats checked to avoid calling the same person twice.',
      'Click Pick Name to draw and view the session history below.'
    ],
    faq: [
      { q: 'Are student names uploaded anywhere?', a: 'No. Your list never leaves your browser tab or localStorage.' },
      { q: 'What happens when everyone has been picked?', a: 'When No Repeats is enabled and the pool runs out, click Reset Pool to restore all names.' }
    ],
    related: ['wheel-spinner', 'team-generator', 'countdown-timer']
  },
  {
    slug: 'team-generator',
    name: 'Random Team Generator',
    shortName: 'Team Generator',
    title: 'Random Team Generator — Balanced Group & Squad Maker',
    description: 'Split any list of names into 2 to 12 balanced random teams with one-click copy.',
    category: 'work',
    categoryLabel: 'Work & Standups',
    icon: 'users',
    badge: 'Balanced',
    howTo: [
      'Enter participant names, one per line.',
      'Select the number of teams (2 to 12) you want to create.',
      'Click Generate Teams to shuffle via Fisher-Yates CSPRNG and copy the roster.'
    ],
    faq: [
      { q: 'How does it handle uneven player counts?', a: 'Extra participants are distributed one per team starting from Team 1 so team sizes differ by at most 1 person.' },
      { q: 'Can I reshuffle the same list?', a: 'Yes, click Generate Teams again for a fresh random assignment.' }
    ],
    related: ['name-picker', 'wheel-spinner', 'random-number']
  },
  {
    slug: 'random-number',
    name: 'Random Number Generator',
    shortName: 'Random Number',
    title: 'Random Number Generator — Custom Min/Max Range',
    description: 'Generate 1 to 100 unbiased random integers within any min/max range, with unique or sorted output.',
    category: 'work',
    categoryLabel: 'Work & Utilities',
    icon: 'hash',
    badge: 'CSPRNG',
    howTo: [
      'Set your Minimum and Maximum integer bounds.',
      'Choose how many numbers to generate (1 to 100) and whether duplicates are allowed.',
      'Press Generate to get your numbers and copy them in one click.'
    ],
    faq: [
      { q: 'Are the min and max values inclusive?', a: 'Yes. Setting Min 1 and Max 100 can return both 1 and 100.' },
      { q: 'What if I ask for more unique numbers than exist in the range?', a: 'The tool caps unique draws to the available range size so it never loops.' }
    ],
    related: ['dice-roller', 'wheel-spinner', 'random-letter']
  },
  {
    slug: 'yes-no-wheel',
    name: 'Yes or No Wheel',
    shortName: 'Yes / No Wheel',
    title: 'Yes or No Wheel — Instant 50/50 Decision Spinner',
    description: 'Spin a Yes / No (or Yes / No / Maybe) wheel with session tally tracking and confetti.',
    category: 'games',
    categoryLabel: 'Games & Decisions',
    icon: 'help-circle',
    badge: '50/50 Split',
    howTo: [
      'Choose between Yes / No (2 equal slices) or Yes / No / Maybe (3 equal slices).',
      'Click Spin Yes/No Wheel or press Spacebar.',
      'Track your Yes vs No totals in the live session counter.'
    ],
    faq: [
      { q: 'Are the slices weighted equally?', a: 'Yes, each slice covers an identical angle and uses crypto.getRandomValues() for the stop angle.' },
      { q: 'Can I add custom options instead?', a: 'Use the full Wheel Spinner tool if you want custom labels or more than three options.' }
    ],
    related: ['coin-flip', 'wheel-spinner', 'dice-roller']
  },
  {
    slug: 'dice-roller',
    name: 'Online Dice Roller',
    shortName: 'Dice Roller',
    title: 'Online Dice Roller — D4, D6, D8, D10, D12, D20, D100',
    description: 'Roll 1 to 10 polyhedral dice (D4 through D100) with instant sum total and roll history.',
    category: 'games',
    categoryLabel: 'Games & Tabletop',
    icon: 'dices',
    badge: 'D4–D100',
    howTo: [
      'Select your die type (D4, D6, D8, D10, D12, D20, or D100).',
      'Pick how many dice to roll at once (1 to 10).',
      'Click Roll Dice to see individual die faces and the combined total.'
    ],
    faq: [
      { q: 'Is each die rolled independently?', a: 'Yes. Each die calls crypto.getRandomValues() independently with rejection sampling to avoid modulo bias.' },
      { q: 'Does it work offline?', a: 'Once loaded, all dice logic runs locally in JavaScript with no server requests.' }
    ],
    related: ['random-number', 'coin-flip', 'yes-no-wheel']
  },
  {
    slug: 'coin-flip',
    name: 'Coin Flip',
    shortName: 'Coin Flip',
    title: 'Coin Flip Online — Fair Heads or Tails Simulator',
    description: 'Flip a virtual coin for an unbiased 50/50 Heads or Tails decision with streak and ratio stats.',
    category: 'games',
    categoryLabel: 'Games & Decisions',
    icon: 'coins',
    badge: '50/50 Fair',
    howTo: [
      'Click Flip Coin or press Spacebar to toss the coin.',
      'View the Heads/Tails result and live percentage split.',
      'Use Reset Stats anytime to start a new tally.'
    ],
    faq: [
      { q: 'Is the coin flip 50/50?', a: 'Yes. Each flip samples a uniform random bit from crypto.getRandomValues().' },
      { q: 'Can I flip for tie-breakers on stream?', a: 'Yes, the large visual badge is readable on desktop and mobile screens.' }
    ],
    related: ['yes-no-wheel', 'dice-roller', 'random-number']
  },
  {
    slug: 'random-letter',
    name: 'Random Letter Generator',
    shortName: 'Random Letter',
    title: 'Random Letter Generator — A–Z, Vowels & No-Repeat Mode',
    description: 'Generate random letters A–Z with options for vowels, consonants, and no-repeat classroom rounds.',
    category: 'classroom',
    categoryLabel: 'Classroom & Word Games',
    icon: 'type',
    badge: 'A–Z Pool',
    howTo: [
      'Choose Full Alphabet (A–Z), Vowels Only, or Consonants Only.',
      'Enable No Repeats if playing word games like Scattergories.',
      'Click Pick Letter to reveal a large high-contrast letter.'
    ],
    faq: [
      { q: 'What happens when all 26 letters are used?', a: 'In No Repeats mode, click Reset Pool to refill all remaining letters.' },
      { q: 'Are letters case-sensitive?', a: 'Letters display in uppercase for clear visibility on smartboards and mobile screens.' }
    ],
    related: ['name-picker', 'countdown-timer', 'random-number']
  },
  {
    slug: 'countdown-timer',
    name: 'Classroom Countdown Timer',
    shortName: 'Countdown Timer',
    title: 'Countdown Timer — Classroom, Standup & Game Clock',
    description: 'Clean visual countdown timer with quick presets (30s to 10m), custom MM:SS, audio chime, and fullscreen.',
    category: 'classroom',
    categoryLabel: 'Classroom & Work',
    icon: 'timer',
    badge: 'Audio Chime',
    howTo: [
      'Click a quick preset (30s, 1m, 3m, 5m, 10m) or enter custom minutes and seconds.',
      'Press Start to begin the countdown with a live progress ring.',
      'Use Fullscreen for smartboards, exams, or sprint standups.'
    ],
    faq: [
      { q: 'Does the timer stay accurate if I switch tabs?', a: 'Yes. It calculates remaining time from wall-clock timestamps (Date.now()) rather than relying solely on interval ticks.' },
      { q: 'Can I mute the end chime?', a: 'Yes, toggle the Sound button above the timer controls.' }
    ],
    related: ['name-picker', 'team-generator', 'wheel-spinner']
  }
];

export function getToolBySlug(slug: string): ToolDef {
  const found = TOOLS.find((t) => t.slug === slug);
  if (!found) throw new Error(`Unknown tool slug: ${slug}`);
  return found;
}
