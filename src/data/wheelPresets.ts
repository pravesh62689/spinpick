export interface WheelPresetPage {
  slug: string;
  name: string;
  title: string;
  description: string;
  entries: string[];
  guideTitle: string;
  guideParagraphs: string[];
  faq: { q: string; a: string }[];
}

export const WHEEL_PRESETS: WheelPresetPage[] = [
  {
    slug: 'yes-no',
    name: 'Yes or No Wheel',
    title: 'Yes or No — Spin the wheel',
    description: 'Spin a balanced Yes or No decision wheel with equal 50/50 slices, confetti, and instant browser randomness.',
    entries: ['Yes', 'No', 'Yes', 'No', 'Yes', 'No'],
    guideTitle: 'When to use the Yes or No wheel',
    guideParagraphs: [
      'Use this wheel when two choices are equally viable and overthinking is slowing you down. Repeating Yes and No across six slices creates a crisp spin animation while preserving an exact 50/50 probability.',
      'Need a third neutral option? Add "Maybe" or "Ask Again" in the Entries box, or switch to the dedicated Yes / No Wheel tool for live session tallying.'
    ],
    faq: [
      { q: 'Is this Yes or No wheel truly 50/50?', a: 'Yes. Equal slice counts for Yes and No combined with crypto.getRandomValues() guarantee an unbiased 50% split.' },
      { q: 'Can I share my customized wheel?', a: 'Click Share Link to encode your entries in the URL hash, or click Embed this wheel for an iframe snippet.' }
    ]
  },
  {
    slug: 'what-to-eat',
    name: 'What to Eat Wheel',
    title: 'What to Eat — Spin the wheel',
    description: 'Decide dinner, lunch, or takeout in seconds with a customizable What to Eat spinner wheel.',
    entries: ['Pizza', 'Tacos', 'Ramen', 'Burgers', 'Biryani', 'Sushi', 'Pasta', 'Salad Bowl'],
    guideTitle: 'How to pick dinner without the debate',
    guideParagraphs: [
      'Group dinner debates usually stall because everyone vetoes options without proposing a winner. Replace the back-and-forth by putting everyone’s top two cravings into the Entries list and spinning once.',
      'Enable Remove Winner if you want an elimination bracket where each spin knocks out one restaurant until only the final dinner spot remains.'
    ],
    faq: [
      { q: 'Can I save my local restaurants?', a: 'Yes. Your edited list automatically persists in browser localStorage and can be bookmarked via Share Link.' },
      { q: 'How do I run an elimination round?', a: 'Check Remove Winner below the wheel and keep spinning until one restaurant is left.' }
    ]
  },
  {
    slug: 'classroom-names',
    name: 'Classroom Names Wheel',
    title: 'Classroom Names — Spin the wheel',
    description: 'Fair classroom name wheel for teachers to call on students, assign readers, and pick volunteers without repeats.',
    entries: ['Aarav', 'Emma', 'Liam', 'Sophia', 'Noah', 'Priya', 'Lucas', 'Maya', 'Ethan', 'Zoe'],
    guideTitle: 'Running fair cold-calls on a smartboard',
    guideParagraphs: [
      'Paste your class roster once and use Fullscreen mode on your classroom projector or smartboard. Turn on Remove Winner so every student gets called once before anyone is picked a second time.',
      'Student names stay strictly inside your browser tab and localStorage—nothing is uploaded to any server.'
    ],
    faq: [
      { q: 'Are student names stored on a server?', a: 'No. Lists stay in local browser storage and URL hashes only.' },
      { q: 'How do I avoid loud audio in class?', a: 'Click Sound: ON to toggle Sound: OFF before spinning.' }
    ]
  },
  {
    slug: 'truth-or-dare',
    name: 'Truth or Dare Wheel',
    title: 'Truth or Dare — Spin the wheel',
    description: 'Spin the Truth or Dare wheel for party nights, sleepovers, and stream challenges with custom prompts.',
    entries: ['Truth: Biggest fear?', 'Dare: 10 pushups', 'Truth: Last search?', 'Dare: Sing a chorus', 'Truth: Embarrassing moment', 'Dare: Accent for 1 min', 'Truth: Dream job?', 'Dare: No phone 10 min'],
    guideTitle: 'Customizing Truth or Dare prompts',
    guideParagraphs: [
      'Replace or expand the starter prompts in the Entries box to match your group—keep it PG for family game night or add stream-safe challenges for viewers.',
      'Check Remove Winner so prompts are never repeated during the same session.'
    ],
    faq: [
      { q: 'Can I add my own dares?', a: 'Yes. Edit the Entries list line by line and the wheel updates immediately.' },
      { q: 'Can I embed this wheel on my site?', a: 'Click Embed this wheel to copy a responsive iframe snippet.' }
    ]
  },
  {
    slug: 'pick-a-number-1-10',
    name: 'Pick a Number 1–10 Wheel',
    title: 'Pick a Number 1–10 — Spin the wheel',
    description: 'Spin a 1 to 10 number wheel for quick raffles, seating orders, and classroom math games.',
    entries: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
    guideTitle: 'Fast 1–10 draws and turn order',
    guideParagraphs: [
      'A visual 1–10 wheel makes raffle draws, board-game turn orders, and classroom math warmups transparent for everyone watching.',
      'For larger ranges like 1–100 or 1–1000, use our Random Number Generator tool.'
    ],
    faq: [
      { q: 'Can I expand this to 1–20?', a: 'Yes, add numbers 11 through 20 on new lines in the Entries box.' },
      { q: 'How do I draw unique numbers?', a: 'Check Remove Winner so each spun number is removed from subsequent spins.' }
    ]
  },
  {
    slug: 'random-team-names',
    name: 'Random Team Names Wheel',
    title: 'Random Team Names — Spin the wheel',
    description: 'Spin to pick a random team name for trivia nights, hackathons, classrooms, and gaming squads.',
    entries: ['Pixel Falcons', 'Neon Sparks', 'Quantum Bears', 'Mint Rockets', 'Cobalt Owls', 'Solar Wolves', 'Turbo Pandas', 'Apex Foxes'],
    guideTitle: 'Picking squad and trivia team names',
    guideParagraphs: [
      'Spin once per squad with Remove Winner checked to assign distinct team names without duplicates across trivia nights, classroom groups, or hackathon teams.',
      'Need to split a list of players into balanced squads first? Open the Team Generator tool.'
    ],
    faq: [
      { q: 'Can I add custom team themes?', a: 'Yes, paste your own themed names (one per line) and click Share Link to save them.' },
      { q: 'Does each team get a unique name?', a: 'Enable Remove Winner before spinning so claimed names are removed automatically.' }
    ]
  }
];
