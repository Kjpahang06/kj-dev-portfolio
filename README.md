# Klynt James Pahang — Portfolio

Black, white & green personal portfolio built with **SvelteKit** (Svelte 5, static build).

Features: animated preloader, floating pill navigation, green code-rain hero, 3D-tilt portrait card,
project case-study modals (Our Universe, Twofold, Listo, Dungeon Siege), tech-stack tabs, highlights, and a contact form.

## Run locally

```bash
npm install
npm run dev
```

## Edit content

Everything (name, roles, email, socials, projects, stack) lives in `src/lib/data.js`.
Photos are in `static/portrait.webp` and `static/portrait-bw.webp`.

## Deploy

Import the repo on [Vercel](https://vercel.com/new) — it detects SvelteKit automatically. `npm run build` outputs a static site to `build/`.
