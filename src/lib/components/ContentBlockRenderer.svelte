<script lang="ts">
	import { renderMarkdown } from '#lib/content/markdown.js';
	import type { ContentBlock } from '#lib/content/types.js';
	import PaddingMarginStrategies from './PaddingMarginStrategies.svelte';

	let { blocks }: { blocks: ContentBlock[] } = $props();
</script>

{#each blocks as block, index (index)}
	{#if block.type === 'markdown'}
		{@html renderMarkdown(block.text)}
	{:else if block.component === 'padding-margin-strategies'}
		<PaddingMarginStrategies />
	{/if}
{/each}
