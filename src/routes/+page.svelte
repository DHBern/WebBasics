<script lang="ts">
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import { courses } from '#lib/content/course.js';
	import { bonusQuestionIds } from '#lib/content/course-flow.js';
	import { progress } from '#lib/progress.js';
	import { answerStorageKey } from '#lib/storage-keys.js';
	import {
		defaultBackgroundColor,
		getBackgroundColor,
		saveBackgroundColor
	} from '#lib/background-color.js';

	let backgroundColor = $state(defaultBackgroundColor);

	onMount(() => {
		backgroundColor = getBackgroundColor();
		saveBackgroundColor(backgroundColor);
	});

	function updateBackgroundColor() {
		saveBackgroundColor(backgroundColor);
	}
</script>

<svelte:head>
	<title>WebBasics — Repetitorium</title>
	<meta name="description" content="Interactive HTML, CSS, and web concepts review." />
</svelte:head>

<main class="min-h-screen text-slate-900">
	<header class="border-b border-slate-200 bg-white">
		<div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
			<a href={resolve('/')} class="text-lg font-bold tracking-tight">WebBasics</a>
			<a
				class="text-sm font-medium text-slate-600 underline underline-offset-4 hover:text-slate-950"
				href={resolve('dashboard/')}
			>
				Instructor analysis
			</a>
		</div>
	</header>
	<section class="mx-auto max-w-7xl px-6 py-16 sm:py-24">
		<p class="text-sm font-semibold tracking-widest text-orange-700 uppercase">
			Digital Humanities Master | Uni Bern | WebBasics
		</p>
		<h1 class="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">WebBasics</h1>
		<p class="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
			Review concepts in short sections. Your answers are saved in this browser and can be exported
			when a course is complete.
		</p>
		<div class="mt-8 inline-flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
			<label class="text-sm font-semibold text-slate-700" for="landing-background-color">
				Page background
			</label>
			<input
				id="landing-background-color"
				class="h-10 w-14 cursor-pointer rounded-md border border-slate-300 bg-white p-1"
				type="color"
				bind:value={backgroundColor}
				onchange={updateBackgroundColor}
			/>
			<output class="font-mono text-sm text-slate-600" for="landing-background-color">
				{backgroundColor}
			</output>
		</div>
		<div class="mt-12 grid gap-5 md:grid-cols-3">
			{#each courses as course (course.id)}
				{@const courseQuestions = course.sections
					.flatMap((section) => section.questions)
					.filter((question) => !bonusQuestionIds.has(question.id))}
				{@const solvedCount = courseQuestions.filter(
					(question) => $progress.answers[answerStorageKey(course.id, question.id)]
				).length}
				<article class="course-card">
					{#if courseQuestions.length}
						<p class="text-sm font-semibold text-orange-700">
							{solvedCount}/{courseQuestions.length} exercises solved
						</p>
					{/if}
					<h2 class="mt-3 text-xl font-bold">{course.title}</h2>
					<p class="mt-3 text-sm leading-relaxed text-slate-600">{course.description}</p>
					{#if course.id === 'html'}
						<a
							class="button-primary mt-6 inline-flex"
							href={`${resolve('/courses/[course]/welcome', { course: course.id })}/`}
							>Open course</a
						>
					{:else if course.id === 'css'}
						<a
							class="button-primary mt-6 inline-flex"
							href={`${resolve('/courses/[course]/welcome', { course: course.id })}/`}
							>Open course</a
						>
					{:else if course.id === 'advanced-concepts'}
						<a
							class="button-primary mt-6 inline-flex"
							href={`${resolve('/courses/[course]/welcome', { course: course.id })}/`}
							>Open course</a
						>
					{:else}
						<span class="mt-6 inline-block text-sm font-medium text-slate-500"
							>Not available yet</span
						>
					{/if}
				</article>
			{/each}
		</div>
	</section>
</main>
