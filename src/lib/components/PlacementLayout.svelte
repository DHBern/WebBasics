<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { SortTarget } from '#lib/content/types.js';
	import { renderHighlightedInline, renderMarkdown } from '#lib/content/markdown.js';
	import HtmlSyntaxDiagram from './HtmlSyntaxDiagram.svelte';
	import CssSyntaxDiagram from './CssSyntaxDiagram.svelte';
	import PlacementSurface from './PlacementSurface.svelte';

	let {
		questionId,
		targets,
		targetSlot,
		codeExamples
	}: {
		questionId: string;
		targets: SortTarget[];
		targetSlot: Snippet<[string]>;
		codeExamples?: Record<string, string>;
	} = $props();
</script>

{#if questionId === 'placement-names' && codeExamples}
	<div class="placement-code-grid mt-5" aria-label="Placement code examples">
		{#each ['external-target', 'internal-target', 'inline-target']
			.map((id) => targets.find((target) => target.id === id))
			.filter((target): target is SortTarget => Boolean(target)) as target (target.id)}
			<PlacementSurface class="placement-code-card">
				<div class="placement-code">
					{@html renderMarkdown(`\`\`\`html\n${codeExamples[target.id]}\n\`\`\``)}
				</div>
				<span class="dropzone-label">{target.label}</span>
				{@render targetSlot(target.id)}
			</PlacementSurface>
		{/each}
	</div>
{:else if questionId === 'paragraph-selector-matching'}
	<div class="selector-html-grid mt-5" aria-label="Paragraphs and selector dropzones">
		{#each targets as target (target.id)}
			<div class="selector-html-row">
				<div class="selector-html-code">
					{@html renderHighlightedInline(target.displayText ?? '')}
				</div>
				<div class="selector-html-dropzone">
					<span class="sr-only">{target.label}</span>
					{@render targetSlot(target.id)}
				</div>
			</div>
		{/each}
	</div>
{:else if questionId === 'image-sizing-strategies' && codeExamples}
	<div class="selector-html-grid mt-5" aria-label="Image sizing examples and dropzones">
		{#each targets as target (target.id)}
			<div class="selector-html-row">
				<div class="selector-html-code">
					{@html renderMarkdown(codeExamples[target.id] ?? '')}
				</div>
				<div class="selector-html-dropzone">
					<span class="sr-only">{target.label}</span>
					{@render targetSlot(target.id)}
				</div>
			</div>
		{/each}
	</div>
{:else if questionId === 'url-parts' || questionId === 'url-query-params'}
	<div class="url-exercise mt-5">
		<div class="url-string" aria-label="URL template">
			{#each targets as target (target.id)}
				{#if target.prefix}<span class="url-literal">{target.prefix}</span>{/if}
				<div class="url-drop-slot">
					<span class="sr-only">{target.label}</span>
					{@render targetSlot(target.id)}
				</div>
				{#if target.suffix}<span class="url-literal">{target.suffix}</span>{/if}
			{/each}
		</div>
	</div>
{:else if questionId === 'html-parts'}
	<HtmlSyntaxDiagram {targetSlot} />
{:else if questionId === 'basic-syntax'}
	<CssSyntaxDiagram {targetSlot} />
{:else if questionId === 'body-element-tree'}
	<div class="webpage-diagram mt-5">
		<div class="webpage-invisible">
			<strong>Invisible to the user</strong>
			{@render targetSlot('invisible-target')}
		</div>
		<div class="webpage-body-frame">
			{@render targetSlot('body-target')}
			<div class="webpage-header">
				{@render targetSlot('header-target')}
				<div class="webpage-nav">
					<div class="webpage-role-label">Site navigation</div>
					{@render targetSlot('nav-target')}
				</div>
			</div>
			<div class="webpage-main">
				{@render targetSlot('main-target')}
				<div class="webpage-columns">
					<div class="webpage-article">
						{@render targetSlot('article-target')}
						<div class="webpage-section">
							{@render targetSlot('section-target')}
						</div>
					</div>
					<div class="webpage-aside">
						<div class="webpage-role-label">Related links</div>
						{@render targetSlot('aside-target')}
					</div>
				</div>
			</div>
			<div class="webpage-footer">
				{@render targetSlot('footer-target')}
			</div>
		</div>
	</div>
{:else if questionId === 'text-spacing'}
	<div class="text-property-grid mt-5 grid grid-cols-2 gap-3 max-[640px]:grid-cols-1" aria-label="Text property targets">
		{#each targets as target (target.id)}
			<PlacementSurface class="text-property-card">
				<div class="text-property-row">
					<div
						class={`text-reference text-reference-${target.id}`}
						aria-label={target.label}
					>
						{target.displayText ?? target.label}
					</div>
					{@render targetSlot(target.id)}
				</div>
			</PlacementSurface>
		{/each}
	</div>
{:else if questionId === 'cascading-origin' || questionId === 'selector-specificity'}
	<div class="vertical-placement-grid mt-5" aria-label="Priority levels">
		{#each targets as target (target.id)}
			<PlacementSurface class="dropzone-card">
				<span class="dropzone-label">{target.label}</span>
				{@render targetSlot(target.id)}
			</PlacementSurface>
		{/each}
	</div>
{:else}
	<div class="dropzone-grid mt-5" aria-label="Dropzones">
		{#each targets.filter((target) => target.id !== 'document') as target (target.id)}
			<PlacementSurface class="dropzone-card">
				<span class="dropzone-label">{target.label}</span>
				{@render targetSlot(target.id)}
			</PlacementSurface>
		{/each}
	</div>
{/if}

<style>
	.dropzone-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
		gap: 0.75rem;
	}

	.text-reference {
		flex: 1 1 12rem;
		min-width: 12rem;
		min-height: 3.5rem;
		background: white;
		padding: 0.65rem;
		color: #334155;
		overflow: hidden;
		white-space: normal;
	}

	.text-property-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem;
		margin-top: 0.5rem;
	}

	.text-property-row :global(.sort-target) {
		flex: 1 1 8rem;
		min-width: 8rem;
	}

	.text-reference-character-size { font-size: 3rem; }
	.text-reference-font-choice { font-family: Georgia, 'Times New Roman', serif; }
	.text-reference-character-weight { font-weight: 900; }
	.text-reference-character-style { font-style: italic; }
	.text-reference-line-distance { line-height: 2.8; white-space: pre-line; }
	.text-reference-character-distance { letter-spacing: 0.5em; }
	.text-reference-word-distance { word-spacing: 2.5rem; white-space: nowrap; }
	.text-reference-horizontal-alignment { text-align: right; }
	.text-reference-text-lines { text-decoration: underline; text-decoration-thickness: 0.2em; }
	.text-reference-capitalization { text-transform: uppercase; letter-spacing: 0.08em; }
	.text-reference-first-line-indent { text-indent: 1.25rem; white-space: pre-line; }
	.text-reference-reading-direction { direction: rtl; unicode-bidi: bidi-override; text-align: left; }
	.text-reference-vertical-orientation { writing-mode: vertical-rl; text-orientation: sideways; height: 6rem; }
	.text-reference-shadow { text-shadow: 0.35rem 0.35rem 0 #fdba74; }
	.text-reference-overflow-marker { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

	.placement-code-grid,
	.vertical-placement-grid,
	.selector-html-grid {
		display: grid;
	}

	.placement-code-grid {
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.75rem;
		align-items: start;
	}

	.placement-code :global(pre) {
		min-height: 18rem;
		margin: 0;
		font-size: 0.78rem;
		overflow-x: auto;
	}

	.vertical-placement-grid {
		grid-template-columns: 1fr;
		gap: 0.75rem;
	}

	.vertical-placement-grid :global(.dropzone-card) {
		min-height: 5.25rem;
	}

	.selector-html-grid { gap: 0.75rem; }

	.selector-html-row {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(14rem, 1fr);
		align-items: center;
		gap: 0.75rem;
	}

	.selector-html-code {
		min-width: 0;
		overflow-wrap: anywhere;
	}

	.selector-html-code :global(pre) {
		overflow-x: auto;
		margin: 0.75rem 0 0;
		border-radius: 0.75rem;
		background: #0f172a;
		padding: 1rem;
		color: #f8fafc;
		font-size: 0.78rem;
	}

	.selector-html-code :global(pre:first-child) { margin-top: 0; }
	.selector-html-code :global(pre code) { background: transparent; color: inherit; }
	.selector-html-dropzone { min-width: 0; }
	.selector-html-dropzone :global(.sort-target),
	.selector-html-dropzone :global(.drop-placeholder) { min-height: 3.25rem; }

	.webpage-diagram {
		border: 1px solid #e2e8f0;
		border-radius: 1rem;
		background: white;
		padding: clamp(0.75rem, 2.5vw, 1.5rem);
	}

	.webpage-invisible {
		margin-bottom: 0.85rem;
		border: 1px dashed #94a3b8;
		border-radius: 0.75rem;
		padding: 0.75rem;
		color: #475569;
		font-size: 0.8rem;
	}

	.webpage-invisible :global(.sort-target) { margin-top: 0.5rem; background: #f8fafc; }
	.webpage-role-label { margin-bottom: 0.35rem; color: #64748b; font-size: 0.72rem; font-weight: 650; }
	.webpage-body-frame { border: 1px solid #e2e8f0; border-radius: 0.9rem; padding: clamp(0.6rem, 2vw, 1rem); }
	.webpage-header,
	.webpage-footer { border: 1px solid #efb9a5; border-radius: 0.8rem; background: #f6ded4; padding: 0.75rem; }
	.webpage-nav { margin: 0.5rem 0 0 1rem; border: 1px solid #edcdbf; border-radius: 0.65rem; background: #fff8f4; padding: 0.5rem; }
	.webpage-main { margin: 0.75rem 0; border: 1px dashed #eab9a5; border-radius: 0.8rem; padding: 0.75rem; }
	.webpage-columns { display: grid; grid-template-columns: minmax(0, 2fr) minmax(9rem, 1fr); gap: 0.75rem; margin-top: 0.5rem; }
	.webpage-article,
	.webpage-aside { min-height: 10rem; border: 1px solid #e2e8f0; border-radius: 0.7rem; background: #fffaf7; padding: 0.6rem; }
	.webpage-section { margin-top: 0.5rem; border: 1px dashed #cbd5e1; border-radius: 0.6rem; padding: 0.5rem; }
	.webpage-heading,
	.webpage-paragraph { margin-top: 0.4rem; }
	.webpage-footer { min-height: 4rem; }

	@media (max-width: 900px) {
		.placement-code-grid { grid-template-columns: 1fr; }
		.placement-code :global(pre) { min-height: 0; }
	}

	@media (max-width: 640px) {
		.selector-html-row,
		.webpage-columns { grid-template-columns: 1fr; }
		.webpage-aside { min-height: 5rem; }
	}
</style>
