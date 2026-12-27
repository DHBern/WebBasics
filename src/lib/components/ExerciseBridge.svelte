<script lang="ts">
	import { getContext, onMount, type Snippet } from 'svelte';
	import type { ContentBlock } from '#lib/content/types.js';
	import { exerciseBridgeId } from '#lib/content/bridge-id.js';
	import ContentBlockRenderer from './ContentBlockRenderer.svelte';
	import ExerciseReport from './ExerciseReport.svelte';

	let {
		children,
		title,
		size = 'small',
		blocks,
		id,
		showInToc = true,
		demo = false,
		compact = false,
		noReporting = false
	}: {
		children?: Snippet;
		title: string;
		size?: 'small' | 'wide';
		blocks?: ContentBlock[];
		id?: string;
		showInToc?: boolean;
		demo?: boolean;
		compact?: boolean;
		noReporting?: boolean;
	} = $props();
	let alignment = $state(0.5);
	const getSectionContext = getContext<
		(() => { courseId: string; sectionId: string } | undefined) | undefined
	>('exercise-bridge-section');
	let sectionContext = $derived(getSectionContext?.());
	let bridgeScope = $derived(
		sectionContext ? `${sectionContext.courseId}-${sectionContext.sectionId}` : undefined
	);
	let bridgeId = $derived(exerciseBridgeId(bridgeScope, title, id));

	onMount(() => {
		alignment = Math.random();
	});
</script>

<div
	class="exercise-bridge"
	id={bridgeId}
	data-show-in-toc={showInToc ? 'true' : 'false'}
	data-toc-title={title}
	style:--alignment={alignment}
>
	<div
		class="bridge-box"
		class:bridge-box-wide={size === 'wide'}
		class:bridge-box-compact={compact}
	>
		{#if blocks?.length}<ContentBlockRenderer {blocks} />{/if}
		{#if children}{@render children()}{/if}
		{#if !noReporting}
			<ExerciseReport
				questionId={bridgeId}
				targetTitle={title}
				sectionId={sectionContext?.sectionId}
				{demo}
			/>
		{/if}
	</div>
</div>

<style>
	.exercise-bridge {
		scroll-margin-top: 2rem;
	}

	.bridge-box {
		position: relative;
		display: flex;
		flex-direction: column;
		justify-content: center;
		--bridge-width: max(33.333%, min(16rem, 100%));
		width: var(--bridge-width);
		margin-left: calc((100% - var(--bridge-width)) * var(--alignment));
		border: 1px solid #dbe3ec;
		border-radius: 1rem;
		background: white;
		padding: 1.25rem;
	}

	.bridge-box-wide {
		--bridge-width: max(70%, min(16rem, 100%));
	}

	.bridge-box-compact {
		width: fit-content;
		max-width: 100%;
		margin-inline: auto;
		text-align: center;
		padding: 0.85rem 1rem;
	}

	.bridge-box > :global(:first-child) {
		margin-top: 0;
	}

	.bridge-box > :global(:last-child) {
		margin-bottom: 0;
	}

	.bridge-box :global(h2) {
		margin: 0;
		font-size: 1.25rem;
		line-height: 1.25;
	}

	.bridge-box :global(h1),
	.bridge-box :global(h2) {
		margin-bottom: 0;
	}


	.bridge-box :global(a.button-primary) {
		display: inline-block;
		color: white;
		text-decoration: none;
	}
</style>
