<script>
  // Components
  import Button from "./Button.svelte";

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
    <input {type} id={id ?? name} {name} bind:checked={value} class="input--input {className}" {...restProps}>
  {:else if type === "password"}
    <div class="input--input-group">
      <input type={show ? type : "text"} bind:value class="input--input {className}" {...restProps}>
      <!-- Toggle button -->
      <Button onclick={()=>{show = !show}}>
        {show ? "Hide" : "Show"}
      </Button>
    </div>
  {:else}
    <input {type} bind:value class="input--input {className}" {...restProps}>
  {/if}
</div>

<style>
  .input--input-group {
    display: flex;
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