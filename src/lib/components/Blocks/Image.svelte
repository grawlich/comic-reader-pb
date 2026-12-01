<script>
  // Props
  let {
    aspect = "1",
    class: className,
    imageClasses,
    ...restProps
  } = $props()
</script>

<!-- Image container -->
<div class="image--container {className}" style="--aspect: {aspect};">
  <!-- Image element -->
  <img
    class="image--image {imageClasses}"
    {...restProps}
  >
</div>

<style>
  :where(.image--container) {
    --aspect: 1;

    width: auto;
    aspect-ratio: var(--aspect);
    overflow: hidden;
  }

  :where(.image--image) {
    display: block;
    min-width: 100%;
    min-height: 100%;
    object-fit: cover;
  }
</style>