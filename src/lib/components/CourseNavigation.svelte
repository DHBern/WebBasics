<script lang="ts">
	import { tick } from 'svelte';
	import { resolve } from '$app/paths';
	import { createDebugMode } from '#lib/debug.svelte.js';
	import { progress, progressError } from '#lib/progress.js';
	import { getCourse } from '#lib/content/course.js';
	import { bonusQuestionIds } from '#lib/content/course-flow.js';
	import { answerStorageKey } from '#lib/storage-keys.js';
	import type { Question } from '#lib/content/types.js';
	import CourseNavLink from './CourseNavLink.svelte';

	let {
		activeCourse = 'html',
		activeSection = ''
	}: { activeCourse?: 'html' | 'css' | 'advanced-concepts'; activeSection?: string } = $props();
	let navigationOpen = $state(false);
	let navigationCollapsed = $state(false);
	type SectionTocEntry = {
		label: string;
		kind: 'exercise' | 'bridge';
		questionId?: string;
		id: string;
		solved?: boolean;
		correct?: boolean;
		y: number;
	};
	let sectionToc = $state<SectionTocEntry[]>([]);
	let sectionTocHeight = $state(0);
	let sectionTocLineElement = $state<HTMLDivElement>();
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

	function toggleCollapsed() {
		navigationCollapsed = !navigationCollapsed;
		const layout = document.querySelector('.course-page-layout');
		layout?.classList.toggle('course-page-layout-collapsed', navigationCollapsed);
	}

	function updateSectionToc() {
		if (!activeSection || !sectionTocLineElement) {
			sectionToc = [];
			sectionTocHeight = 0;
			return;
		}
		const content = document.querySelector('.exercise-path-content');
		if (!content) return;
		const elements = Array.from(
			content.querySelectorAll(':scope > .exercise-card, :scope > .exercise-bridge')
		).filter((element, index) => {
			if (!(element instanceof HTMLElement)) return false;
			if (element.classList.contains('exercise-bridge')) {
				const title = element.dataset.tocTitle?.trim();
				if (index === 0 || title === 'Next section' || title === 'Course end') return false;
				if (element.dataset.showInToc === 'false') return false;
			}
			return true;
		});
		const usedIds = new Set<string>();
		sectionToc = elements
			.map((element, index) => {
				const card = element as HTMLElement;
				const exerciseTitle = card.querySelector('h3')?.textContent?.trim();
				const bridgeTitle =
					card.dataset.tocTitle?.trim() || card.querySelector('h4')?.textContent?.trim();
				const questionId = card.dataset.questionId;
				const baseId =
					card.id ||
					questionId ||
					(bridgeTitle
						? bridgeTitle
								.toLowerCase()
								.normalize('NFKD')
								.replace(/[^a-z0-9]+/g, '-')
								.replace(/^-|-$/g, '') || 'bridge'
						: `section-block-${index + 1}`);
				let id = baseId;
				let suffix = 2;
				while (usedIds.has(id)) id = `${baseId}-${suffix++}`;
				usedIds.add(id);
				card.id = id;
				const course = questionId ? getCourse(activeCourse) : undefined;
				const answer =
					questionId && course
						? $progress.answers[answerStorageKey(course.id, questionId)]
						: undefined;
				const solved = Boolean(answer);
				const correct = answer?.isCorrect === true;
				return {
					label: exerciseTitle ?? bridgeTitle ?? '',
					kind: exerciseTitle ? ('exercise' as const) : ('bridge' as const),
					questionId,
					id,
					solved,
					correct,
					y: index * 36 + 18
				};
			})
			.filter((entry) => entry.label);
		sectionTocHeight = Math.max(sectionToc.length * 36, 36);
		requestAnimationFrame(() => {
			if (!sectionTocLineElement) return;
			const listRect = sectionTocLineElement.getBoundingClientRect();
			const rows = sectionTocLineElement.querySelectorAll('li');
			sectionToc = sectionToc.map((entry, index) => {
				const row = rows[index] as HTMLElement | undefined;
				if (!row) return entry;
				const rowRect = row.getBoundingClientRect();
				return { ...entry, y: rowRect.top - listRect.top + rowRect.height / 2 };
			});
		});
	}

	function tocHref(entry: SectionTocEntry) {
		const sectionUrl = `${resolve('/courses/[course]/[section]', {
			course: activeCourse,
			section: activeSection
		})}/${debug.query}`;
		return `${sectionUrl}#${entry.id}`;
	}

	function navigateToTocEntry(event: MouseEvent, entry: SectionTocEntry) {
		event.preventDefault();
		history.pushState(null, '', tocHref(entry));
		document.getElementById(entry.id)?.scrollIntoView({
			behavior: 'smooth',
			block: 'start'
		});
	}

	$effect(() => {
		activeCourse;
		activeSection;
		sectionTocLineElement;
		$progress;
		let frame = 0;
		void tick().then(() => {
			frame = requestAnimationFrame(updateSectionToc);
		});
		return () => cancelAnimationFrame(frame);
	});

	function tocCurve() {
		if (sectionToc.length < 2) return '';
		let d = `M 14 ${sectionToc[0].y}`;
		let previousSecondSide = 0;
		for (let index = 1; index < sectionToc.length; index++) {
			const previous = sectionToc[index - 1].y;
			const current = sectionToc[index].y;
			const middle = (previous + current) / 2;
			const firstSide = index === 1 ? (Math.random() < 0.5 ? -1 : 1) : -previousSecondSide;
			const secondSide = Math.random() < 0.5 ? -1 : 1;
			const firstX = 14 + firstSide * (4 + Math.random() * 10);
			const secondX = 14 + secondSide * (4 + Math.random() * 10);
			d += ` C ${firstX} ${middle}, ${secondX} ${middle}, 14 ${current}`;
			previousSecondSide = secondSide;
		}
		return d;
	}
