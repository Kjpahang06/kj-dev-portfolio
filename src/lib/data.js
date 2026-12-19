// ─────────────────────────────────────────────────────────────
//  Edit everything about the site here.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Klynt James Pahang',
  first: 'Klynt James',
  last: 'Pahang',
  handle: '@kjpahang06',
  location: 'Philippines',
  roles: ['web developer', 'game builder', 'UI/UX designer', 'IT student'],
  tagline:
    'Building interactive web experiences, browser games and clean, human-centered interfaces — one project at a time.',
  // TODO: put the email you want people to contact you at.
  email: 'your.email@example.com',
  socials: [
    { label: 'GitHub', href: 'https://github.com/Kjpahang06' },
    { label: 'LinkedIn', href: '#' },
    { label: 'Instagram', href: '#' }
  ]
};

export const projects = [
  {
    id: 'our-universe',
    index: '01',
    title: 'Our Universe',
    category: '3D Web Game',
    year: '2026',
    role: 'Developer & Designer',
    summary:
      'A cozy 3D browser game for couples: dress up your characters, collect treasures, decorate your room, unlock seven places and write each other letters.',
    challenge:
      'Make a game two people can share from their own phones, with nothing to install, that keeps growing the more they play.',
    solution:
      'Seven places to unlock, each with its own song, plus 42 decorations, character customization, in-game chat, sealed letters, a private diary and seven color themes. It has its own SvelteKit landing page.',
    stack: ['SvelteKit', '3D', 'Game Design', 'Vercel'],
    url: 'https://our-universe-world.vercel.app/',
    accent: 'radial-gradient(circle at 30% 30%, #3dff8a55, transparent 55%), radial-gradient(circle at 75% 70%, #ffffff22, transparent 50%), #050a07'
  },
  {
    id: 'listo',
    index: '02',
    title: 'Listo',
    category: 'Team Project',
    year: '2025',
    role: 'Team Strix Noctis',
    summary:
      'A school project built with team Strix Noctis, with a project site that covers the idea, features and team behind Listo.',
    challenge:
      'Plan, build and present a complete project as a team, with clear documentation anyone can follow.',
    solution:
      'A structured project hub covering the idea, features and team behind Listo.',
    stack: ['Google Sites', 'UI/UX', 'Teamwork'],
    url: 'https://sites.google.com/cec.edu.ph/listo-strixnoctis/home',
    accent: 'linear-gradient(135deg, #0c1a12 0%, #050505 60%), radial-gradient(circle at 80% 20%, #3dff8a44, transparent 50%)'
  },
  {
    id: 'dungeon-siege',
    index: '03',
    title: 'Dungeon Siege',
    category: 'Browser Game',
    year: '2026',
    role: 'Game Developer · Pzytrix Studios',
    summary:
      'A pixel-art horde survival game: pick a squad of three heroes, fight down twelve levels of orcs and face Zorc, the Impaler.',
    challenge:
      'Keep a top-down action game fresh across twelve levels of endless orc waves, while it still runs free in a desktop browser.',
    solution:
      'Five heroes you can swap mid-fight, 23 upgrade cards, a traveling merchant, elite orcs, survive/defend/rescue missions and three multi-phase boss fights.',
    stack: ['Unity', 'C#', 'Pixel Art', 'Game Design'],
    url: 'https://dungeon-siege.vercel.app/',
    accent: 'radial-gradient(circle at 50% 110%, #3dff8a66, transparent 55%), repeating-linear-gradient(90deg, #ffffff08 0 1px, transparent 1px 28px), #060606'
  }
];

export const stack = {
  'Front-end': ['HTML', 'CSS', 'JavaScript', 'Svelte', 'SvelteKit', 'Tailwind'],
  'Design': ['Figma', 'UI/UX', 'Canva', 'Prototyping'],
  'Tools': ['Git', 'GitHub', 'Vercel', 'VS Code', 'Google Sites'],
  'Games': ['Unity', 'C#', '3D', 'Pixel art', 'Level design']
};

export const highlights = [
  { value: '03', label: 'Featured projects', note: 'Web, game & team builds' },
  { value: '12', label: 'Game levels', note: 'In Dungeon Siege' },
  { value: '∞', label: 'Curiosity', note: 'Always learning something new' },
  { value: '24/7', label: 'Building', note: 'Ideas → shipped' }
];
