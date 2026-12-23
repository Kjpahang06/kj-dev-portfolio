<script>
  import { iconFor } from '$lib/icons.js';
  let { name, size = 24, brand = false } = $props();
  let ic = $derived(iconFor(name));
  // How bright the brand color is, 0-255. Black and white logos keep the text color so they show in both themes.
  let lum = $derived.by(() => {
    if (!ic.hex) return -1;
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(ic.hex.slice(i, i + 2), 16));
    return 0.299 * r + 0.587 * g + 0.114 * b;
  });
  let colored = $derived(brand && lum > 30 && lum < 245);
</script>

<svg viewBox="0 0 24 24" width={size} height={size} role="img" aria-label={name} class:brand={colored} class:deep={lum < 100} class:pale={lum > 170}
  style={colored ? `--brand:#${ic.hex}` : ''}>
  {#if ic.stroke}
    <path d={ic.path} fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
  {:else}
    <path d={ic.path} fill="currentColor" />
  {/if}
</svg>

<style>
  svg { display: block; flex: none; transition: color .3s, transform .3s; }
  svg.brand { color: var(--brand); }
  /* lift dark colors on black, deepen pale ones on white */
  :global(:root:not([data-theme='light'])) svg.brand.deep { color: color-mix(in srgb, var(--brand) 62%, white); }
  :global(:root[data-theme='light']) svg.brand.pale { color: color-mix(in srgb, var(--brand) 82%, black); }
</style>
