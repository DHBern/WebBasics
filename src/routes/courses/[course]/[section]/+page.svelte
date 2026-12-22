<script lang="ts">
	import { resolve } from '$app/paths';
	import type { ComponentType, SvelteComponent } from 'svelte';
	import { createDebugMode } from '#lib/debug.svelte.js';
	import CourseNavigation from '#lib/components/CourseNavigation.svelte';
	import ExercisePath from '#lib/components/ExercisePath.svelte';
	import SectionReport from '#lib/components/SectionReport.svelte';
	import { courseComponents } from '#lib/content/course-components.js';
	import { downloadSubmission } from '#lib/content/submission.js';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	let downloadError = $state('');
	let downloading = $state(false);
	const debug = createDebugMode();
	let sectionComponents = $derived(
		courseComponents[data.course.id as keyof typeof courseComponents].sections
	);
	let Content = $derived(
		(sectionComponents as unknown as Record<string, ComponentType<SvelteComponent>>)[
			data.section.id
		]
	);
	let currentIndex = $derived(
		data.course.sections.findIndex((section) => section.id === data.section.id)
	);
	let nextSection = $derived(data.course.sections[currentIndex + 1]);
	let previousSection = $derived(data.course.sections[currentIndex - 1]);

	async function exportResults() {
		if (data.course.id !== 'html') return;
		downloading = true;
		downloadError = '';
		try {
			await downloadSubmission(data.course.id);
		} catch (error) {
			downloadError =
				error instanceof Error ? error.message : 'The submission could not be exported.';
		} finally {
			downloading = false;
		}
	}
</script>

<svelte:head>
	<title>{data.section.title} — {data.course.title}</title>
</svelte:head>

<div class="course-page-layout">
	<CourseNavigation
		activeCourse={data.course.id as 'html' | 'css' | 'advanced-concepts'}
		activeSection={data.section.id}
	/>
	<main class="course-content">
		{#key data.section.id}
			<ExercisePath
				navigation={sectionNavigation}
				navigationTitle={nextSection ? 'Next section' : 'Course end'}
			>
				<Content />
				<SectionReport sectionId={data.section.id} courseId={data.course.id} />
			</ExercisePath>
		{/key}
		{#if previousSection}
			<div class="mt-10 border-t border-slate-200 pt-6">
				<a
					class="button-secondary"
					href={`${resolve('/courses/[course]/[section]', {
						course: data.course.id,
						section: previousSection.id
					})}/${debug.query}`}>← Previous section</a
				>
			</div>
		{/if}
	</main>
</div>

{#snippet sectionNavigation()}
	{#if nextSection}
		<p>Continue when you are ready.</p>
		<a
			class="button-primary"
			href={`${resolve('/courses/[course]/[section]', {
				course: data.course.id,
				section: nextSection.id
			})}/${debug.query}`}>Next section →</a
		>
	{:else if data.course.id === 'html'}
		<p>You've completed all exercises. Download your answers JSON and upload them on Ilias.</p>
		<button class="button-primary" onclick={exportResults}
			>Download answers JSON</button
		>
		{:else}
		<p class="text-[#c2410c] font-bold">To finish the course, you must first solve all exercises.</p>
		<p>Once you have completed them, return here to download the JSON with your answers.</p>
	{/if}
{/snippet}
