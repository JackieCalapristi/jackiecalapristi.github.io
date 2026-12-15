export type QuestStatus = 'Built' | 'In progress' | 'Next up' | 'Planned' | 'Someday';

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
  year?: string;
  /** Written by hand, without AI coding tools */
  noAI?: boolean;
  color: 'sage' | 'butter' | 'lavender' | 'peach' | 'sky' | 'pink';
  featured?: boolean;
};

export const quests: Quest[] = [
  {
    slug: 'lyric-lab',
    name: 'Lyric Lab',
    emoji: '🎤',
    tagline: 'Taylor Swift’s lyrics, by the numbers.',
    description:
      'Ten data experiments across all twelve albums: every swear word by era, what her songs are really about, the places, times and weather she sings, and more. Built with Astro from open song data.',
    status: 'Built',
    year: '2026',
    tags: ['Data viz', 'Astro'],
    url: 'https://jackiecalapristi.com/lyric-lab/',
    color: 'lavender',
    featured: true,
  },
  {
    slug: 'talk-plant-to-me',
    name: 'Talk Plant To Me',
    emoji: '🪴',
    tagline: 'A cozy field guide for plant parents.',
    description:
      'Search hundreds of thousands of plants and open a care sheet for each: light, water, humidity, temperature, and when it blooms. I first built it in 2020 for my mom, an avid gardener, and rebuilt it in 2026 with Astro and the Trefle API.',
    status: 'Built',
    year: '2026',
    tags: ['Astro', 'API'],
    url: 'https://talk-plant-to-me.netlify.app',
    color: 'sage',
    featured: true,
  },
  {
    slug: 'should-i-take-vitamin-d',
    name: 'Should I take Vitamin D today?',
    emoji: '☀️',
    tagline: 'A daily vitamin D check for Seattle.',
    description:
      'Weighs the last 90 days of Seattle UV, the week’s forecast and a typical year against your skin, time outside and diet, then gives a plain answer. Spoiler: most winters, yes. Built with Astro on Open-Meteo weather data.',
    status: 'Built',
    year: '2026',
    tags: ['Data viz', 'Seattle'],
    url: 'https://sunless-in-seattle.netlify.app',
    color: 'butter',
    featured: true,
  },
  {
    slug: 'talk-bird-to-me',
    name: 'Talk Bird To Me',
    emoji: '🐦',
    tagline: 'A hand-drawn field guide to birds.',
    description:
      'Look up any bird, flip through its photos, and play its songs and calls, then see what birders spotted near you this week. A sibling of Talk Plant To Me, built with Astro on the iNaturalist, xeno-canto and eBird APIs.',
    status: 'Built',
    year: '2026',
    tags: ['Astro', 'API'],
    url: 'https://talk-bird-to-me.netlify.app',
    color: 'sky',
    featured: true,
  },
  {
    slug: 'simple-tetris',
    name: 'Tetris',
    emoji: '🧱',
    tagline: 'Tetris built with nothing but React and hooks.',
    description:
      'A simple Tetris game using only React and React Hooks. The jury is still out on whether that was a good idea, but I learned a lot and had a lot of fun making it.',
    status: 'Built',
    year: '2020',
    noAI: true,
    tags: ['Game', 'React'],
    url: 'https://github.com/JackieCalapristi/simple-tetris',
    color: 'lavender',
    featured: true,
  },
  {
    slug: 'gatsby-boilerplate-blog',
    name: 'Boilerplate Blog',
    emoji: '📝',
    tagline: 'A Gatsby starter for the blog of your dreams.',
    description:
      'A boilerplate blog powered by Gatsby, Netlify, React Hooks, the Context API, GraphQL, and styled-components. Fork it and make it yours.',
    status: 'Built',
    year: '2020',
    noAI: true,
    tags: ['Gatsby', 'GraphQL'],
    url: 'https://github.com/JackieCalapristi/gatsby-boilerplate-blog',
    color: 'butter',
    featured: true,
  },
  {
    slug: 'tmdb-movies-app',
    name: 'Movie App',
    emoji: '🍿',
    tagline: 'Browse movies with The Movie Database API.',
    description:
      'A movie browsing app built with React Hooks and styled-components, powered by The Movie Database (TMDB) API and deployed on Netlify.',
    status: 'Built',
    year: '2020',
    noAI: true,
    tags: ['React', 'API'],
    url: 'https://github.com/JackieCalapristi/tmdb-movies-app',
    color: 'sky',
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
    tagline: 'A cozy sorting game.',
    description:
      'A relaxing put-everything-where-it-belongs game, in the spirit of the sorting games I love. Very much a someday quest.',
    status: 'Someday',
    tags: ['Game'],
    repo: 'tidy-up',
    color: 'lavender',
  },
];

export const builtQuests = quests.filter((q) => q.status === 'Built');
export const plannedQuests = quests.filter((q) => q.status !== 'Built');
