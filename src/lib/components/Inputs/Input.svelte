<script lang="ts">
  // Components
  import Button from "./Button.svelte";

  // Types
  type InputProps = {
    type?: string,
    label?: string,
    className?: string,
    tooltip?: string,
    show?: boolean,
    value?: any,
    name?: string,
    id?: string,
  }

  // Props
  let {
    type = "text",
    label,
    labelAfter,
    labelBefore,
    class: className,
    tooltip,
    show = $bindable(false),
    value = $bindable(),
    name,
    id,
    ...restProps
  } = $props();

  // Layout directions
  const dir = [
    "ltr",
    "rtl",
    "ttb",
    "btt"
  ];
</script>

<!-- Container -->
<div class="input__container">
  <!-- Label -->
  {#if label}
    <label for={id ?? name} class="input__label" title={tooltip}>
      <span class="input__label__before">
        {labelBefore}
      </span>
      {label}
      <span class="input__label__after">
        {labelAfter}
      </span>
    </label>
  {/if}

  <!-- Input -->
  {#if type === "checkbox"}
    <input type="checkbox" id={id ?? name} {name} bind:checked={value} class="input__input {className}" {...restProps}>
  {:else if type === "password"}
    <div class="input__input-group">
      <input type={show ? "text" : "password"} id={id ?? name} {name} bind:value class="input__input {className}" {...restProps}>
      <!-- Toggle button -->
      <Button onclick={()=>{show = !show}}>
        {show ? "Hide" : "Show"}
      </Button>
    </div>
  {:else if type === "textarea"}
    <textarea {type} id={id ?? name} {name} bind:value class="input__input {className}" {...restProps}></textarea>
  {:else}
    <input {type} id={id ?? name} {name} bind:value class="input__input {className}" {...restProps}>
  {/if}
</div>

<style>
  .input__container {
    max-width: var(--container-xs);
    display: flex;
    flex-direction: column;
    gap: calc(var(--spacing) * 1);
  }

  .input__label {
    font-size: var(--text-sm);
  }
  .input__label__after {
    color: var(--color-surface-500);
    font-size: var(--text-xs);
  }

  .input__input {
    width: 100%;
  }
  :global(.input__container:has([data-visible="false"])) {
    display: none;
  }

  .input__input-group {
    display: inline-flex;
    align-items: center;
  }
</style>

<!-- Element references -->
<!--
  <input type="checkbox">
  <input type="radio">
  <input type="color">
  <input type="date">
  <input type="datetime-local">
  <input type="email">
  <input type="file">
  <input type="hidden">
  <input type="image">
  <input type="month">
  <input type="number">
  <input type="password">
  <input type="range">
  <input type="reset">
  <input type="search">
  <input type="submit">
  <input type="tel">
  <input type="text">
  <input type="time">
  <input type="url">
  <input type="week">
-->