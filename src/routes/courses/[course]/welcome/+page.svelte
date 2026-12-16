<script lang="ts">
	import CourseNavigation from '#lib/components/CourseNavigation.svelte';
	import HtmlWelcome from '#lib/content/html/welcome.svx';
	import CssWelcome from '#lib/content/part-2-css/welcome.svx';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>{data.course.title} — Welcome</title>
</svelte:head>

<div class="course-page-layout">
	<CourseNavigation activeCourse={data.course.id as 'html' | 'css'} activeSection="" />
	<main class="course-content">
		<div class="prose max-w-none">
			{#if data.course.id === 'css'}
				<CssWelcome />
			{:else}
				<HtmlWelcome />
			{/if}
		</div>
	</main>
</div>
