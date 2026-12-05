<script lang="ts">
	// Utils
	import { getRecordTranslation, setAppLocales, setAppTranslations } from '#lib/stores/i18n.svelte.js'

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

	// Destructured server data
	let {
		locales,
		app_messages,
		settings
	} = $derived(data)

	// Set app locales globally
	// svelte-ignore state_referenced_locally
	setAppLocales(locales)

	// Set app translations globally
	// svelte-ignore state_referenced_locally
	setAppTranslations(app_messages)
</script>

<!-- Added to HTML <head> -->
<svelte:head>
	<link rel="icon" href={favicon} />
	<title>{getRecordTranslation(settings, "app_name")}</title>
</svelte:head>

<!-- Renders page elements -->
{@render children()}
