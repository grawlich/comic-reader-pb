<script>
  // Melt utils
  import { Select } from "melt/builders";

  // Props
  let {
    children,
    placeholder
  } = $props();

  // Melt builder
  const select = new Select();
</script>

<button {...select.trigger}>
  {select.value ?? placeholder}
</button>

<div {...select.content} class="select--options">
  {@render children?.()}
</div>

<style>
  .select--options {
    border-width: 1px;
  }
</style>