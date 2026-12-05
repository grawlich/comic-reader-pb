<script>
  // Melt utils
  import { Select } from "melt/builders";

  // Props
  let {
    children,
    value
  } = $props();

  // Melt builder
  const select = new Select();
</script>

<div {...select.getOption(value)} class="option">
  {@render children?.()}
</div>

<style>
  .option {
    padding: calc(var(--spacing) * 1) calc(var(--spacing) * 2);
  }
  .option:hover {
    background: var(--color-surface-900);
  }
</style>