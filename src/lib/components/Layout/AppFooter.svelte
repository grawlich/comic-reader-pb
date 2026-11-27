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
  }
</style>