<script lang="ts">
	import { renderMarkdown } from '#lib/content/markdown.js';
	import type { ContentBlock } from '#lib/content/types.js';
	import PaddingMarginStrategies from './PaddingMarginStrategies.svelte';
	import MultipleStylesGrid from './MultipleStylesGrid.svelte';

	let { blocks }: { blocks: ContentBlock[] } = $props();
</script>

{#each blocks as block, index (index)}
	{#if block.type === 'markdown'}
		{#each Array.isArray(block.text) ? block.text : [block.text] as markdown}
			{@html renderMarkdown(markdown)}
		{/each}
	{:else if block.component === 'padding-margin-strategies'}
		<PaddingMarginStrategies />
	{:else if block.component === 'multiple-styles-grid'}
		<MultipleStylesGrid />
	{/if}
{/each}
