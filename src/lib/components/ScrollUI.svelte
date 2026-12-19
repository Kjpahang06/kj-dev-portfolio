<script>
  import { onMount } from 'svelte';
  let p = $state(0);
  onMount(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      p = h > 0 ? Math.min(1, scrollY / h) : 0;
    };
    on();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); };
  });
  const C = 2 * Math.PI * 20;
</script>

<div class="bar" style="transform: scaleX({p})" aria-hidden="true"></div>

<button class="top glass" class:show={p > 0.08} onclick={() => scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <circle cx="24" cy="24" r="20" class="track" />
    <circle cx="24" cy="24" r="20" class="ring" style="stroke-dasharray:{C}; stroke-dashoffset:{C * (1 - p)}" />
  </svg>
  <span>↑</span>
</button>

<style>
  .bar { position: fixed; top: 0; left: 0; right: 0; height: 2px; z-index: 60; transform-origin: 0 50%; background: var(--green);
    box-shadow: 0 0 10px var(--green); pointer-events: none; }
  .top { position: fixed; right: 1rem; bottom: 1rem; z-index: 45; width: 48px; height: 48px; border-radius: 50%; display: grid; place-items: center;
    opacity: 0; transform: translateY(16px) scale(.8); pointer-events: none; transition: opacity .35s, transform .45s cubic-bezier(.2,.7,.2,1); }
  .top.show { opacity: 1; transform: none; pointer-events: auto; }
  .top:hover { transform: translateY(-3px); }
  .top span { position: absolute; font-size: 1rem; color: var(--text); }
  svg { position: absolute; inset: 0; transform: rotate(-90deg); }
  circle { fill: none; stroke-width: 2; }
  .track { stroke: var(--line); }
  .ring { stroke: var(--green); stroke-linecap: round; transition: stroke-dashoffset .1s linear; }
</style>
