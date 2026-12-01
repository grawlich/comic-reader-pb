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
<div class="input--container">
  <!-- Label -->
  {#if label}
    <label for={id ?? name} class="input--label" title={tooltip}>
      {label}
    </label>
  {/if}

  <!-- Input -->
  {#if type === "checkbox"}
    <input type="checkbox" id={id ?? name} {name} bind:checked={value} class="input--input {className}" {...restProps}>
  {:else if type === "password"}
    <div class="input--input-group">
      <input type={show ? "text" : "password"} id={id ?? name} {name} bind:value class="input--input {className}" {...restProps}>
      <!-- Toggle button -->
      <Button onclick={()=>{show = !show}}>
        {show ? "Hide" : "Show"}
      </Button>
    </div>
  {:else if type === "textarea"}
    <textarea {type} id={id ?? name} {name} bind:value class="input--input {className}" {...restProps}></textarea>
  {:else}
    <input {type} id={id ?? name} {name} bind:value class="input--input {className}" {...restProps}>
  {/if}
</div>

<style>
  .input--container {
    max-width: var(--container-xs);
    display: flex;
    flex-direction: column;
    gap: calc(var(--spacing) * 1);
  }

  .input--input {
    width: 100%;
  }
  :global(.input--container:has([data-visible="false"])) {
    display: none;
  }

  .input--input-group {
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