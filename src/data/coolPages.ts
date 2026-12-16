export type CoolPage = {
  slug: string;
  name: string;
  /** A short framing line above the title */
  kicker: string;
  description: string;
  url: string;
  /** Button text, e.g. "Read the report" */
  cta: string;
  emoji: string;
  /** Who made it, shown as "By …" */
  by?: string;
  /** ISO date, shown as "Added …" */
  added: string;
  color: 'sage' | 'butter' | 'lavender' | 'peach' | 'sky' | 'pink';
};

/** The site that got me to rebuild mine. Shown on its own at the top of Cool Pages. */
export const inspiration = {
  name: 'the404.us',
  url: 'https://the404.us/',
  coolPagesUrl: 'https://the404.us/cool-pages/',
  by: 'Kevin Glover',
  firstName: 'Kevin',
  role: 'Staff Software Engineer at Calendly',
  experimentsUrl: 'https://the404.us/experiments/',
  fieldNotesUrl: 'https://the404.us/field-notes/',
  added: '2026-12-16',
};

export type Experiment = {
  kicker: string;
  name: string;
  description: string;
  url: string;
  cta: string;
  emoji: string;
};

/** A few of Kevin's experiments, featured the way he featured my Side Quests. */
export const kevinsExperiments: Experiment[] = [
  {
    kicker: 'A gentler clock',
    name: 'Dawn Time',
    description:
      'A clock where sunrise is always six o’clock, so the hours stretch and shrink with the seasons. As a Seattleite who barely sees the sun in December, I find this one quietly comforting.',
    url: 'https://the404.us/experiments/dawn-time/',
    cta: 'See what time it really is',
    emoji: '🌅',
  },
  {
    kicker: 'Music, from a seed',
    name: 'Afterimage FM',
    description:
      'Generates a little eight-bar city-pop tune from a seed, right in your browser, with no samples and no server. Hit play and you get a new song every time.',
    url: 'https://the404.us/experiments/afterimage-fm/',
    cta: 'Tune in',
    emoji: '📻',
  },
  {
    kicker: 'Honest about AI',
    name: 'AI Nutrition Label',
    description:
      'Describe how much AI went into a piece of work and get a small, shareable label for it. A thoughtful, practical idea, and very Kevin.',
    url: 'https://the404.us/experiments/ai-nutrition-label/',
    cta: 'Make a label',
    emoji: '🏷️',
  },
];

// Newest first.
export const coolPages: CoolPage[] = [
  {
    slug: 'duotools',
    name: 'DuoTools',
    kicker: 'For the avid Duolinger',
    description:
      'Fan-made calculators for Duolingo’s seasonal events like Snow Day, Fright Fest and Toy Hunt. Plug in how you play and it tells you how good your chances are of collecting every costume piece without spending any tokens. I use it constantly because I want them all.',
    url: 'https://duotools.pages.dev/',
    cta: 'Run the numbers',
    emoji: '🦉',
    by: 'a fellow Duolingo fan (unofficial)',
    added: '2026-12-16',
    color: 'sage',
  },
  {
    slug: 'contra-creative-intelligence-2026',
    name: 'Creative Intelligence 2026',
    kicker: 'A report worth scrolling',
    description:
      'Contra Labs surveyed 150,000+ working creatives about how AI is changing their work: who uses it, which tools, how workflows and earnings are shifting, and the new kinds of jobs showing up. The data is wildly interesting, and the page itself is a pleasure to scroll.',
    url: 'https://contralabs.com/creative-intelligence-report-2026',
    cta: 'Read the report',
    emoji: '🎨',
    by: 'Contra Labs',
    added: '2026-12-16',
    color: 'peach',
  },
];

export const formatAdded = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
