<script lang="ts">
	import { onMount } from 'svelte';
	import { courses } from '#lib/content/course.js';
	import { bonusQuestionIds } from '#lib/content/course-flow.js';
	import { progress } from '#lib/progress.js';
	import { answerStorageKey } from '#lib/storage-keys.js';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import CourseCard from '#lib/components/CourseCard.svelte';
	import {
		defaultBackgroundColor,
		getBackgroundColor,
		saveBackgroundColor
	} from '#lib/background-color.js';

	let backgroundColor = $state(defaultBackgroundColor);
	let coursePath: HTMLDivElement;
	let welcomeCard: HTMLDivElement;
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
			const welcomeBounds = welcomeCard?.getBoundingClientRect();
			const wide = origin.width >= 800;
			const incomingX =
				(pickerBounds?.left ?? first.left) + (pickerBounds?.width ?? first.width) / 2 - origin.left;
			const incomingY = (pickerBounds?.top ?? first.top) - origin.top;
			const welcomeX = welcomeBounds
				? welcomeBounds.left + welcomeBounds.width / 2 - origin.left
				: incomingX;
			const welcomeY = welcomeBounds ? welcomeBounds.bottom - origin.top : incomingY - 40;
			const incoming = `M ${welcomeX} ${welcomeY} C ${welcomeX} ${welcomeY + 24}, ${incomingX} ${incomingY - 24}, ${incomingX} ${incomingY}`;
			const nodes = [picker, ...cards].filter(
				(node): node is HTMLElement => node instanceof HTMLElement
			);
			const connected = nodes.slice(0, -1).map((node, index) => {
				const source = node.getBoundingClientRect();
				const target = nodes[index + 1].getBoundingClientRect();
				if (wide && index > 0) return '';
				const x1 = source.left + source.width / 2 - origin.left;
				const y1 = source.bottom - origin.top;
				const x2 = target.left + target.width / 2 - origin.left;
				const y2 = target.top - origin.top;
				const middle = (y1 + y2) / 2;
				return `M ${x1} ${y1} C ${x1} ${middle}, ${x2} ${middle}, ${x2} ${y2}`;
			});
			courseLines = wide ? [incoming, connected[0]].filter(Boolean) : [incoming, ...connected];
		};

		const observer = new ResizeObserver(updateCourseLines);
		observer.observe(coursePath);
		if (welcomeCard) observer.observe(welcomeCard);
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
	<SiteHeader href="dashboard/" label="Instructor analysis" />
	<section class="mx-auto max-w-5xl px-6 py-16 sm:py-24">
		<div
			bind:this={welcomeCard}
			class="max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
		>
			<p class="text-sm font-semibold tracking-widest text-orange-700 uppercase">
				Master Digital Humanities | Uni Bern
			</p>
			<h1 class="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">Web Basics I</h1>
			<p class="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
				Interactive exercises for learning basic HTML, CSS, and web concepts.
			</p>
		</div>
		<div bind:this={coursePath} class="course-trail mt-20">
			<svg class="course-trail-lines" width="100%" height="100%" aria-hidden="true">
				{#each courseLines as line, index}
					<path
						d={line}
						fill="none"
						stroke-width="2"
						class={{ 'course-trail-line-active': index === 0 }}
					/>
				{/each}
			</svg>
			<div
				class="course-color-node inline-flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm lg:ml-[30%]"
			>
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
				<CourseCard {course} solved={solvedCount} total={courseQuestions.length} />
			{/each}
		</div>
	</section>
</main>

<style>
	.course-trail {
		position: relative;
		isolation: isolate;
		display: grid;
		grid-template-columns: 1fr;
		align-items: start;
		gap: 5.5rem;
		min-height: 36rem;
		overflow: visible;
	}

	.course-trail-lines {
		position: absolute;
		inset: 0;
		z-index: 0;
		overflow: visible;
		pointer-events: none;
	}

	.course-trail-lines :global(path) {
		stroke: var(--path-line-color, #334155);
	}
	.course-trail-lines :global(.course-trail-line-active) {
		stroke: var(--path-line-color, #334155);
	}

	.course-color-node {
		position: relative;
		z-index: 1;
		grid-column: 1 / -1;
		justify-self: start;
		width: fit-content;
		margin-bottom: 3.5rem;
	}

	:global(.course-trail > .course-card) {
		width: min(64%, 30rem);
	}

	:global(.course-card-description) {
		flex: 1;
	}

	:global(.course-trail > .course-card > :is(.button-primary, .mt-6)) {
		margin-top: 1.5rem;
		align-self: flex-start;
	}

	:global(.course-trail > .course-card:nth-of-type(1)) {
		justify-self: start;
		transform: translate(0, 0);
	}
	:global(.course-trail > .course-card:nth-of-type(2)) {
		justify-self: end;
		transform: translate(-0.5rem, 0);
	}
	:global(.course-trail > .course-card:nth-of-type(3)) {
		justify-self: start;
		transform: translate(3rem, 0);
	}

	@media (min-width: 801px) {
		.course-trail {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 4.5rem 1.5rem;
			min-height: 20rem;
		}
		:global(.course-trail > .course-card) {
			width: 100%;
			height: 100%;
			min-height: 8rem;
		}
		:global(.course-trail > .course-card:nth-of-type(1)),
		:global(.course-trail > .course-card:nth-of-type(2)),
		:global(.course-trail > .course-card:nth-of-type(3)) {
			justify-self: stretch;
			transform: none;
		}
	}

	@media (min-width: 1100px) {
		.course-trail {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}
</style>
