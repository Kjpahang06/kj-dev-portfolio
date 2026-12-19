// Small, dependency-free motion helpers (Svelte actions).

const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => typeof matchMedia !== 'undefined' && matchMedia('(hover: hover) and (pointer: fine)').matches;

/** Fade/slide in when scrolled into view. `use:reveal={{ delay: 120 }}` */
export function reveal(node, opts = {}) {
  node.classList.add('reveal');
  node.style.setProperty('--rd', `${opts.delay || 0}ms`);
  if (reduced()) { node.classList.add('in'); return {}; }
  const io = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { node.classList.add('in'); io.disconnect(); } },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
  );
  io.observe(node);
  return { destroy: () => io.disconnect() };
}

/** Element gently follows the cursor while hovered. */
export function magnetic(node, strength = 0.28) {
  if (!finePointer() || reduced()) return {};
  const move = (e) => {
    const r = node.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    node.style.transform = `translate(${x}px, ${y}px)`;
  };
  const leave = () => { node.style.transform = ''; };
  node.style.transition = 'transform .35s cubic-bezier(.2,.7,.2,1), background-color .25s, color .25s, border-color .25s';
  node.addEventListener('pointermove', move);
  node.addEventListener('pointerleave', leave);
  return { destroy() { node.removeEventListener('pointermove', move); node.removeEventListener('pointerleave', leave); } };
}

/** Counts a number up when it scrolls into view. Leaves non-numeric text alone. */
export function countUp(node, value) {
  const m = String(value).match(/^(\d+)(.*)$/);
  if (!m || reduced()) { node.textContent = value; return {}; }
  const target = +m[1], pad = m[1].length, rest = m[2];
  node.textContent = '0'.padStart(pad, '0') + rest;
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    const t0 = performance.now(), dur = 1400;
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur), v = Math.round(target * (1 - Math.pow(1 - p, 3)));
      node.textContent = String(v).padStart(pad, '0') + rest;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, { threshold: 0.4 });
  io.observe(node);
  return { destroy: () => io.disconnect() };
}

/** Subtle 3D tilt + image parallax on hover (desktop only). Sets --px/--py on the node. */
export function tilt(node, max = 5) {
  if (!finePointer() || reduced()) return {};
  const move = (e) => {
    const r = node.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
    node.style.setProperty('--px', px.toFixed(3));
    node.style.setProperty('--py', py.toFixed(3));
    node.style.transform = `perspective(900px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg) translateY(-4px)`;
  };
  const leave = () => { node.style.transform = ''; node.style.setProperty('--px', 0); node.style.setProperty('--py', 0); };
  node.addEventListener('pointermove', move);
  node.addEventListener('pointerleave', leave);
  return { destroy() { node.removeEventListener('pointermove', move); node.removeEventListener('pointerleave', leave); } };
}

// Skeleton loading: put on an <img>. Its parent gets `.loaded` once the image is
// ready (or fails, so a fallback underneath can show). Pair with class="sk" on the parent.
export function skel(node) {
  const box = node.parentElement;
  const done = () => box?.classList.add('loaded');
  const reset = () => box?.classList.remove('loaded');
  reset();
  if (node.complete && node.naturalWidth) done();
  node.addEventListener('load', done);
  node.addEventListener('error', done);
  return { destroy() { node.removeEventListener('load', done); node.removeEventListener('error', done); } };
}
