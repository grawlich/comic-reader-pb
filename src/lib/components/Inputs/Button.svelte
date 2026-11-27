<script>
  // Props
  let {
    children,
    class: className,
    href,
    ...restProps
  } = $props();
</script>

{#if href}
  <a {href} {...restProps} class="button {className}">
    {@render children?.()}
  </a>
{:else}
  <button {...restProps} class="button {className}">
    {@render children?.()}
  </button>
{/if}


<style>
  :global(.button) {
    border-width: 1px;
    padding: calc(var(--spacing) * 2) calc(var(--spacing) * 3);
    line-height: 1;
    display: flex;
    gap: calc(var(--spacing) * 2);
  }
</style>