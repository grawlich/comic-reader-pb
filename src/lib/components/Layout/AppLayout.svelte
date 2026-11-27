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
    layout = "sidebar"
  } = $props();
</script>

<!-- App wrapper -->
<div class="app--container" data-layout={layout}>
  <!-- App header -->
  <AppHeader {data}>
    <!-- Provides translations -->
    <LocaleSetter {data} />
  </AppHeader>

  <!-- App main -->
  <AppMain {data}>
    <!-- Renders nested elements -->
    {@render children?.()}
  </AppMain>

  <!-- App footer -->
  <AppFooter {data}>
    Hewwo
  </AppFooter>
</div>

<style>
  .app--container {
    width: 100%;
    max-width: 1540px;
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