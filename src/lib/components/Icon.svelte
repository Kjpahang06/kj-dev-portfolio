<script>
  import { iconFor } from '$lib/icons.js';
  let { name, size = 24, brand = false } = $props();
  let ic = $derived(iconFor(name));
</script>

<svg viewBox="0 0 24 24" width={size} height={size} role="img" aria-label={name} class:brand
  style={brand && ic.hex ? `--brand:#${ic.hex}` : ''}>
  {#if ic.stroke}
    <path d={ic.path} fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
  {:else}
    <path d={ic.path} fill="currentColor" />
  {/if}
</svg>

<style>
  svg { display: block; flex: none; transition: color .3s, transform .3s; }
  svg.brand { color: var(--brand, currentColor); }
</style>
