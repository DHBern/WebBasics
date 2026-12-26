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

<main class="landing-page">
	<aside class="landing-sidebar">
		<a href={resolve('/')} class="landing-brand">WebBasics</a>
		<div class="landing-sidebar-meta">
			<p>Digital Humanities Master</p>
			<p>Uni Bern</p>
		</div>
		<nav class="landing-index" aria-label="Course index">
			{#each courses as course, index (course.id)}
				<a href={`${resolve('/courses/[course]/welcome', { course: course.id })}/`}>
					<span>0{index + 1}</span>
					<span>{course.title}</span>
				</a>
			{/each}
		</nav>
		<a class="landing-analysis" href={resolve('dashboard/')}>Instructor analysis</a>
	</aside>

	<section class="landing-content">
		<header class="landing-topbar">
			<p>Repetitorium / Web technologies</p>
			<label class="landing-colour" for="landing-background-color">
				<span>Page colour</span>
				<input
					id="landing-background-color"
					type="color"
					bind:value={backgroundColor}
					onchange={updateBackgroundColor}
				/>
			</label>
		</header>

		<div class="landing-hero">
			<div class="landing-hero-copy">
				<p class="landing-kicker">Learn the structure. Practice the details.</p>
				<h1>Web<br />Basics</h1>
				<p class="landing-intro">
					A guided review of HTML, CSS and the concepts that connect them.
				</p>
			</div>
			<svg class="landing-diagram" viewBox="0 0 420 260" aria-hidden="true">
				<path d="M20 130H120V52H250" />
				<path d="M120 130H250V208H390" />
				<path d="M250 52H390V130H348" />
				<circle cx="20" cy="130" r="7" />
				<circle cx="250" cy="52" r="7" />
				<circle cx="250" cy="208" r="7" />
				<circle cx="390" cy="130" r="7" />
				<text x="66" y="120">01</text>
				<text x="270" y="42">02</text>
				<text x="270" y="198">03</text>
			</svg>
		</div>

		<section class="landing-courses" aria-labelledby="courses-heading">
			<div class="landing-section-heading">
				<h2 id="courses-heading">Courses</h2>
				<p>Select a course to continue</p>
			</div>
			<div class="landing-course-list">
				{#each courses as course, index (course.id)}
					{@const courseQuestions = course.sections
						.flatMap((section) => section.questions)
						.filter((question) => !bonusQuestionIds.has(question.id))}
					{@const solvedCount = courseQuestions.filter(
						(question) => $progress.answers[answerStorageKey(course.id, question.id)]
					).length}
					<article class="landing-course">
						<p class="landing-course-number">0{index + 1}</p>
						<div class="landing-course-main">
							<h3>{course.title}</h3>
							<p>{course.description}</p>
						</div>
						<div class="landing-course-progress">
							<p>{solvedCount} / {courseQuestions.length}</p>
							<span>exercises</span>
						</div>
						<a
							class="landing-course-link"
							href={`${resolve('/courses/[course]/welcome', { course: course.id })}/`}
							aria-label={`Open ${course.title}`}
						>
							<span>Open</span>
							<span aria-hidden="true">→</span>
						</a>
					</article>
				{/each}
			</div>
		</section>
	</section>
</main>
