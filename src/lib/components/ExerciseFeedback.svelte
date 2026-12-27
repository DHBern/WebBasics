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

<style>
	.exercise-feedback {
		position: relative;
		width: 100%;
		margin: 2.75rem 0 1.5rem;
		border: 1px solid #a5f3fc;
		border-radius: 0.9rem;
		background: #ecfeff;
		padding: clamp(0.9rem, 2.5vw, 1.25rem);
		box-shadow: 0 2px 6px rgb(8 145 178 / 8%);
		animation: feedback-enter 320ms cubic-bezier(0.22, 1, 0.36, 1) both;
		transform-origin: var(--feedback-origin-x, 50%) var(--feedback-origin-y, 0%);
	}

	.feedback-content {
		color: #164e63;
	}

	.feedback-content :global(p) {
		margin: 0.75rem 0;
	}

	.feedback-content :global(ul),
	.feedback-content :global(ol) {
		margin: 0.75rem 0;
		padding-left: 1.5rem;
	}

	.feedback-content :global(ul) {
		list-style: disc;
	}

	.feedback-content :global(a) {
		color: #9a3412;
		text-decoration: underline;
	}

	.feedback-bonus {
		border: 1px solid #fcd34d;
		border-left: 4px solid #f59e0b;
		border-radius: 0.65rem;
		background: #fffbeb;
		padding: 0.9rem;
		color: #78350f;
	}

	.feedback-bonus :global(p) {
		margin: 0.5rem 0;
	}

	.feedback-bonus :global(a) {
		color: #9a3412;
		text-decoration: underline;
	}

	@keyframes feedback-enter {
		from {
			opacity: 0;
			transform: scale(0.96);
		}
		to {
			opacity: 1;
			transform: scale(1);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.exercise-feedback {
			animation: none;
		}
	}
</style>
