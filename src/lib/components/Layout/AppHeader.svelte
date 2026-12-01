<script>
  // Props
  let {
    data,
    children,
    layout = "default"
  } = $props()
</script>

<!-- App header -->
<header class="app--header" data-layout={layout}>
  <!-- Renders nested elements -->
  {@render children?.()}
</header>

<style>
  .app--header {
    width: 100%;
    grid-area: header;
    padding: calc(var(--spacing) * 2);
  }

  [data-layout="default"] {
    border-bottom-width: 1px;
  }
  [data-layout="sidebar"] {
    min-width: var(--container-3xs);
    border-right-width: 1px;
  }
</style>