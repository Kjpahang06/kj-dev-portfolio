<script>
  import { onMount } from 'svelte';
  let canvas;
  onMount(() => {
    const ctx = canvas.getContext('2d');
    const chars = '01アイウエオカキクケコ<>/{}[]=+*#$%KJP';
    const size = 14;
    let cols, drops, raf, w, h;
    const resize = () => {
      w = canvas.width = canvas.offsetWidth * devicePixelRatio;
      h = canvas.height = canvas.offsetHeight * devicePixelRatio;
      ctx.scale(devicePixelRatio, devicePixelRatio);
      cols = Math.ceil(canvas.offsetWidth / size);
      drops = Array.from({ length: cols }, () => Math.random() * -60);
    };
    resize();
    addEventListener('resize', resize);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let last = 0;
    const draw = (t) => {
      raf = requestAnimationFrame(draw);
      if (t - last < 55) return;
      last = t;
      ctx.fillStyle = 'rgba(5,5,5,0.14)';
      ctx.fillRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
      ctx.font = `${size - 2}px JetBrains Mono, monospace`;
      for (let i = 0; i < cols; i++) {
        if (Math.random() > 0.55) continue;
        const ch = chars[(Math.random() * chars.length) | 0];
        const y = drops[i] * size;
        ctx.fillStyle = Math.random() > 0.96 ? '#ffffff' : 'rgba(61,255,138,0.55)';
        ctx.fillText(ch, i * size, y);
        if (y > canvas.offsetHeight && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
    };
    if (!reduce) raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); };
  });
</script>

<canvas bind:this={canvas}></canvas>

<style>
  canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: .35;
    mask-image: radial-gradient(ellipse at center, #000 20%, transparent 75%); }
</style>
