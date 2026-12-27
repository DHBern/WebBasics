<script lang="ts">
	import type { Snippet } from 'svelte';

	let { class: className, children }: { class: string; children: Snippet } = $props();
</script>

<div
	class={[
		className,
		'min-w-0 rounded-[0.75rem] border border-surface-border bg-surface-muted p-[0.65rem]'
	]}
>
	{@render children()}
</div>
