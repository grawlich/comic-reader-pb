<script>
  // Props
  let {
    data,
    children,
    layout = "default"
  } = $props()
</script>

<!-- App footer -->
<footer class="app--footer" data-layout={layout}>
  <!-- Renders nested elements -->
  {@render children?.()}
</footer>

<style>
  .app--footer {
    width: 100%;
    grid-area: footer;
    padding: calc(var(--spacing) * 2);
    font-size: var(--text-sm);
    font-weight: var(--font-weight-light);
  }

  [data-layout] {
    border-top-width: 1px;
  }
</style>