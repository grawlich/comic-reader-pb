<script>
	// Props
	let {
		heading,
		subtitle,
		children,
		color = "surface",
		...restProps
	} = $props();
</script>

<!-- Section heading group -->
<hgroup class="section--wrapper">
	<!-- Heading -->
	<h2 class="section--heading {restProps?.class}" style="color: light-dark(var(--color-{color}-950), var(--color-{color}-50));" {...restProps}>
		{heading}
		{@render children?.()}
	</h2>

	<!-- Optional subtitle -->
	{#if subtitle}
		<p class="section--subtitle" style="color: var(--color-{color}-500);">{subtitle}</p>
	{/if}
</hgroup>

<!-- Local styles -->
<style>
	.section--heading {
		text-align: center;
		line-height: var(--leading-tight);
		display: inline-flex;
		align-items: center;
		gap: calc(var(--spacing) * 2);

		@media (width >= 48rem) {
			text-align: left;
		}
	}
</style>