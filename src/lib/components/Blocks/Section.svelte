<script>
	// Components
	import SectionHeading from "./SectionHeading.svelte";

	// Props
	let {
		heading,
		subtitle,
		children,
		class: className,
		width,
		wrapperWidth,
		wrapperClasses,
		color,
		...restProps
	} = $props();
</script>

<!-- Native HTML section -->
<section
	class="section--container {className}"
	style="{width ? `max-width: ${width};` : ''} {restProps?.style}"
	{...restProps}
>
	<!-- Inner wrapper -->
	<div
		class="section--wrapper {wrapperClasses}"
		style={wrapperWidth ? `max-width: ${wrapperWidth};` : ''}
	>
		<!-- Optional title -->
		{#if heading || subtitle}
			<SectionHeading {heading} {subtitle} {color} />
		{/if}		

		<!-- Render any provided elements -->
		{@render children?.()}
	</div>
</section>

<style>
	:where(.section--container) {
		width: 100%;
		margin: 0 auto;
		padding: calc(var(--spacing) * 4);
		display: flex;
		flex-direction: column;
		gap: calc(var(--spacing) * 4);

		&:not(:has(*)) {
			display: none;
		}
	}

	:where(.section--wrapper) {
		width: 100%;
		max-width: 100%;
		margin: 0 auto;
		display: flex;
		flex-direction: column;
		align-items: start;
		gap: calc(var(--spacing) * 4);
	}
</style>