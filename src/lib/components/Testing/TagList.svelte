<script>
  // Utils
  import { getRecordTranslation } from "#lib/stores/i18n.svelte.ts";

  // Components
  import Badge from "../Blocks/Badge.svelte";

  // Props
  let {
    tags,
    label,
    title,
    color
  } = $props();
</script>

<!-- Tag list container -->
{#if tags && tags?.length > 0}
  <div class="tag-list--container">
    {#each tags as item}
      <Badge color={item?.color || color || "surface"} label={getRecordTranslation(item, label || "title")} title={getRecordTranslation(item, title || "title")} />
    {/each}
  </div>
{/if}

<style>
  .tag-list--container {
    width: 100%;
    overflow-x: auto;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: calc(var(--spacing) * 1);
  }
</style>