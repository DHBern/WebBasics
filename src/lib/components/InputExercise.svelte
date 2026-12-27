<script lang="ts">
	import { renderMarkdown } from '#lib/content/markdown.js';
	import { courseByQuestionId, questionRevision } from '#lib/content/course.js';
	import { answerStorageKey } from '#lib/storage-keys.js';
	import type { InputQuestion, SubmittedAnswer } from '#lib/content/types.js';
	import { clearChangeNotice, progress, saveAnswer } from '#lib/progress.js';
	import ExerciseFeedback from './ExerciseFeedback.svelte';
	import ExercisePrompt from './ExercisePrompt.svelte';
	import ExerciseReport from './ExerciseReport.svelte';
	import ExerciseDebug from './ExerciseDebug.svelte';
	import ExerciseChangeAlert from './ExerciseChangeAlert.svelte';
	import ContentBlockRenderer from './ContentBlockRenderer.svelte';
	import ExerciseShell from './ExerciseShell.svelte';
	import Button from './Button.svelte';

	let { question, bonusId }: { question: InputQuestion; bonusId?: string } = $props();
	let storageKey = $derived(
		courseByQuestionId.get(question.id)
			? answerStorageKey(courseByQuestionId.get(question.id)!.id, question.id)
			: question.id
	);
	let draft = $state('');
	let fieldDraft = $state<Record<string, string>>({});
	let editing = $state(false);
	let submitError = $state('');
	let firstAttempt = $derived($progress.answers[storageKey]);
	let saved = $derived(editing ? undefined : firstAttempt);
	let changed = $derived($progress.changeNotices.includes(storageKey));

	function edit() {
		draft = saved?.textResponse ?? '';
		fieldDraft = saved?.textResponses ? { ...saved.textResponses } : {};
		submitError = '';
		editing = true;
	}

	function submit() {
		if (saved && !editing) return;
		const complete = question.fields?.length
			? question.fields.every((field) => fieldDraft[field.id]?.trim())
			: Boolean(draft.trim());
		if (!complete) return;
		const textResponses = question.fields?.length
			? Object.fromEntries(
					question.fields.map((field) => [field.id, fieldDraft[field.id].trim()])
				)
			: undefined;
		const textResponse = textResponses
			? question.fields
					?.map((field) => `${field.label}: ${textResponses[field.id]}`)
					.join('\n')
			: draft.trim();
		const answer: SubmittedAnswer = {
			questionId: question.id,
			revision: questionRevision(question),
			submittedAt: new Date().toISOString(),
			type: question.type,
			textResponse,
			...(textResponses ? { textResponses } : {}),
			isCorrect: null
		};
		try {
			saveAnswer(answer);
			editing = false;
			clearChangeNotice(question.id);
			submitError = '';
		} catch (error) {
			submitError = error instanceof Error ? error.message : 'Your answer could not be saved.';
		}
	}
</script>

<ExerciseShell id={question.id} submitted={Boolean(firstAttempt)}>
	<ExercisePrompt id={question.id} prompt={question.prompt} />
	<ExerciseReport questionId={question.id} />
	<ExerciseDebug
		disabled={Boolean(saved) && !editing}
		fill={() => {
			if (question.fields?.length) {
				fieldDraft = Object.fromEntries(
					question.fields.map((field) => [
						field.id,
						`Debug response ${Math.random().toString(36).slice(2, 8)}.`
					])
				);
			} else {
				draft = `Debug response ${Math.random().toString(36).slice(2, 8)}.`;
			}
		}}
	/>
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

	{#if saved && !editing}
		{#if saved.textResponses}
			<div class="mt-3 space-y-2" role="status">
				{#each question.fields ?? [] as field (field.id)}
					<p><strong>{field.label}:</strong> {saved.textResponses[field.id]}</p>
				{/each}
			</div>
		{:else}
			<p class="mt-3 whitespace-pre-wrap" role="status">Submitted response: {saved.textResponse}</p>
		{/if}
		<Button variant="secondary" class="mt-2" onclick={edit}>Edit answer</Button>
	{:else}
		{#if question.fields?.length}
			{#each question.fields as field (field.id)}
				<label class="mt-3 block text-sm font-semibold" for={`${question.id}-${field.id}`}>
					{field.label}
				</label>
				<textarea
					id={`${question.id}-${field.id}`}
					class="mt-1 w-full rounded-lg border border-amber-300 bg-white p-3 text-sm"
					rows="4"
					bind:value={fieldDraft[field.id]}
				></textarea>
			{/each}
			<Button
				variant="secondary"
				class="mt-2"
				disabled={!question.fields.every((field) => fieldDraft[field.id]?.trim())}
				onclick={submit}
			>
				{editing ? 'Save answer' : 'Submit response'}
			</Button>
		{:else}
			<label class="mt-3 block text-sm font-semibold" for={`${question.id}-response`}
				>Your response</label
			>
			<textarea
				id={`${question.id}-response`}
				class="mt-1 w-full rounded-lg border border-amber-300 bg-white p-3 text-sm"
				rows="4"
				bind:value={draft}
			></textarea>
			<Button variant="secondary" class="mt-2" disabled={!draft.trim()} onclick={submit}
				>{editing ? 'Save answer' : 'Submit response'}</Button
			>
		{/if}
	{/if}
	{#if submitError}<p class="mt-2 text-sm text-rose-800" role="alert">{submitError}</p>{/if}
</ExerciseShell>

{#if firstAttempt && (question.feedback || bonusId)}
	<ExerciseFeedback feedback={question.feedback} id={question.id} {bonusId} />
{/if}
