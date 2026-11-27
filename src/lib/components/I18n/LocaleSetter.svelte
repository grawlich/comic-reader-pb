<script lang="ts">
	// SvelteKit utils
	import { page } from "$app/state";
	import { goto } from "$app/navigation";

	// Utils
	import { currentLocale, defaultLocale, getAppLocaleCodes, getAppTranslation, setDefaultLocale, setLocale, setMessages } from "#lib/stores/i18n.svelte.ts"
	import { getAllLanguagesNative } from "#lib/utils/i18n.ts"

	// Props
	let {
		data
	} = $props()

	// Destructured server data
	let {
		locales,
		settings
	} = $derived(data)

	// Page params
	let langParam = $derived(page?.url?.searchParams?.get("lang"))

	// Get locale codes
	const localeCodes: Array<string> = $derived(getAppLocaleCodes(locales))

	// Sync default locale
	$effect(()=>{
		if (langParam && langParam != currentLocale.current) {
			setLocale(langParam)
			goto(page?.url?.pathname, {replace: true})
		}
		if (defaultLocale.current != settings?.app_locale?.code) {
			setDefaultLocale(settings?.app_locale?.code)
			setLocale(settings?.app_locale?.code)
		}
	})
</script>

<!-- Inputs -->
<div class="locale--container">
	<!-- Select label -->
	<label
		for="locale"
		title={getAppTranslation("app_language")}
		class="locale--label"
	>
		<i class="ph-bold ph-globe"></i>
	</label>

	<!-- Select input -->
	<select
		id="locale"
		placeholder={getAppTranslation("app_language")}
		bind:value={currentLocale.current}
		onchange={()=>{setLocale(currentLocale.current)}}
		class="input locale--input"
	>
		<!-- Select options -->
		{#each getAllLanguagesNative(localeCodes) as locale}
			<option value={locale?.code}>
				{locale?.name}
			</option>
		{/each}
	</select>
</div>

<style>
	.locale--container {
		display: flex;
		align-items: center;
		gap: calc(var(--spacing) * 1);
	}

	.locale--input {
		padding: calc(var(--spacing) * 0.5) calc(var(--spacing) * 2);
		font-size: var(--text-sm);
		line-height: var(--leading-tight);
	}
</style>