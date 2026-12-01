<script lang="ts">
  // SvelteKit utils
  import { enhance, type ActionResult } from '$app/forms'
  import { refreshAll } from '$app/navigation';

  // Utils
  import { currentLocale } from '#lib/stores/i18n.svelte.ts'
  import { getLanguage } from '#lib/utils/i18n.ts'
  import { stringifyTranslations } from '#lib/utils/pb.js'

  // Components
  import Logout from '#lib/components/Auth/Logout.svelte'
  import Input from '#lib/components/Inputs/Input.svelte'
  import Button from '#lib/components/Inputs/Button.svelte'

  // Props
  let {
    data
  } = $props()

  // Form state
  let activeLanguage = $state(currentLocale?.current)

  // Form values
  let title: Record<string, string> = $state({})
  let title_abbr: Record<string, string> = $state({})
  let slug: string | null | undefined = $state()
  let brief: Record<string, string> = $state({})
  let description: Record<string, string> = $state({})

  // Submit handler
  function handleSubmit(event) {
    event.formData.append("title", stringifyTranslations(title))
    event.formData.append("title_abbr", stringifyTranslations(title_abbr))
    event.formData.append("brief", stringifyTranslations(brief))
    event.formData.append("description", stringifyTranslations(description))

    async (event) => {
      if (event.result.data?.success) refreshAll()
    }
  }
</script>

<!-- Logout button -->
<Logout />

<!-- Active translation -->
<label>
  <!-- Label -->
  <span>Translation</span>

  <!-- Select -->
  <select bind:value={activeLanguage}>
    <!-- Options -->
    {#each data?.locales as item}
      <option value={item}>{getLanguage(item, currentLocale?.current)?.name}</option>
    {/each}
  </select>
</label>

<!-- Temp form genres -->
<form action="?/create" method="POST" use:enhance={handleSubmit}>
  {#each data?.locales as item}
    <!-- Title -->
    <Input type="text" name="title-{item}" data-visible={activeLanguage === item} label="Title ({getLanguage(item, currentLocale?.current)?.name})" bind:value={title[item]} />
    
    <!-- Title (abbreviated) -->
    <Input type="text" name="title-abbr-{item}" data-visible={activeLanguage === item} label="Title Short ({getLanguage(item, currentLocale?.current)?.name})" bind:value={title_abbr[item]} />
  {/each}

  <!-- Slug -->
  <Input type="text" name="slug" label="Slug" bind:value={slug} />

  {#each data?.locales as item}
    <!-- Short (brief) description -->
    <Input type="text" name="brief-{item}" data-visible={activeLanguage === item} label="Brief ({getLanguage(item, currentLocale?.current)?.name})" bind:value={brief[item]} />
    
    <!-- Description (Full) -->
    <Input type="textarea" name="description-{item}" data-visible={activeLanguage === item} label="Description ({getLanguage(item, currentLocale?.current)?.name})" bind:value={description[item]} />
  {/each}

  <!-- Submit -->
  <Button type="submit">Submit</Button>
</form>