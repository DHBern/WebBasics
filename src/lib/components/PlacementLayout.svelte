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
	<div class="text-property-grid mt-5" aria-label="Text property targets">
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
