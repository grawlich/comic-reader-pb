<script lang="ts">
  // SvelteKit utils
  import { refreshAll } from '$app/navigation';

  // Utils
  import { currentLocale } from '#lib/stores/i18n.svelte.ts'
  import { stringifyTranslations } from '#lib/utils/pb.js'

  // Components
  import Logout from '#lib/components/Auth/Logout.svelte'
  import Form from '#lib/components/Forms/Form.svelte';
  import Input from '#lib/components/Inputs/Input.svelte'
  import Button from '#lib/components/Inputs/Button.svelte'
  import InputTranslation from '#lib/components/I18n/InputTranslation.svelte';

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

<!-- Temp form genres -->
<Form action="?/create" method="POST" handler={handleSubmit} translations bind:activeLanguage>
  <!-- Title -->
  <InputTranslation type="text" name="title" {activeLanguage} label="Title" bind:value={title} />
  
  <!-- Title (abbreviated) -->
  <InputTranslation type="text" name="title-abbr" {activeLanguage} label="Title Short" bind:value={title_abbr} />

  <!-- Slug --> 
  <Input type="text" name="slug" label="Slug" bind:value={slug} />

  <!-- Short (brief) description -->
  <InputTranslation type="text" name="brief" {activeLanguage} label="Brief" bind:value={brief} />
  
  <!-- Description (Full) -->
  <InputTranslation type="textarea" name="description" {activeLanguage} label="Description" bind:value={description} />

  {#snippet controls()}
    <!-- Submit -->
    <Button type="submit">Submit</Button>
  {/snippet}
</Form>