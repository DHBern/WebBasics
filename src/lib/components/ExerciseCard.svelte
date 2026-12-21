<script lang="ts">
	import { getQuestion } from '#lib/content/course.js';
	import MultipleChoice from './MultipleChoice.svelte';
	import DragAndDropExercise from './DragAndDropExercise.svelte';
	import SortExercise from './SortExercise.svelte';
	import InputExercise from './InputExercise.svelte';

	let {
		question,
		targetWidth = 'full',
		bonusId
	}: { question: string; targetWidth?: 'short' | 'full' | 'wide'; bonusId?: string } = $props();

	let resolvedQuestion = $derived(getQuestion(question));
</script>

{#if resolvedQuestion?.type === 'multiple-choice'}
	<MultipleChoice question={resolvedQuestion} {targetWidth} {bonusId} />
{:else if resolvedQuestion?.type === 'drag-n-drop'}
	<DragAndDropExercise question={resolvedQuestion} {targetWidth} {bonusId} />
{:else if resolvedQuestion?.type === 'sort'}
	<SortExercise question={resolvedQuestion} {bonusId} />
{:else if resolvedQuestion?.type === 'input'}
	<InputExercise question={resolvedQuestion} {bonusId} />
{:else}
	<p role="alert">Exercise question "{question}" could not be found.</p>
{/if}
