import { siGithub, siMedium, siSoundcloud, siYoutube } from 'simple-icons';

export const site = {
  url: 'https://jackiecalapristi.com',
  name: 'Jackie Calapristi',
  shortName: 'Jackie',
  title: 'Jackie Calapristi',
  description:
    'Senior software engineer in Seattle. Professional work, side quests, and notes on building things.',
  location: 'Seattle, WA',
  email: 'jackie.lc11@gmail.com',
  // Drop the PDF in public/ with this name and the resume links appear automatically.
  resumePath: '/Jackie_Calapristi_Resume.pdf',
};

// Flip to true once the first side quest ships: shows the nav tab, home section, and indexes the page.
export const showSideQuests = false;

const allNav = [
  { href: '/', label: 'Home', icon: '🏡' },
  { href: '/about/', label: 'About', icon: '🌱' },
  { href: '/work/', label: 'Work', icon: '💼' },
  { href: '/side-quests/', label: 'Side Quests', icon: '🗺️' },
  { href: '/blog/', label: 'Blog', icon: '✍️' },
  { href: '/contact/', label: 'Contact', icon: '💌' },
];

export const nav = allNav.filter((item) => showSideQuests || item.href !== '/side-quests/');

export type Social = {
  label: string;
  href: string;
  handle: string;
  /** SVG path from Simple Icons (CC0), when the brand is available there */
  iconPath?: string;
  /** Fallback when there's no open-source brand icon */
  emoji?: string;
};

export const socials: Social[] = [
  { label: 'GitHub', href: 'https://github.com/JackieCalapristi', handle: '@JackieCalapristi', iconPath: siGithub.path },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jacquelinecalapristi/', handle: 'in/jacquelinecalapristi', emoji: '💼' },
  { label: 'YouTube', href: 'https://www.youtube.com/@jackiejackie11', handle: '@jackiejackie11', iconPath: siYoutube.path },
  { label: 'Medium', href: 'https://medium.com/@jackie.lc11', handle: '@jackie.lc11', iconPath: siMedium.path },
  { label: 'SoundCloud', href: 'https://soundcloud.com/jackiecalapristi', handle: 'jackiecalapristi', iconPath: siSoundcloud.path },
];
