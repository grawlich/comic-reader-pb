<script>
  // Props
  let {
    children,
    class: className,
    href,
    type = "button",
    ...restProps
  } = $props();
</script>

<!-- Link -->
{#if href}
  <a {href} {...restProps} class="button {className}">
    {@render children?.()}
  </a>

<!-- Button -->
{:else}
  <button {type} {...restProps} class="button {className}">
    {@render children?.()}
  </button>
{/if}

<style>
  :global(:where(.button)) {
    width: fit-content;
    border-width: 1px;
    padding: calc(var(--spacing) * 1) calc(var(--spacing) * 3);
    line-height: var(--leading-tight);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: calc(var(--spacing) * 2);
  }
</style>