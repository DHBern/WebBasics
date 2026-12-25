<script lang="ts">
	import { renderCodeBlock, renderInline, renderMarkdown } from '#lib/content/markdown.js';
	import type { MultipleChoiceQuestion, SubmittedAnswer } from '#lib/content/types.js';
	import { courseByQuestionId, questionRevision } from '#lib/content/course.js';
	import { answerStorageKey } from '#lib/storage-keys.js';
	import { clearChangeNotice, progress, saveAnswer } from '#lib/progress.js';
	import ExerciseFeedback from './ExerciseFeedback.svelte';
	import ExercisePrompt from './ExercisePrompt.svelte';
	import ExerciseChangeAlert from './ExerciseChangeAlert.svelte';
	import ExerciseReport from './ExerciseReport.svelte';
	import ContentBlockRenderer from './ContentBlockRenderer.svelte';

	let {
		question,
		targetWidth = 'full',
		bonusId
	}: {
		question: MultipleChoiceQuestion;
		targetWidth?: 'short' | 'full' | 'wide';
		bonusId?: string;
	} = $props();
	let storageKey = $derived(
		courseByQuestionId.get(question.id)
			? answerStorageKey(courseByQuestionId.get(question.id)!.id, question.id)
			: question.id
	);
	let draftSelectedIds = $state<string[]>([]);
	let submitError = $state('');
	let practicing = $state(false);
	let practiceAnswer = $state<SubmittedAnswer>();
	let firstAttempt = $derived($progress.answers[storageKey]);
	let saved = $derived(firstAttempt ? (practicing ? practiceAnswer : firstAttempt) : undefined);
	let selectedIds = $derived(saved?.selectedOptionIds ?? draftSelectedIds);
	let changed = $derived($progress.changeNotices.includes(storageKey));

	$effect(() => {
		if (!firstAttempt) {
			practicing = false;
			practiceAnswer = undefined;
		}
	});

	function toggle(optionId: string) {
		draftSelectedIds = draftSelectedIds.includes(optionId)
			? draftSelectedIds.filter((id) => id !== optionId)
			: [...draftSelectedIds, optionId];
	}

	function submit() {
		if (saved) return;
		const selected = new Set(selectedIds);
		const isCorrect = question.options.every(
			(option) => selected.has(option.id) === option.correct
		);
		const answer: SubmittedAnswer = {
			questionId: question.id,
			revision: questionRevision(question),
			submittedAt: new Date().toISOString(),
			type: question.type,
			selectedOptionIds: question.options
				.filter((option) => selected.has(option.id))
				.map((option) => option.id),
			isCorrect
		};
		try {
			if (!firstAttempt) saveAnswer(answer);
			else practiceAnswer = answer;
			clearChangeNotice(question.id);
			submitError = '';
		} catch (error) {
			submitError = error instanceof Error ? error.message : 'Your answer could not be saved.';
		}
	}

	function tryAgain() {
		draftSelectedIds = [...(saved?.selectedOptionIds ?? [])];
		submitError = '';
		practicing = true;
		practiceAnswer = undefined;
	}
</script>

<section
	id={question.id}
	class="exercise-card"
	class:exercise-card-wide={targetWidth === 'wide'}
	class:exercise-submitted={Boolean(firstAttempt)}
	data-question-id={question.id}
	aria-labelledby={`${question.id}-prompt`}
>
	<ExercisePrompt id={question.id} prompt={question.prompt} />
	<ExerciseReport questionId={question.id} />

	{#if question.description?.length || question.blocks?.length}
		<div class="exercise-description prose max-w-none">
			{#if question.description?.length}
				{#each question.description as block}
					{@html renderMarkdown(block)}
				{/each}
			{/if}
			{#if question.blocks?.length}
				<ContentBlockRenderer blocks={question.blocks} />
			{/if}
		</div>
	{/if}

	<ExerciseChangeAlert {changed} />

	<p class="mt-4 text-right text-xs text-slate-500" aria-hidden="true">
		Select all correct answers
	</p>
	<fieldset class="mt-2 space-y-2" disabled={Boolean(saved)}>
		<legend class="sr-only">Select all correct answers</legend>
		{#each question.options as option (option.id)}
			{@const selected = selectedIds.includes(option.id)}
			{@const matches = saved ? selected === option.correct : false}
			<label
				class="answer-option"
				class:answer-correct={Boolean(saved) && matches}
				class:answer-incorrect={Boolean(saved) && !matches}
			>
				<input type="checkbox" checked={selected} onchange={() => toggle(option.id)} />
				{#if saved}
					<span class="answer-icon" aria-hidden="true">{matches ? '✓' : '✗'}</span>
				{/if}
				{#if /^```(html|css)\n[\s\S]+\n```$/.test(option.text)}
					{@const match = option.text.match(/^```(html|css)\n([\s\S]+)\n```$/)}
					<span class="answer-code-block">
						{@html renderCodeBlock(match?.[2] ?? '', match?.[1] === 'css' ? 'css' : 'html')}
					</span>
				{:else if /```(html|css)\n/.test(option.text)}
					<span class="answer-option-content">
						{@html renderMarkdown(option.text)}
					</span>
				{:else}
					<span>{@html renderInline(option.text)}</span>
				{/if}
				{#if saved}
					<span class="sr-only">{matches ? 'Correct' : 'Incorrect'}</span>
				{/if}
			</label>
		{/each}
	</fieldset>

	{#if !saved}
		<button class="button-primary mt-4" onclick={submit}>Submit answer</button>
	{:else}
		<div class="mt-3 flex items-center gap-3">
			<p
				class="text-sm font-semibold"
				class:text-emerald-800={saved.isCorrect}
				class:text-rose-800={!saved.isCorrect}
			>
				{saved.isCorrect ? 'Correct' : 'Not quite'}
			</p>
			<button class="button-secondary" onclick={tryAgain}>Try again</button>
		</div>
	{/if}

	{#if firstAttempt}
		<p class="mt-3 text-xs text-slate-500">
			Your first attempt has been saved for the JSON export so we can discuss it during our
			consultation hour. Feel free to practise as often as you like afterwards.
		</p>
	{/if}

	{#if submitError}
		<p class="mt-3 text-sm text-rose-800" role="alert">{submitError}</p>
	{/if}
</section>

{#if firstAttempt && (question.feedback || bonusId)}
	<ExerciseFeedback feedback={question.feedback} id={question.id} {bonusId} />
{/if}
