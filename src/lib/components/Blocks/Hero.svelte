<script>
  // Components
  import Section from "./Section.svelte";

  // Props
  let {
    data,
    heading,
    subtitle,
    img
  } = $props()
</script>

<!-- Section container -->
<Section class="hero--container" wrapperClasses="hero--wrapper" wrapperWidth="var(--container-5xl)" style="background-image: url('{img}');">
  <!-- Header container -->
  <hgroup class="hero--heading--container">
    <!-- Heading/heading -->
    <h1 class="hero--heading">
      {heading}
    </h1>
    
    <!-- Subtitle -->
    <p class="hero--subtitle">{subtitle}</p>
  </hgroup>

  <!-- Link container -->
  <div class="hero--button--container">
  {#each data?.pages as item}
    {#if item?.show_hero}
      <a href={item?.url} aria-label={item?.label} class="button hero--button" data-preset="primary">{item?.label ?? item?.name ?? item?.slug}</a>
    {/if}
  {/each}
  </div>
</Section>

<style>
  :global(.hero--container) {
    position: relative;
    background: var(--color-neutral-900);
    width: 100%;
    aspect-ratio: 4/5;
    padding: 0;
    display: flex;
    align-items: center;
    background-position: center;
    background-size: cover;
    overflow: hidden;

    @media (width >= 32rem) {
      aspect-ratio: 1;
    }

    @media (width >= 48rem) {
      aspect-ratio: 2/1;
    }
  }
  
  :global(.hero--wrapper) {
    width: 100%;
    height: 100%;
    display: flex;
    padding: calc(var(--spacing) * 4);
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: calc(var(--spacing) * 8);
  }

  .hero--heading--container {
    --shadow-color: color-mix(in oklab, var(--color-neutral-950) 10%, transparent);

    text-align: center;
    text-shadow:
      0px 1px 0px var(--shadow-color),
      0px 1px 1px var(--shadow-color),
      0px 2px 2px var(--shadow-color)
    ;
    display: flex;
    flex-direction: column;
    margin: 0 auto;
  }

  .hero--subtitle {
    font-size: var(--text-2xl);
  }

  .hero--button--container {
    width: 100%;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: calc(var(--spacing) * 2);
    
    @media (width >= 48rem) {
      width: fit-content;
      flex-direction: row;
    }
  }

  .hero--button {
    width: 100%;
    padding: calc(var(--spacing) * 3) calc(var(--spacing) * 4);
    margin: 0 auto;
    font-size: var(--text-lg);
    border-width: var(--default-border-width);
    
    @media (width >= 48rem) {
      width: fit-content;
      margin: 0;
    }
  }
</style>
