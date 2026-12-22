import { dev } from '$app/environment';

// Screenshots live on the project sites and can be ~2 MB. On Vercel, ask its image
// optimizer for a small WebP (widths must be listed in vercel.json). Local files are already small.
export const sized = (src, w) =>
  dev || !src.startsWith('https://') ? src : `/_vercel/image?url=${encodeURIComponent(src)}&w=${w}&q=75`;

// If the optimizer is unavailable, load the original; if that fails too, hide the image.
export function fallback(e, src) {
  const img = e.currentTarget;
  if (img.dataset.raw && !img.complete) return; // original is still loading
  if (img.dataset.raw || img.getAttribute('src') === src) { img.style.display = 'none'; return; }
  img.dataset.raw = '1';
  img.src = src;
}
