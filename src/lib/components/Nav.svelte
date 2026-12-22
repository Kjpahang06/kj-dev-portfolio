<script>
  import { onMount, flushSync } from 'svelte';
  import { magnetic, pill } from '$lib/motion.js';
  let { onContact } = $props();
  const links = [['home', 'Home'], ['work', 'Work'], ['stack', 'Tech Stack'], ['expertise', 'Expertise'], ['highlights', 'Highlights'], ['gallery', 'Gallery'], ['about', 'About']];
  let active = $state('home');
  let open = $state(false);
  let hidden = $state(false);
  let scrolled = $state(false);
  let theme = $state('dark');
  function setTheme() {
    theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch (e) {}
    flushSync();
  }
  function toggleTheme(e) {
    const root = document.documentElement;
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return setTheme();
    const b = e.currentTarget.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.classList.add('theming');
    const vt = document.startViewTransition(setTheme);
    vt.ready.then(() => root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 650, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
    vt.finished.finally(() => root.classList.remove('theming'));
  }
  onMount(() => {
    theme = document.documentElement.dataset.theme || 'dark';
    let lastY = scrollY;
    const onScroll = () => {
      const y = scrollY;
      scrolled = y > 20;
      hidden = y > 300 && y > lastY + 4 && !open;
      if (y < lastY - 4 || y < 300) hidden = false;
      lastY = y;
    };
    addEventListener('scroll', onScroll, { passive: true });
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (active = e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(([id]) => { const el = document.getElementById(id); el && io.observe(el); });
    return () => { io.disconnect(); removeEventListener('scroll', onScroll); };
  });
</script>

<nav class="glass" class:hidden class:scrolled>
  <a href="#home" class="logo serif" aria-label="Home">K</a>
  <ul class:open use:pill={'.active'}>
    {#each links as [id, label]}
      <li><a href="#{id}" class:active={active === id} onclick={() => (open = false)}>{label}</a></li>
    {/each}
  </ul>
  <button class="theme mono" onclick={toggleTheme} aria-label="Switch to {theme === 'dark' ? 'light' : 'dark'} mode">
    {#if theme === 'dark'}☾ DARK{:else}☀ LIGHT{/if}
  </button>
  <button class="hi" use:magnetic onclick={onContact}>Say hi ↗</button>
  <button class="burger" aria-label="Menu" aria-expanded={open} onclick={() => (open = !open)}>☰</button>
</nav>

<style>
  nav { position: fixed; top: 1rem; left: 50%; transform: translateX(-50%); z-index: 50; transition: transform .5s cubic-bezier(.2,.7,.2,1), box-shadow .4s, background-color .4s;
    animation: navIn .9s cubic-bezier(.2,.7,.2,1) .4s both; display: flex; align-items: center; gap: .35rem; padding: .35rem; border-radius: 999px; }
  nav.hidden { transform: translate(-50%, -140%); }
  nav.scrolled { box-shadow: 0 12px 40px -18px var(--shadow); }
  @keyframes drop { from { opacity: 0; transform: translateY(-8px); } }
  @keyframes navIn { from { opacity: 0; translate: 0 -20px; } }
  ul a { position: relative; }
  ul a::after { content: ''; position: absolute; left: 50%; bottom: .2rem; width: 0; height: 1px; background: var(--green); transition: width .3s, left .3s; }
  ul a:hover::after { left: 30%; width: 40%; }
  .burger { transition: transform .3s; }
  .logo { width: 2.1rem; height: 2.1rem; display: grid; place-items: center; border-radius: 50%; background: var(--panel); border: 1px solid var(--line);
    font-style: italic; font-size: 1.2rem; color: var(--green); }
  ul { display: flex; list-style: none; gap: .1rem; margin: 0; padding: 0; }
  ul a { display: block; white-space: nowrap; padding: .45rem .75rem; border-radius: 999px; font-size: .8rem; color: var(--muted); transition: .25s; }
  ul a:hover { color: var(--text); }
  ul a.active { color: var(--text); }
  ul > :global(.pill-bg) { background: var(--hover); }
  .theme { font-size: .62rem; letter-spacing: .15em; padding: .45rem .75rem; border-radius: 999px; border: 1px solid var(--line); color: var(--muted); white-space: nowrap; }
  .theme:hover { color: var(--green-ink); border-color: var(--green); }
  .status { display: flex; align-items: center; gap: .4rem; font-size: .62rem; letter-spacing: .15em; padding: .45rem .7rem; border-radius: 999px;
    border: 1px solid var(--line); color: var(--muted); }
  .status i { width: 6px; height: 6px; border-radius: 50%; background: var(--green); box-shadow: 0 0 8px var(--green); animation: pulse 2s infinite; }
  @keyframes pulse { 50% { opacity: .3; } }
  .hi { white-space: nowrap; padding: .45rem .9rem; border-radius: 999px; font-size: .8rem; background: var(--text); color: var(--bg); font-weight: 500; }
  .hi:hover { background: var(--green); }
  .burger { display: none; color: var(--text); padding: .4rem .7rem; }
  @media (max-width: 1040px) {
    .status { display: none; }
    .burger { display: block; }
    ul { display: none; position: absolute; top: 120%; left: 0; right: 0; flex-direction: column; padding: .5rem; border-radius: 1.2rem;
      background: var(--panel); border: 1px solid var(--line); box-shadow: 0 20px 50px -20px var(--shadow); }
    ul.open { display: flex; animation: drop .35s cubic-bezier(.2,.7,.2,1); }
    ul.open li { animation: drop .4s cubic-bezier(.2,.7,.2,1) both; }
    ul.open li:nth-child(2) { animation-delay: .04s; } ul.open li:nth-child(3) { animation-delay: .08s; } ul.open li:nth-child(4) { animation-delay: .12s; }
    ul.open li:nth-child(5) { animation-delay: .16s; } ul.open li:nth-child(6) { animation-delay: .2s; } ul.open li:nth-child(7) { animation-delay: .24s; }
    ul a { padding: .8rem 1rem; font-size: .95rem; }
  }
</style>
