import { siGithub, siMedium, siSoundcloud, siYoutube } from 'simple-icons';

export const site = {
  url: 'https://jackiecalapristi.com',
  name: 'Jackie Calapristi',
  shortName: 'Jackie',
  title: 'Jackie Calapristi',
  description:
    'Senior software engineer in Seattle. Professional work, side quests, and notes on building things.',
  location: 'Seattle, WA',
  // GoatCounter site code (the "CODE" in CODE.goatcounter.com). Leave empty to turn analytics off.
  // Privacy-friendly: no cookies, so no consent banner needed. Only loads on the live site.
  goatcounterCode: 'jackiecalapristi',
  // Email is stored reversed + base64-encoded and only decoded in the browser when someone
  // clicks "Open in my email app", so it never appears as plain text in the page or the repo.
  emailEncoded: 'bW9jLmxpYW1nQDExY2wuZWlrY2Fq',
  // Drop the PDF in public/ with this name and the resume links appear automatically.
  resumePath: '/Jackie_Calapristi_Resume.pdf',
};

// Flip to true once the first side quest ships: shows the nav tab, home section, and indexes the page.
export const showSideQuests = true;

const allNav = [
  { href: '/', label: 'Home', icon: '🏡' },
  { href: '/about/', label: 'About', icon: '🌱' },
  { href: '/work/', label: 'Work', icon: '💼' },
  { href: '/side-quests/', label: 'Side Quests', icon: '🗺️' },
  { href: '/cool-pages/', label: 'Cool Pages', icon: '🌐' },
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
