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
		const submittedAt = new Date().toISOString();
		const randomized = <T>(items: T[]) => {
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
				const correctIds = question.options
					.filter((option) => option.correct)
					.map((option) => option.id);
				answer = {
					questionId: question.id,
					revision: questionRevision(question),
					submittedAt,
					type: question.type,
					selectedOptionIds: randomized(correctIds),
					isCorrect: true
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
				const placements = Object.fromEntries(
					randomized(question.items).map((item) => [item.id, question.answerKey[item.id]])
				);
				answer = {
					questionId: question.id,
					revision: questionRevision(question),
					submittedAt,
					type: question.type,
					placements,
					isCorrect: true
				};
			}

			saveAnswer(answer);
		}

		answered = allQuestionsAnswered(courseId);
	}
</script>

<ExerciseBridge title="Course completion" size="wide" noReporting showInToc={false}>
	## Course completion
	{#if courseId === 'html'}
		{#if answered}
			<p>You've completed all exercises. Download your answers JSON and upload it on Ilias.</p>
			<button class="button-primary" disabled={downloading} onclick={exportResults}>
				{downloading ? 'Preparing JSON…' : 'Download answers JSON'}
			</button>
		{:else}
			<p class="font-bold text-slate-700">Answer every exercise before downloading your JSON.</p>
			<button
				class="button-secondary mt-3"
				disabled={downloadingComments}
				onclick={exportComments}
			>
				{downloadingComments ? 'Preparing comments…' : 'Download comments only'}
			</button>
		{/if}
	{:else}
		{#if answered}
			<p class="font-bold text-slate-700">You have completed all exercises in this course.</p>
		{:else}
			<p class="font-bold text-[#c2410c]">
				To finish the course, you must first solve all exercises.
			</p>
			<p>Once you have completed them, return here to reset or review your progress.</p>
			<button
				class="button-secondary mt-3"
				disabled={downloadingComments}
				onclick={exportComments}
			>
				{downloadingComments ? 'Preparing comments…' : 'Download comments only'}
			</button>
		{/if}
	{/if}

	{#if downloadError}<p class="mt-3 text-sm text-rose-800" role="alert">{downloadError}</p>{/if}
</ExerciseBridge>

<ExerciseBridge title="Reset course data" noReporting showInToc={false}>
	## Reset course data
	<p>If you want to start over, you can reset exercises or comments separately for this course.</p>
	<div class="flex flex-wrap gap-2">
		<button class="button-secondary" onclick={resetExercises}>Reset exercises</button>
		<button class="button-secondary" onclick={resetComments}>Reset comments</button>
		{#if debug.enabled}
			<button class="button-secondary" onclick={randomlySolveCourse}>
				Randomly solve course
			</button>
		{/if}
	</div>
	{#if $progressError}<p class="mt-3 text-sm text-rose-800" role="alert">{$progressError}</p>{/if}
</ExerciseBridge>
