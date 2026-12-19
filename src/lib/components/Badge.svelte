<script>
  import { onMount } from 'svelte';
  let { name, role = 'Developer', handle = '', photo } = $props();

  // simple pendulum: angle (deg) + vertical stretch, spring back on release
  let angle = $state(0), stretch = $state(0), flipped = $state(false);
  let vel = 0, svel = 0, dragging = false, moved = false, sx = 0, sy = 0, raf;
  let pivot;

  function down(e) {
    dragging = true; moved = false; sx = e.clientX; sy = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function move(e) {
    if (!dragging) return;
    const r = pivot.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = Math.max(60, e.clientY - r.top);
    if (Math.hypot(e.clientX - sx, e.clientY - sy) > 6) moved = true;
    angle = Math.max(-55, Math.min(55, (-Math.atan2(dx, dy) * 180) / Math.PI));
    stretch = Math.max(0, Math.min(70, e.clientY - sy));
  }
  function up() {
    if (!dragging) return;
    dragging = false;
    if (!moved) flipped = !flipped;
  }

  onMount(() => {
    let t = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (dragging) return;
      t += 0.016;
      // spring toward a gentle idle sway
      const target = Math.sin(t * 1.3) * 2.5;
      vel += (target - angle) * 0.045; vel *= 0.93; angle += vel;
      svel += -stretch * 0.12; svel *= 0.78; stretch += svel;
    };
    loop();
    return () => cancelAnimationFrame(raf);
  });
</script>

<div class="rig" bind:this={pivot}>
  <div class="arm" style="transform: rotate({angle}deg)">
    <div class="strap" style="height: {150 + stretch}px">
      <span class="mono">{handle} · {handle} · {handle}</span>
    </div>
    <div class="clip"></div>
    <button class="card" class:flipped aria-label="ID badge — drag it, or click to flip"
      onpointerdown={down} onpointermove={move} onpointerup={up} onpointercancel={up}>
      <div class="face front">
        <div class="hole"></div>
        <div class="top mono"><span>ID · 001</span><span class="g">● ACTIVE</span></div>
        <img src={photo} alt={name} draggable="false" />
        <p class="serif nm">{name}</p>
        <p class="mono rl">{role}</p>
        <div class="bar" aria-hidden="true">{#each Array(34) as _, i}<i style="width:{(i * 7) % 3 + 1}px"></i>{/each}</div>
      </div>
      <div class="face back">
        <div class="hole"></div>
        <span class="logo serif">K</span>
        <p class="mono small">PORTFOLIO '26</p>
        <p class="serif nm">Build. Play. Ship.</p>
        <p class="mono small">{handle}</p>
      </div>
    </button>
  </div>
  <p class="hint mono">Drag the badge · click to flip</p>
</div>

<style>
  .rig { position: relative; display: flex; flex-direction: column; align-items: center; min-height: 560px; user-select: none; }
  .arm { display: flex; flex-direction: column; align-items: center; transform-origin: top center; will-change: transform; }
  .strap { width: 26px; background: linear-gradient(90deg, #0a0a0a, #1c1c1c 50%, #0a0a0a); border-left: 1px solid #3dff8a55; border-right: 1px solid #3dff8a55;
    overflow: hidden; display: flex; justify-content: center; }
  .strap span { writing-mode: vertical-rl; font-size: .55rem; letter-spacing: .2em; color: var(--green); white-space: nowrap; padding-top: .5rem; }
  .clip { width: 34px; height: 18px; border-radius: 4px 4px 8px 8px; background: linear-gradient(#cfcfcf, #7a7a7a); margin-top: -2px; box-shadow: 0 2px 4px #0006; }
  .card { position: relative; width: 240px; height: 350px; margin-top: -4px; padding: 0; perspective: 1200px; cursor: grab; touch-action: none;
    transform-style: preserve-3d; transition: transform .7s cubic-bezier(.2,.7,.2,1); }
  .card:active { cursor: grabbing; }
  .card.flipped { transform: rotateY(180deg); }
  .face { position: absolute; inset: 0; border-radius: 1.1rem; padding: 1rem; backface-visibility: hidden; display: flex; flex-direction: column; align-items: center;
    background: linear-gradient(160deg, var(--panel), var(--panel-2)); border: 1px solid var(--line); box-shadow: 0 30px 60px -25px var(--shadow), 0 0 40px -18px var(--glow); }
  .hole { width: 44px; height: 8px; border-radius: 99px; background: var(--bg); border: 1px solid var(--line); margin-bottom: .7rem; }
  .top { width: 100%; display: flex; justify-content: space-between; font-size: .55rem; letter-spacing: .15em; color: var(--muted); margin-bottom: .6rem; }
  .g { color: var(--green-ink); }
  .front img { width: 100%; height: 185px; object-fit: cover; object-position: 50% 45%; border-radius: .7rem; filter: grayscale(1) contrast(1.1); pointer-events: none; }
  .nm { font-size: 1.35rem; margin: .7rem 0 .1rem; color: var(--text); text-align: center; line-height: 1.1; }
  .rl { font-size: .6rem; letter-spacing: .2em; text-transform: uppercase; color: var(--green-ink); margin: 0; }
  .bar { display: flex; gap: 2px; height: 22px; margin-top: auto; opacity: .6; }
  .bar i { display: block; background: var(--text); }
  .back { transform: rotateY(180deg); justify-content: center; gap: .5rem; }
  .back .logo { width: 84px; height: 84px; display: grid; place-items: center; border-radius: 50%; border: 1px solid var(--green); color: var(--green-ink);
    font-size: 3rem; font-style: italic; box-shadow: 0 0 30px -6px var(--glow); }
  .small { font-size: .6rem; letter-spacing: .2em; color: var(--muted); margin: 0; }
  .hint { font-size: .62rem; letter-spacing: .15em; color: var(--muted); margin-top: 1.2rem; }
</style>
