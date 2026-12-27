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
	class={[
		'exercise-card relative mt-6 rounded-[1rem] border border-card-border bg-white p-[clamp(1rem,3vw,1.5rem)] shadow-[0_2px_6px_rgb(15_23_42_/_4%)]',
		{
			'exercise-card-wide': wide,
			'drag-and-drop-card': dragAndDrop,
			'exercise-submitted': submitted,
			'min-[801px]:w-[max(100%,min(74rem,calc(100vw-18rem-clamp(1.25rem,4vw,4rem)-1.25rem)))]':
				wide || dragAndDrop
		}
	]}
	data-question-id={id}
	aria-labelledby={`${id}-prompt`}
>
	{@render children()}
</section>

<style>
	.exercise-card {
		scroll-margin-top: 2rem;
	}

	.exercise-card.exercise-submitted::after {
		content: '\2713' / 'Submitted';
		position: absolute;
		top: -1.75rem;
		left: -1rem;
		color: black;
		font-size: 4rem;
		font-weight: 700;
		line-height: 1;
		pointer-events: none;
	}
</style>
