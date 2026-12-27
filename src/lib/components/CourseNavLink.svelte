<script lang="ts">
	import type { Snippet } from 'svelte';

	let { href, active, children }: { href: string; active: boolean; children: Snippet } = $props();
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -- Callers pass resolved URLs. -->
<a
	{href}
	class={[
		'section-link flex items-center justify-between gap-2 rounded-[0.65rem] px-[0.7rem] py-[0.65rem] [font-size:0.82rem] leading-[1.35] text-ink-muted no-underline [&:hover]:bg-[#f1f5f9]',
		{
			'section-link-active': active,
			'bg-[#fff7ed]': active,
			'text-[#9a3412]': active,
			'font-[650]': active
		}
	]}
	aria-current={active ? 'page' : undefined}
>
	{@render children()}
</a>
<!-- eslint-enable svelte/no-navigation-without-resolve -->
