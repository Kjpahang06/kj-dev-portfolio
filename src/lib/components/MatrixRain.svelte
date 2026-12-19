<script>
  import { onMount } from 'svelte';
  let canvas;
  onMount(() => {
    const ctx = canvas.getContext('2d');
    const chars = '01<>/{}[]=+*#$%&@?;:ABCDEFGHJKLMNPQRSTUVWXYZ';
    const size = 16;
    let cols, rows, grid, raf, w, h;
    const pick = () => chars[(Math.random() * chars.length) | 0];
    const resize = () => {
      w = canvas.offsetWidth; h = canvas.offsetHeight;
      canvas.width = w * devicePixelRatio; canvas.height = h * devicePixelRatio;
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
      cols = Math.ceil(w / size); rows = Math.ceil(h / size);
      grid = Array.from({ length: cols * rows }, () => ({ c: pick(), a: Math.random() < 0.45 ? Math.random() * 0.5 : 0, hi: 0 }));
    };
    resize();
    addEventListener('resize', resize);
    let mx = -999, my = -999;
    const onMove = (e) => { const r = canvas.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; };
    addEventListener('pointermove', onMove);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let last = 0;
    const draw = (t) => {
      raf = requestAnimationFrame(draw);
      if (t - last < 70) return;
      last = t;
      const cs = getComputedStyle(document.documentElement);
      const base = cs.getPropertyValue('--glyph').trim();
      const hi = cs.getPropertyValue('--glyph-hi').trim();
      ctx.clearRect(0, 0, w, h);
      ctx.font = `${size - 4}px JetBrains Mono, monospace`;
      for (let i = 0; i < grid.length; i++) {
        const g = grid[i];
        if (Math.random() < 0.012) { g.c = pick(); g.a = Math.random() < 0.5 ? Math.random() * 0.5 : 0; }
        if (Math.random() < 0.0008) g.hi = 1;
        const x = (i % cols) * size, y = ((i / cols) | 0) * size;
        const d = Math.hypot(x - mx, y - my);
        const near = d < 110 ? 1 - d / 110 : 0;
        const a = Math.max(g.a * 0.55, near * 0.9, g.hi);
        if (a < 0.02) continue;
        ctx.fillStyle = `rgba(${g.hi || near > 0.4 ? hi : base},${a})`;
        ctx.fillText(g.c, x, y + size);
        g.hi *= 0.9; if (g.hi < 0.05) g.hi = 0;
      }
    };
    if (!reduce) raf = requestAnimationFrame(draw);
    else requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); removeEventListener('pointermove', onMove); };
  });
</script>

<canvas bind:this={canvas}></canvas>

<style>
  canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: .5;
    mask-image: radial-gradient(ellipse at center, #000 30%, transparent 80%); }
</style>
