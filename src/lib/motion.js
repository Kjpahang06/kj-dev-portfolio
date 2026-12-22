// Small, dependency-free motion helpers (Svelte actions).

const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => typeof matchMedia !== 'undefined' && matchMedia('(hover: hover) and (pointer: fine)').matches;

/** Fade/slide in when scrolled into view. `use:reveal={{ delay: 120 }}` */
export function reveal(node, opts = {}) {
  node.classList.add('reveal');
  node.style.setProperty('--rd', `${opts.delay || 0}ms`);
  if (reduced()) { node.classList.add('in', 'done'); return {}; }
  let timer;
  const io = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      node.classList.add('in');
      io.disconnect();
      // hand transitions back to the element, so hover effects react without the reveal's delay
      timer = setTimeout(() => node.classList.add('done'), 1400 + (opts.delay || 0));
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
  );
  io.observe(node);
  return { destroy: () => { io.disconnect(); clearTimeout(timer); } };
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
  node.addEventListener('load', done);
  node.addEventListener('error', done);
  // finished before the page became interactive? replay the result
  if (node.complete && node.currentSrc) node.naturalWidth ? done() : node.dispatchEvent(new Event('error'));
  return { destroy() { node.removeEventListener('load', done); node.removeEventListener('error', done); } };
}

/** Dialogs: move focus inside, keep Tab inside, and give focus back on close. */
export function dialog(node) {
  const before = document.activeElement;
  node.tabIndex = -1;
  node.focus({ preventScroll: true });
  const onKey = (e) => {
    if (e.key !== 'Tab') return;
    const els = [...node.querySelectorAll('a[href], button, input, textarea')].filter((x) => x.offsetParent);
    const first = els[0], last = els[els.length - 1], at = document.activeElement;
    if (e.shiftKey && (at === first || at === node)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && at === last) { e.preventDefault(); first.focus(); }
  };
  node.addEventListener('keydown', onKey);
  return { destroy() { node.removeEventListener('keydown', onKey); before?.focus?.({ preventScroll: true }); } };
}

/** Headings: each word rises out of a mask when the surrounding `reveal` block appears. Static text only. */
export function words(node) {
  if (reduced()) return;
  let i = 0;
  const wrap = (el) => [...el.childNodes].forEach((n) => {
    if (n.nodeType === 1) return n.tagName !== 'BR' && wrap(n);
    if (n.nodeType !== 3) return;
    n.replaceWith(...n.textContent.split(/(\s+)/).filter(Boolean).map((t) => {
      if (!t.trim()) return document.createTextNode(' ');
      const mask = document.createElement('span'), word = document.createElement('span');
      mask.className = 'w'; word.textContent = t; word.style.setProperty('--w', i++);
      mask.append(word);
      return mask;
    }));
  });
  wrap(node);
}

/** A highlight that slides to the active button. `use:pill={'.on'}` on the container. */
export function pill(node, active = '.on') {
  const bg = document.createElement('span');
  bg.className = 'pill-bg';
  bg.setAttribute('aria-hidden', 'true');
  const place = () => {
    const el = node.querySelector(active);
    if (!el || !el.offsetWidth) { bg.style.opacity = 0; return; }
    // layout position, so running animations don't throw it off
    let x = 0, y = 0;
    for (let n = el; n && n !== node; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
    const first = bg.style.opacity !== '1';
    if (first) bg.style.transition = 'none';
    Object.assign(bg.style, { opacity: 1, width: `${el.offsetWidth}px`, height: `${el.offsetHeight}px`,
      transform: `translate(${x}px, ${y}px)` });
    if (first) { bg.offsetWidth; bg.style.transition = ''; }
  };
  node.prepend(bg);
  node.classList.add('pilled');
  const mo = new MutationObserver((ms) => ms.some((m) => m.target !== bg) && place());
  mo.observe(node, { subtree: true, attributes: true, attributeFilter: ['class'] });
  const ro = new ResizeObserver(place);
  ro.observe(node);
  document.fonts?.ready.then(place);
  place();
  return { destroy() { mo.disconnect(); ro.disconnect(); bg.remove(); } };
}

/** Marquees speed up while you scroll, then ease back to normal. */
export function rush(node) {
  if (reduced()) return {};
  let last = scrollY, rate = 1, raf = 0;
  const run = () => {
    rate += (1 - rate) * 0.06;
    if (rate < 1.02) rate = 1;
    node.getAnimations().forEach((a) => (a.playbackRate = rate));
    raf = rate > 1 ? requestAnimationFrame(run) : 0;
  };
  const on = () => {
    rate = Math.min(6, Math.max(rate, 1 + Math.abs(scrollY - last) / 14));
    last = scrollY;
    raf ||= requestAnimationFrame(run);
  };
  addEventListener('scroll', on, { passive: true });
  return { destroy() { cancelAnimationFrame(raf); removeEventListener('scroll', on); } };
}

/** Svelte transition: a dialog grows out of the thing you clicked, and shrinks back into it. */
export function growFrom(node, { from, duration = 480 }) {
  if (reduced()) return { duration: 0 };
  const a = from()?.getBoundingClientRect(), b = node.getBoundingClientRect();
  const visible = a && a.width && a.bottom > 0 && a.top < innerHeight;
  const x = visible ? a.left + a.width / 2 - (b.left + b.width / 2) : 0;
  const y = visible ? a.top + a.height / 2 - (b.top + b.height / 2) : 40;
  const s0 = visible ? Math.min(0.9, Math.max(0.2, a.width / b.width)) : 0.96;
  return {
    duration,
    easing: (t) => 1 - Math.pow(1 - t, 4),
    css: (t, u) => `transform: translate(${x * u}px, ${y * u}px) scale(${s0 + (1 - s0) * t}); opacity: ${Math.min(1, t * 1.6)}`
  };
}
