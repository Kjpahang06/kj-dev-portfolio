<script>
  import { onMount } from 'svelte';
  let { onContact } = $props();
  const links = [['home', 'Home'], ['work', 'Work'], ['stack', 'Tech Stack'], ['expertise', 'Expertise'], ['highlights', 'Highlights'], ['gallery', 'Gallery'], ['about', 'About']];
  let active = $state('home');
  let open = $state(false);
  let theme = $state('dark');
  function toggleTheme() {
    theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch (e) {}
  }
  onMount(() => {
    theme = document.documentElement.dataset.theme || 'dark';
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (active = e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(([id]) => { const el = document.getElementById(id); el && io.observe(el); });
    return () => io.disconnect();
  });
</script>

<nav class="glass">
  <a href="#home" class="logo serif" aria-label="Home">K</a>
  <ul class:open>
    {#each links as [id, label]}
      <li><a href="#{id}" class:active={active === id} onclick={() => (open = false)}>{label}</a></li>
    {/each}
  </ul>
  <button class="theme mono" onclick={toggleTheme} aria-label="Switch to {theme === 'dark' ? 'light' : 'dark'} mode">
    {#if theme === 'dark'}☾ DARK{:else}☀ LIGHT{/if}
  </button>
  <button class="hi" onclick={onContact}>Say hi ↗</button>
  <button class="burger" aria-label="Menu" onclick={() => (open = !open)}>☰</button>
</nav>

<style>
  nav { position: fixed; top: 1rem; left: 50%; transform: translateX(-50%); z-index: 50; display: flex; align-items: center; gap: .35rem;
    padding: .35rem; border-radius: 999px; }
  .logo { width: 2.1rem; height: 2.1rem; display: grid; place-items: center; border-radius: 50%; background: var(--panel); border: 1px solid var(--line);
    font-style: italic; font-size: 1.2rem; color: var(--green); }
  ul { display: flex; list-style: none; gap: .1rem; margin: 0; padding: 0; }
  ul a { display: block; white-space: nowrap; padding: .45rem .75rem; border-radius: 999px; font-size: .8rem; color: var(--muted); transition: .25s; }
  ul a:hover { color: var(--text); }
  ul a.active { color: var(--text); background: var(--hover); }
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
      background: var(--modal); border: 1px solid var(--line); }
    ul.open { display: flex; }
  }
</style>
