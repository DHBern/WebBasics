<script lang="ts">
	import { renderInline, renderMarkdown } from '#lib/content/markdown.js';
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
	let saved = $derived($progress.answers[storageKey]);
	let selectedIds = $derived(saved?.selectedOptionIds ?? draftSelectedIds);
	let changed = $derived($progress.changeNotices.includes(storageKey));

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
			saveAnswer(answer);
			clearChangeNotice(question.id);
			submitError = '';
		} catch (error) {
			submitError = error instanceof Error ? error.message : 'Your answer could not be saved.';
		}
	}
</script>

<section
	class="exercise-card"
	class:exercise-card-wide={targetWidth === 'wide'}
	class:exercise-submitted={Boolean(saved)}
	data-question-id={question.id}
	aria-labelledby={`${question.id}-prompt`}
>
	<ExercisePrompt id={question.id} prompt={question.prompt} />
	<ExerciseReport questionId={question.id} />

	{#if question.description?.length}
		<div class="exercise-description prose max-w-none">
			{#if question.blocks?.length}
				<ContentBlockRenderer blocks={question.blocks} />
			{:else if question.id === 'multiple-styles-same-level'}
				<p>Assume <code>external.css</code> contains:</p>
				{@html renderMarkdown(`\`\`\`css
h1 {
  color: red;
}
\`\`\``)}
				<div class="multiple-styles-grid">
					{#each [
						['1', `<link rel="stylesheet" href="external.css">\n\n<style>\n  h1 {\n    color: blue;\n  }\n  h1 {\n    color: green;\n  }\n</style>`],
						['2', `<link rel="stylesheet" href="external.css">\n\n<style>\n  h1 {\n    color: blue;\n    color: green;\n  }\n</style>`],
						['3', `<style>\n  h1 {\n    color: blue;\n  }\n  h1 {\n    color: green;\n  }\n</style>\n\n<link rel="stylesheet" href="external.css">`]
					] as [number, code] (number)}
						<div class="multiple-styles-card">
							<strong>{number}</strong>
							{@html renderMarkdown(`\`\`\`html\n${code}\n\`\`\``)}
						</div>
					{/each}
				</div>
			{:else}
				{#each question.description as block}
					{@html renderMarkdown(block)}
				{/each}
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
				<span>{@html renderInline(option.text)}</span>
				{#if saved}
					<span class="sr-only">{matches ? 'Correct' : 'Incorrect'}</span>
				{/if}
			</label>
		{/each}
	</fieldset>

	{#if !saved}
		<button class="button-primary mt-4" onclick={submit}>Submit answer</button>
	{:else}
		<p
			class="mt-3 text-sm font-semibold"
			class:text-emerald-800={saved.isCorrect}
			class:text-rose-800={!saved.isCorrect}
		>
			{saved.isCorrect ? 'Correct' : 'Not quite'}
		</p>
	{/if}

	{#if submitError}
		<p class="mt-3 text-sm text-rose-800" role="alert">{submitError}</p>
	{/if}
</section>

{#if saved && (question.feedback || bonusId)}
	<ExerciseFeedback feedback={question.feedback} id={question.id} {bonusId} />
{/if}
