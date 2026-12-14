// Writing published elsewhere, and talks.
export type ExternalPost = {
  title: string;
  description: string;
  url: string;
  publication: string;
  pubDate: Date;
};

export const externalPosts: ExternalPost[] = [
  {
    title: 'What Agentic Engineering Looks Like in Practice',
    description:
      'How Calendly uses agentic AI workflows to reduce engineering friction, speed up delivery, and keep human judgment at the center.',
    url: 'https://calendly.com/blog/what-agentic-engineering-looks-like-in-practice',
    publication: 'Calendly blog',
    pubDate: new Date('2026-08-19'),
  },
  {
    title: 'The Rise of Product-First Engineering in the AI Era',
    description:
      'Why tight product feedback loops, experimentation, and engineering rigor matter more than ever in AI-driven development.',
    url: 'https://calendly.com/blog/the-rise-of-product-first-engineering-in-the-ai-era',
    publication: 'Calendly blog',
    pubDate: new Date('2026-01-30'),
  },
];

export type Talk = {
  title: string;
  description: string;
  event: string;
  eventUrl?: string;
  url?: string;
  youtubeId?: string;
  date: Date;
  /** Overrides the formatted date, e.g. for recurring talks */
  dateLabel?: string;
};

export const talks: Talk[] = [
  {
    title: 'What Software Engineers Can Learn From Stardew Valley',
    description:
      'What Stardew Valley is, how one person built it, why it was such a hit, and what software engineers can learn from it.',
    event: 'Bellingham.Codes',
    url: 'https://www.youtube.com/watch?v=x6b4ANcIrdE',
    youtubeId: 'x6b4ANcIrdE',
    date: new Date('2025-01-15'), // résumé says January 2025
  },
  {
    title: 'Machine Learning Panel',
    description: 'Panelist talking about machine learning in industry with students and local professionals.',
    event: 'Western IS Connection',
    date: new Date('2018-04-15'),
  },
  {
    title: 'Software Development in the Wild',
    description: 'A recurring talk for Western Washington University MIS students on what software development looks like on the job. Given quarterly from 2014 to 2018.',
    event: 'WWU MIS Department',
    date: new Date('2014-09-15'),
    dateLabel: '2014 – 2018',
  },
];
