<script lang="ts">
	// Utils
	import { getRecordTranslation, setMessages } from '#lib/stores/i18n.svelte.js';

	// Assets
	import favicon from '#lib/assets/favicon.svg'

	// Global styles
	import '../app.css'

	// Icons
	import '@phosphor-icons/web/bold'

	// Components
	import AppLayout from '#lib/components/Layout/AppLayout.svelte'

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

<!-- Base app layout -->
<AppLayout {data}>
	<!-- Renders page elements -->
	{@render children()}
</AppLayout>
