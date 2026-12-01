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

{#if href}
  <a {href} {...restProps} class="button {className}">
    {@render children?.()}
  </a>
{:else}
  <button {type} {...restProps} class="button {className}">
    {@render children?.()}
  </button>
{/if}


<style>
  :global(.button) {
    width: fit-content;
    border-width: 1px;
    padding: calc(var(--spacing) * 2) calc(var(--spacing) * 3);
    line-height: 1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: calc(var(--spacing) * 2);
  }
</style>