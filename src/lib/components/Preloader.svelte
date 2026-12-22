<script>
  import { onMount } from 'svelte';
  let { done = $bindable(false) } = $props();
  let n = $state(0);
  const words = ['Create', 'Design', 'Build', 'Ship'];
  let w = $derived(words[Math.min(words.length - 1, Math.floor(n / 26))]);

  onMount(() => {
    // full intro once per visit; skip it on reloads and for reduced motion
    let seen = matchMedia('(prefers-reduced-motion: reduce)').matches;
    try { seen ||= !!sessionStorage.getItem('intro'); sessionStorage.setItem('intro', '1'); } catch (e) {}
    if (seen) { done = true; return; }
    const start = performance.now();
    const dur = 1500;
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / dur);
      n = Math.round((1 - Math.pow(1 - p, 3)) * 100);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => (done = true), 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  });
</script>

<div class="pre" class:out={done}>
  <div class="top mono">
    <span>PORTFOLIO <b>—</b> Klynt James Pahang</span>
    <button class="skip" onclick={() => (done = true)}>SKIP ↗</button>
  </div>
  {#key w}<p class="word serif">{w}</p>{/key}
  <div class="bottom">
    <span class="mono label">LOADING INTERACTIVE EXPERIENCE</span>
    <span class="count serif">{String(n).padStart(3, '0')}</span>
  </div>
  <div class="bar"><i style="width:{n}%"></i></div>
</div>

<style>
  .pre { position: fixed; inset: 0; z-index: 100; background: var(--bg); padding: 2rem 2.5rem;
    transition: transform .9s cubic-bezier(.77,0,.18,1), opacity .9s; }
  .pre.out { transform: translateY(-100%); opacity: .6; pointer-events: none; }
  .top { display: flex; justify-content: space-between; font-size: .7rem; letter-spacing: .2em; color: var(--muted); }
  .top b { color: var(--green); font-weight: 400; }
  .skip { color: var(--muted); letter-spacing: .2em; font-size: .7rem; }
  .skip:hover { color: var(--green); }
  .word { position: absolute; left: 50%; top: 42%; transform: translate(-50%,-50%); font-size: clamp(2.5rem, 6vw, 5rem);
    font-style: italic; color: var(--line); animation: fade .6s ease both; }
  @keyframes fade { from { opacity: 0; filter: blur(8px); } to { opacity: 1; filter: blur(0); } }
  .bottom { position: absolute; left: 2.5rem; right: 2.5rem; bottom: 3rem; display: flex; justify-content: space-between; align-items: flex-end; }
  .label { font-size: .65rem; letter-spacing: .25em; color: var(--muted); }
  .count { font-size: clamp(4rem, 12vw, 9rem); line-height: .8; }
  .bar { position: absolute; left: 2.5rem; right: 2.5rem; bottom: 2rem; height: 1px; background: var(--line); }
  .bar i { display: block; height: 100%; background: var(--green); box-shadow: 0 0 12px var(--green); }
</style>
