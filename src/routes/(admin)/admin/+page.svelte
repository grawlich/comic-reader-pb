<script lang="ts">
  // SvelteKit utils
  import { enhance } from "$app/forms";

  // Components
  import Input from "#lib/components/Inputs/Input.svelte";
  import Button from "#lib/components/Inputs/Button.svelte";

  // Authentication handler
  function handleAuthentication() {
    async ({ result }) => {

    }
  }

  // Component state
  let show = $state(false);
</script>

<h4 class="">Login</h4>

<form class="login--form" method="POST" action="?/login" use:enhance>
  <Input type="text" name="email" label="Email" />
  <Input type="password" name="password" label="Password" bind:show />
  <Button type="submit">Submit</Button>
</form>

<style>
  .login--form {
    display: flex;
    flex-direction: column;
    gap: calc(var(--spacing) * 1);
  }
</style>