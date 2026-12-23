// ─────────────────────────────────────────────────────────────
//  Edit everything about the site here.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Klynt James Pahang',
  first: 'Klynt James',
  last: 'Pahang',
  handle: '@kjpahang06',
  location: 'Philippines',
  roles: ['AI-assisted developer', 'web developer', 'game builder', 'UI/UX designer', 'IT student'],
  tagline:
    'Building interactive web experiences, browser games and clean, human-centered interfaces — one project at a time.',
  // TODO: put the email you want people to contact you at.
  // Until this is a real address, the contact window points people to your socials instead.
  email: 'your.email@example.com',
  // links left as '#' stay hidden on the site until you fill them in
  socials: [
    { label: 'GitHub', href: 'https://github.com/Kjpahang06' },
    { label: 'LinkedIn', href: '#' },
    { label: 'Instagram', href: '#' }
  ]
};

export const projects = [
  {
    id: 'our-universe',
    focus: '50% 0%',
    icon: '/projects/our-universe-icon.webp',
    index: '01',
    title: 'Our Universe',
    group: 'Games',
    category: '3D Web Game',
    year: '2026',
    role: 'Developer & Designer',
    summary:
      'A cozy 3D browser game for couples: dress up your characters, collect treasures, decorate your room, unlock seven places and write each other letters.',
    challenge:
      'Make a game two people can share from their own phones, with nothing to install, that keeps growing the more they play.',
    solution:
      'Everything is made in code: the low-poly art is built from simple shapes and the music is played live by the browser, so there are no models or audio files to download. Two players join with an invite code and see each other move in real time.',
    stats: [
      { value: '7', label: 'places to unlock' },
      { value: '42', label: 'decorations' },
      { value: '7', label: 'color themes' },
      { value: '0', label: 'model or audio files' }
    ],
    features: [
      'Live two-player rooms: walk, decorate and chat together from different phones',
      'Letters you can send now or seal until a birthday or anniversary',
      'Private diary and letters, encrypted in the browser',
      'Each place has its own song, weather and ambient sounds',
      'Collect treasures and spend stars on furniture and new places',
      'A 3D landing page that reuses the game’s own characters and rooms'
    ],
    ai: 'I built the game and its website with Claude as a coding partner: I set the direction, tried each version and kept refining it.',
    stack: ['Three.js', 'SvelteKit', 'Supabase', 'GSAP', 'Vercel'],
    url: 'https://our-universe-world.vercel.app/',
    play: 'https://our-universe-3d.vercel.app',
    images: [
      { src: '/projects/our-universe-home.webp', caption: 'The official website' },
      { src: 'https://our-universe-world.vercel.app/_app/immutable/assets/01-home.otpRXoLf.jpg', caption: 'Your first room' },
      { src: 'https://our-universe-world.vercel.app/_app/immutable/assets/07-customise-characters.DeV3oja9.jpg', caption: 'Picking out a look' },
      { src: 'https://our-universe-world.vercel.app/_app/immutable/assets/06-decorate.CECGzXCN.jpg', caption: 'Shopping for furniture' },
      { src: 'https://our-universe-world.vercel.app/_app/immutable/assets/03-beach.BIFTAq9h.jpg', caption: 'Sunset Beach' },
      { src: 'https://our-universe-world.vercel.app/_app/immutable/assets/04-rooftop.DLUQSw2n.jpg', caption: 'Stargazing on the roof' }
    ],
    accent: 'radial-gradient(circle at 30% 30%, #3dff8a55, transparent 55%), radial-gradient(circle at 75% 70%, #ffffff22, transparent 50%), #050a07'
  },
  {
    id: 'twofold',
    cover: '/projects/twofold-card.webp',
    focus: '50% 0%',
    icon: '/projects/twofold-icon.webp',
    index: '02',
    title: 'Twofold',
    group: 'Apps',
    category: 'Messaging App',
    year: '2026',
    role: 'Developer & Designer',
    summary:
      'A private messaging app for exactly two people. Pair with a code and it locks to just the two of you: chat, calls, 24-hour Moments, shared memories and a new question every day.',
    challenge:
      'Make a chat app that feels personal instead of social: no strangers, no feed to keep up with, and something small to do together even on quiet days.',
    solution:
      'A pairing code closes the app to everyone else, and the home screen is built around the two of you instead of a feed. It installs to the home screen like a native app, and has its own logo, stickers and two paper-bird mascots.',
    stats: [
      { value: '2', label: 'people, never more' },
      { value: '24h', label: 'Moments, then gone' },
      { value: '1', label: 'new question a day' }
    ],
    features: [
      'Chat with voice notes, Live photos and view-once pictures',
      'Voice and video calls',
      'Countdowns and a shared bucket list',
      'Moods and nudges for quiet days',
      'Light and dark mode',
      'Installs on the home screen, no app store needed'
    ],
    ai: 'I designed and built the official website with Claude, going through several versions of the look and the animations.',
    stack: ['JavaScript', 'Supabase', 'PWA', 'UI/UX', 'Vercel'],
    url: 'https://meet-twofold.vercel.app/',
    play: 'https://twofold-us.vercel.app/',
    playLabel: 'Open app ↗',
    images: [
      { src: '/projects/twofold-home.webp', caption: 'The official website' },
      { src: '/projects/twofold-2-welcome.webp', caption: 'Welcome screens' },
      { src: '/projects/twofold-2-chat.webp', caption: 'Chat, Instants and shared chat themes' },
      { src: '/projects/twofold-2-together.webp', caption: 'Home and the Together page' },
      { src: '/projects/twofold-2-memories.webp', caption: 'Memories, posts and Moments' }
    ],
    accent: 'radial-gradient(circle at 50% 45%, #0f5f4a, #07130f 62%)'
  },
  {
    id: 'listo',
    icon: '/projects/listo-icon.webp',
    index: '03',
    title: 'Listo! Disaster Ready',
    group: 'Games',
    category: 'Capstone · 3D Game',
    year: '2026',
    role: 'Senior Developer · Strix Noctis',
    summary:
      'A cozy first-person 3D game that teaches Filipino kids what to do in fires, earthquakes, typhoons, floods, landslides and volcanic eruptions, with firefighter Kuya Listo at their side. Our BSIT capstone project.',
    challenge:
      'Teach serious disaster safety to young kids without scaring them, and make it feel local: real Filipino places, two languages, and lessons that match the official preparedness handbook.',
    solution:
      'Six chapters set in real places (Tondo, Marikina, Tacloban, Malabon, Itogon, Albay), based on NDRRMC, PAGASA, PHIVOLCS and BFP guidelines. Kids learn before, during and after a disaster: pack a go-bag, play the mission, then answer a short lesson check. Built in Unity 6 for Android and the browser.',
    result:
      'We tested it with 15 students aged 13 to 17. Their average self-rating rose from 3.95 to 4.57 out of 5 after playing, and all five areas we measured improved significantly.',
    stats: [
      { value: '6', label: 'disasters' },
      { value: '18', label: 'missions' },
      { value: '18', label: 'safety cards' },
      { value: '+15.7%', label: 'post-test rating' }
    ],
    features: [
      'Pack the Go-Bag: choose what belongs in an emergency kit',
      'First-person missions in 3D homes and towns, against the clock',
      'Lesson checks that ask what to do in a new situation',
      'Kuya Listo guides on Easy, hints on Medium and steps back on Hard',
      'Wordless safety cards that work in Filipino and English',
      'My Safety Journal keeps each player’s stars, cards and progress'
    ],
    ai: 'The official website was built with Claude.',
    stack: ['Unity', 'C#', 'Blender', 'TypeScript', 'UI/UX'],
    url: 'https://listo-disaster-ready.vercel.app/',
    play: 'https://listo-disaster-ready.vercel.app/play/',
    video: 'https://youtu.be/1TZoFTSDmcw',
    focus: '53% 0%',
    images: [
      { src: 'https://listo-disaster-ready.vercel.app/strixnoctis/a/menu.jpg', caption: 'Main menu, in Filipino' },
      { src: 'https://listo-disaster-ready.vercel.app/strixnoctis/a/mission.jpg', caption: 'Fire mission: smoke in the house' },
      { src: 'https://listo-disaster-ready.vercel.app/strixnoctis/a/gobag.jpg', caption: 'Pack the Go-Bag before the timer runs out' },
      { src: 'https://listo-disaster-ready.vercel.app/strixnoctis/a/lesson.jpg', caption: 'Lesson check after a mission' },
      { src: 'https://listo-disaster-ready.vercel.app/assets/design/journal_chapters_preview.png', caption: 'My Safety Journal: choose a chapter' },
      { src: 'https://listo-disaster-ready.vercel.app/strixnoctis/a/cards.jpg', caption: 'My Cards: the 18 safety cards album' }
    ],
    accent: 'linear-gradient(135deg, #0c1a12 0%, #050505 60%), radial-gradient(circle at 80% 20%, #3dff8a44, transparent 50%)'
  },
  {
    id: 'dungeon-siege',
    icon: '/projects/dungeon-siege-icon.webp',
    index: '04',
    title: 'Dungeon Siege',
    group: 'Games',
    category: 'Browser Game',
    year: '2026',
    role: 'Game Developer · Pzytrix Studios',
    summary:
      'A pixel-art horde survival game: pick a squad of three heroes, fight down twelve levels of orcs and face Zorc, the Impaler.',
    challenge:
      'Keep a top-down action game fresh across twelve levels of endless orc waves, while it still runs free in a desktop browser.',
    solution:
      'Every level changes the goal: clear the room, survive the timer, guard the war banner or lead a prisoner home. Between levels you pick an upgrade card and visit the merchant, and swapping heroes mid-fight lands with a shockwave, so no two runs play the same.',
    stats: [
      { value: '12', label: 'levels' },
      { value: '5', label: 'heroes' },
      { value: '23', label: 'upgrade cards' },
      { value: '3', label: 'boss fights' }
    ],
    features: [
      'Take three of five heroes and swap any time with 1, 2 and 3',
      'Every hero has a passive, a skill and a special attack',
      'Eight kinds of orc, from grunts to archers and brutes',
      'Shielded, exploding and shaman elites from Level 4',
      'A traveling merchant to spend coins at between levels',
      'Zorc, the Impaler: a three-phase final boss'
    ],
    ai: 'I worked with Claude and Unity MCP, which connects the AI to the Unity editor, on features like elite orcs, the traveling merchant and level goals.',
    stack: ['Unity', 'C#', 'Pixel Art', 'Game Design'],
    url: 'https://dungeon-siege.vercel.app/',
    play: 'https://dungeon-siege.vercel.app/play/',
    // which part of the cover the card keeps when it crops (x y); 0% = top
    focus: '50% 0%',
    images: [
      { src: '/projects/dungeon-siege-home.webp', caption: 'The official website' },
      { src: 'https://dungeon-siege.vercel.app/img/shot-defend.jpg', caption: 'Holding the banner' },
      { src: 'https://dungeon-siege.vercel.app/img/shot-rescue.jpg', caption: 'A prisoner waits below' },
      { src: 'https://dungeon-siege.vercel.app/img/shot-survive.jpg', caption: 'The horde never stops' }
    ],
    accent: 'radial-gradient(circle at 50% 110%, #3dff8a66, transparent 55%), repeating-linear-gradient(90deg, #ffffff08 0 1px, transparent 1px 28px), #060606'
  }
];

export const stack = {
  'Front-end': ['HTML', 'CSS', 'JavaScript', 'Svelte', 'SvelteKit', 'Tailwind'],
  'Design': ['Figma', 'UI/UX', 'Canva', 'Prototyping'],
  'Tools': ['Git', 'GitHub', 'Vercel', 'Supabase', 'VS Code'],
  'AI workflow': ['Claude Code', 'Unity MCP', 'Unity AI Assistant'],
  'Games': ['Unity', 'C#', 'Three.js', 'Blender', 'Pixel art', 'Level design']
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
  'Claude Code', 'Unity MCP', 'Figma', 'Aseprite', 'Git', 'GitHub', 'Vercel', 'Supabase', 'Vite', 'Node.js', 'itch.io'
];

export const highlights = [
  { value: String(projects.length).padStart(2, '0'), label: 'Featured projects', note: 'Three games and an app' },
  { value: '18', label: 'Safety missions', note: 'In Listo! Disaster Ready' },
  { value: '12', label: 'Levels of orcs', note: 'In Dungeon Siege' },
  { value: '07', label: 'Places to unlock', note: 'In Our Universe' }
];
