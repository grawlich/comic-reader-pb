<script>
  // Components
  import AppHeader from "./AppHeader.svelte";
  import AppMain from "./AppMain.svelte";
  import AppFooter from "./AppFooter.svelte";
  import LocaleSetter from "../I18n/LocaleSetter.svelte";

  // Props
  let {
    data,
    children,
    layout = "default"
  } = $props();
</script>

<!-- App wrapper -->
<div class="app--container" data-layout={layout}>
  <!-- App header -->
  <AppHeader {data} {layout}>
    <!-- Provides translations -->
    <LocaleSetter {data} />
  </AppHeader>

  <!-- App main -->
  <AppMain {data} {layout}>
    <!-- Renders nested elements -->
    {@render children?.()}
  </AppMain>

  <!-- App footer -->
  <AppFooter {data} {layout}>
    Hewwo
  </AppFooter>
</div>

<style>
  .app--container {
    background: light-dark(var(--color-neutral-50), var(--color-neutral-950));
    width: 100%;
    max-width: 1280px;
    height: 100%;
    margin-inline: auto;
    display: grid;
  }

  [data-layout="default"] {
    grid-template-areas:
      "header"
      "main"
      "footer"
    ;
    grid-template-rows: min-content 1fr min-content;
  }
  [data-layout="sidebar"] {
    grid-template-areas:
      "header main"
      "footer footer"
    ;
    grid-template-columns: max-content 1fr;
    grid-template-rows: 1fr min-content;
  }
</style>