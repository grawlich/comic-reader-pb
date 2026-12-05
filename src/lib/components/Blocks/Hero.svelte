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
<Section class="hero__container" wrapperClasses="hero__wrapper" wrapperWidth="var(--container-5xl)" style="background-image: url('{img}');">
  <!-- Header container -->
  <hgroup class="hero__heading__container">
    <!-- Heading/heading -->
    <h1 class="hero__heading">
      {heading}
    </h1>
    
    <!-- Subtitle -->
    <p class="hero__subtitle">{subtitle}</p>
  </hgroup>

  <!-- Link container -->
  <div class="hero__button__container">
  {#each data?.pages as item}
    {#if item?.show_hero}
      <a href={item?.url} aria-label={item?.label} class="button hero__button" data-preset="primary">{item?.label ?? item?.name ?? item?.slug}</a>
    {/if}
  {/each}
  </div>
</Section>

<style>
  :global {
    .hero__container{
      position: relative;
      background: var(--color-primary-100-900);
      color: var(--color-primary-contrast-100-900);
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
    
    .hero__wrapper {
      width: 100%;
      height: 100%;
      display: flex;
      padding: calc(var(--spacing) * 4);
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: calc(var(--spacing) * 8);
    }
  
    .hero__heading__container {
      --shadow-color: color-mix(in oklab, var(--color-surface-950) 10%, transparent);
  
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
  
    .hero__subtitle {
      font-size: var(--text-2xl);
    }
  
    .hero__button__container {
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
  
    .hero__button {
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
  }
</style>
