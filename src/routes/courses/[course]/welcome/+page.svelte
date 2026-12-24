<script lang="ts">
	import type { ComponentType, SvelteComponent } from 'svelte';
	import CourseNavigation from '#lib/components/CourseNavigation.svelte';
	import ExercisePath from '#lib/components/ExercisePath.svelte';
	import { courseComponents } from '#lib/content/course-components.js';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	let Welcome = $derived(
		courseComponents[data.course.id as keyof typeof courseComponents]
			.welcome as unknown as ComponentType<SvelteComponent>
	);
</script>

<svelte:head>
	<title>{data.course.title} — Welcome</title>
</svelte:head>

<div class="course-page-layout">
	<CourseNavigation
		activeCourse={data.course.id as 'html' | 'css' | 'advanced-concepts'}
		activeSection=""
	/>
	<main class="course-content">
		<ExercisePath>
			<Welcome />
		</ExercisePath>
	</main>
</div>
