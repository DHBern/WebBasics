<script lang="ts">
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { buttonStyles, type ButtonVariant } from './button-styles.js';

	let {
		variant = 'primary',
		class: className,
		children,
		...attributes
	}: HTMLButtonAttributes & { variant?: ButtonVariant } = $props();
</script>

<button {...attributes} class={[buttonStyles(variant), className]}>
	{@render children?.()}
</button>
