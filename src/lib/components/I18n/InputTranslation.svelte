<script>
  // Utils
  import { currentLocale, getAppLocales } from "#lib/stores/i18n.svelte.ts";
  import { getLanguage } from "#lib/utils/i18n.ts";

  // Components
  import Input from "../Inputs/Input.svelte";

  // Props
  let {
    type,
    label,
    class: className,
    tooltip,
    show = $bindable(false),
    value = $bindable(),
    name,
    id,
    activeLanguage,
    ...restProps
  } = $props();
</script>

<!-- Input -->
{#each getAppLocales() as item}
  <Input
    {type}
    name="{name}-{item}"
    data-visible={activeLanguage === item}
    {label}
    labelAfter="({getLanguage(item, currentLocale?.current)?.name})"
    bind:value={value[item]}
    {...restProps}
  />
{/each}