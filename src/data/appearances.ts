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
  url: string;
  youtubeId?: string;
  date: Date;
};

export const talks: Talk[] = [
  {
    title: 'What Software Engineers Can Learn From Stardew Valley',
    description:
      'What Stardew Valley is, how one person built it, why it was such a hit, and what software engineers can learn from it.',
    event: 'Bellingham.Codes',
    url: 'https://www.youtube.com/watch?v=x6b4ANcIrdE',
    youtubeId: 'x6b4ANcIrdE',
    date: new Date('2025-01-02'), // YouTube upload date — TODO(jackie): swap in the actual talk date
  },
];
