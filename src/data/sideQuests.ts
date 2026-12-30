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
};

// The order here is the order on the Side Quests page: related quests sit together
// so their shared tags read as pairs.
export const quests: Quest[] = [
  {
    slug: 'perfection-tracker',
    name: 'A Stardew Valley Perfection Tracker',
    emoji: '🌾',
    tagline: 'A cozy, season-by-season checklist for perfection.',
    description:
      'Everything perfection asks for, sorted by season: crops, forage, fish, recipes, festivals, and a little birthday calendar for each season, all with the game’s own sprites. Ticks save in your browser. Built with Astro. A fan project, not affiliated with ConcernedApe.',
    status: 'Built',
    year: '2026',
    tags: ['Stardew', 'Checklist'],
    url: 'https://jackiecalapristi.com/stardew-perfection-tracker/',
    color: 'peach',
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
    tags: ['Data viz', 'API', 'Seattle'],
    url: 'https://sunless-in-seattle.netlify.app',
    color: 'butter',
  },
  {
    slug: 'lyric-lab',
    name: 'Lyric Lab',
    emoji: '🎤',
    tagline: 'Taylor Swift’s lyrics, by the numbers.',
    description:
      'Ten data experiments across all twelve albums: every swear word by era, what her songs are really about, the places, times and weather she sings, and more. Built with Astro from open song data.',
    status: 'Built',
    year: '2026',
    tags: ['Taylor Swift', 'Data viz'],
    url: 'https://jackiecalapristi.com/lyric-lab/',
    color: 'lavender',
  },
  {
    slug: 'next-album-prediction',
    name: 'When will Taylor Swift’s next album drop?',
    emoji: '🔮',
    tagline: 'A prediction model.',
    description:
      'Twenty years of announcements and release dates, a forecast you can tweak, and a check of how it would have called every past album. Spoiler: Fall 2027. Built with Astro.',
    status: 'Built',
    year: '2026',
    tags: ['Taylor Swift', 'Data viz'],
    url: 'https://jackiecalapristi.com/next-tswift-album-prediction-model/',
    color: 'pink',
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
  },
  {
    slug: 'system-design-study-guide',
    name: 'System Design Study Guide',
    emoji: '🏗️',
    tagline: 'System design interviews, drawn out.',
    description:
      'Thirty-one classic interview questions, each with an architecture diagram, back-of-the-envelope math, API sketch and deep dives, plus cheat sheets for the building blocks, trade-offs and numbers worth memorizing. Each one links to a video of someone working through it. No framework, just TypeScript and SVG.',
    status: 'Built',
    year: '2026',
    tags: ['Interview prep', 'Study guide'],
    url: 'https://jackiecalapristi.com/system-design-study-guide/',
    color: 'peach',
  },
  {
    slug: 'leetcode-study-guide',
    name: 'LeetCode Study Guide',
    emoji: '🧩',
    tagline: 'Learn the patterns, one hint at a time.',
    description:
      'Eighty classic coding interview problems grouped into seventeen patterns. Hints, the pattern and the solution unlock one layer at a time. Rate how each one went and it maps your weak spots, picks what to practice next and schedules reviews. Also has a pattern-spotting quiz and a timed mock screen. No framework, just TypeScript.',
    status: 'Built',
    year: '2026',
    tags: ['Interview prep', 'Study guide'],
    url: 'https://jackiecalapristi.com/leetcode-study-guide/',
    color: 'lavender',
  },
  {
    slug: 'talk-mushroom-to-me',
    name: 'Talk Mushroom To Me',
    emoji: '🍄',
    tagline: 'Wild mushrooms and their poisonous lookalikes.',
    description:
      'Fourteen matchups that put an edible mushroom beside the poisonous one it gets mistaken for, with the one check that tells them apart. Plus a quiz and mushrooms spotted near you. The third Talk To Me field guide, built with Astro on the iNaturalist API.',
    status: 'Built',
    year: '2026',
    tags: ['Astro', 'API'],
    url: 'https://jackiecalapristi.com/Talk-Mushroom-To-Me/',
    color: 'pink',
  },
  {
    slug: 'lifelines',
    name: 'Lifelines',
    emoji: '✨',
    tagline: 'See how the chapters of your life line up.',
    description:
      'Add your life events (homes, schools, jobs, albums) and get a timeline back, with an age line if you add a birthday. Try it with Taylor Swift or Beyoncé, or paste in rows from a spreadsheet. Your data stays in your browser, even in share links. Built with React and TypeScript.',
    status: 'Built',
    year: '2026',
    tags: ['Data viz', 'React'],
    url: 'https://jackiecalapristi.com/life-event-timeline/',
    color: 'butter',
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

/** The three quests on the home page, in order: the first is the big card. Picked for
 *  variety (one of each kind), not just the first three. A quest that isn't Built is
 *  skipped and the next Built quest fills its place. */
const homeSlugs = ['next-album-prediction', 'talk-plant-to-me', 'should-i-take-vitamin-d'];

export const builtQuests = quests.filter((q) => q.status === 'Built');
export const plannedQuests = quests.filter((q) => q.status !== 'Built');
export const homeQuests = [
  ...homeSlugs.map((slug) => builtQuests.find((q) => q.slug === slug)).filter((q): q is Quest => !!q),
  ...builtQuests.filter((q) => !homeSlugs.includes(q.slug)),
].slice(0, 3);