</script>

<aside
	class={[
		'course-sidebar sticky top-0 h-screen overflow-y-auto border-r border-r-surface-border bg-white px-4 py-6',
		{ 'course-sidebar-collapsed': navigationCollapsed }
	]}
>
	<div class="course-nav-header flex items-center justify-between gap-3">
		{#if !navigationCollapsed}
			<a class="font-bold text-slate-950" href={resolve('/')}>Web Basics I</a>
		{/if}
		<button
			class="desktop-nav-toggle inline-grid h-8 w-8 flex-none cursor-pointer place-items-center rounded-lg border border-control-border bg-white [font-size:1.25rem] font-bold text-ink-muted"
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
			class="mobile-nav-toggle rounded-lg border border-control-border bg-white px-[0.65rem] py-[0.45rem] [font-size:0.75rem] font-[650] text-ink-muted"
			type="button"
			aria-expanded={navigationOpen}
			aria-controls="course-navigation-panel"
			onclick={() => (navigationOpen = !navigationOpen)}
		>
			{navigationOpen ? 'Close menu' : 'Course menu'}
		</button>
	</div>
	<div class="course-nav-summary mt-5 flex items-center justify-between gap-2">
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
		class={['course-nav-panel', { 'course-nav-panel-open': navigationOpen }]}
	>
		<nav class="mt-3 space-y-1" aria-label={`${courseTitle} sections`}>
			<CourseNavLink active={activeSection === ''} href={courseWelcome}>
				<span>Welcome</span>
			</CourseNavLink>
			{#each courseSections as section (section.id)}
				{@const questions = sectionQuestions(section.id)}
				{@const answered = questions.filter(
					(question) => $progress.answers[answerKey(question)]
				).length}
				<CourseNavLink
					active={activeSection === section.id}
					href={`${resolve('/courses/[course]/[section]', {
						course: activeCourse,
						section: section.id
					})}/${debug.query}`}
				>
					<span class="min-w-0 flex-1">
						<span class="block">{section.title}</span>
						<span class="mt-1 block text-xs text-slate-500"
							>{answered}/{questions.length} answered</span
						>
					</span>
				</CourseNavLink>
				{#if activeSection === section.id}
					<div class="section-toc">
						<div bind:this={sectionTocLineElement} class="section-toc-list">
							<svg
								class="section-toc-lines"
								width="28"
								height={sectionTocHeight}
								aria-hidden="true"
							>
								<path
									d={tocCurve()}
									fill="none"
									stroke="var(--path-line-color, #111827)"
									stroke-width="2"
								/>
								{#each sectionToc as entry}
									<circle
										cx="14"
										cy={entry.y}
										r={entry.kind === 'exercise' ? 5 : 4}
										fill={entry.kind === 'exercise'
											? entry.solved
												? '#9a3412'
												: 'var(--path-line-color, #111827)'
											: '#cbd5e1'}
										stroke={entry.kind === 'exercise'
											? entry.solved
												? '#9a3412'
												: 'var(--path-line-color, #111827)'
											: 'var(--path-line-color, #111827)'}
										stroke-width="2"
									/>
								{/each}
							</svg>
							<ol>
								{#each sectionToc as entry}
									<li
										class={{
											'section-toc-exercise': entry.kind === 'exercise'
										}}
									>
										<a href={tocHref(entry)} onclick={(event) => navigateToTocEntry(event, entry)}
											>{entry.label}</a
										>
									</li>
								{/each}
							</ol>
						</div>
					</div>
				{/if}
			{/each}
		</nav>
		{#if $progressError}
			<p class="mt-3 text-xs text-rose-800" role="alert">{$progressError}</p>
		{/if}
	</div>
</aside>

<style>
	.course-sidebar-collapsed {
		width: 0;
		padding: 0;
		border-right: 0;
		background: transparent;
		overflow: visible;
	}

	.course-sidebar-collapsed > :global(:not(.course-nav-header)) {
		display: none;
	}
	.course-sidebar-collapsed > .course-nav-header {
		position: fixed;
		top: 1.5rem;
		left: 0.75rem;
		z-index: 20;
	}
	.course-sidebar-collapsed :global(.mobile-nav-toggle),
	.course-sidebar-collapsed :global(.course-nav-summary),
	.course-sidebar-collapsed :global(.course-nav-panel) {
		display: none;
	}

	.mobile-nav-toggle {
		display: none;
	}
	.course-nav-panel {
		display: block;
	}

	.section-toc-list {
		position: relative;
		min-height: 2rem;
	}
	.section-toc-lines {
		position: absolute;
		left: 0;
		top: 0;
		overflow: visible;
		pointer-events: none;
	}

	.section-toc-list ol {
		margin: 0;
		padding: 0 0 0 1.85rem;
		list-style: none;
	}

	.section-toc-list li {
		position: relative;
		height: 2.25rem;
		display: flex;
		align-items: center;
		padding: 0;
		color: #64748b;
		font-size: 0.72rem;
		line-height: 1.25;
	}

	.section-toc-list li.section-toc-exercise {
		color: #334155;
	}
	.section-toc-list li a {
		color: inherit;
		text-decoration: none;
	}
	.section-toc-list li a:hover,
	.section-toc-list li a:focus-visible {
		color: #9a3412;
		text-decoration: underline;
		text-underline-offset: 3px;
	}

	@media (max-width: 800px) {
		.desktop-nav-toggle {
			display: none;
		}
		.course-sidebar {
			position: relative;
			height: auto;
			border-right: 0;
			border-bottom: 1px solid #e2e8f0;
		}
		.mobile-nav-toggle {
			display: inline-flex;
		}
		.course-nav-panel {
			display: none;
		}
		.course-nav-panel-open {
			display: block;
			max-height: 50vh;
			overflow-y: auto;
		}
	}
</style>
