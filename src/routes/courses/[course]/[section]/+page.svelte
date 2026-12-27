<script lang="ts">
	import { resolve } from '$app/paths';
	import { onMount, setContext, type ComponentType, type SvelteComponent } from 'svelte';
	import { createDebugMode } from '#lib/debug.svelte.js';
	import CourseNavigation from '#lib/components/CourseNavigation.svelte';
	import CourseCompletion from '#lib/components/CourseCompletion.svelte';
	import ExercisePath from '#lib/components/ExercisePath.svelte';
	import SectionReport from '#lib/components/SectionReport.svelte';
	import { courseComponents } from '#lib/content/course-components.js';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	setContext('exercise-bridge-section', () => ({
		courseId: data.course.id,
		sectionId: data.section.id
	}));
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

	$effect(() => {
		data.section.id;
		if (typeof window !== 'undefined' && !window.location.hash) {
			queueMicrotask(() => window.scrollTo({ top: 0, left: 0, behavior: 'auto' }));
		}
	});

	onMount(() => {
		if (!window.location.hash) {
			window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
			return;
		}
		requestAnimationFrame(() => {
			document.getElementById(window.location.hash.slice(1))?.scrollIntoView({
				behavior: 'smooth',
				block: 'start'
			});
		});
	});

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
			{#if data.section.id === 'course-completion'}
				<ExercisePath plain>
					<CourseCompletion
						courseId={data.course.id as 'html' | 'css' | 'advanced-concepts'}
					/>
				</ExercisePath>
			{:else}
				<ExercisePath
					navigation={sectionNavigation}
					navigationTitle={nextSection
						? nextSection.id === 'course-completion'
							? 'Continue to course completion'
							: 'Ready to continue?'
						: 'Course end'}
				>
					<Content />
					<SectionReport
						sectionId={data.section.id}
						courseId={data.course.id}
					/>
				</ExercisePath>
			{/if}
		{/key}
	</main>
</div>

{#snippet sectionNavigation()}
	{#if nextSection}
		<a
			class="mt-4 button-primary"
			href={`${resolve('/courses/[course]/[section]', {
				course: data.course.id,
				section: nextSection.id
			})}/${debug.query}`}
		>
			{nextSection.id === 'course-completion' ? 'Course completion →' : 'Next section →'}
		</a
		>
	{:else if data.course.id === 'html'}
			<p>Course completion options are available in the final section.</p>
		{:else}
			<p>Course completion options are available in the final section.</p>
	{/if}
{/snippet}
