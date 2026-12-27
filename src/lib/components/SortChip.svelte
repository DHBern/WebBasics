<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		tag = 'span',
		disabled = false,
		selected = false,
		correct = false,
		incorrect = false,
		pressed,
		onclick,
		children
	}: {
		tag?: 'button' | 'span' | 'div';
		disabled?: boolean;
		selected?: boolean;
		correct?: boolean;
		incorrect?: boolean;
		pressed?: boolean;
		onclick?: (event: MouseEvent) => void;
		children: Snippet;
	} = $props();
</script>

<svelte:element
	this={tag}
	type={tag === 'button' ? 'button' : undefined}
	{disabled}
	aria-pressed={pressed}
	role={onclick && tag !== 'button' ? 'button' : undefined}
	{onclick}
	class={[
		'sort-chip inline-flex items-center gap-[0.35rem] rounded-[0.6rem] border border-[#cbd5e1] bg-white px-[0.65rem] py-[0.45rem] text-left [font-size:0.875rem] text-[#334155]',
		selected && 'outline-2 outline outline-offset-2 outline-orange-600',
		correct && '!border-green-300 !bg-green-50 !text-green-900',
		incorrect && '!border-rose-300 !bg-rose-50 !text-rose-900',
		tag === 'button' && !disabled && 'cursor-grab',
		disabled && 'cursor-default'
	]}
	class:cursor-grab={tag === 'button' && !disabled}
	class:cursor-default={disabled}
>
	{@render children()}
</svelte:element>

<style>
	.sort-chip :global(code) {
		border-radius: 0.25rem;
		background: #e8eef6;
		color: #b45309;
		padding: 0.12em 0.3em;
		font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
	}

	.sort-chip :global(code .token.tag),
	.sort-chip :global(code .token.selector),
	.sort-chip :global(.drop-placeholder code .token.tag),
	.sort-chip :global(.drop-placeholder code .token.selector) { color: #be123c; }
	.sort-chip :global(code .token.attr-name),
	.sort-chip :global(code .token.property),
	.sort-chip :global(.drop-placeholder code .token.attr-name),
	.sort-chip :global(.drop-placeholder code .token.property) { color: #7c3aed; }
	.sort-chip :global(code .token.attr-value),
	.sort-chip :global(code .token.string),
	.sort-chip :global(.drop-placeholder code .token.attr-value),
	.sort-chip :global(.drop-placeholder code .token.string) { color: #047857; }
	.sort-chip :global(code .token.punctuation),
	.sort-chip :global(code .token.operator),
	.sort-chip :global(.drop-placeholder code .token.punctuation),
	.sort-chip :global(.drop-placeholder code .token.operator) { color: #475569; }
</style>
