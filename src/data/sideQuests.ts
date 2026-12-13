export type QuestStatus = 'In progress' | 'Next up' | 'Planned' | 'Someday';

export type Quest = {
  slug: string;
  name: string;
  emoji: string;
  tagline: string;
  description: string;
  status: QuestStatus;
  tags: string[];
  repo?: string; // planned repo name, each quest lives in its own repo
  url?: string;
  color: 'sage' | 'butter' | 'lavender' | 'peach' | 'sky' | 'pink';
  featured?: boolean;
};

export const quests: Quest[] = [
  {
    slug: 'talk-plant-to-me',
    name: 'Talk Plant To Me',
    emoji: '🪴',
    tagline: 'A cozy field guide for plant parents.',
    description:
      'A rebuild of my 2020 plant app. Search a plant, learn how to keep it alive, and keep a little shelf of the ones you own. Originally a wrapper around the Trefle API, now with a fallback data source so it never dies again.',
    status: 'Next up',
    tags: ['API', 'UI'],
    repo: 'talk-plant-to-me',
    color: 'sage',
    featured: true,
  },
  {
    slug: 'should-i-take-vitamin-d',
    name: 'Should I Take Vitamin D?',
    emoji: '☀️',
    tagline: 'Seattle daylight, charted. Plus one honest answer.',
    description:
      'Daylight hours and sun angle for Seattle, every day, across the years. It shows when the sun is high enough for your skin to make vitamin D, and when it isn’t (spoiler: most of the winter).',
    status: 'Next up',
    tags: ['Data viz', 'Seattle'],
    repo: 'should-i-take-vitamin-d',
    color: 'butter',
    featured: true,
  },
  {
    slug: 'swiftie-data',
    name: 'Lyric Lab',
    emoji: '🎤',
    tagline: 'Taylor Swift’s discography as a dataset.',
    description:
      'A lyric explorer and a set of charts: word choice by era, how often she swears over time, and more. Built from open song data, with stats only and no full lyrics re-published.',
    status: 'Planned',
    tags: ['Data viz'],
    repo: 'lyric-lab',
    color: 'lavender',
    featured: true,
  },
  {
    slug: 'era-watch',
    name: 'Era Watch',
    emoji: '🔮',
    tagline: 'When will the next album drop?',
    description:
      'A timeline of every album announcement, how long it was from announcement to release, and a tongue-in-cheek prediction for the next one (Rep TV? Debut TV?).',
    status: 'Planned',
    tags: ['Data viz', 'Just for fun'],
    repo: 'era-watch',
    color: 'pink',
  },
  {
    slug: 'perfection-tracker',
    name: 'Perfection Tracker',
    emoji: '🌾',
    tagline: 'A season-by-season checklist for Stardew Valley perfection.',
    description:
      'Every perfection requirement, grouped by season, with what you can do today and what you need to plan ahead for. Saves locally. A fan project, not affiliated with ConcernedApe.',
    status: 'Planned',
    tags: ['Games', 'Checklist'],
    repo: 'perfection-tracker',
    color: 'peach',
    featured: true,
  },
  {
    slug: 'fire-calculators',
    name: 'FIRE Calculators',
    emoji: '🔥',
    tagline: 'FIRE, Lean FIRE, and Coast FIRE. Run the numbers.',
    description:
      'A small set of calculators that show the math behind each flavor of financial independence. For learning and playing with numbers, not financial advice.',
    status: 'Planned',
    tags: ['Calculators'],
    repo: 'fire-calculators',
    color: 'sky',
    featured: true,
  },
  {
    slug: 'interview-valley',
    name: 'Interview Valley',
    emoji: '🧑‍🌾',
    tagline: 'A cozy farming game that secretly makes you great at coding interviews.',
    description:
      'Grow crops by solving problems. New tools, areas, and topics unlock as you level up, so data structures arrive the way new seasons do.',
    status: 'Someday',
    tags: ['Game', 'Learning'],
    repo: 'interview-valley',
    color: 'sage',
  },
  {
    slug: 'tidy-up',
    name: 'Tidy Up',
    emoji: '🧺',
    tagline: 'A cozy sorting game. The big lofty one.',
    description:
      'A relaxing put-everything-where-it-belongs game, in the spirit of the sorting games I love. Very much a someday quest.',
    status: 'Someday',
    tags: ['Game'],
    repo: 'tidy-up',
    color: 'lavender',
  },
];
