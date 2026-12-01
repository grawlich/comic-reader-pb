<script>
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
<p
	class="badge {className}"
	style="
		background: light-dark(var(--color-{color}-700), var(--color-{color}-300));
    color: light-dark(var(--color-{color}-50), var(--color-{color}-950));
	"
	{title}
	{...restProps}
>
	{label}
	{@render children?.()}
</p>
{/if}

<style>
	:global(.badge) {
    background: light-dark(var(--color-neutral-700), var(--color-neutral-300));
    color: light-dark(var(--color-neutral-50), var(--color-neutral-950));
    width: fit-content;
    max-width: 16rem;
    padding: 0 calc(var(--spacing) * 1);
    font-size: var(--text-xs);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: calc(var(--spacing) * 1);
  }
</style>