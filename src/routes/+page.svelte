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
			const cards = Array.from(
				coursePath.querySelectorAll<HTMLElement>(
					'.course-intro-card, .course-overview-card, .course-card'
				)
			);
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
				if (wide && index > 2) return '';
				const x1 = source.left + source.width / 2 - origin.left;
				const y1 = source.bottom - origin.top;
				const x2 = target.left + target.width / 2 - origin.left;
				const y2 = target.top - origin.top;
				const middle = (y1 + y2) / 2;
				return `M ${x1} ${y1} C ${x1} ${middle}, ${x2} ${middle}, ${x2} ${y2}`;
			});
			courseLines = wide
				? [incoming, ...connected.slice(0, 3)].filter(Boolean)
				: [incoming, ...connected];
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
			<h1 class="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">Web Basics I</h1>
			<p class="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
				Interactive exercises for learning basic HTML, CSS, and web concepts for the Master Digital Humanities, University Bern.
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
				class="flex flex-col course-color-node items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm ml-[30%]"
			>
				<label class="text-base font-semibold text-slate-700" for="landing-background-color">
					Page background
				</label>
				<div class="flex justify-center items-center gap-2 mx-5">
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
			</div>
			<article
				class="course-intro-card relative z-[1] rounded-[1rem] border border-card-border bg-white p-[clamp(1.25rem,3vw,2rem)] shadow-[0_2px_6px_rgb(15_23_42_/_4%)]"
			>
				<h2 class="mt-3 text-2xl font-bold">Quick start</h2>
				<div class="mt-4 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
					<p>
						If you are completely new to HTML and CSS, we recommend watching some introductory videos first. 
						There is already excellent learning content available, so this course does not aim to duplicate
						it. 
					</p>
					<p>
					As a quick start, we recommend the
						<strong>
							<a
								class="font-semibold text-orange-700 underline decoration-orange-300 underline-offset-4 hover:text-orange-900"
								href="https://www.youtube.com/watch?v=it1rTvBcfRg&list=PLP9IO4UYNF0VdAajP_5pYG-jG2JRrG72s&index=2"
								target="_blank"
								rel="noreferrer"
							>
								HTML</a> and
							<a
								class="font-semibold text-orange-700 underline decoration-orange-300 underline-offset-4 hover:text-orange-900"
								href="https://www.youtube.com/watch?v=AGDDdsiZ0Ko&list=PLP9IO4UYNF0UCaUSF3XNZ1U9f01E5h5PM"
								target="_blank"
								rel="noreferrer"
							>
								CSS</a> videos on W3Schools
					</strong>, as they are compact and cover the important basics. Then return to this course and solve the exercises to practice and deepen your understanding.
						If you absolutely cannot stand the animated cartoon-teacher of the W3Schools videos, this is totally understandable and you are free to choose another learning resource out there.
						<strong>You know how you learn best and you'll find your way.</strong>
						However, do not spend more than 1.5 hours on this initial exploration before returning to the exercises in this course.
					</p>
				</div>
			</article>
			<article
				class="course-intro-card relative z-[1] rounded-[1rem] border border-card-border bg-white p-[clamp(1.25rem,3vw,2rem)] shadow-[0_2px_6px_rgb(15_23_42_/_4%)]"
			>
				<div class="mt-4 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
				<h2 class="mt-3 text-2xl font-bold">Focus of this course</h2>
					<p>
						When learning a new programming language, you constantly have to decide what to learn and what to skip. These are difficult decisions and 
						it's easy to lose yourself in the abundance of opinionated YouTube tutorials all telling you what you absolutely must learn.
					</p>
					<p>
						This course aims to guide you in developing the important skills for the Digital Humanities.
						This is why we also cover <strong>practical soft skills and short DH related excursions</strong> that provide tips on how to semantically annotate historical dates and times or how to assess hidden commentary on external websites.
					</p>
					<p>
						We have deliberately designed this course to <strong>focus on <em>vanilla</em> (i.e. pure) HTML and CSS first</strong>, as you will need this knowledge throughout your DH studies and career.
						Advanced tooling such as Tailwind CSS, component libraries, and frameworks like Svelte, will be covered in Web Basics 2 and 3 later in the curriculum.
						Understanding the fundamentals yourself is crucial, as this will allow you to adapt to new tools and frameworks more effectively in the future. 
						It also helps you to critically evaluate AI-generated code, which cannot be emphasised enough.
					</p>
				</div>
			</article>
			<article
				class="course-overview-card relative z-[1] rounded-[1rem] border border-card-border bg-white p-[clamp(1.25rem,3vw,2rem)] shadow-[0_2px_6px_rgb(15_23_42_/_4%)]"
			>
				<h2 class="mt-3 text-2xl font-bold">Course modules Web Basics 1</h2>
				<ol class="course-module-list mt-6">
					<li>
						<span class="course-module-number" aria-hidden="true">1</span>
						<div>
							<h3>Videos</h3>
							<p>Watch the <a
								class="font-semibold text-orange-700 underline decoration-orange-300 underline-offset-4 hover:text-orange-900"
								href="https://www.youtube.com/watch?v=it1rTvBcfRg&list=PLP9IO4UYNF0VdAajP_5pYG-jG2JRrG72s&index=2"
								target="_blank"
								rel="noreferrer"
							>
								HTML</a> and
							<a
								class="font-semibold text-orange-700 underline decoration-orange-300 underline-offset-4 hover:text-orange-900"
								href="https://www.youtube.com/watch?v=AGDDdsiZ0Ko&list=PLP9IO4UYNF0UCaUSF3XNZ1U9f01E5h5PM"
								target="_blank"
								rel="noreferrer"
							>
								CSS</a> videos of W3Schools, or any other resource you like. Don't spend more than 1h 30min on this.</p>
						</div>
					</li>
					<li>
						<span class="course-module-number" aria-hidden="true">2</span>
						<div>
							<h3>HTML Basics</h3>
							<p>Test and deepen your HTML knowledge</p>
						</div>
					</li>
					<li>
						<span class="course-module-number" aria-hidden="true">3</span>
						<div>
							<h3>CSS Basics</h3>
							<p>Test and deepen your CSS knowledge</p>
						</div>
					</li>
					<li>
						<span class="course-module-number" aria-hidden="true">4</span>
						<div>
							<h3>Mini-project</h3>
							<p>Apply what you learned.</p>
						</div>
					</li>
				</ol>
			</article>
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

	.course-intro-card,
	.course-overview-card {
		grid-column: 1 / -1;
		width: 100%;
	}

	.course-intro-card {
		justify-self: start;
	}

	.course-overview-card {
		justify-self: end;
	}

	.course-module-list {
		list-style: none;
		margin-inline: 0;
		padding: 0;
	}

	.course-module-list li {
		display: grid;
		grid-template-columns: 2.25rem minmax(0, 1fr);
		align-items: center;
		gap: 0.75rem;
		min-height: 3.25rem;
	}

	.course-module-list li + li {
		border-top: 1px solid #e2e8f0;
	}

	.course-module-list h3 {
		margin: 0;
		font-size: 0.95rem;
		line-height: 1.35;
		font-weight: 700;
	}

	.course-module-list p {
		margin: 0.2rem 0 0;
		color: #64748b;
		font-size: 0.8rem;
	}

	.course-module-number {
		display: inline-grid;
		width: 2.25rem;
		height: 2.25rem;
		place-items: center;
		border: 1px solid var(--path-line-color, #334155);
		border-radius: 999px;
		background: white;
		font-size: 0.85rem;
		font-weight: 800;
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

	:global(.course-trail > .course-card:nth-of-type(3)) {
		justify-self: start;
		transform: translate(0, 0);
	}
	:global(.course-trail > .course-card:nth-of-type(4)) {
		justify-self: end;
		transform: translate(-0.5rem, 0);
	}
	:global(.course-trail > .course-card:nth-of-type(5)) {
		justify-self: start;
		transform: translate(3rem, 0);
	}

	@media (min-width: 801px) {
		.course-trail {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 4.5rem 1.5rem;
			min-height: 20rem;
		}
		.course-intro-card {
			grid-column: 1 / -1;
		}
		.course-overview-card {
			grid-column: 1 / -1;
		}
		.course-intro-card,
		.course-overview-card {
			width: 100%;
		}
		:global(.course-trail > .course-card) {
			width: 100%;
			height: 100%;
			min-height: 8rem;
		}
		:global(.course-trail > .course-card:nth-of-type(3)),
		:global(.course-trail > .course-card:nth-of-type(4)),
		:global(.course-trail > .course-card:nth-of-type(5)) {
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
