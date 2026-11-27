<script>
  // SvelteKit utils
  import { page } from "$app/state"

  // Utils
  import { getAppTranslation } from "#lib/stores/i18n.svelte.ts";
</script>

<div class="">
  <h1>{page?.status} - {getAppTranslation("404_error")}</h1>
</div>