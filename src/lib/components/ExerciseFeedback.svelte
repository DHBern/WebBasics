<script lang="ts">
	import { onMount } from 'svelte';
	import type { Snippet } from 'svelte';
	import { renderMarkdown } from '#lib/content/markdown.js';
	import ExerciseCard from './ExerciseCard.svelte';
	import ExerciseReport from './ExerciseReport.svelte';

	let {
		feedback,
		id,
		bonusId,
		children,
		width,
		marginLeft,
		demo = false,
		noReporting = false
	}: {
		feedback?: string | string[];
		id: string;
		bonusId?: string;
		children?: Snippet;
		width?: string;
		marginLeft?: string;
		demo?: boolean;
		noReporting?: boolean;
	} = $props();

	onMount(() => {
		window.dispatchEvent(new CustomEvent('exercise-path-update'));
		window.setTimeout(
			() => window.dispatchEvent(new CustomEvent('exercise-path-update')),
			340
		);
	});
</script>

<aside
	class="exercise-feedback"
	aria-labelledby={`${id}-feedback-title`}
	style:width={width}
	style:margin-left={marginLeft}
>
	<h4
		id={`${id}-feedback-title`}
		class="mb-2 text-sm font-bold uppercase tracking-wide text-cyan-950"
	>
		{feedback ? 'Feedback' : 'Bonus'}
	</h4>
	{#if feedback}
		<div class="feedback-content prose max-w-none">
			{#each Array.isArray(feedback) ? feedback : [feedback] as block}
				{@html renderMarkdown(block)}
			{/each}
		</div>
	{/if}
	{#if children}{@render children()}{/if}
	{#if bonusId}
		<div class="feedback-bonus mt-4">
			{#if feedback}<h5 class="font-bold">Bonus</h5>{/if}
			<ExerciseCard question={bonusId} />
		</div>
	{/if}
	{#if !noReporting}
		<ExerciseReport
			questionId={id}
			targetTitle={feedback ? 'Feedback' : 'Bonus'}
			{demo}
		/>
	{/if}
</aside>
