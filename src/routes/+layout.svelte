<script lang="ts">
	import { onMount } from 'svelte';
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import { hydrateProgress } from '#lib/progress.js';
	import { applyBackgroundColor, getBackgroundColor } from '#lib/background-color.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	onMount(() => {
		hydrateProgress();

		const applyStoredBackground = () => {
			applyBackgroundColor(getBackgroundColor());
		};

		applyStoredBackground();
		const observer = new MutationObserver(applyStoredBackground);
		observer.observe(document.body, { childList: true, subtree: true });

		return () => observer.disconnect();
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
