<script lang="ts">
	import { resolve } from '$app/paths';
	import { createDebugMode } from '#lib/debug.svelte.js';
	import { resetProgress, progress, progressError } from '#lib/progress.js';
	import { getCourse } from '#lib/content/course.js';
	import { bonusQuestionIds } from '#lib/content/course-flow.js';
	import { answerStorageKey } from '#lib/storage-keys.js';
	import type { Question } from '#lib/content/types.js';

	let {
		activeCourse = 'html',
		activeSection = ''
	}: { activeCourse?: 'html' | 'css' | 'advanced-concepts'; activeSection?: string } = $props();
	let navigationOpen = $state(false);
	let navigationCollapsed = $state(false);
	const debug = createDebugMode();
	let course = $derived(getCourse(activeCourse));
	let courseSections = $derived(course?.sections ?? []);
	let courseTitle = $derived(course?.title ?? 'Course');
	let courseWelcome = $derived(
		`${resolve('/courses/[course]/welcome', { course: activeCourse })}/`
	);
	let courseQuestionList = $derived(
		courseSections
			.flatMap((section) => section.questions)
			.filter((question) => !bonusQuestionIds.has(question.id))
	);

	function answerKey(question: Question): string {
		return answerStorageKey(activeCourse, question.id);
	}

	function sectionQuestions(sectionId: string): Question[] {
		const section = courseSections.find((item) => item.id === sectionId);
		return section?.questions.filter((item) => !bonusQuestionIds.has(item.id)) ?? [];
	}

	function reset() {
		if (
			window.confirm(
				'Reset all answers saved in this browser? You will be able to answer every question again.'
			)
		) {
			resetProgress();
		}
	}

	function toggleCollapsed() {
		navigationCollapsed = !navigationCollapsed;
		const layout = document.querySelector('.course-page-layout');
		layout?.classList.toggle('course-page-layout-collapsed', navigationCollapsed);
	}
</script>

<aside class="course-sidebar" class:course-sidebar-collapsed={navigationCollapsed}>
	<div class="flex items-center justify-between gap-3">
		{#if !navigationCollapsed}
			<a class="font-bold text-slate-950" href={resolve('/')}>WebBasics</a>
		{/if}
		<button
			class="desktop-nav-toggle"
			type="button"
			aria-expanded={!navigationCollapsed}
			aria-controls="course-navigation-panel"
			title={navigationCollapsed ? 'Expand course navigation' : 'Collapse course navigation'}
			onclick={toggleCollapsed}
		>
			<span aria-hidden="true">{navigationCollapsed ? '›' : '‹'}</span>
			<span class="sr-only"
				>{navigationCollapsed ? 'Expand course navigation' : 'Collapse course navigation'}</span
			>
		</button>
		<button
			class="mobile-nav-toggle"
			type="button"
			aria-expanded={navigationOpen}
			aria-controls="course-navigation-panel"
			onclick={() => (navigationOpen = !navigationOpen)}
		>
			{navigationOpen ? 'Close menu' : 'Course menu'}
		</button>
	</div>
	<div class="mt-5 flex items-center justify-between gap-2">
		<a class="text-sm font-semibold text-slate-700 hover:text-orange-700" href={courseWelcome}>
			{courseTitle}
		</a>
		<span class="text-xs text-slate-500"
			>{courseQuestionList.filter((question) => $progress.answers[answerKey(question)])
				.length}/{courseQuestionList.length}</span
		>
	</div>
	<div
		id="course-navigation-panel"
		class="course-nav-panel"
		class:course-nav-panel-open={navigationOpen}
	>
		<nav class="mt-3 space-y-1" aria-label={`${courseTitle} sections`}>
			<a
				class="section-link"
				class:section-link-active={activeSection === ''}
				href={courseWelcome}
				aria-current={activeSection === '' ? 'page' : undefined}
			>
				<span>Welcome</span>
			</a>
			{#each courseSections as section (section.id)}
				{@const questions = sectionQuestions(section.id)}
				{@const answered = questions.filter(
					(question) => $progress.answers[answerKey(question)]
				).length}
				<a
					class="section-link"
					class:section-link-active={activeSection === section.id}
					href={`${resolve('/courses/[course]/[section]', {
						course: activeCourse,
						section: section.id
					})}/${debug.query}`}
					aria-current={activeSection === section.id ? 'page' : undefined}
				>
					<span class="min-w-0 flex-1">
						<span class="block">{section.title}</span>
						<span class="mt-1 block text-xs text-slate-500"
							>{answered}/{questions.length} answered</span
						>
					</span>
				</a>
			{/each}
		</nav>
		<a
			class="mt-5 block text-sm font-medium text-slate-600 underline underline-offset-4 hover:text-slate-950"
			href={resolve('dashboard/')}
		>
			Instructor analysis
		</a>
		<button class="button-secondary mt-4 w-full text-sm" onclick={reset}>Reset progress</button>
		{#if $progressError}
			<p class="mt-3 text-xs text-rose-800" role="alert">{$progressError}</p>
		{/if}
	</div>
</aside>
