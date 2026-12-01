<script lang="ts">
	// Components
	import AppLayout from '#lib/components/Layout/AppLayout.svelte'

	// Props
	let {
		children,
		data
	} = $props()
</script>

<!-- Base app layout -->
<AppLayout {data} layout="sidebar">
	<!-- Renders page elements -->
	{@render children()}
</AppLayout>
