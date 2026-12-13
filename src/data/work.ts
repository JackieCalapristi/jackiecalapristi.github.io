// TODO(jackie): double-check titles, dates, and the Calendly blurb.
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
    years: '20XX – now',
    role: 'Senior Software Engineer',
    blurb:
      'Building scheduling tools that millions of people use to find time with each other. (Placeholder: add your team and favorite things you have shipped.)',
    url: 'https://calendly.com',
    highlights: [
      {
        text: 'Wrote “What Agentic Engineering Looks Like in Practice” for the Calendly blog',
        url: 'https://calendly.com/blog/what-agentic-engineering-looks-like-in-practice',
      },
      {
        text: 'Wrote “The Rise of Product-First Engineering in the AI Era” for the Calendly blog',
        url: 'https://calendly.com/blog/the-rise-of-product-first-engineering-in-the-ai-era',
      },
    ],
    color: 'sky',
  },
  {
    company: 'Luum',
    years: '2019 – 20XX',
    role: 'Senior Software Engineer',
    note: 'Acquired by HealthEquity',
    blurb:
      'Worked across the stack on mobility-as-a-service products that help major employers understand, influence, and distribute commuter benefits to their employees.',
    url: 'https://luumbenefits.com/',
    color: 'sage',
  },
  {
    company: '10,000ft',
    years: '2017 – 2019',
    role: 'Software Engineer',
    note: 'Acquired by Smartsheet',
    blurb:
      'Built features across high-level resource and project management software, including work that helped grow ARR 30% on the way to acquisition.',
    url: 'https://www.smartsheet.com/platform/10000ft',
    color: 'butter',
  },
  {
    company: 'Conversica',
    years: '2015 – 2017',
    role: 'Software Engineer',
    blurb:
      'Shipped features across free-trial and paid machine-learning SaaS products: the OLAP system, the rules engine, and several APIs. Also earned a patent for ML gamification.',
    url: 'https://www.conversica.com/',
    color: 'lavender',
  },
  {
    company: 'Vitech',
    years: '2013 – 2015',
    role: 'Software Engineer',
    note: 'Acquired by Körber Supply Chain',
    blurb:
      'Ever bought spinach at the grocery store? Yoga pants online? Snowboards? Warehouse software I helped build may have gotten them to you.',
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
