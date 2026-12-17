<script lang="ts">
	import CourseNavigation from '#lib/components/CourseNavigation.svelte';
	import { courseComponents } from '#lib/content/course-components.js';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	let Welcome = $derived(courseComponents[data.course.id as keyof typeof courseComponents].welcome);
</script>

<svelte:head>
	<title>{data.course.title} — Welcome</title>
</svelte:head>

<div class="course-page-layout">
	<CourseNavigation activeCourse={data.course.id as 'html' | 'css'} activeSection="" />
	<main class="course-content">
		<div class="prose max-w-none">
			<Welcome />
		</div>
	</main>
</div>
