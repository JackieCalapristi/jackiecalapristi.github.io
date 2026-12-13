// Source: 2026 résumé.
export type Job = {
  company: string;
  years: string;
  role: string;
  blurb: string;
  url?: string;
  note?: string;
  highlights?: { text: string; url?: string }[];
  color: 'sage' | 'butter' | 'lavender' | 'peach' | 'sky' | 'pink';
};

export const jobs: Job[] = [
  {
    company: 'Calendly',
    years: 'Mar 2025 – now',
    role: 'Senior Full Stack Engineer',
    blurb:
      'Leading development of an AI-powered email composer that brings LLMs into the 5M+ emails Calendly sends every day, including a Gmail integration that sends AI-drafted emails from users’ own accounts. I also mentor four engineers and teach teams how to work with AI tools.',
    url: 'https://calendly.com',
    highlights: [
      { text: 'Built CRM features behind 1M+ daily meeting bookings for 20M+ users' },
      { text: 'Won the CEO-selected hackathon prize with an AI lead-scoring and upsell tool' },
      {
        text: 'Wrote “What Agentic Engineering Looks Like in Practice”',
        url: 'https://calendly.com/blog/what-agentic-engineering-looks-like-in-practice',
      },
      {
        text: 'Wrote “The Rise of Product-First Engineering in the AI Era”',
        url: 'https://calendly.com/blog/the-rise-of-product-first-engineering-in-the-ai-era',
      },
    ],
    color: 'sky',
  },
  {
    company: 'Tasso',
    years: 'Sep 2021 – Nov 2024',
    role: 'Senior Full Stack Engineer',
    blurb:
      'Led Tasso’s first consumer-facing patient onboarding platform (TypeScript, React, and Postgres), which let healthcare providers customize their clinical workflows. Also launched a greenfield app for clinical studies and mentored three engineers.',
    url: 'https://www.tassoinc.com/',
    highlights: [{ text: 'Cut order fulfillment time 40% with one-click label, barcode, and manifest printing' }],
    color: 'pink',
  },
  {
    company: 'Luum',
    years: 'Mar 2019 – Aug 2021',
    role: 'Senior Software Engineer',
    note: 'Acquired by HealthEquity',
    blurb:
      'Built the subsidy management and pre-tax commuter benefits platforms that distributed benefits to 500K+ employees a day at several Fortune 50 companies, nudging people toward greener commutes.',
    url: 'https://luumbenefits.com/',
    highlights: [
      { text: 'Guided the architecture of the React Native mobile rewrite' },
      { text: 'Moved the team to Git and trained engineers on the new workflow' },
    ],
    color: 'sage',
  },
  {
    company: '10,000ft',
    years: 'Nov 2017 – Feb 2019',
    role: 'Software Development Engineer II',
    note: 'Acquired by Smartsheet',
    blurb:
      'Built the project management interface (React, Redux, and Rails) that contributed to a 30% increase in ARR, and designed an attribute-based permission system to replace static roles.',
    url: 'https://www.smartsheet.com/platform/10000ft',
    highlights: [{ text: 'Started “10K Day,” an innovation-day program that produced 10+ shipped features' }],
    color: 'butter',
  },
  {
    company: 'Conversica',
    years: 'Apr 2015 – Nov 2017',
    role: 'Software Development Engineer I',
    blurb:
      'Built UIs for an AI/ML conversational SaaS platform for enterprise sales teams, ran the KPI reporting app leadership used in investor meetings, and was named on two published patent applications for human-to-AI cooperation and gamification in ML conversations.',
    url: 'https://www.conversica.com/',
    color: 'lavender',
  },
  {
    company: 'Vitech',
    years: 'Jul 2013 – Mar 2015',
    role: 'Software Developer',
    note: 'Acquired by Infios',
    blurb:
      'Designed and launched custom warehouse management systems with 100+ concurrent users, and traveled on-site to deliver them to enterprise clients. Ever bought snowboards or yoga pants online? This software may have gotten them to you.',
    url: 'https://www.vitechgroup.com/',
    color: 'peach',
  },
];

export const openSource = [
  {
    name: 'SpaceX Ruby API',
    year: '2018',
    blurb: 'Added support for every Dragon capsule endpoint, with tests and docs.',
    url: 'https://github.com/rodolfobandeira/spacex',
  },
];
