<script lang="ts">
	import type { Question } from '#lib/content/types.js';
	import MultipleChoice from './MultipleChoice.svelte';
	import DragAndDropExercise from './DragAndDropExercise.svelte';
	import SortExercise from './SortExercise.svelte';
	import InputExercise from './InputExercise.svelte';

	let {
		question,
		targetWidth = 'full',
		bonusId
	}: { question?: Question; targetWidth?: 'short' | 'full'; bonusId?: string } = $props();
</script>

{#if question?.type === 'multiple-choice'}
	<MultipleChoice {question} {bonusId} />
{:else if question?.type === 'drag-n-drop'}
	<DragAndDropExercise {question} {targetWidth} {bonusId} />
{:else if question?.type === 'sort'}
	<SortExercise {question} {bonusId} />
{:else if question?.type === 'input'}
	<InputExercise {question} {bonusId} />
{/if}
