<script lang="ts">
	import {
		renderHighlightedInline,
		renderMarkdown,
		renderMixedInline
	} from '#lib/content/markdown.js';
	import type { DragAndDropQuestion, SortItem, SubmittedAnswer } from '#lib/content/types.js';
	import { dndzone, SOURCES, TRIGGERS, type DndEvent } from 'svelte-dnd-action';
	import { courseByQuestionId, isPlacementCorrect, questionRevision } from '#lib/content/course.js';
	import { answerStorageKey } from '#lib/storage-keys.js';
	import { onMount, untrack } from 'svelte';
	import { clearChangeNotice, progress, saveAnswer } from '#lib/progress.js';
	import PlacementLayout from './PlacementLayout.svelte';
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

	let {
		question,
		targetWidth = 'full',
		bonusId
	}: {
		question: DragAndDropQuestion;
		targetWidth?: 'short' | 'full' | 'wide';
		bonusId?: string;
	} = $props();
	let storageKey = $derived(
		courseByQuestionId.get(question.id)
			? answerStorageKey(courseByQuestionId.get(question.id)!.id, question.id)
			: question.id
	);
	let draftPlacements = $state<Record<string, string>>({});
	let selectedItemId = $state('');
	let shuffledItems = $state<DragAndDropQuestion['items']>([]);
	let shuffleReady = $state(false);
	let zones = $state<Record<string, SortItem[]>>({});
	let submitError = $state('');
	let dragging = $state(false);
	let practicing = $state(false);
	let practiceAnswer = $state<SubmittedAnswer>();
	let firstAttempt = $derived($progress.answers[storageKey]);
	let saved = $derived(firstAttempt ? (practicing ? practiceAnswer : firstAttempt) : undefined);
	let placements = $derived(saved?.placements ?? draftPlacements);
	let changed = $derived($progress.changeNotices.includes(storageKey));
	const multiTargetIds = new Set([
		'block',
		'inline',
		'target-p',
		'target-intro',
		'target-two-classes',
		'target-id',
		'target-language',
		'target-class-language',
		'target-id-class',
		'target-data',
		'target-combined',
		'target-hidden',
		'flexbox',
		'grid',
		'browser-target',
		'author-target',
		'inline-target',
		'class-attribute-specificity',
		'table-category',
		'list-category',
		'both-category',
		'neither-category',
		'invisible-target'
	]);

	$effect(() => {
		if (!firstAttempt) {
			practicing = false;
			practiceAnswer = undefined;
		}
	});

	$effect(() => {
		saved;
		if (shuffleReady) untrack(syncZones);
	});

	onMount(() => {
		shuffledItems = [...question.items];
		if (!$progress.answers[storageKey]) {
			for (let index = shuffledItems.length - 1; index > 0; index--) {
				const swapIndex = Math.floor(Math.random() * (index + 1));
				[shuffledItems[index], shuffledItems[swapIndex]] = [
					shuffledItems[swapIndex],
					shuffledItems[index]
				];
			}
		}
		shuffleReady = true;
		syncZones();

		return initializeDndDragGhost();
	});

	function syncZones() {
		zones = Object.fromEntries(
			['pool', ...question.targets.map((target) => target.id)].map((id) => [
				id,
				shuffledItems.filter((item) => (placements[item.id] ?? 'pool') === id)
			])
		);
	}

	function placeItem(itemId: string, targetId: string) {
		if (saved) return;
		const next = { ...draftPlacements };
		const targetAcceptsMultiple =
			question.targets.find((target) => target.id === targetId)?.acceptMultiple ||
			multiTargetIds.has(targetId);
		if (!targetAcceptsMultiple) {
			for (const [placedId, placedTarget] of Object.entries(next)) {
				if (placedTarget === targetId && placedId !== itemId) {
					const previousTarget = next[itemId];
					if (previousTarget) next[placedId] = previousTarget;
					else delete next[placedId];
				}
			}
		}
		next[itemId] = targetId;
		draftPlacements = next;
		selectedItemId = '';
		syncZones();
	}

	function consider(event: CustomEvent<DndEvent<SortItem>>, targetId: string) {
		zones = { ...zones, [targetId]: event.detail.items };
		dragging = event.detail.info.trigger !== TRIGGERS.DRAG_STOPPED;
	}

	function finalize(event: CustomEvent<DndEvent<SortItem>>, targetId: string) {
		if (
			!saved &&
			[TRIGGERS.DROPPED_INTO_ZONE, TRIGGERS.DROPPED_OUTSIDE_OF_ANY].includes(
				event.detail.info.trigger
			)
		) {
			const itemId = event.detail.info.id;
			if (targetId === 'pool' || event.detail.info.trigger === TRIGGERS.DROPPED_OUTSIDE_OF_ANY) {
				const next = { ...draftPlacements };
				delete next[itemId];
				draftPlacements = next;
			} else {
				placeItem(itemId, targetId);
			}
		}
		syncZones();
		dragging = event.detail.info.source === SOURCES.KEYBOARD;
	}

	function submit() {
		if (saved || dragging) return;
		const complete = Object.keys(question.answerKey).every((itemId) => placements[itemId]);
		if (!complete) {
			submitError = 'Place every required item before submitting.';
			window.dispatchEvent(new CustomEvent('exercise-path-update'));
			return;
		}
		const isCorrect = question.items.every((item) =>
			isPlacementCorrect(question, item.id, placements[item.id] ?? '')
		);
		const answer: SubmittedAnswer = {
			questionId: question.id,
			revision: questionRevision(question),
			submittedAt: new Date().toISOString(),
			type: question.type,
			placements: { ...draftPlacements },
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
		draftPlacements = { ...saved?.placements };
		selectedItemId = '';
		submitError = '';
		practicing = true;
		practiceAnswer = undefined;
	}

	function removeAll() {
		if (saved) tryAgain();
		draftPlacements = {};
		selectedItemId = '';
		submitError = '';
		syncZones();
	}

	function distributeRandomly() {
		if (saved || dragging) return;
		// Shuffle destination slots while preserving capacity for shared targets.
		const targets = question.items.map((item) => question.answerKey[item.id]);
		for (let index = targets.length - 1; index > 0; index--) {
			const swapIndex = Math.floor(Math.random() * (index + 1));
			[targets[index], targets[swapIndex]] = [targets[swapIndex], targets[index]];
		}
		draftPlacements = Object.fromEntries(
			question.items.map((item, index) => [item.id, targets[index]])
		);
		selectedItemId = '';
		submitError = '';
		syncZones();
	}
</script>

{#snippet targetSlot(targetId: string)}
	{@const target = question.targets.find((candidate) => candidate.id === targetId)}
	{@const placedItems = zones[targetId] ?? []}
	{@const targetOccupied = Object.values(placements).includes(targetId)}
	<div
		class={['sort-target', targetWidth === 'short' && 'sort-target-short']}
		role="group"
		aria-label={target?.label ?? 'Dropzone'}
	>
		<div
			class="exercise-dnd-zone flex flex-wrap gap-2"
			use:dndzone={{
				items: placedItems,
				type: question.id,
				dragDisabled: Boolean(saved),
				morphDisabled: true,
				centreDraggedOnCursor: true,
				useCursorForDetection: true,
				dropTargetClasses: ['exercise-dropzone-hover'],
				delayTouchStart: true
			}}
			onconsider={(event) => consider(event, targetId)}
			onfinalize={(event) => finalize(event, targetId)}
			aria-label={target?.label ?? 'Dropzone'}
		>
			{#each placedItems as item (item.id)}
				{@const itemCorrect =
					saved && isPlacementCorrect(question, item.id, saved.placements?.[item.id] ?? '')}
				<SortChip
					tag="button"
					correct={Boolean(saved) && itemCorrect}
					incorrect={Boolean(saved) && !itemCorrect}
					disabled={Boolean(saved)}
					onclick={() => {
						if (selectedItemId && selectedItemId !== item.id) placeItem(selectedItemId, targetId);
						else selectedItemId = item.id;
					}}
				>
					{#if saved}<span aria-hidden="true">{itemCorrect ? '✓' : '✗'}</span>{/if}
					<span class="drag-label">{@html renderMixedInline(item.text)}</span>
				</SortChip>
			{/each}
		</div>
		{#if !targetOccupied}
			<button
				type="button"
				class={[
					'drop-placeholder dnd-placeholder',
					{ 'url-placeholder': question.id === 'url-parts' }
				]}
				aria-label={`Drop ${target?.label ?? 'item'} here`}
				disabled={Boolean(saved)}
				onclick={() => selectedItemId && placeItem(selectedItemId, targetId)}
			>
				{#if question.id === 'paragraph-selector-matching' || question.id === 'text-spacing'}
					<span aria-hidden="true"></span>
				{:else if target?.displayText}
					{@html renderHighlightedInline(target.displayText)}
				{:else}
					{question.id === 'url-parts' ? '   ' : 'Drop here'}
				{/if}
			</button>
		{/if}
	</div>
{/snippet}

<ExerciseShell id={question.id} dragAndDrop submitted={Boolean(firstAttempt)}>
	<ExerciseReport questionId={question.id} />
	<div class="flex items-start justify-between gap-3">
		<div class="min-w-0">
			<ExercisePrompt id={question.id} prompt={question.prompt} />
		</div>
		<ExerciseHelp
			id={question.id}
			text="Drag an item, or select it and then choose a destination."
		/>
	</div>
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

	{#if !shuffleReady}
		<p class="mt-5 text-sm text-slate-500" role="status">Preparing shuffled items…</p>
	{:else}
		<div class="mt-5 bg-gray-50 rounded-xl p-5">
			<h6 class="mb-2 text-sm font-semibold text-slate-700">Items to place</h6>
			<div
				class="exercise-dnd-zone flex flex-wrap gap-2"
				aria-label="Items to place"
				use:dndzone={{
					items: zones.pool ?? [],
					type: question.id,
					dragDisabled: Boolean(saved),
					morphDisabled: true,
					centreDraggedOnCursor: true,
					useCursorForDetection: true,
					dropTargetClasses: ['exercise-dropzone-hover'],
					delayTouchStart: true
				}}
				onconsider={(event) => consider(event, 'pool')}
				onfinalize={(event) => finalize(event, 'pool')}
			>
				{#each zones.pool ?? [] as item (item.id)}
					<SortChip
						tag="button"
						selected={selectedItemId === item.id}
						disabled={Boolean(saved)}
						pressed={selectedItemId === item.id}
						onclick={() => (selectedItemId = selectedItemId === item.id ? '' : item.id)}
					>
						<span class="drag-label">{@html renderMixedInline(item.text)}</span>
					</SortChip>
				{/each}
			</div>
		</div>

		<PlacementLayout
			questionId={question.id}
			targets={question.targets}
			codeExamples={question.codeExamples}
			{targetSlot}
		/>
	{/if}

	<div class="mt-5 flex flex-wrap gap-2">
		{#if saved}
			<Button variant="secondary" disabled={dragging} onclick={tryAgain}>Try again</Button>
		{/if}
		<Button variant="secondary" disabled={dragging || !shuffleReady} onclick={removeAll}
			>Remove all</Button
		>
		<ExerciseDebug
			fill={distributeRandomly}
			disabled={Boolean(saved) || dragging || !shuffleReady}
		/>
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
	<ExerciseFeedback feedback={question.feedback} id={question.id} {bonusId} />
{/if}

<style>
	.sort-target {
		position: relative;
		border-radius: 0.7rem;
		padding: 0.45rem;
		margin-left: calc(var(--target-depth, 0) * 1.15rem);
	}

	:global(.sort-target-short) {
		width: max-content;
	}
	:global(.sort-target-child) {
		border-left: 3px solid #fed7aa;
	}
	.exercise-dnd-zone {
		min-height: 2.25rem;
		min-width: 3rem;
	}
	:global(.sort-order-list.exercise-dnd-zone),
	:global(.sort-invalid-target .exercise-dnd-zone) {
		min-height: 7rem;
	}
	:global(.dropzone-label) {
		display: block;
		margin-bottom: 0.4rem;
		color: #475569;
		font-size: 0.75rem;
		font-weight: 650;
	}

	.drag-label {
		display: block;
		max-width: none;
		overflow: visible;
		text-overflow: clip;
		white-space: normal;
	}

	.exercise-dnd-zone > :global(*) {
		touch-action: none;
	}

	.dnd-placeholder {
		position: absolute;
		inset: 0.45rem;
		width: calc(100% - 0.9rem);
	}

	.drop-placeholder {
		min-height: 2.25rem;
		width: 100%;
		border: 1px dashed #cbd5e1;
		border-radius: 0.5rem;
		background: white;
		padding: 0.4rem 0.55rem;
		color: #64748b;
		font-size: 0.75rem;
		text-align: left;
	}

	.drop-placeholder :global(code) {
		border-radius: 0.25rem;
		background: #e8eef6;
		color: #b45309;
		padding: 0.12em 0.3em;
		font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
	}

	.drop-placeholder:disabled {
		cursor: default;
	}

	:global(.url-string) {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.1rem 0;
		font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
		font-size: 0.875rem;
		line-height: 1.5;
	}

	:global(.url-literal) {
		white-space: pre;
	}
	:global(.url-drop-slot) {
		min-width: 3.75rem;
	}
	:global(.url-drop-slot .sort-target) {
		display: grid;
		min-height: 2.5rem;
	}
	:global(.url-drop-slot .exercise-dnd-zone) {
		grid-area: 1 / 1;
		align-self: stretch;
		justify-self: stretch;
		align-items: center;
		justify-content: center;
		min-width: 3rem;
		z-index: 1;
	}
	:global(.url-drop-slot .sort-chip) {
		padding: 0.25rem 0.35rem;
		font: inherit;
	}
	:global(.url-drop-slot .drop-placeholder) {
		grid-area: 1 / 1;
		position: static;
		inset: auto;
		width: auto;
		min-width: 0;
		border: 0;
		background: transparent;
		padding: 0 0.2rem;
		font: inherit;
		text-align: center;
		white-space: nowrap;
		z-index: 2;
	}

	:global(.exercise-dnd-zone.exercise-dropzone-hover) {
		border-color: #ea580c !important;
		background: #fff7ed;
		box-shadow: 0 0 0 3px rgb(234 88 12 / 14%);
	}

	:global(#dnd-action-dragged-el),
	:global(#dnd-action-dragged-el code) {
		opacity: 1 !important;
	}
	:global(#dnd-action-dragged-el) {
		height: auto !important;
		min-height: 3.25rem;
		box-sizing: border-box;
		display: inline-flex;
		align-items: center;
		overflow: visible;
		padding: 0.65rem 0.85rem;
		white-space: normal;
		overflow-wrap: anywhere;
		word-break: normal;
		line-height: 1.35;
		transition: none !important;
	}
	:global(#dnd-action-dragged-el code) {
		background: #e8eef6 !important;
		background-color: #e8eef6 !important;
	}
	:global(#dnd-action-dragged-el .drag-label) {
		max-width: none;
		overflow: visible;
		text-overflow: clip;
		white-space: normal;
	}
</style>
