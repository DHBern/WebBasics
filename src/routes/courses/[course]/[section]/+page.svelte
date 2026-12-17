<script lang="ts">
	import { resolve } from '$app/paths';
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
	let Content = $derived(sectionComponents[data.section.id as keyof typeof sectionComponents]);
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
		activeCourse={data.course.id as 'html' | 'css'}
		activeSection={data.section.id}
	/>
	<main class="course-content">
		<div class="mb-8">
			<a
				class="text-sm font-medium text-slate-600 underline underline-offset-4 hover:text-slate-950"
				href={`${resolve('/courses/[course]/welcome', { course: data.course.id })}/`}
			>
				← Course introduction
			</a>
		</div>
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
		<a
			class="button-primary"
			href={`${resolve('/courses/[course]/[section]', {
				course: data.course.id,
				section: nextSection.id
			})}/${debug.query}`}>Next section →</a
		>
	{:else if data.course.id === 'html'}
		<button class="button-primary" onclick={exportResults}
			>Download completed answers (.json)</button
		>
	{:else}
		<a
			class="button-primary"
			href={`${resolve('/courses/[course]/welcome', { course: data.course.id })}/`}
			>Back to course introduction</a
		>
	{/if}
{/snippet}
