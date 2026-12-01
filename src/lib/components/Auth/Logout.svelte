<script>
  // SvelteKit utils
  import { enhance } from "$app/forms";

  // Components
  import Button from "../Inputs/Button.svelte";
</script>

<!-- Logout form -->
<form action="/admin?/logout" method="POST" use:enhance>
  <!-- Submit button -->
  <Button type="submit">Log Out</Button>
</form>