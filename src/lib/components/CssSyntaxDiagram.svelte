<script lang="ts">
	import type { Snippet } from 'svelte';

	let { targetSlot }: { targetSlot: Snippet<[string]> } = $props();
</script>

<div class="css-syntax-example mt-5" aria-label="CSS syntax example">
	<div class="css-syntax-line">
		<div class="css-syntax-slot css-syntax-slot-selector">
			{@render targetSlot('card-selector-slot')}
		</div>
		<span class="css-syntax-literal css-syntax-brace"> {'{'}</span>
	</div>
	<div class="css-syntax-line css-syntax-indent">
		<div class="css-syntax-slot css-syntax-slot-declaration">
			{@render targetSlot('text-color-slot')}
		</div>
	</div>
	<div class="css-syntax-line css-syntax-indent">
		<div class="css-syntax-slot css-syntax-slot-declaration">
			{@render targetSlot('card-padding-slot')}
		</div>
	</div>
	<div class="css-syntax-line">
		<span class="css-syntax-literal css-syntax-brace">{'}'}</span>
	</div>
	<div class="css-syntax-line">
		<div class="css-syntax-slot css-syntax-slot-selector">
			{@render targetSlot('title-selector-slot')}
		</div>
		<span class="css-syntax-literal css-syntax-brace"> {'{'}</span>
	</div>
	<div class="css-syntax-line css-syntax-indent">
		<div class="css-syntax-slot css-syntax-slot-declaration">
			{@render targetSlot('title-size-slot')}
		</div>
	</div>
	<div class="css-syntax-line">
		<span class="css-syntax-literal css-syntax-brace">{'}'}</span>
	</div>
	<div class="css-syntax-line">
		<div class="css-syntax-slot css-syntax-slot-selector">
			{@render targetSlot('featured-selector-slot')}
		</div>
		<span class="css-syntax-literal css-syntax-brace"> {'{'}</span>
	</div>
	<div class="css-syntax-line css-syntax-indent">
		<div class="css-syntax-slot css-syntax-slot-declaration">
			{@render targetSlot('featured-background-slot')}
		</div>
	</div>
	<div class="css-syntax-line">
		<span class="css-syntax-literal css-syntax-brace">{'}'}</span>
	</div>
</div>

<style>
	.css-syntax-example {
		overflow-x: auto;
		border-radius: 0.85rem;
		background: #0f172a;
		padding: 1rem;
		color: #f8fafc;
		font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
		font-size: 1rem;
		line-height: 1.5;
	}

	.css-syntax-line {
		display: flex;
		min-height: 1.5rem;
		align-items: center;
		white-space: nowrap;
	}

	.css-syntax-indent {
		padding-left: 2rem;
	}
	.css-syntax-literal {
		flex: none;
		color: #f8fafc;
	}
	.css-syntax-brace {
		color: #ccc;
	}
	.css-syntax-slot {
		display: inline-flex;
		flex: none;
		align-items: center;
		justify-content: center;
		min-height: 1.5rem;
	}
	.css-syntax-slot-declaration,
	.css-syntax-slot-selector {
		min-width: max-content;
	}

	.css-syntax-slot :global(.drop-placeholder code) {
		display: inline-block;
		background: transparent;
		color: inherit;
		font-size: 1rem;
		white-space: nowrap;
	}

	.css-syntax-slot :global(.sort-target) {
		display: grid;
		width: max-content;
		min-width: 0;
		margin: 0;
		padding: 0;
	}

	.css-syntax-slot :global(.exercise-dnd-zone) {
		grid-area: 1 / 1;
		align-items: center;
		justify-content: center;
		min-height: 1.5rem;
		min-width: 100%;
		border: 1px dashed #64748b;
		border-radius: 0.35rem;
		background: transparent;
		z-index: 1;
	}

	.css-syntax-slot :global(.drop-placeholder) {
		grid-area: 1 / 1;
		position: static;
		inset: auto;
		width: max-content;
		min-width: 0;
		min-height: 1.5rem;
		margin: 0;
		padding: 0;
		border: 1px dashed transparent;
		background: transparent;
		color: #f8fafc;
		font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
		font-size: 1rem;
		text-align: center;
		white-space: nowrap;
		z-index: 2;
	}
</style>
