<script>
  // Env
  import { NODE_ENV } from '$app/env/public';

  // Props
  let {
    data
  } = $props();
</script>

<!-- Do not display this in production -->
{#if data && NODE_ENV != "production"}
  <pre class="data-preview--text">{JSON.stringify(data, null, 2)}</pre>
{/if}