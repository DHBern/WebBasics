<script lang="ts">
	import { resolve } from '$app/paths';
	import type { Course } from '#lib/content/types.js';
	import ButtonLink from './ButtonLink.svelte';

	let { course, solved, total }: { course: Course; solved: number; total: number } = $props();
</script>

<article
	class="course-card relative z-[1] m-0 flex min-h-[8rem] flex-col rounded-[1rem] border border-card-border bg-white p-[clamp(1rem,2.5vw,1.5rem)] shadow-[0_2px_6px_rgb(15_23_42_/_4%)]"
>
	{#if total}
		<p class="text-sm font-semibold text-orange-700">{solved}/{total} exercises solved</p>
	{/if}
	<h2 class="mt-3 text-xl font-bold">{course.title}</h2>
	<p class="course-card-description mt-3 text-sm leading-relaxed text-slate-600">
		{course.description}
	</p>
	{#if course.id === 'html' || course.id === 'css' || course.id === 'advanced-concepts'}
		<ButtonLink
			class="mt-6"
			href={`${resolve('/courses/[course]/welcome', { course: course.id })}/`}
			>Open course</ButtonLink
		>
	{:else}
		<span class="mt-6 inline-block text-sm font-medium text-slate-500">Not available yet</span>
	{/if}
</article>
