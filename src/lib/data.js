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
    category: 'Interactive Web',
    year: '2025',
    role: 'Front-end Developer & Designer',
    summary:
      'An immersive, space-themed web experience — a little universe you can explore right in the browser.',
    challenge:
      'Make a website feel like a place: motion, depth and atmosphere, while staying fast and easy to navigate on any device.',
    solution:
      'A layered, animated interface with smooth transitions and responsive layouts, deployed on Vercel.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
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
      'Listo — a school project by team Strix Noctis, documented and presented through its project site.',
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
    year: '2025',
    role: 'Game Developer',
    summary:
      'A dungeon game playable straight in the browser — fight your way through, no install needed.',
    challenge:
      'Build game logic, controls and feedback that feel responsive using only web technology.',
    solution:
      'A browser-based game loop with keyboard controls and an instantly playable Vercel deployment.',
    stack: ['JavaScript', 'Canvas', 'Game Design', 'Vercel'],
    url: 'https://dungeon-siege.vercel.app/',
    accent: 'radial-gradient(circle at 50% 110%, #3dff8a66, transparent 55%), repeating-linear-gradient(90deg, #ffffff08 0 1px, transparent 1px 28px), #060606'
  }
];

export const stack = {
  'Front-end': ['HTML', 'CSS', 'JavaScript', 'Svelte', 'SvelteKit', 'Tailwind'],
  'Design': ['Figma', 'UI/UX', 'Canva', 'Prototyping'],
  'Tools': ['Git', 'GitHub', 'Vercel', 'VS Code', 'Google Sites'],
  'Games': ['Canvas API', 'Game loops', 'Level design']
};

export const highlights = [
  { value: '03', label: 'Featured projects', note: 'Web, game & team builds' },
  { value: '03', label: 'Live deployments', note: 'Vercel & Google Sites' },
  { value: '∞', label: 'Curiosity', note: 'Always learning something new' },
  { value: '24/7', label: 'Building', note: 'Ideas → shipped' }
];
