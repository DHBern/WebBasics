<script lang="ts">
	import { createDebugMode } from '#lib/debug.svelte.js';
	import Button from './Button.svelte';

	let { fill, disabled = false }: { fill: () => void; disabled?: boolean } = $props();
	const debug = createDebugMode();
</script>

{#if debug.enabled}
	<Button variant="secondary" type="button" onclick={fill} {disabled}
		>Debug: fill randomly</Button
	>
{/if}
