<script>
  // Utils
  import { currentLocale, getAppLocales } from "#lib/stores/i18n.svelte.ts";
  import { getLanguage } from "#lib/utils/i18n.ts";

  // Props
  let {
    value = $bindable()
  } = $props()
</script>

<!-- Label -->
<label class="form-translation__label">
  <!-- Label text -->
  <span>Translation</span>

  <!-- Select -->
  <select bind:value class="form-translation__select">
    <!-- Options -->
    {#each getAppLocales() as item}
      <option value={item}>{getLanguage(item, currentLocale?.current)?.name}</option>
    {/each}
  </select>
</label>

<style>
  .form-translation__label,
  .form-translation__select {
    font-size: var(--text-sm);
  }

  .form-translation__label {
    display: flex;
    align-items: center;
    gap: calc(var(--spacing) * 2);
  }

  .form-translation__select {
    padding: 0 calc(var(--spacing) * 2);
  }
</style>