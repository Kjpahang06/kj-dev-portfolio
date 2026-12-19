<script>
  import { onMount } from 'svelte';
  let dot, ring, enabled = $state(false), hover = $state(false), down = $state(false);
  onMount(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    enabled = true;
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, raf;
    const move = (e) => {
      x = e.clientX; y = e.clientY;
      hover = !!e.target.closest?.('a, button, input, textarea, [role="button"]');
    };
    const loop = () => {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
      if (dot) dot.style.transform = `translate(${x}px, ${y}px)`;
      if (ring) ring.style.transform = `translate(${rx}px, ${ry}px)`;
      raf = requestAnimationFrame(loop);
    };
    const d = () => (down = true), u = () => (down = false);
    addEventListener('pointermove', move);
    addEventListener('pointerdown', d);
    addEventListener('pointerup', u);
    loop();
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', move); removeEventListener('pointerdown', d); removeEventListener('pointerup', u); };
  });
</script>

{#if enabled}
  <div class="dot" bind:this={dot} aria-hidden="true"></div>
  <div class="ring" class:hover class:down bind:this={ring} aria-hidden="true"><i></i></div>
{/if}

<style>
  .dot, .ring { position: fixed; top: 0; left: 0; z-index: 200; pointer-events: none; }
  .dot { width: 6px; height: 6px; margin: -3px 0 0 -3px; border-radius: 50%; background: var(--green); }
  .ring i { display: block; width: 34px; height: 34px; margin: -17px 0 0 -17px; border-radius: 50%; border: 1px solid var(--green);
    opacity: .5; transition: width .3s, height .3s, margin .3s, opacity .3s, background-color .3s; }
  .ring.hover i { width: 56px; height: 56px; margin: -28px 0 0 -28px; opacity: .9; background: color-mix(in srgb, var(--green) 12%, transparent); }
  .ring.down i { width: 24px; height: 24px; margin: -12px 0 0 -12px; }
</style>
