// Brand logos are bundled from simple-icons (no external requests).
import {
  siUnity, siDotnet, siSvelte, siJavascript, siTypescript, siHtml5, siCss, siTailwindcss, siThreedotjs,
  siFigma, siGit, siGithub, siVercel, siGoogle, siBlender, siNodedotjs, siVite, siAseprite, siItchdotio,
  siGooglechrome, siMarkdown, siNpm, siSupabase, siPwa, siGsap, siClaudecode, siModelcontextprotocol
} from 'simple-icons';

// Simple 24x24 outline glyphs for things that aren't brands (drawn with stroke).
const glyph = (d) => ({ stroke: true, path: d });
const G = {
  design: glyph('M12 19l7-7 3 3-7 7-3-3zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5zM2 2l7.586 7.586M11 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z'),
  layers: glyph('M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5'),
  proto: glyph('M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z'),
  code: glyph('m16 18 6-6-6-6M8 6l-6 6 6 6'),
  level: glyph('M3 20h18M5 20V10l4-3v13M13 20V4l6 4v12'),
  pixel: glyph('M4 4h4v4H4zM10 4h4v4h-4zM16 4h4v4h-4zM4 10h4v4H4zM16 10h4v4h-4zM4 16h4v4H4zM10 16h4v4h-4zM16 16h4v4h-4z'),
  cube: glyph('M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16zM3.3 7 12 12l8.7-5M12 22V12'),
  palette: glyph('M12 22a10 10 0 1 1 10-10c0 2.8-2.2 4-4 4h-2a2 2 0 0 0-1 3.7A1.5 1.5 0 0 1 12 22zM7.5 10.5h.01M10.5 6.5h.01M15.5 7.5h.01M17.5 11.5h.01'),
  editor: glyph('M4 4h16v16H4zM8 9l3 3-3 3M13 15h3'),
  site: glyph('M3 5h18v14H3zM3 9h18M7 7h.01')
};

export const icons = {
  'Unity': siUnity, 'C#': siDotnet, '.NET': siDotnet, 'Svelte': siSvelte, 'SvelteKit': siSvelte, 'JavaScript': siJavascript,
  'TypeScript': siTypescript, 'HTML': siHtml5, 'HTML5': siHtml5, 'CSS': siCss, 'Tailwind': siTailwindcss, 'Three.js': siThreedotjs,
  'Figma': siFigma, 'Git': siGit, 'GitHub': siGithub, 'Vercel': siVercel, 'Google Sites': G.site, 'Google': siGoogle, 'Blender': siBlender,
  'Node.js': siNodedotjs, 'Vite': siVite, 'Aseprite': siAseprite, 'itch.io': siItchdotio, 'Chrome': siGooglechrome, 'Markdown': siMarkdown,
  'npm': siNpm, 'Supabase': siSupabase, 'PWA': siPwa, 'GSAP': siGsap, 'Claude Code': siClaudecode, 'Unity MCP': siModelcontextprotocol, 'Unity AI Assistant': siUnity, 'VS Code': G.editor, 'Canva': G.palette, 'UI/UX': G.design, 'Prototyping': G.proto, '3D': G.cube, 'Pixel art': G.pixel, 'Pixel Art': G.pixel, 'Game Design': G.level,
  'Level design': G.level, 'Design': G.layers
};

export const iconFor = (name) => icons[name] || G.code;
