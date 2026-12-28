<script lang="ts">
	import {
		allQuestionsAnswered,
		downloadSubmission,
		downloadCommentsSubmission
	} from '#lib/content/submission.js';
	import {
		progress,
		resetProgress,
		resetCourseExercises,
		resetCourseComments,
		progressError,
		saveAnswer
	} from '#lib/progress.js';
	import { getCourseQuestionList, questionRevision } from '#lib/content/course.js';
	import { bonusQuestionIds } from '#lib/content/course-flow.js';
	import { createDebugMode } from '#lib/debug.svelte.js';
	import type { SubmittedAnswer } from '#lib/content/types.js';
	import ExerciseBridge from './ExerciseBridge.svelte';
	import Button from './Button.svelte';

	let { courseId }: { courseId: 'html' | 'css' | 'advanced-concepts' } = $props();
	let downloadError = $state('');
	let downloading = $state(false);
	let downloadingComments = $state(false);
	let answered = $state(false);
	const debug = createDebugMode();

	$effect(() => {
		$progress;
		answered = allQuestionsAnswered(courseId);
	});

	async function exportResults() {
		downloading = true;
		downloadError = '';
		try {
			await downloadSubmission(courseId);
		} catch (error) {
			downloadError =
				error instanceof Error ? error.message : 'The submission could not be exported.';
		} finally {
			downloading = false;
		}
	}

	async function exportComments() {
		downloadingComments = true;
		downloadError = '';
		try {
			await downloadCommentsSubmission(courseId);
		} catch (error) {
			downloadError =
				error instanceof Error ? error.message : 'The comments could not be exported.';
		} finally {
			downloadingComments = false;
		}
	}

	function resetExercises() {
		if (
			window.confirm(
				`Reset all saved exercises for ${courseId}? You will be able to answer every question again.`
			)
		) {
			resetCourseExercises(courseId);
			answered = false;
		}
	}

	function resetComments() {
		if (
			window.confirm(
				`Reset all saved comments for ${courseId}? Exercise and section comments for this course will be removed.`
			)
		) {
			resetCourseComments(courseId);
		}
	}

	function randomlySolveCourse() {
		resetCourseExercises(courseId);
		const submittedAt = new Date().toISOString();
		const randomized = <T,>(items: T[]) => {
			const result = [...items];
			for (let index = result.length - 1; index > 0; index--) {
				const swapIndex = Math.floor(Math.random() * (index + 1));
				[result[index], result[swapIndex]] = [result[swapIndex], result[index]];
			}
			return result;
		};

		for (const question of getCourseQuestionList(courseId).filter(
			(candidate) => !bonusQuestionIds.has(candidate.id)
		)) {
			let answer: SubmittedAnswer;

			if (question.type === 'multiple-choice') {
				const selectedOptionIds = randomized(question.options)
					.slice(0, Math.floor(Math.random() * (question.options.length + 1)))
					.map((option) => option.id);
				const selected = new Set(selectedOptionIds);
				const isCorrect = question.options.every(
					(option) => selected.has(option.id) === option.correct
				);
				answer = {
					questionId: question.id,
					revision: questionRevision(question),
					submittedAt,
					type: question.type,
					selectedOptionIds,
					isCorrect
				};
			} else if (question.type === 'input') {
				answer = {
					questionId: question.id,
					revision: questionRevision(question),
					submittedAt,
					type: question.type,
					textResponse: `Debug answer ${Math.floor(Math.random() * 1000)}`,
					isCorrect: null
				};
			} else {
				const targetIds =
					question.type === 'drag-n-drop'
						? question.targets.map((target) => target.id)
						: [
								...question.targets.map((target) => target.id),
								...(question.targets.some((target) => target.id === 'invalid-headings')
									? []
									: ['invalid-headings'])
							];
				const placements = Object.fromEntries(
					randomized(question.items).map((item) => {
						const targetId =
							targetIds[Math.floor(Math.random() * targetIds.length)] ?? targetIds[0] ?? '';
						return [item.id, targetId];
					})
				);
				answer = {
					questionId: question.id,
					revision: questionRevision(question),
					submittedAt,
					type: question.type,
					placements,
					isCorrect: question.items.every(
						(item) => placements[item.id] === question.answerKey[item.id]
					)
				};
			}

			saveAnswer(answer);
		}

		answered = allQuestionsAnswered(courseId);
	}
</script>

<ExerciseBridge title="Course completion" size="wide" noReporting showInToc={false}>
	<h2>Course completion</h2>
	{#if courseId === 'html'}
		{#if answered}
			<p>You've completed all exercises. Download your answers JSON and upload it on Ilias.</p>
			<Button class="w-max" disabled={downloading} onclick={exportResults}>
				{downloading ? 'Preparing JSON…' : 'Download answers JSON'}
			</Button>
		{:else}
			<p class="text-slate-700">Answer every exercise before downloading your JSON.</p>
			<Button
				variant="secondary"
				class="mt-3 w-max"
				disabled={downloadingComments}
				onclick={exportComments}
			>
				{downloadingComments ? 'Preparing comments…' : 'Download comments only'}
			</Button>
		{/if}
	{:else}
		{#if answered}
			<p class="font-bold text-slate-700">You have completed all exercises in this course.</p>
		{:else}
			<p class="font-bold text-brand">To finish the course, you must first solve all exercises.</p>
			<Button
				variant="secondary"
				class="mt-3 w-max"
				disabled={downloadingComments}
				onclick={exportComments}
			>
				{downloadingComments ? 'Preparing comments…' : 'Download comments only'}
			</Button>
		{/if}
	{/if}

	{#if debug.enabled}
		<Button variant="secondary" class="w-max mt-3" onclick={randomlySolveCourse}>
			Randomly solve course
		</Button>
	{/if}
	{#if downloadError}<p class="mt-3 text-sm text-rose-800" role="alert">{downloadError}</p>{/if}
</ExerciseBridge>

<ExerciseBridge title="Reset course data" noReporting showInToc={false}>
	<h2>Reset course data</h2>
	<p>If you want to start over, you can reset exercises or comments separately for this course.</p>
	<div class="flex flex-wrap gap-2">
		<Button class="w-max" variant="secondary" onclick={resetExercises}>Reset exercises</Button>
		<Button class="w-max" variant="secondary" onclick={resetComments}>Reset comments</Button>
	</div>
	{#if $progressError}<p class="mt-3 text-sm text-rose-800" role="alert">{$progressError}</p>{/if}
</ExerciseBridge>
