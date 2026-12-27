<script lang="ts">
	import type { HTMLAnchorAttributes } from 'svelte/elements';
	import { buttonStyles, type ButtonVariant } from './button-styles.js';

	let {
		variant = 'primary',
		class: className,
		children,
		...attributes
	}: HTMLAnchorAttributes & { variant?: ButtonVariant } = $props();
</script>

<a {...attributes} class={[buttonStyles(variant), className]}>
	{@render children?.()}
</a>
