<script>
  import { onMount } from 'svelte';
  import Preloader from '$lib/components/Preloader.svelte';
  import Nav from '$lib/components/Nav.svelte';
  import MatrixRain from '$lib/components/MatrixRain.svelte';
  import Badge from '$lib/components/Badge.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import Cursor from '$lib/components/Cursor.svelte';
  import ScrollUI from '$lib/components/ScrollUI.svelte';
  import { reveal, magnetic, countUp, tilt as tiltAction, skel, dialog, words, pill, rush, growFrom } from '$lib/motion.js';
  import { sized, fallback } from '$lib/img.js';
  import { fade, fly, slide as slideT } from 'svelte/transition';
  import { flip } from 'svelte/animate';
  import { cubicOut } from 'svelte/easing';
  import { profile, projects, stack, highlights, expertise, techIcons } from '$lib/data.js';

  const site = 'https://kj-dev-portfolio-alpha.vercel.app/';
  let slide = $state(0);
  let openExp = $state(0);
  let lightbox = $state(null);
  // gallery: take turns between projects so the first rows show all of them
  const shots = Array.from({ length: Math.max(...projects.map((p) => p.images.length)) }, (_, i) =>
    projects.filter((p) => p.images[i]).map((p) => ({ ...p.images[i], project: p }))).flat();
  const FIRST = 9;
  let allShots = $state(false);
  const socials = profile.socials.filter((s) => s.href !== '#');
  const hasEmail = !profile.email.endsWith('@example.com');
  const article = (w) => (/^(IT|AI|[aeio])/.test(w) ? 'An' : 'A');
  // where popups grow from (and shrink back to)
  let lastId, lastSrc;
  const cardEl = () => document.querySelector(`[data-p="${lastId}"]`);
  const tileEl = () => document.querySelector(`.g-item[data-src="${lastSrc}"]`);
  let dir = $state(1); // carousel direction
  function openProject(p) { current = p; slide = 0; }

  let loaded = $state(false);
  let current = $state(null); // open project
  let contactOpen = $state(false);
  $effect.pre(() => { if (current) lastId = current.id; if (lightbox) lastSrc = lightbox.src; });
  let filter = $state('All');
  let stackTab = $state(Object.keys(stack)[0]);

  const categories = ['All', ...new Set(projects.map((p) => p.group))];
  let shown = $derived(filter === 'All' ? projects : projects.filter((p) => p.group === filter));

  // typing role
  // 4 projects alternate wide/narrow; other counts use halves, with a lone last card going full width
  const span = (i, n) => (n === 4 ? (i % 3 ? 5 : 7) : n % 2 && i === n - 1 ? 12 : 6);

  let role = $state('');
  let art = $state('A');
  onMount(() => {
    let i = 0, j = 0, del = false, t;
    const step = () => {
      const word = profile.roles[i];
      role = word.slice(0, j);
      art = article(word);
      if (!del && j === word.length) { del = true; t = setTimeout(step, 1600); return; }
      if (del && j === 0) { del = false; i = (i + 1) % profile.roles.length; }
      j += del ? -1 : 1;
      t = setTimeout(step, del ? 40 : 85);
    };
    step();
    return () => clearTimeout(t);
  });


  // 3D tilt for portrait card
  let tilt = $state({ x: 0, y: 0 });
  let gray = $state(false);
  function onTilt(e) {
    const r = e.currentTarget.getBoundingClientRect();
    tilt = { x: ((e.clientY - r.top) / r.height - 0.5) * -10, y: ((e.clientX - r.left) / r.width - 0.5) * 12 };
  }

  // keyboard
  function onKey(e) {
    if (e.key === 'Escape') { current = null; contactOpen = false; lightbox = null; }
    if (lightbox && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
      const i = shots.findIndex((s) => s.src === lightbox.src);
      lightbox = shots[(i + (e.key === 'ArrowRight' ? 1 : shots.length - 1)) % shots.length];
      return;
    }
    if (current && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
      if (current.images.length > 1) step(e.key === 'ArrowRight' ? 1 : -1);
      else stepProject(e.key === 'ArrowRight' ? 1 : -1);
    }
  }

  // project modal helpers
  function step(d) { const n = current.images.length; dir = d; slide = (slide + d + n) % n; }
  function stepProject(d) {
    const i = projects.findIndex((q) => q.id === current.id);
    openProject(projects[(i + d + projects.length) % projects.length]);
    modalBody?.scrollTo({ top: 0, behavior: 'smooth' });
  }
  let modalBody = $state(null);
  let thumbsEl = $state(null);
  let seen = $state({}); // screenshots that have finished loading, by address
  let imgLoaded = $derived(!!current && !!seen[current.images[slide]?.src]);
  let swipeX = 0;
  function swipeStart(e) { swipeX = e.clientX; }
  function swipeEnd(e) { const dx = e.clientX - swipeX; if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1); }
  // keep the active thumb in view, and preload what's next
  $effect(() => {
    slide; current;
    // have the neighbours ready so the next slide appears at once
    const n = current?.images.length;
    if (n > 1) [1, n - 1].forEach((d) => { new Image().src = sized(current.images[(slide + d) % n].src, 1600); });
    const t = thumbsEl?.children[slide];
    if (t) thumbsEl.scrollTo({ left: t.offsetLeft - (thumbsEl.clientWidth - t.clientWidth) / 2, behavior: 'smooth' });
  });
  // lock page scroll while any modal is open
  $effect(() => {
    const open = !!(current || contactOpen || lightbox);
    document.documentElement.style.overflow = open ? 'hidden' : '';
  });

  // contact form -> mailto
  let form = $state({ name: '', email: '', scope: 'Web App', message: '' });
  const scopes = ['Web App', 'UI/UX Design', 'Game', 'Collaboration', 'Just saying hi'];
  function send(e) {
    e.preventDefault();
    const body = `${form.message}\n\n— ${form.name} (${form.email})`;
    location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`[${form.scope}] Hello from ${form.name}`)}&body=${encodeURIComponent(body)}`;
  }
</script>

<svelte:window onkeydown={onKey} />
<svelte:head>
  <title>{profile.name} — Portfolio</title>
  <meta name="description" content={profile.tagline} />
  <link rel="canonical" href={site} />
  <meta property="og:type" content="website" />
  <meta property="og:url" content={site} />
  <meta property="og:title" content="{profile.name} — Portfolio" />
  <meta property="og:description" content={profile.tagline} />
  <meta property="og:image" content="{site}og.jpg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<Preloader bind:done={loaded} />
<Nav onContact={() => (contactOpen = true)} />

<!-- HERO -->
<header id="home" class="hero">
  <MatrixRain />
  <div class="wrap hero-grid" class:show={loaded}>
    <div class="hero-text">
      <p class="eyebrow seq" style="--d:0ms">Portfolio '26 <b>·</b> {profile.handle}</p>
      <h1 class="serif" aria-label={profile.name}>
        {#each profile.name.split(' ') as word, wi}{#if wi > 0}{' '}{/if}<span class="mask"><em class="word" style="--d:{120 + wi * 110}ms">{word}</em></span>{/each}<span class="dot seq" style="--d:520ms">.</span>
      </h1>
      <p class="role seq" style="--d:560ms">{art} <span class="typed mono">{role}<i>_</i></span> based in the {profile.location}.</p>
      <p class="tagline seq" style="--d:660ms">{profile.tagline}</p>
      <div class="ctas seq" style="--d:760ms">
        <a href="#work" class="btn solid" use:magnetic>See works</a>
        <a href="#stack" class="btn" use:magnetic>Explore tech stack</a>
        <button class="btn" use:magnetic onclick={() => (contactOpen = true)}>Reach out…</button>
      </div>
      <div class="socials mono seq" style="--d:860ms">
        {#each socials as s}<a href={s.href} target="_blank" rel="noreferrer">{s.label} ↗</a>{/each}
      </div>
    </div>

    <div class="card-wrap seq-card" role="presentation" onmousemove={onTilt} onmouseleave={() => (tilt = { x: 0, y: 0 })}>
      <button class="card" class:gray onclick={() => (gray = !gray)} aria-pressed={gray} aria-label="Tap to switch the photo between color and black and white"
        style="transform: rotateX({tilt.x}deg) rotateY({tilt.y}deg)">
        <span class="pic-wrap sk"><img class="pic" src="/portrait.webp" alt={profile.name} draggable="false" use:skel /></span>
        <div class="grid-ov" aria-hidden="true"></div>
        <div class="card-top mono"><span>{profile.handle}</span><span>06 · PORTRAIT</span></div>
        <div class="card-bot mono"><span>{profile.name.toUpperCase()}</span><span class="g">● AVAILABLE</span></div>
      </button>
    </div>
  </div>
  <a href="#work" class="scroll mono">SCROLL ↓</a>
</header>

<!-- MARQUEE -->
<div class="marquee" aria-hidden="true">
  <div class="track serif" use:rush>
    {#each Array(2) as _}
      <span>Web Development <b>✦</b> UI/UX Design <b>✦</b> Browser Games <b>✦</b> Interactive Experiences <b>✦</b>&nbsp;</span>
    {/each}
  </div>
</div>

<!-- WORK -->
<section id="work" class="wrap section">
  <div class="head" use:reveal>
    <div>
      <p class="eyebrow"><b>01</b> / Selected work</p>
      <h2 class="serif" use:words>Featured <em>case studies</em></h2>
      <p class="sub">Click a project to open its case study<span class="kbd-hint">. Use <kbd>←</kbd> <kbd>→</kbd> to browse and <kbd>Esc</kbd> to close</span>.</p>
    </div>
    <div class="chips" use:pill>
      {#each categories as c}
        <button class="chip" class:on={filter === c} onclick={() => (filter = c)}>{c}</button>
      {/each}
    </div>
  </div>

  <div class="bento">
    {#each shown as p, i (p.id)}
      <button class="proj" data-p={p.id} animate:flip={{ duration: 550, easing: cubicOut }} style="--span:{span(i, shown.length)}" onclick={() => openProject(p)} use:reveal={{ delay: (i % 2) * 120 }} use:tiltAction>
        <div class="thumb" class:sk={p.images.length} style="background:{p.accent}">
          <span class="big serif">{p.title}</span>
          {#if p.images.length}<img class="shot" style:object-position={p.focus} style:transform-origin={p.focus} src={sized(p.cover ?? p.images[0].src, 1600)} alt="{p.title} screenshot" loading="lazy" onerror={(e) => fallback(e, p.cover ?? p.images[0].src)} use:skel />{/if}
          <span class="live mono" class:private={!p.url}><i></i> {p.url ? 'Live' : 'Private app'}</span>
        </div>
        <div class="meta" class:has-icon={p.icon}>
          {#if p.icon}<img class="app-ic" src={p.icon} alt="" width="96" height="96" loading="lazy" />{/if}
          <p class="mono small">{p.index} · {p.category} · {p.year}</p>
          <h3 class="serif">{p.title}</h3>
          <p class="desc">{p.summary}</p>
          <div class="tags">{#each p.stack as s}<span>{s}</span>{/each}</div>
        </div>
      </button>
    {/each}
  </div>
</section>

<!-- STACK -->
<section id="stack" class="wrap section">
  <div use:reveal>
    <p class="eyebrow"><b>02</b> / Tech stack & ecosystem</p>
    <h2 class="serif" use:words>Tools & <em>technologies</em> I build with</h2>
  </div>
  <div class="icons" aria-label="Technologies">
    <div class="itrack">
      {#each [...techIcons, ...techIcons] as name}
        <span class="ic" title={name}><span class="ic-box"><Icon {name} size={30} brand /></span><i class="mono">{name}</i></span>
      {/each}
    </div>
  </div>
  <div class="chips" use:reveal use:pill>
    {#each Object.keys(stack) as k}
      <button class="chip" class:on={stackTab === k} onclick={() => (stackTab = k)}>{k}</button>
    {/each}
  </div>
  <div class="stack-grid">
    {#key stackTab}
      {#each stack[stackTab] as t, i}
        <div class="tool" style="animation-delay:{i * 50}ms">
          <div class="tool-top"><span class="tool-ic"><Icon name={t} size={20} brand /></span><span class="mono small">{String(i + 1).padStart(2, '0')}</span></div>
          <span class="serif name">{t}</span>
          <span class="mono small g">{stackTab}</span>
        </div>
      {/each}
    {/key}
  </div>
</section>

<!-- EXPERTISE -->
<section id="expertise" class="wrap section">
  <div class="head" use:reveal>
    <div>
      <p class="eyebrow"><b>03</b> / Expertise</p>
      <h2 class="serif" use:words>How I bring ideas <em>to life</em></h2>
    </div>
    <button class="btn" use:magnetic onclick={() => (contactOpen = true)}>Discuss a project ↗</button>
  </div>
  <div class="exp">
    {#each expertise as x, i}
      <div class="row" class:open={openExp === i} use:reveal={{ delay: i * 80 }}>
        <button class="row-h" onclick={() => (openExp = openExp === i ? -1 : i)} aria-expanded={openExp === i}>
          <span class="mono small">{String(i + 1).padStart(2, '0')}</span>
          <span class="serif rt">{x.title} <em>{x.em}</em></span>
          <span class="mono small meta-r">{x.meta}</span>
          <span class="pm" aria-hidden="true">+</span>
        </button>
        {#if openExp === i}
          <div class="row-b" transition:slideT={{ duration: 380, easing: cubicOut }}>
            <p>{x.body}</p>
            <ul>{#each x.points as pt}<li>{pt}</li>{/each}</ul>
          </div>
        {/if}
      </div>
    {/each}
  </div>
</section>

<!-- HIGHLIGHTS -->
<section id="highlights" class="wrap section">
  <p class="eyebrow" use:reveal><b>04</b> / Highlights</p>
  <div class="stats">
    {#each highlights as h, i}
      <div class="stat" use:reveal={{ delay: i * 90 }}>
        <span class="serif num" use:countUp={h.value}>{h.value}</span>
        <span class="lbl">{h.label}</span>
        <span class="mono small">{h.note}</span>
        <i></i>
      </div>
    {/each}
  </div>
</section>

<!-- GALLERY -->
<section id="gallery" class="wrap section">
  <div use:reveal>
    <p class="eyebrow"><b>05</b> / Gallery</p>
    <h2 class="serif" use:words>Inside the <em>worlds</em> I built</h2>
    <p class="sub">Screenshots from my projects. Click one to view it larger.</p>
  </div>
  <div class="gallery">
    {#each allShots ? shots : shots.slice(0, FIRST) as s, i (s.src)}
      <button class="g-item sk" data-src={s.src} onclick={() => (lightbox = s)} use:reveal={{ delay: (i % 3) * 90 }}>
        <img src={sized(s.src, 828)} alt={s.caption} loading="lazy" onerror={(e) => fallback(e, s.src)} use:skel />
        <span class="mono g-cap">{s.project.title} · {s.caption}</span>
      </button>
    {/each}
  </div>
  {#if !allShots && shots.length > FIRST}
    <div class="more"><button class="btn" use:magnetic onclick={() => (allShots = true)}>Show all {shots.length} screenshots</button></div>
  {/if}
</section>

<!-- ABOUT -->
<section id="about" class="wrap section about">
  <div use:reveal>
    <p class="eyebrow"><b>06</b> / About</p>
    <h2 class="serif" use:words>Crafting experiences<br />with <em>clarity & motion</em></h2>
    <p class="sub">
      I'm {profile.name}, a developer from the {profile.location} who loves turning ideas into things people can click,
      play and explore. I've made a cozy 3D game for couples, a private messaging app for two, a pixel-art horde survival game and a disaster-safety game for kids. I care about the details:
      smooth motion, clean layouts and interfaces that just feel right.
    </p>
    <p class="sub">
      I build with AI tools like Claude and Unity MCP. I plan the idea, direct the work, then test and refine it until it feels right.
    </p>
    <div class="ctas">
      <button class="btn solid" use:magnetic onclick={() => (contactOpen = true)}>Start a conversation ↗</button>
      <a class="btn" href="https://github.com/Kjpahang06" target="_blank" rel="noreferrer">GitHub ↗</a>
    </div>
  </div>
  <div use:reveal><Badge name={profile.name} role="Developer · Game Builder" handle={profile.handle} photo="/portrait.webp" /></div>
</section>

<!-- BIG MARQUEE + FOOTER -->
<div class="marquee big" aria-hidden="true">
  <div class="track serif" use:rush>
    {#each Array(2) as _}<span>BUILDING THE FUTURE <b>•</b> BUILDING THE FUTURE <b>•</b>&nbsp;</span>{/each}
  </div>
</div>
<footer class="wrap">
  <span class="mono small">© {new Date().getFullYear()} {profile.name}</span>
  <span class="mono small">Built with SvelteKit <b class="g">●</b></span>
  <a href="#home" class="mono small">Back to top ↑</a>
</footer>

<!-- PROJECT MODAL -->
{#if current}
  {@const n = current.images.length}
  {@const pi = projects.findIndex((q) => q.id === current.id)}
  <div class="overlay" transition:fade={{ duration: 220 }} role="presentation" onclick={(e) => e.target === e.currentTarget && (current = null)}>
    <div use:dialog class="modal pmod glass" transition:growFrom={{ from: cardEl }} role="dialog" aria-modal="true" aria-label={current.title}>
      <div class="pm-head">
        <div class="pm-title">
          <p class="mono small"><span class="g">{current.index}</span> · {current.category} · {current.year}</p>
          {#key current.id}<h3 class="serif" in:fly={{ y: 12, duration: 380, easing: cubicOut }}>{current.title}</h3>{/key}
        </div>
        <div class="pm-tools">
          <button class="x" onclick={() => stepProject(-1)} aria-label="Previous project">←</button>
          <span class="mono small pm-count">{String(pi + 1).padStart(2, '0')}/{String(projects.length).padStart(2, '0')}</span>
          <button class="x" onclick={() => stepProject(1)} aria-label="Next project">→</button>
          <button class="x close" onclick={() => (current = null)} aria-label="Close">✕</button>
        </div>
      </div>

      <div class="pm-body" bind:this={modalBody}>
        {#if n}
          <div class="carousel" role="group" aria-roledescription="carousel" aria-label="{current.title} screenshots"
            onpointerdown={swipeStart} onpointerup={swipeEnd}>
            {#key current.images[slide].src}
              <div class="slide" in:fly={{ x: `${dir * 28}%`, opacity: 0, duration: 520, easing: cubicOut }} out:fly={{ x: `${dir * -28}%`, opacity: 0, duration: 420, easing: cubicOut }}>
              <img class="bg" src={sized(current.images[slide].src, 256)} alt="" aria-hidden="true" />
              <img class="main" class:ready={seen[current.images[slide].src]} src={sized(current.images[slide].src, 1600)} alt={current.images[slide].caption}
                data-src={current.images[slide].src} onload={(e) => (seen[e.currentTarget.dataset.src] = true)} onerror={(e) => fallback(e, current.images[slide].src)} draggable="false" />
              </div>
            {/key}
            {#if !imgLoaded}
              <div class="sk-frame" aria-hidden="true" in:fade={{ delay: 180, duration: 150 }} out:fade={{ duration: 300 }}>
                <span class="sk-bar f-nav"></span>
                <div class="f-copy">
                  <span class="sk-bar f-tag"></span>
                  <span class="sk-bar f-h1"></span>
                  <span class="sk-bar f-h2"></span>
                  <span class="sk-bar f-l"></span>
                  <span class="sk-bar f-l s"></span>
                  <div class="f-btns"><span class="sk-bar f-btn"></span><span class="sk-bar f-btn"></span></div>
                </div>
                <span class="sk-bar f-art"></span>
              </div>
            {/if}
            {#if n > 1}
              <button class="nav-b l" aria-label="Previous image" onclick={() => step(-1)}>‹</button>
              <button class="nav-b r" aria-label="Next image" onclick={() => step(1)}>›</button>
              <div class="bar" aria-hidden="true"><span style="width:{((slide + 1) / n) * 100}%"></span></div>
            {/if}
          </div>
          <div class="cap-row">
            <span class="mono small"><b class="g">{String(slide + 1).padStart(2, '0')}</b> / {String(n).padStart(2, '0')}</span>
            {#key slide}<span class="cap-t" in:fade={{ duration: 250 }}>{current.images[slide].caption}</span>{/key}
            <a class="mono small open" href={current.images[slide].src} target="_blank" rel="noreferrer">Full size ↗</a>
          </div>
          {#if n > 1}
            <div class="thumbs" bind:this={thumbsEl}>
              {#each current.images as im, k}
                <button class="sk" class:on={k === slide} onclick={() => { dir = k > slide ? 1 : -1; slide = k; }} aria-label="Show {im.caption}"><img src={sized(im.src, 256)} alt="" loading="lazy" onerror={(e) => fallback(e, im.src)} use:skel /></button>
              {/each}
            </div>
          {/if}
        {:else}
          <div class="m-thumb" style="background:{current.accent}"><span class="serif">{current.title}</span></div>
        {/if}

        <p class="pm-lead">{current.summary}</p>

        <dl class="facts">
          <div><dt>Role</dt><dd>{current.role}</dd></div>
          <div><dt>Type</dt><dd>{current.category}</dd></div>
          <div><dt>Year</dt><dd>{current.year}</dd></div>
        </dl>

        {#if current.stats}
          <ul class="pm-stats" style="--n:{current.stats.length}">
            {#each current.stats as st}<li><b class="serif">{st.value}</b><span>{st.label}</span></li>{/each}
          </ul>
        {/if}

        <div class="m-cols">
          <div class="m-card"><p class="eyebrow">01 · The challenge</p><p>{current.challenge}</p></div>
          <div class="m-card"><p class="eyebrow">02 · The solution</p><p>{current.solution}</p></div>
        </div>
        {#if current.result}<div class="m-card pm-result"><p class="eyebrow">03 · The result</p><p>{current.result}</p></div>{/if}
        {#if current.features}
          <p class="eyebrow">What’s inside</p>
          <ul class="pm-feats">{#each current.features as f}<li>{f}</li>{/each}</ul>
        {/if}
        {#if current.ai}<div class="m-card pm-ai"><p class="eyebrow">How AI helped</p><p>{current.ai}</p></div>{/if}
        <p class="eyebrow">Built with</p>
        <div class="tags pm-tags">{#each current.stack as s}<span><Icon name={s} size={13} brand /> {s}</span>{/each}</div>
      </div>

      <div class="pm-foot">
        {#if current.url}<a class="btn solid" href={current.url} target="_blank" rel="noreferrer">Live site ↗</a>
        {:else}<span class="priv mono">Private app, sign-in only</span>{/if}
        {#if current.play}<a class="btn" href={current.play} target="_blank" rel="noreferrer">{current.playLabel ?? 'Play ▶'}</a>{/if}
        {#if current.video}<a class="btn" href={current.video} target="_blank" rel="noreferrer">Trailer ↗</a>{/if}
        <button class="btn next" onclick={() => stepProject(1)}>Next: {projects[(pi + 1) % projects.length].title} →</button>
      </div>
    </div>
  </div>
{/if}

{#if lightbox}
  <div class="overlay" transition:fade={{ duration: 220 }} role="presentation" onclick={(e) => e.target === e.currentTarget && (lightbox = null)}>
    <div use:dialog role="dialog" aria-modal="true" aria-label="Screenshot" class="lb" transition:growFrom={{ from: tileEl }}>
      <button class="x" onclick={() => (lightbox = null)} aria-label="Close">✕</button>
      {#key lightbox}<img src={sized(lightbox.src, 1600)} alt={lightbox.caption} onerror={(e) => fallback(e, e.currentTarget.dataset.src)} data-src={lightbox.src} />{/key}
      <div class="lb-cap mono">{lightbox.project.title} · {lightbox.caption} <span>← → to browse</span></div>
    </div>
  </div>
{/if}

<Cursor />
<ScrollUI />

<!-- CONTACT MODAL -->
{#if contactOpen}
  <div class="overlay" transition:fade={{ duration: 220 }} role="presentation" onclick={(e) => e.target === e.currentTarget && (contactOpen = false)}>
    <div use:dialog class="modal contact glass" transition:fly={{ y: 40, duration: 420, easing: cubicOut }} role="dialog" aria-modal="true" aria-label="Contact">
      <button class="x" onclick={() => (contactOpen = false)} aria-label="Close">✕</button>
      <div class="c-left">
        <p class="eyebrow">Direct inquiry</p>
        <h3 class="serif">Start a <em>conversation.</em></h3>
        <p class="sub">Share your project idea, collaboration or opportunity.{#if hasEmail}{' '}Your message opens in your email app, addressed to <span class="mono g">{profile.email}</span>.{:else}{' '}The best way to reach me right now is here:{/if}</p>
        <p class="mono small">📍 {profile.location}</p>
      </div>
      {#if !hasEmail}
        <div class="reach">
          {#each socials as s}<a href={s.href} target="_blank" rel="noreferrer"><Icon name={s.label} size={24} /><span class="serif">{s.label}</span><i>↗</i></a>{/each}
        </div>
      {:else}
      <form onsubmit={send}>
        <label>Your name *<input required bind:value={form.name} placeholder="Juan Dela Cruz" /></label>
        <label>Email *<input required type="email" bind:value={form.email} placeholder="you@email.com" /></label>
        <span class="lab">Project scope</span>
        <div class="chips">
          {#each scopes as s}<button type="button" class="chip" class:on={form.scope === s} onclick={() => (form.scope = s)}>{s}</button>{/each}
        </div>
        <label>Message *<textarea required rows="4" maxlength="1200" bind:value={form.message} placeholder="Tell me about it…"></textarea></label>
        <button class="btn solid send" type="submit">Send inquiry ↗</button>
      </form>
      {/if}
    </div>
  </div>
{/if}

<style>
  em { font-style: italic; color: var(--green-ink); }
  .g { color: var(--green-ink); }
  .small { font-size: .68rem; letter-spacing: .08em; color: var(--muted); }
  kbd { font-family: 'JetBrains Mono', monospace; font-size: .7rem; padding: .1rem .35rem; border: 1px solid var(--line); border-radius: 4px; }

  /* hero */
  .hero { position: relative; min-height: 100svh; display: flex; align-items: center; overflow: hidden; }
  .hero::after { content: ''; position: absolute; inset: auto 0 0; height: 30%; background: linear-gradient(transparent, var(--bg)); pointer-events: none; }
  .hero-grid { position: relative; z-index: 2; display: grid; grid-template-columns: 1.3fr 1fr; gap: 3rem; align-items: center; padding-top: 5rem; padding-bottom: 4rem;
    opacity: 0; transform: translateY(30px); transition: 1.1s cubic-bezier(.2,.7,.2,1) .2s; }
  .hero-grid.show { opacity: 1; transform: none; }
  .mask { display: inline-block; overflow: hidden; vertical-align: bottom; padding: 0 .08em .14em 0; margin-bottom: -.14em; }
  .word { display: inline-block; transform: translateY(110%); }
  .seq { opacity: 0; transform: translateY(18px); filter: blur(6px); }
  .seq-card { opacity: 0; transform: translateY(30px) scale(.94) rotate(2deg); }
  .show .word { animation: wordUp .9s cubic-bezier(.2,.8,.2,1) var(--d) both; }
  .show .seq { animation: rise .8s cubic-bezier(.2,.7,.2,1) var(--d) both; }
  .show .seq-card { animation: cardIn 1.1s cubic-bezier(.2,.8,.2,1) .25s both; }
  @keyframes wordUp { to { transform: none; } }
  @keyframes rise { to { opacity: 1; transform: none; filter: none; } }
  @keyframes cardIn { to { opacity: 1; transform: none; } }
  .card-wrap { animation: none; }
  .show .card { animation: floaty 7s ease-in-out 1.4s infinite; }
  @keyframes floaty { 50% { translate: 0 -8px; } }
  @media (prefers-reduced-motion: reduce) { .word, .seq, .seq-card { opacity: 1 !important; transform: none !important; filter: none !important; animation: none !important; } .show .card { animation: none; } }
  h1 { font-size: clamp(2.8rem, 6.4vw, 5.6rem); line-height: .92; margin: 1rem 0; letter-spacing: -.02em; }
  h1 em { color: var(--text); }
  .dot { color: var(--green); }
  .role { font-size: 1.15rem; color: var(--muted); }
  .typed { color: var(--green-ink); }
  .typed i { animation: blink 1s steps(1) infinite; font-style: normal; }
  @keyframes blink { 50% { opacity: 0; } }
  .tagline { max-width: 32rem; color: var(--soft); line-height: 1.6; }
  .ctas { display: flex; flex-wrap: wrap; gap: .6rem; margin-top: 1.6rem; }
  .socials { display: flex; gap: 1.4rem; margin-top: 1.8rem; font-size: .72rem; color: var(--muted); }
  .socials a:hover { color: var(--green); }

  .card-wrap { perspective: 1000px; justify-self: center; }
  .card { position: relative; width: min(340px, 80vw); aspect-ratio: 3/4; border-radius: 1.3rem; overflow: hidden; background: #c9ccce;
    border: 1px solid var(--line); box-shadow: 0 40px 80px -30px var(--shadow), 0 0 60px -20px var(--glow); transition: transform .2s ease-out; }
  .card { display: block; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
  .pic { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 50%; pointer-events: none;
    transition: filter .6s cubic-bezier(.2,.7,.2,1); }
  .pic-wrap { position: absolute; inset: 0; display: block; }
  .card.gray .pic { filter: grayscale(1) contrast(1.1); }
  .card:active { scale: .985; }
  .grid-ov { position: absolute; inset: 0; pointer-events: none;
    background-image: linear-gradient(#ffffff26 1px, transparent 1px), linear-gradient(90deg, #ffffff26 1px, transparent 1px); background-size: 24px 24px;
    -webkit-mask-image: linear-gradient(#000, #0000 70%); mask-image: linear-gradient(#000, #0000 70%); }
  .card-top, .card-bot { position: absolute; left: 0; right: 0; display: flex; justify-content: space-between; font-size: .58rem; letter-spacing: .16em; padding: 1rem 1.1rem; z-index: 2; }
  .card-top { top: 0; color: #2b2f33; text-transform: uppercase; }
  .card-bot { bottom: 0; padding-top: 3.5rem; color: #e9e9e9; background: linear-gradient(transparent, #000000d9); }
  .card-bot .g { color: #3dff8a; }
  .scroll { position: absolute; bottom: 2rem; left: 50%; transform: translateX(-50%); z-index: 3; font-size: .65rem; letter-spacing: .3em; color: var(--muted); }

  /* marquee */
  .marquee { overflow: hidden; border-block: 1px solid var(--line); padding: 1.1rem 0; white-space: nowrap; }
  .track { display: inline-flex; animation: marq 30s linear infinite; font-size: 1.6rem; font-style: italic; color: var(--soft); }
  .track b { color: var(--green); font-weight: 400; margin: 0 1rem; }
  .marquee.big { border: 0; padding: 3rem 0 1rem; }
  .marquee.big .track { font-size: clamp(3rem, 9vw, 8rem); color: var(--text); animation-duration: 22s; }
  @keyframes marq { to { transform: translateX(-50%); } }

  /* sections */
  .section { padding: 8rem 0 2rem; }
  h2 { font-size: clamp(2.4rem, 5vw, 4rem); line-height: 1; margin: .8rem 0 1rem; letter-spacing: -.01em; }
  .sub { color: var(--muted); max-width: 36rem; line-height: 1.65; }
  .head { display: flex; justify-content: space-between; align-items: flex-end; gap: 2rem; flex-wrap: wrap; margin-bottom: 2.5rem; }
  .chips { display: flex; flex-wrap: wrap; gap: .4rem; margin: 1rem 0; }
  .chip { padding: .45rem .9rem; border-radius: 999px; border: 1px solid var(--line); font-size: .78rem; color: var(--muted); transition: .2s; }
  .chip:hover { color: var(--text); }
  .chip.on { background: var(--text); color: var(--bg); border-color: var(--text); }

  .bento { display: grid; grid-template-columns: repeat(12, 1fr); gap: 1rem; }
  .proj { grid-column: span var(--span); display: flex; flex-direction: column; text-align: left; border-radius: 1.3rem; border: 1px solid var(--line); background: var(--panel); overflow: hidden; transition: border-color .3s, transform .3s; }
  .proj { position: relative; }
  .proj::after { content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; opacity: 0; transition: opacity .4s;
    background: radial-gradient(420px circle at calc(50% + var(--px, 0) * 100%) calc(50% + var(--py, 0) * 100%), var(--glow), transparent 70%); }
  .proj:hover::after { opacity: .55; }
  .proj:hover { border-color: #3dff8a66; transform: translateY(-4px); }
  .thumb { position: relative; width: 100%; height: clamp(320px, 25vw, 380px); flex: none; display: grid; place-items: center; overflow: hidden; border-bottom: 1px solid var(--line); }
  .live.private i { background: #ffb547; box-shadow: 0 0 8px #ffb547; }
  .priv { align-self: center; font-size: .72rem; color: var(--muted); }
  .more { display: flex; justify-content: center; margin-top: 1.4rem; }
  .reach { display: grid; gap: .7rem; align-content: center; }
  .reach a { display: flex; align-items: center; gap: 1rem; padding: 1.2rem 1.3rem; border: 1px solid var(--line); border-radius: 1rem; background: var(--panel-2); font-size: 1.6rem; transition: border-color .25s; }
  .reach a:hover { border-color: var(--green); }
  .reach i { margin-left: auto; font-style: normal; font-size: 1rem; color: var(--green-ink); }
  .big { font-size: clamp(2.5rem, 6vw, 4.5rem); font-style: italic; color: #fff; text-shadow: 0 0 40px #3dff8a55; transition: transform .6s; }
  .proj:hover .big { transform: scale(1.06); }
  .live { position: absolute; color: #fff; top: 1rem; right: 1rem; display: flex; align-items: center; gap: .4rem; font-size: .62rem; letter-spacing: .1em;
    padding: .3rem .6rem; border-radius: 999px; background: #000a; border: 1px solid var(--line); }
  .live i { width: 6px; height: 6px; border-radius: 50%; background: var(--green); box-shadow: 0 0 8px var(--green); }
  .meta { padding: 1.3rem 1.4rem 1.5rem; }
  .meta h3 { font-size: 1.9rem; margin: .4rem 0; font-style: italic; }
  .desc { color: var(--muted); font-size: .9rem; line-height: 1.55; margin: 0 0 1rem; }
  .tags { display: flex; flex-wrap: wrap; gap: .35rem; }
  .tags span { font-family: 'JetBrains Mono', monospace; font-size: .62rem; padding: .25rem .55rem; border-radius: 6px; border: 1px solid var(--line); color: var(--soft); }

  .stack-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: .8rem; margin-top: 1.2rem; }
  .tool { display: flex; flex-direction: column; gap: 1.6rem; padding: 1.2rem; border-radius: 1rem; border: 1px solid var(--line); background: var(--panel);
    animation: pop .5s both; transition: border-color .25s; }
  .tool:hover { border-color: #3dff8a66; }
  .tool .name { font-size: 1.7rem; }
  @keyframes pop { from { opacity: 0; transform: translateY(12px); } }

  .stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: .8rem; margin-top: 1.5rem; }
  .stat { position: relative; display: flex; flex-direction: column; gap: .4rem; padding: 1.4rem; border-radius: 1rem; border: 1px solid var(--line); background: var(--panel); overflow: hidden; }
  .num { font-size: 3.6rem; font-style: italic; line-height: 1; }
  .lbl { font-weight: 500; }
  .stat i { position: absolute; left: 1.4rem; bottom: 0; width: 2.5rem; height: 2px; background: var(--green); box-shadow: 0 0 10px var(--green); transform: scaleX(0); transform-origin: 0 50%; transition: transform 1s cubic-bezier(.2,.7,.2,1) .5s; }
  .stat:global(.in) i { transform: none; }

  .about { display: grid; grid-template-columns: 1.4fr 1fr; gap: 3rem; align-items: center; }

  footer { display: flex; justify-content: space-between; gap: 1rem; flex-wrap: wrap; padding: 2rem 0 3rem; border-top: 1px solid var(--line); }

  h1 { white-space: nowrap; }
  .shot { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: transform .8s cubic-bezier(.2,.7,.2,1), filter .5s; filter: saturate(.85); }
  .proj:hover .shot { transform: scale(1.05) translate(calc(var(--px, 0) * -14px), calc(var(--py, 0) * -14px)); filter: saturate(1.05); }
  .proj { transition: opacity .9s ease var(--rd, 0ms), filter .9s ease var(--rd, 0ms), border-color .3s, transform .5s cubic-bezier(.2,.7,.2,1), box-shadow .4s; }
  .proj:hover { box-shadow: 0 30px 60px -30px var(--shadow), 0 0 40px -20px var(--glow); }
  .thumb::after { content: ''; position: absolute; inset: 0; background: linear-gradient(transparent 55%, #050505cc); pointer-events: none; }
  /* app icon, centered where the picture meets the text */
  .meta { position: relative; }
  .meta.has-icon { padding-top: 3.6rem; }
  .app-ic { position: absolute; left: 50%; top: -52px; width: 96px; height: 96px; margin-left: -48px; border-radius: 24px; z-index: 3;
    border: 4px solid var(--panel); box-shadow: 0 14px 30px -10px #000a; transition: transform .5s cubic-bezier(.2,.7,.2,1); }
  .proj:hover .app-ic { transform: translateY(-5px) scale(1.05); }
  .live { z-index: 2; }

  /* project modal */
  .modal.pmod { width: min(980px, 100%); padding: 0; display: flex; flex-direction: column; overflow: hidden; }
  .pm-head { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 1.1rem 1.4rem 1rem 1.8rem; border-bottom: 1px solid var(--line); }
  .pm-head h3 { font-size: 2.2rem; margin: .15rem 0 0; line-height: 1.05; }
  .pm-tools { display: flex; align-items: center; gap: .4rem; flex-shrink: 0; }
  .pm-tools .x { position: static; display: grid; place-items: center; width: 2.2rem; height: 2.2rem; }
  .pm-tools .close { margin-left: .4rem; }
  .pm-count { color: var(--muted); min-width: 2.6rem; text-align: center; }
  .pm-body { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 1.3rem 1.8rem 1.6rem; scrollbar-width: thin; scrollbar-color: var(--line) transparent; }
  .pm-body::-webkit-scrollbar { width: 8px; }
  .pm-body::-webkit-scrollbar-thumb { background: var(--line); border-radius: 8px; }
  .pm-foot { display: flex; flex-wrap: wrap; gap: .6rem; padding: 1rem 1.8rem; border-top: 1px solid var(--line); background: var(--modal); }
  .pm-foot .next { margin-left: auto; }

  .carousel { position: relative; border-radius: 1rem; overflow: hidden; border: 1px solid var(--line); aspect-ratio: 16/9; max-height: 52vh; width: 100%; background: #050505; touch-action: pan-y; user-select: none; }
  .carousel .bg { position: absolute; inset: -10%; width: 120%; height: 120%; object-fit: cover; filter: blur(28px) brightness(.55) saturate(1.2); }
  .slide { position: absolute; inset: 0; }
  .carousel .main { position: relative; width: 100%; height: 100%; object-fit: contain; display: block; opacity: 0; transform: scale(.985); transition: opacity .45s, transform .6s cubic-bezier(.2,.7,.2,1); }
  .carousel .main.ready { opacity: 1; transform: none; }
  .sk-frame { position: absolute; inset: 0; z-index: 1; background: var(--panel); display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: auto 1fr; gap: 6% 5%; padding: 4% 5%; }
  .f-nav { grid-column: 1 / -1; height: 9%; min-height: 18px; border-radius: 999px; }
  .f-copy { display: flex; flex-direction: column; justify-content: center; gap: .7rem; }
  .f-tag { width: 40%; height: .9rem; border-radius: 999px; }
  .f-h1 { width: 70%; height: 2.4rem; } .f-h2 { width: 85%; height: 2.4rem; margin-bottom: .4rem; }
  .f-l { width: 90%; height: .7rem; } .f-l.s { width: 65%; }
  .f-btns { display: flex; gap: .6rem; margin-top: .5rem; } .f-btn { width: 6.5rem; height: 2.2rem; border-radius: 999px; }
  .f-art { border-radius: 50%; aspect-ratio: 1; align-self: center; justify-self: center; width: min(100%, 78%); }
  .bar { position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: #ffffff1a; }
  .bar span { display: block; height: 100%; background: var(--green); transition: width .45s cubic-bezier(.2,.7,.2,1); }
  .nav-b { position: absolute; color: #fff; top: 50%; transform: translateY(-50%); width: 2.6rem; height: 2.6rem; border-radius: 50%; background: #000a; backdrop-filter: blur(6px); border: 1px solid #ffffff2a; font-size: 1.4rem; line-height: 1; opacity: .85; transition: .2s; }
  .nav-b:hover { border-color: var(--green); color: var(--green); opacity: 1; }
  .nav-b.l { left: .8rem; } .nav-b.r { right: .8rem; }
  .cap-row { display: flex; align-items: center; gap: .9rem; padding: .75rem .2rem; }
  .cap-t { flex: 1; font-size: .88rem; color: var(--soft); min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .cap-row .open { color: var(--muted); white-space: nowrap; }
  .cap-row .open:hover { color: var(--green); }
  .thumbs { position: relative; display: flex; gap: .55rem; overflow-x: auto; scrollbar-width: none; padding: .25rem .1rem .35rem; margin-bottom: 1.3rem; scroll-snap-type: x mandatory;
    mask-image: linear-gradient(90deg, transparent, #000 4%, #000 96%, transparent); }
  .thumbs::-webkit-scrollbar { display: none; }
  .thumbs button { flex: 0 0 118px; aspect-ratio: 16/10; border-radius: .6rem; overflow: hidden; border: 1px solid var(--line); opacity: .45; transition: opacity .2s, transform .2s, border-color .2s; padding: 0; scroll-snap-align: center; background: var(--panel-2); }
  .thumbs button:hover { opacity: .85; transform: translateY(-2px); }
  .thumbs button.on { opacity: 1; border-color: var(--green); box-shadow: 0 0 0 1px var(--green), 0 6px 18px var(--glow); }
  .thumbs img { width: 100%; height: 100%; object-fit: cover; }
  .pm-lead { font-size: 1.08rem; line-height: 1.6; color: var(--text); margin: 0 0 1.2rem; }
  .facts { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: var(--line); border: 1px solid var(--line); border-radius: .9rem; overflow: hidden; margin: 0 0 1.2rem; }
  .facts div { background: var(--modal); padding: .8rem 1rem; }
  .facts dt { font-family: 'JetBrains Mono', monospace; font-size: .62rem; letter-spacing: .14em; text-transform: uppercase; color: var(--muted); }
  .facts dd { margin: .3rem 0 0; font-size: .9rem; }
  .m-card { border: 1px solid var(--line); border-radius: .9rem; padding: 1.1rem 1.2rem; background: var(--panel-2); }
  .pm-stats { list-style: none; padding: 0; margin: 0 0 1.2rem; display: grid; grid-template-columns: repeat(var(--n), 1fr); gap: .6rem; }
  .pm-stats li { border: 1px solid var(--line); border-radius: .9rem; padding: .9rem 1rem; background: var(--panel-2); }
  .pm-stats b { display: block; font-size: 1.9rem; font-weight: 400; line-height: 1.1; color: color-mix(in srgb, var(--green) 72%, var(--text)); }
  .pm-stats span { font-size: .8rem; color: var(--muted); }
  .pm-result p:last-child, .pm-ai p:last-child { line-height: 1.6; font-size: .95rem; }
  .pm-foot .btn { white-space: nowrap; }
  .pm-result { margin: 0 0 1.4rem; border-color: var(--green); }
  .pm-ai { margin: 0 0 1.4rem; }
  .pm-feats { list-style: none; padding: 0; margin: .7rem 0 1.4rem; display: grid; grid-template-columns: 1fr 1fr; gap: .55rem 1.6rem; }
  .pm-feats li { position: relative; padding-left: 1.2rem; font-size: .92rem; line-height: 1.5; color: var(--soft); }
  .pm-feats li::before { content: ''; position: absolute; left: 0; top: .55em; width: .45rem; height: .45rem; border-radius: 50%; background: var(--green); }
  .pm-tags span { display: inline-flex; align-items: center; gap: .35rem; }

  .icons { overflow: hidden; margin: 2.2rem 0 1.4rem; padding: 1.4rem 0; border-block: 1px solid var(--line);
    -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); }
  .itrack { display: inline-flex; gap: 1.1rem; animation: marq 40s linear infinite; padding: .2rem 0 1.4rem; }
  .icons:hover .itrack { animation-play-state: paused; }
  .ic { position: relative; display: flex; flex-direction: column; align-items: center; color: var(--text); transition: color .3s; }
  .ic-box { width: 64px; height: 64px; display: grid; place-items: center; border-radius: 1rem; border: 1px solid var(--line); background: var(--panel);
    transition: transform .35s cubic-bezier(.2,.7,.2,1), border-color .3s, box-shadow .3s; }
  .ic:hover { color: var(--text); }
  .ic:hover .ic-box { transform: translateY(-4px); border-color: var(--green); box-shadow: 0 10px 30px -12px var(--glow); }
  .ic i { position: absolute; top: 100%; margin-top: .45rem; font-style: normal; font-size: .62rem; letter-spacing: .08em; white-space: nowrap; opacity: 0; transition: opacity .25s; }
  .ic:hover i { opacity: 1; }
  .tool-top { display: flex; justify-content: space-between; align-items: center; }
  .tool-ic { width: 40px; height: 40px; display: grid; place-items: center; border-radius: 50%; border: 1px solid var(--line); color: var(--text);
    background: var(--panel-2); transition: border-color .3s, color .3s, transform .4s cubic-bezier(.2,.7,.2,1); }
  .tool:hover .tool-ic { border-color: var(--green); color: var(--green-ink); transform: rotate(-8deg) scale(1.06); }

  .exp { border-top: 1px solid var(--line); }
  .row { border-bottom: 1px solid var(--line); }
  .row-h { width: 100%; display: grid; grid-template-columns: 3rem 1fr auto 2rem; align-items: center; gap: 1rem; padding: 1.6rem .4rem; text-align: left; }
  .rt { font-size: clamp(1.6rem, 3.4vw, 2.6rem); color: var(--dim); transition: color .3s; }
  .row.open .rt, .row-h:hover .rt { color: var(--text); }
  .row.open { background: linear-gradient(90deg, #3dff8a0d, transparent 60%); }
  .meta-r { text-align: right; }
  .pm { font-size: 1.4rem; color: var(--green); text-align: center; transition: transform .45s cubic-bezier(.3,1.25,.4,1); }
  .row.open .pm { transform: rotate(135deg); }
  .row-b { display: grid; grid-template-columns: 1.2fr 1fr; gap: 2rem; padding: 0 .4rem 1.8rem 4rem; }
  .row-b p { color: var(--soft); line-height: 1.65; margin: 0; }
  .row-b ul { margin: 0; padding: 0; list-style: none; display: grid; gap: .5rem; }
  .row-b li { font-size: .88rem; color: var(--soft); padding-left: 1.1rem; position: relative; }
  .row-b li::before { content: ''; position: absolute; left: 0; top: .55em; width: 6px; height: 6px; border-radius: 50%; background: var(--green); }

  .gallery { display: grid; grid-template-columns: repeat(3, 1fr); gap: .9rem; margin-top: 2rem; }
  .g-item { position: relative; display: block; width: 100%; aspect-ratio: 16/10; border-radius: 1rem; overflow: hidden; border: 1px solid var(--line); padding: 0; }
  .g-item img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .7s cubic-bezier(.2,.7,.2,1); }
  .g-item:hover img { transform: scale(1.05); }
  .g-item:hover { border-color: #3dff8a66; }
  .g-cap { position: absolute; color: #fff; left: .7rem; bottom: .7rem; font-size: .62rem; padding: .3rem .6rem; border-radius: 999px; background: #000c; border: 1px solid var(--line); opacity: 0; transition: .3s; }
  .g-item:hover .g-cap { opacity: 1; }

  .lb { position: relative; margin: 0; max-width: min(1100px, 94vw); }
  .lb img { width: 100%; max-height: 80vh; object-fit: contain; border-radius: 1rem; border: 1px solid var(--line); display: block; }
  .lb .lb-cap { display: flex; justify-content: space-between; font-size: .72rem; color: var(--muted); margin-top: .7rem; }
  .lb .x { top: -2.8rem; right: 0; }

  @media (hover: none), (pointer: coarse) { .kbd-hint, .lb .lb-cap span { display: none !important; } }
  @media (max-width: 860px) { h1 { white-space: normal; } .row-b { grid-template-columns: 1fr; padding-left: .4rem; } .meta-r { display: none; } .row-h { grid-template-columns: 2.2rem 1fr 2rem; } }

  /* modals */
  .overlay { position: fixed; inset: 0; z-index: 80; background: var(--overlay); backdrop-filter: blur(6px); display: grid; place-items: center; padding: 1rem; }
  .modal { position: relative; width: min(760px, 100%); max-height: 90vh; overflow: auto; border-radius: 1.4rem; padding: 2rem; background: var(--modal); }
  .modal h3 { font-size: 2.6rem; margin: .3rem 0; font-style: italic; }
  .x { position: absolute; top: 1rem; right: 1rem; width: 2rem; height: 2rem; border-radius: 50%; border: 1px solid var(--line); color: var(--muted); }
  .x:hover { color: var(--green); border-color: var(--green); }
  .m-thumb { height: 220px; border-radius: 1rem; margin: 1.2rem 0; display: grid; place-items: center; border: 1px solid var(--line); }
  .m-thumb span { font-size: 3.5rem; font-style: italic; text-shadow: 0 0 40px #3dff8a66; }
  .m-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 1.2rem; }
  .m-cols p:last-child { color: var(--soft); line-height: 1.6; font-size: .92rem; }

  .contact { width: min(920px, 100%); display: grid; grid-template-columns: 1fr 1.3fr; gap: 2rem; }
  form { display: flex; flex-direction: column; gap: .8rem; }
  label, .lab { display: flex; flex-direction: column; gap: .35rem; font-family: 'JetBrains Mono', monospace; font-size: .65rem; letter-spacing: .12em; color: var(--muted); text-transform: uppercase; }
  input, textarea { font: inherit; font-family: Inter, sans-serif; font-size: .9rem; letter-spacing: 0; text-transform: none; color: var(--text); background: var(--panel-2); border: 1px solid var(--line);
    border-radius: .7rem; padding: .7rem .8rem; outline: none; resize: vertical; }
  input:focus, textarea:focus { border-color: var(--green); }
  form .chips { margin: 0; }
  .send { align-self: flex-end; }

  @media (max-width: 860px) {
    .hero-grid, .about, .contact, .m-cols { grid-template-columns: 1fr; }
    .card-wrap { order: -1; }
    .card { width: min(270px, 72vw); }
    .bento { grid-template-columns: 1fr; }
    .gallery { grid-template-columns: 1fr 1fr; }
    .g-item:last-child:nth-child(odd) { grid-column: 1 / -1; aspect-ratio: 16/7; }
    .proj { grid-column: auto; }
    .stats { grid-template-columns: 1fr 1fr; }
    .section { padding: 5rem 0 1rem; }
    .scroll { display: none; }
    .hero { min-height: auto; padding-bottom: 2rem; }
    .hero-grid { padding-top: 5.5rem; padding-bottom: 1rem; gap: 2rem; }
    .head { margin-bottom: 1.5rem; }
    .thumb { height: auto; min-height: 220px; aspect-ratio: 16 / 8.6; }
    .marquee.big { padding: 2rem 0 .5rem; }
  }
  @media (max-width: 560px) {
    .stack-grid { grid-template-columns: 1fr 1fr; gap: .6rem; }
    .gallery { grid-template-columns: 1fr; }
    .g-item:last-child:nth-child(odd) { aspect-ratio: 16/10; }
    .tool { gap: .9rem; padding: .9rem; }
    .tool-ic { width: 34px; height: 34px; }
    .ic-box { width: 52px; height: 52px; }
    .tool .name { font-size: 1.35rem; }
    .num { font-size: 2.8rem; }
    .stat { padding: 1.1rem; }
    .ctas .btn { padding: .7rem 1.05rem; font-size: .82rem; }
    .socials { flex-wrap: wrap; gap: .9rem 1.2rem; }
    .modal { padding: 1.4rem 1.1rem; border-radius: 1.1rem; max-height: 92vh; }
    .modal.pmod { padding: 0; }
    .pm-stats { grid-template-columns: 1fr 1fr; }
    .pm-stats li:last-child:nth-child(odd) { grid-column: 1 / -1; }
    .pm-feats { grid-template-columns: 1fr; }
    .f-copy { gap: .4rem; } .f-h1, .f-h2 { height: 1.1rem; } .f-l.s, .f-tag { display: none; } .f-btn { width: 3.6rem; height: 1.3rem; } .f-btns { margin-top: .2rem; }
    .pm-head { padding: .9rem .8rem .8rem 1.1rem; }
    .pm-head h3 { font-size: 1.6rem; }
    .pm-count, .pm-tools .x:not(.close) { display: none; }
    .pm-body { padding: 1rem 1.1rem 1.3rem; }
    .pm-foot { padding: .8rem 1.1rem calc(.8rem + env(safe-area-inset-bottom)); }
    .pm-foot .btn { flex: 1; justify-content: center; text-align: center; }
    .pm-foot .next { display: none; }
    .facts { grid-template-columns: 1fr 1fr; } .facts div:first-child { grid-column: 1 / -1; }
    .nav-b { width: 2.2rem; height: 2.2rem; }
    .cap-row .open { display: none; }
    .modal h3 { font-size: 2rem; }
    .overlay { padding: .6rem; align-items: end; }
    .thumbs button { flex-basis: 88px; }
    footer { flex-direction: column; align-items: flex-start; gap: .5rem; }
    .marquee .track { font-size: 1.25rem; }
  }
</style>
