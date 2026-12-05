<script>
  // SvelteKit utils
  import { enhance } from "$app/forms";

  // Components
  import FormTranslation from "../I18n/FormTranslation.svelte";

  // Props
  let {
    handler = () => {},
    element = $bindable(),
    action,
    method,
    class: className,
    translations,
    activeLanguage = $bindable(),
    children,
    controls,
    ...restProps
  } = $props();
</script>

<!-- Form element -->
<form
  class="form__form"
  use:enhance={handler}
  bind:this={element}
  {action}
  {method}
  {...restProps}
>
  <!-- Form header -->
  {#if translations}
  <div class="form__header">
    <!-- Translations -->
    <FormTranslation bind:value={activeLanguage} />
  </div>
  {/if}

  <!-- Form main contents -->
  <div class="form__main {className}">
    {@render children?.()}
  </div>

  <!-- Form footer -->
  {#if controls}
  <div class="form__footer">
    {@render controls?.()}
  </div>
  {/if}
</form>

<style>
  .form__form {
    position: relative;
    width: 100%;
    height: 100%;
    display: grid;
    grid-template-rows: min-content auto min-content;
    overflow-y: auto;
  }

  .form__header,
  .form__footer {
    background: inherit;
    padding: calc(var(--spacing) * 2);
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-block-width: 1px;
  }
  
  .form__main {
    width: 100%;
    max-width: var(--container-3xl);
    padding: calc(var(--spacing) * 4);
    display: flex;
    flex-direction: column;
    gap: calc(var(--spacing) * 4);
  }
</style>