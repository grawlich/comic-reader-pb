<script lang="ts">
	// Utils
	import { getRecordTranslation, setMessages } from '#lib/stores/i18n.svelte.js';

	// Assets
	import favicon from '#lib/assets/favicon.svg'

	// Global styles
	import '../app.css'

	// Icons
	import '@phosphor-icons/web/bold'

	// Props
	let {
		children,
		data
	} = $props()

	let {
		app_messages,
		settings
	} = $derived(data)

	// Set app messages globally
	// svelte-ignore state_referenced_locally
	setMessages(app_messages)
</script>

<!-- Added to HTML <head> -->
<svelte:head>
	<link rel="icon" href={favicon} />
	<title>{getRecordTranslation(settings, "app_name")}</title>
</svelte:head>

<!-- Renders page elements -->
{@render children()}
