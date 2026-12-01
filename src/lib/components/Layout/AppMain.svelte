<script>
  // Props
  let {
    data,
    children,
    layout = "default"
  } = $props()
</script>

<!-- App main contents -->
<main class="app--main" data-layout={layout} id="main-contents">
  <!-- Renders nested elements -->
  {@render children?.()}
</main>

<style>
  .app--main {
    width: 100%;
    height: 100%;
    grid-area: main;
    overflow: hidden;
  }
</style>