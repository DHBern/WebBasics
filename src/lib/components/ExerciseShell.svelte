<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		id,
		submitted = false,
		wide = false,
		dragAndDrop = false,
		children
	}: {
		id: string;
		submitted?: boolean;
		wide?: boolean;
		dragAndDrop?: boolean;
		children: Snippet;
	} = $props();
</script>

<section
	{id}
	class="exercise-card relative mt-6 rounded-[1rem] border border-card-border bg-white p-[clamp(1rem,3vw,1.5rem)] shadow-[0_2px_6px_rgb(15_23_42_/_4%)]"
	class:exercise-card-wide={wide}
	class:drag-and-drop-card={dragAndDrop}
	class:exercise-submitted={submitted}
	data-question-id={id}
	aria-labelledby={`${id}-prompt`}
>
	{@render children()}
</section>
