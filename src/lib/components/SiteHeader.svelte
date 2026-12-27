<script lang="ts">
	import { resolve } from '$app/paths';

	let {
		href,
		label,
		wide = false
	}: { href: '/' | 'dashboard/'; label: string; wide?: boolean } = $props();
</script>

<header class="border-b border-slate-200 bg-white">
	<div
		class={[
			'mx-auto flex items-center justify-between px-6 py-5',
			wide ? 'max-w-7xl' : 'max-w-5xl'
		]}
	>
		<a href={resolve('/')} class="text-lg font-bold tracking-tight">Web Basics I</a>
		<a
			class="text-sm font-medium text-slate-600 underline underline-offset-4 hover:text-slate-950"
			href={resolve(href)}
		>
			{label}
		</a>
	</div>
</header>
