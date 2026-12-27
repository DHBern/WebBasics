<script lang="ts">
	import { onMount } from 'svelte';
	import { dndzone, SOURCES, TRIGGERS, type DndEvent } from 'svelte-dnd-action';
	import { renderMarkdown } from '#lib/content/markdown.js';
	import type { SortItem, SortQuestion, SubmittedAnswer } from '#lib/content/types.js';
	import { courseByQuestionId, questionRevision } from '#lib/content/course.js';
	import { answerStorageKey } from '#lib/storage-keys.js';
	import { clearChangeNotice, progress, saveAnswer } from '#lib/progress.js';
	import ExerciseFeedback from './ExerciseFeedback.svelte';
	import ExercisePrompt from './ExercisePrompt.svelte';
	import ExerciseReport from './ExerciseReport.svelte';
	import ExerciseHelp from './ExerciseHelp.svelte';
	import ExerciseDebug from './ExerciseDebug.svelte';
	import ExerciseChangeAlert from './ExerciseChangeAlert.svelte';
	import ContentBlockRenderer from './ContentBlockRenderer.svelte';
	import ExerciseShell from './ExerciseShell.svelte';
	import Button from './Button.svelte';
	import { initializeDndDragGhost } from '#lib/dnd-drag-ghost.js';
	import SortChip from './SortChip.svelte';

	let { question, bonusId }: { question: SortQuestion; bonusId?: string } = $props();
	let storageKey = $derived(
		courseByQuestionId.get(question.id)
			? answerStorageKey(courseByQuestionId.get(question.id)!.id, question.id)
			: question.id
	);
	let orderedItems = $state<SortItem[]>([]);
	let invalidItems = $state<SortItem[]>([]);
	let poolItems = $state<SortItem[]>([]);
	let initialItems: SortItem[] = [];
	let orderBeforeDrag: SortItem[] = [];
	let submitError = $state('');
	let restoredAnswer = $state(false);
	let practicing = $state(false);
	let practiceAnswer = $state<SubmittedAnswer>();
	let firstAttempt = $derived($progress.answers[storageKey]);
	let saved = $derived(firstAttempt ? (practicing ? practiceAnswer : firstAttempt) : undefined);
	let dragging = $state(false);
	let changed = $derived($progress.changeNotices.includes(storageKey));
	let hasInvalidArea = $derived(
		question.targets.some((target) => target.id === 'invalid-headings')
	);
	let orderTargets = $derived(
		question.targets.filter((target) => target.id !== 'invalid-headings')
	);

	$effect(() => {
		if (!firstAttempt) {
			practicing = false;
			practiceAnswer = undefined;
		}
	});

	function orderIndex(targetId: string | undefined) {
		const index = orderTargets.findIndex((target) => target.id === targetId);
		if (index !== -1) return index;
		if (hasInvalidArea && targetId?.startsWith('heading-position-')) {
			const position = Number(targetId.slice('heading-position-'.length));
			if (Number.isInteger(position) && position > 0) return position - 1;
		}
		return -1;
	}

	function restoreSavedOrder(placements: Record<string, string>) {
		orderedItems = question.items
			.filter((item) => orderIndex(placements[item.id]) !== -1)
			.sort((a, b) => orderIndex(placements[a.id]) - orderIndex(placements[b.id]));
		invalidItems = question.items.filter((item) => placements[item.id] === 'invalid-headings');
	}

	$effect(() => {
		if (!saved?.placements || restoredAnswer) return;
		restoredAnswer = true;
		restoreSavedOrder(saved.placements);
	});

	onMount(() => {
		initialItems = [...question.items];
		for (let index = initialItems.length - 1; index > 0; index--) {
			const swapIndex = Math.floor(Math.random() * (index + 1));
			[initialItems[index], initialItems[swapIndex]] = [
				initialItems[swapIndex],
				initialItems[index]
			];
		}
		if (saved?.placements) {
			restoreSavedOrder(saved.placements);
			restoredAnswer = true;
		} else {
			orderedItems = [...initialItems];
		}
		return initializeDndDragGhost();
	});

	function finalize(event: CustomEvent<DndEvent<SortItem>>, zone: 'order' | 'invalid' | 'pool') {
		const { items, info } = event.detail;
		if (!hasInvalidArea && info.trigger === TRIGGERS.DROPPED_OUTSIDE_OF_ANY) {
			orderedItems = orderBeforeDrag;
			dragging = false;
			return;
		}
		if (info.trigger === TRIGGERS.DROPPED_OUTSIDE_OF_ANY) {
			if (zone === 'order') {
				orderedItems = orderBeforeDrag;
			} else if (zone === 'invalid') {
				invalidItems = invalidItems.filter((item) => item.id !== info.id);
				poolItems = initialItems.filter(
					(item) =>
						!orderedItems.some((ordered) => ordered.id === item.id) &&
						!invalidItems.some((invalid) => invalid.id === item.id)
				);
			} else {
				poolItems = items.filter((item) => item.id !== info.id);
			}
			dragging = false;
			return;
		}
		if (zone === 'order') orderedItems = items;
		else if (zone === 'invalid') invalidItems = items;
		else poolItems = items;
		dragging = info.source === SOURCES.KEYBOARD;
	}

	function submit() {
		if (saved || dragging) return;
		if (orderedItems.length + invalidItems.length !== question.items.length) {
			submitError = hasInvalidArea
				? 'Place every heading in the order or invalid area before submitting.'
				: 'Place every item in the order before submitting.';
			window.dispatchEvent(new CustomEvent('exercise-path-update'));
			return;
		}
		if (!hasInvalidArea && orderedItems.length > orderTargets.length) {
			submitError = 'There are more items than ordering positions.';
			return;
		}

		const placements = Object.fromEntries([
			...orderedItems.map((item, index) => [
				item.id,
				orderTargets[index]?.id ?? `heading-position-${index + 1}`
			]),
			...invalidItems.map((item) => [item.id, 'invalid-headings'])
		]);
		const isCorrect = question.items.every(
			(item) => placements[item.id] === question.answerKey[item.id]
		);
		const answer: SubmittedAnswer = {
			questionId: question.id,
			revision: questionRevision(question),
			submittedAt: new Date().toISOString(),
			type: question.type,
			placements,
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
		practicing = true;
		practiceAnswer = undefined;
		submitError = '';
	}

	function removeAll() {
		if (saved) tryAgain();
		orderedItems = [];
		invalidItems = [];
		poolItems = [...initialItems];
		submitError = '';
	}

	function distributeRandomly() {
		const items = [...question.items];
		for (let index = items.length - 1; index > 0; index--) {
			const swapIndex = Math.floor(Math.random() * (index + 1));
			[items[index], items[swapIndex]] = [items[swapIndex], items[index]];
		}
		orderedItems = hasInvalidArea ? items.filter(() => Math.random() < 0.75) : items;
		const orderedIds = new Set(orderedItems.map((item) => item.id));
		invalidItems = items.filter((item) => !orderedIds.has(item.id));
		poolItems = [];
		submitError = '';
	}
</script>

<ExerciseShell id={question.id} submitted={Boolean(firstAttempt)}>
	<ExerciseReport questionId={question.id} />
	<div class="flex items-start justify-between gap-3">
		<div class="min-w-0">
			<ExercisePrompt id={question.id} prompt={question.prompt} />
		</div>
		<ExerciseHelp
			id={question.id}
			text={hasInvalidArea
				? 'Drag to reorder or move between areas. With the keyboard, press Space to pick up an item, use arrow keys to reorder or Tab to change area, then press Space to drop.'
				: 'Drag to reorder. With the keyboard, press Space to pick up an item, use arrow keys to reorder, then press Space to drop.'}
		/>
	</div>
	<ExerciseDebug fill={distributeRandomly} disabled={Boolean(saved) || dragging} />
	<div class="exercise-description prose max-w-none">
		{#if question.instructions?.length}
			{#each Array.isArray(question.instructions) ? question.instructions : [question.instructions] as block}
				{@html renderMarkdown(block)}
			{/each}
		{/if}
		{#if question.blocks?.length}
			<ContentBlockRenderer blocks={question.blocks} />
		{/if}
	</div>
	<ExerciseChangeAlert {changed} />

	<div
		class={{
			'sort-exercise-layout': hasInvalidArea,
			'mt-5': !hasInvalidArea
		}}
	>
		<div>
			<h4 class="mb-2 text-sm font-semibold text-slate-700">
				{hasInvalidArea ? 'Order from smallest to largest' : 'Order from innermost to outermost'}
			</h4>
			<ol
				class="sort-order-list exercise-dnd-zone"
				aria-label={hasInvalidArea ? 'Heading order' : 'Box-model layer order'}
				use:dndzone={{
					items: orderedItems,
					type: question.id,
					dragDisabled: Boolean(saved),
					morphDisabled: true,
					centreDraggedOnCursor: true,
					useCursorForDetection: true,
					delayTouchStart: true
				}}
				onconsider={(event) => {
					if (event.detail.info.trigger === TRIGGERS.DRAG_STARTED) {
						orderBeforeDrag = [...orderedItems];
					}
					orderedItems = event.detail.items;
					dragging = event.detail.info.trigger !== TRIGGERS.DRAG_STOPPED;
				}}
				onfinalize={(event) => finalize(event, 'order')}
			>
				{#each orderedItems as item, index (item.id)}
					{@const itemCorrect =
						saved && saved.placements?.[item.id] === question.answerKey[item.id]}
					<li class="sort-order-row">
						<span class="sort-position">{index + 1}</span>
						<SortChip
							correct={Boolean(saved) && itemCorrect}
							incorrect={Boolean(saved) && !itemCorrect}
						>
							{#if saved}<span aria-hidden="true">{itemCorrect ? '✓' : '✗'}</span>{/if}
							{item.text}
						</SortChip>
					</li>
				{/each}
			</ol>
			{#if !orderedItems.length}<p class="mt-2 text-xs text-slate-500">
					{hasInvalidArea ? 'Drop valid headings here.' : 'Drop items here.'}
				</p>{/if}
		</div>

		{#if hasInvalidArea}
			<div class="sort-invalid-target">
				<h4 class="text-sm font-semibold text-slate-700">Not valid HTML headings</h4>
				<p class="mt-1 text-xs text-slate-500">Move elements that do not exist in HTML here.</p>
				<div
					class="exercise-dnd-zone mt-3 flex flex-wrap gap-2"
					aria-label="Not valid HTML headings"
					use:dndzone={{
						items: invalidItems,
						type: question.id,
						dragDisabled: Boolean(saved),
						morphDisabled: true,
						centreDraggedOnCursor: true,
						useCursorForDetection: true,
						delayTouchStart: true
					}}
					onconsider={(event) => {
						invalidItems = event.detail.items;
						dragging = event.detail.info.trigger !== TRIGGERS.DRAG_STOPPED;
					}}
					onfinalize={(event) => finalize(event, 'invalid')}
				>
					{#each invalidItems as item (item.id)}
						{@const itemCorrect =
							saved && saved.placements?.[item.id] === question.answerKey[item.id]}
						<SortChip
							tag="div"
							correct={Boolean(saved) && itemCorrect}
							incorrect={Boolean(saved) && !itemCorrect}
						>
							{#if saved}<span aria-hidden="true">{itemCorrect ? '✓' : '✗'}</span>{/if}
							{item.text}
						</SortChip>
					{/each}
				</div>
			</div>
		{/if}
	</div>

	<div class="mt-5 flex flex-wrap gap-2">
		{#if saved}
			<Button variant="secondary" disabled={dragging} onclick={tryAgain}>Try again</Button>
		{/if}
		{#if hasInvalidArea && question.id !== 'heading-order'}
			<Button variant="secondary" disabled={dragging} onclick={removeAll}>Remove all</Button>
		{/if}
	</div>

	{#if !saved}
		<Button class="mt-5" disabled={dragging} onclick={submit}>Submit answer</Button>
	{:else}
		<p
			class={[
				'mt-3 text-sm font-semibold',
				{
					'text-emerald-800': saved.isCorrect,
					'text-rose-800': !saved.isCorrect
				}
			]}
		>
			{saved.isCorrect ? 'Correct' : 'Not quite'}
		</p>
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
</ExerciseShell>
{#if firstAttempt && (question.feedback || bonusId)}
	<ExerciseFeedback feedback={question.feedback} id={question.id} {bonusId}>
		{#if question.id === 'box-model-layers'}
			<figure
				class="mt-4 max-w-sm text-center text-xs font-semibold text-slate-800"
				aria-label="Box model, from outside to inside: margin, border, padding, content"
			>
				<div class="bg-yellow-200 p-3">
					<div>Margin</div>
					<div class="bg-blue-600 p-2 text-white">
						<div>Border</div>
						<div class="bg-purple-300 p-3 text-slate-800">
							<div>Padding</div>
							<div class="bg-white p-2">Content</div>
						</div>
					</div>
				</div>
			</figure>
		{/if}
	</ExerciseFeedback>
{/if}

<style>
	.sort-exercise-layout {
		display: grid;
		grid-template-columns: minmax(0, 1.5fr) minmax(14rem, 0.8fr);
		gap: 1.25rem;
		margin-top: 1.25rem;
	}

	.sort-order-list {
		display: grid;
		gap: 0.45rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.sort-order-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem;
		border: 1px solid #e2e8f0;
		border-radius: 0.7rem;
		background: #f8fafc;
		padding: 0.45rem;
	}

	.sort-position {
		display: inline-grid;
		width: 1.75rem;
		height: 1.75rem;
		flex: none;
		place-items: center;
		border-radius: 50%;
		background: #e2e8f0;
		color: #334155;
		font-size: 0.75rem;
		font-weight: 700;
	}

	.sort-invalid-target {
		min-height: 7rem;
		border: 1px dashed #94a3b8;
		border-radius: 0.75rem;
		background: #f8fafc;
		padding: 0.8rem;
		text-align: left;
	}

	.sort-invalid-target :global(.exercise-dnd-zone) {
		min-height: 7rem;
	}

	@media (max-width: 760px) {
		.sort-exercise-layout {
			grid-template-columns: 1fr;
		}
	}
</style>
