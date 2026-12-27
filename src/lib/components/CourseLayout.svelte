<script lang="ts">
	import type { Snippet } from 'svelte';
	import CourseNavigation from './CourseNavigation.svelte';

	let {
		course,
		section,
		children
	}: {
		course: 'html' | 'css' | 'advanced-concepts';
		section: string;
		children: Snippet;
	} = $props();
</script>

<div class="course-page-layout grid min-h-screen grid-cols-[18rem_minmax(0,1fr)] bg-surface-muted">
	<CourseNavigation activeCourse={course} activeSection={section} />
	<main class="course-content min-w-0 w-[min(100%,68rem)] px-[clamp(1.25rem,4vw,4rem)] pt-8 pb-16">
		{@render children()}
	</main>
</div>

<style>
	:global(.course-page-layout-collapsed) { grid-template-columns: 0 minmax(0, 1fr); }

	@media (max-width: 800px) {
		.course-page-layout { grid-template-columns: 1fr; }
		.course-content { margin: 0 auto; }
	}
</style>
