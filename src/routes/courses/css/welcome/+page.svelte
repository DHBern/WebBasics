<script lang="ts">
	import CourseNavigation from '#lib/components/CourseNavigation.svelte';
	import Welcome from '#lib/content/part-2-css/welcome.svx';
</script>

<svelte:head>
	<title>CSS Questions — Welcome</title>
</svelte:head>

<div class="course-page-layout">
	<CourseNavigation activeCourse="css" />
	<main class="course-content">
		<div class="prose max-w-none">
			<Welcome />
		</div>
	</main>
</div>
