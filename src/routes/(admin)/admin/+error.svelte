<script>
  // SvelteKit utils
  import { page } from "$app/state"

  // Utils
  import { getAppTranslation } from "#lib/stores/i18n.svelte.ts";
</script>

<div class="">
  <h1>{page?.status} - {getAppTranslation(page?.status + "_error")}</h1>
</div>