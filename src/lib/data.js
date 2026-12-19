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
    play: 'https://our-universe-3d.vercel.app',
    images: [
      { src: 'https://our-universe-world.vercel.app/og.jpg', caption: 'Our Universe' },
      { src: 'https://our-universe-world.vercel.app/_app/immutable/assets/01-home.otpRXoLf.jpg', caption: 'Your first room' },
      { src: 'https://our-universe-world.vercel.app/_app/immutable/assets/07-customise-characters.DeV3oja9.jpg', caption: 'Picking out a look' },
      { src: 'https://our-universe-world.vercel.app/_app/immutable/assets/06-decorate.CECGzXCN.jpg', caption: 'Shopping for furniture' },
      { src: 'https://our-universe-world.vercel.app/_app/immutable/assets/03-beach.BIFTAq9h.jpg', caption: 'Sunset Beach' },
      { src: 'https://our-universe-world.vercel.app/_app/immutable/assets/04-rooftop.DLUQSw2n.jpg', caption: 'Stargazing on the roof' }
    ],
    accent: 'radial-gradient(circle at 30% 30%, #3dff8a55, transparent 55%), radial-gradient(circle at 75% 70%, #ffffff22, transparent 50%), #050a07'
  },
  {
    id: 'listo',
    index: '02',
    title: 'Listo! Disaster Ready',
    category: '3D Educational Game',
    year: '2025',
    role: 'Team Strix Noctis',
    summary:
      'A cozy first-person 3D game that teaches Filipino kids what to do in fires, earthquakes, typhoons, floods, landslides and volcanic eruptions, with firefighter Kuya Listo at their side.',
    challenge:
      'Teach serious disaster safety to young kids without scaring them, and make it feel local: real Filipino places, two languages, and lessons that match the official preparedness handbook.',
    solution:
      'Six chapters set in real places (Tondo, Marikina, Tacloban, Malabon, Itogon, Albay) with 18 missions, 18 wordless safety cards and a scrapbook-style safety journal. Kuya Listo guides on Easy, gives hints on Medium and lets kids go alone on Hard. Built in Unity 6 for Android and PC, in Filipino and English.',
    stack: ['Unity', 'C#', 'Blender', 'UI/UX', 'Game Design'],
    url: 'https://listo-website-testing.vercel.app/',
    play: 'https://listo-website-testing.vercel.app/play/',
    logo: 'https://listo-website-testing.vercel.app/assets/ui/ListoLogo.png',
    images: [
      { src: 'https://listo-website-testing.vercel.app/assets/ui/MenuBackdrop.png', caption: 'Main menu: Mayon Volcano across a lily pond' },
      { src: 'https://listo-website-testing.vercel.app/assets/design/menu_art_preview.png', caption: 'Menu art, chapter photos, portraits and icons' },
      { src: 'https://listo-website-testing.vercel.app/assets/design/journal_chapters_preview.png', caption: 'My Safety Journal: choose a chapter' },
      { src: 'https://listo-website-testing.vercel.app/assets/design/my_cards_preview.png', caption: 'My Cards: the 18 safety cards album' },
      { src: 'https://listo-website-testing.vercel.app/assets/design/kuya_listo_turnaround.png', caption: 'Kuya Listo character turnaround' },
      { src: 'https://listo-website-testing.vercel.app/assets/design/city_kit_preview.png', caption: 'City kit pieces built in Blender' }
    ],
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
    play: 'https://dungeon-siege.vercel.app/play/',
    images: [
      { src: 'https://dungeon-siege.vercel.app/img/shot-defend.jpg', caption: 'Holding the banner' },
      { src: 'https://dungeon-siege.vercel.app/img/shot-rescue.jpg', caption: 'A prisoner waits below' },
      { src: 'https://dungeon-siege.vercel.app/img/shot-survive.jpg', caption: 'The horde never stops' }
    ],
    logo: 'https://dungeon-siege.vercel.app/img/logo.png',
    accent: 'radial-gradient(circle at 50% 110%, #3dff8a66, transparent 55%), repeating-linear-gradient(90deg, #ffffff08 0 1px, transparent 1px 28px), #060606'
  }
];

export const stack = {
  'Front-end': ['HTML', 'CSS', 'JavaScript', 'Svelte', 'SvelteKit', 'Tailwind'],
  'Design': ['Figma', 'UI/UX', 'Canva', 'Prototyping'],
  'Tools': ['Git', 'GitHub', 'Vercel', 'VS Code', 'Google Sites'],
  'Games': ['Unity', 'C#', '3D', 'Pixel art', 'Level design']
};

export const expertise = [
  {
    title: 'Game Development', em: '& Design',
    meta: 'Unity · C# · 3D · Pixel art',
    body: 'Designing and building games people can play right in the browser: combat, progression, upgrades, bosses and the small touches that make a world feel alive.',
    points: ['Unity & C# gameplay systems', 'Level, mission & boss design', '3D worlds and pixel-art sprites', 'Free, instant browser releases']
  },
  {
    title: 'Interactive Web', em: '& Motion',
    meta: 'SvelteKit · JavaScript · CSS',
    body: 'Landing pages and web experiences with smooth scrolling, reveals and micro-interactions, built fast and responsive with SvelteKit.',
    points: ['SvelteKit & Svelte 5', 'Scroll and hover animations', 'Responsive layouts', 'Deployed on Vercel']
  },
  {
    title: 'UI/UX', em: '& Visual Design',
    meta: 'Figma · Prototyping · Branding',
    body: 'Clean, human-centered interfaces: from wireframes and prototypes to the final colors, type and layout.',
    points: ['Wireframes & prototypes', 'Design systems & theming', 'Typography & color', 'Accessibility basics']
  },
  {
    title: 'Teamwork', em: '& Delivery',
    meta: 'Git · GitHub · Docs',
    body: 'Planning, building and presenting projects with a team, with clear documentation anyone can follow.',
    points: ['Git & GitHub workflow', 'Project documentation', 'Presenting work', 'Team Strix Noctis & Pzytrix Studios']
  }
];

// logos shown in the scrolling row (see src/lib/icons.js)
export const techIcons = [
  'Unity', 'C#', 'Svelte', 'JavaScript', 'TypeScript', 'HTML5', 'CSS', 'Tailwind', 'Three.js', 'Blender',
  'Figma', 'Aseprite', 'Git', 'GitHub', 'Vercel', 'Vite', 'Node.js', 'itch.io'
];

export const highlights = [
  { value: '03', label: 'Featured projects', note: 'Web, game & team builds' },
  { value: '12', label: 'Game levels', note: 'In Dungeon Siege' },
  { value: '∞', label: 'Curiosity', note: 'Always learning something new' },
  { value: '24/7', label: 'Building', note: 'Ideas → shipped' }
];
