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
	let coursePath: HTMLDivElement;
	let courseLines = $state<string[]>([]);

	onMount(() => {
		backgroundColor = getBackgroundColor();
		saveBackgroundColor(backgroundColor);

		const updateCourseLines = () => {
			if (!coursePath) return;
			const origin = coursePath.getBoundingClientRect();
			const cards = Array.from(coursePath.querySelectorAll<HTMLElement>('.course-card'));
			const picker = coursePath.querySelector<HTMLElement>('.course-color-node');
			if (!cards.length) {
				courseLines = [];
				return;
			}

			const first = cards[0].getBoundingClientRect();
			const pickerBounds = picker?.getBoundingClientRect();
			const wide = origin.width >= 800;
			const incomingX =
				(pickerBounds?.left ?? first.left) +
				(pickerBounds?.width ?? first.width) / 2 -
				origin.left;
			const incomingY = (pickerBounds?.top ?? first.top) - origin.top;
			const incoming = `M ${incomingX} ${incomingY - 40} C ${incomingX} ${incomingY - 12}, ${incomingX} ${incomingY - 32}, ${incomingX} ${incomingY}`;
			const nodes = [picker, ...cards].filter(
				(node): node is HTMLElement => node instanceof HTMLElement
			);
			const connected = nodes.slice(0, -1).map((node, index) => {
				const source = node.getBoundingClientRect();
				const target = nodes[index + 1].getBoundingClientRect();
				if (wide) {
					if (index === 1) {
						const x1 = source.right - origin.left;
						const y1 = source.top + source.height / 2 - origin.top;
						const x2 = target.left + target.width / 2 - origin.left;
						const y2 = target.top - origin.top;
						const middle = (x1 + x2) / 2;
						return `M ${x1} ${y1} C ${middle} ${y1}, ${x2} ${y1}, ${x2} ${y2}`;
					}
					if (index === 2) {
						const x1 = source.left + source.width / 2 - origin.left;
						const y1 = source.bottom - origin.top;
						const x2 = target.right - origin.left;
						const y2 = target.top + target.height / 2 - origin.top;
						const middle = (y1 + y2) / 2;
						return `M ${x1} ${y1} C ${x1} ${middle}, ${x2} ${middle}, ${x2} ${y2}`;
					}
				}
				const x1 = source.left + source.width / 2 - origin.left;
				const y1 = source.bottom - origin.top;
				const x2 = target.left + target.width / 2 - origin.left;
				const y2 = target.top - origin.top;
				const middle = (y1 + y2) / 2;
				return `M ${x1} ${y1} C ${x1} ${middle}, ${x2} ${middle}, ${x2} ${y2}`;
			});
			courseLines = [incoming, ...connected];
		};

		const observer = new ResizeObserver(updateCourseLines);
		observer.observe(coursePath);
		requestAnimationFrame(updateCourseLines);

		return () => observer.disconnect();
	});

	function updateBackgroundColor() {
		saveBackgroundColor(backgroundColor);
	}
</script>

<svelte:head>
	<title>Web Basics I — Repetitorium</title>
	<meta name="description" content="Interactive HTML, CSS, and web concepts review." />
</svelte:head>

<main class="min-h-screen text-slate-900">
	<header class="border-b border-slate-200 bg-white">
		<div class="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
			<a href={resolve('/')} class="text-lg font-bold tracking-tight">Web Basics I</a>
			<a
				class="text-sm font-medium text-slate-600 underline underline-offset-4 hover:text-slate-950"
				href={resolve('dashboard/')}
			>
				Instructor analysis
			</a>
		</div>
	</header>
	<section class="mx-auto max-w-5xl px-6 py-16 sm:py-24">
		<p class="text-sm font-semibold tracking-widest text-orange-700 uppercase">
			Master Digital Humanities | Uni Bern
		</p>
		<h1 class="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">Web Basics I</h1>
		<p class="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
			This course provides interactive exercises for learning basic HTML, CSS, and web concepts.
		</p>
		<div bind:this={coursePath} class="course-trail mt-20">
			<svg class="course-trail-lines" width="100%" height="100%" aria-hidden="true">
				{#each courseLines as line, index}
					<path d={line} fill="none" stroke-width="2" class:course-trail-line-active={index === 0} />
				{/each}
			</svg>
			<div class="course-color-node inline-flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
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
