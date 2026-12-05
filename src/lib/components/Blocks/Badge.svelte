<script>
    import Button from "../Inputs/Button.svelte";

	// Props
	let {
		label,
		title,
		children,
		class: className,
		color,
		...restProps
	} = $props();
</script>

<!-- Badge -->
{#if label || children}
<Button
	class="badge {className}"
	style="
		background: light-dark(var(--color-{color}-300), var(--color-{color}-700));
    color: light-dark(var(--color-{color}-950), var(--color-{color}-50));
		border-color: light-dark(var(--color-{color}-200), var(--color-{color}-800));
	"
	{title}
	{...restProps}
>
	<!-- Label -->
	{label}

	<!-- Renders nested elements -->
	{@render children?.()}
</Button>
{/if}

<style>
	:global {
		.badge {
			background: light-dark(var(--color-surface-300), var(--color-surface-700));
			color: light-dark(var(--color-surface-950), var(--color-surface-50));
			border-color: light-dark(var(--color-surface-300), var(--color-surface-700));
			width: fit-content;
			max-width: 16rem;
			padding: 0 calc(var(--spacing) * 1);
			font-size: 0.675rem;
			display: flex;
			align-items: center;
			justify-content: center;
			gap: calc(var(--spacing) * 1);
		}
	}
</style>