<script lang="ts">
	import { onMount, type Snippet } from 'svelte';
	import { progress } from '#lib/progress.js';
	import { courseByQuestionId } from '#lib/content/course.js';
	import { answerStorageKey } from '#lib/storage-keys.js';
	import ExerciseBridge from './ExerciseBridge.svelte';

	type PathNode = {
		elements: HTMLElement[];
		questionId?: string;
		bridgeBox?: HTMLElement;
		feedback?: boolean;
	};
	type PathLine = { d: string; questionId?: string };

	let {
		children,
		navigation,
		navigationTitle,
		plain = false
	}: {
		children: Snippet;
		navigation?: Snippet;
		navigationTitle?: string;
		plain?: boolean;
	} = $props();
	let root: HTMLDivElement;
	let content: HTMLDivElement;
	let lines = $state<PathLine[]>([]);
	const attachments = new WeakMap<Element, { top: number; bottom: number }>();

	function attachment(element: Element, edge: 'top' | 'bottom') {
		let points = attachments.get(element);
		if (!points) {
			points = { top: 0.25 + Math.random() * 0.5, bottom: 0.25 + Math.random() * 0.5 };
			attachments.set(element, points);
		}
		return points[edge];
	}

	function pathNodes() {
		const nodes: PathNode[] = [];
		let loose: PathNode | undefined;
		let previousQuestionId: string | undefined;
		for (const element of content.children) {
			if (!(element instanceof HTMLElement)) continue;
			if (element.matches('.exercise-card')) {
				nodes.push({ elements: [element], questionId: element.dataset.questionId });
				previousQuestionId = element.dataset.questionId;
				loose = undefined;
			} else if (element.matches('.exercise-feedback')) {
				nodes.push({ elements: [element], questionId: previousQuestionId, feedback: true });
				loose = undefined;
			} else if (element.matches('.exercise-bridge')) {
				const bridgeBox = element.querySelector<HTMLElement>('.bridge-box') ?? element;
				nodes.push({ elements: [element], bridgeBox, questionId: previousQuestionId });
				loose = undefined;
			} else if (nodes.length) {
				if (!loose) {
					loose = { elements: [] };
					nodes.push(loose);
				}
				loose.elements.push(element);
			}
		}
		return nodes;
	}

	function bounds(node: PathNode) {
		const first = (node.bridgeBox ?? node.elements[0]).getBoundingClientRect();
		const last = (node.bridgeBox ?? node.elements.at(-1)!).getBoundingClientRect();
		const left = Math.min(...node.elements.map((element) => element.getBoundingClientRect().left));
		const right = Math.max(
			...node.elements.map((element) => element.getBoundingClientRect().right)
		);
		return node.bridgeBox
			? first
			: { left, right, width: right - left, top: first.top, bottom: last.bottom };
	}

	function curve(x1: number, y1: number, x2: number, y2: number) {
		const middle = (y1 + y2) / 2;
		return `M ${x1} ${y1} C ${x1} ${middle}, ${x2} ${middle}, ${x2} ${y2}`;
	}

	function feedbackCurve(x1: number, y1: number, x2: number, y2: number) {
		const middle = (y1 + y2) / 2;
		const xOffset = 12;
		return `M ${x1} ${y1} C ${x1 + xOffset} ${middle}, ${x2 - xOffset} ${middle}, ${x2} ${y2}`;
	}

	function updateLines() {
		const origin = root.getBoundingClientRect();
		const nodes = pathNodes();
		lines = nodes.slice(0, -1).map((source, index) => {
			const target = nodes[index + 1];
			if (target.feedback) {
				return { questionId: undefined, d: '' };
			}
			const firstBridgeToExercise = source.bridgeBox && target.questionId && !target.bridgeBox;
			const from = bounds(source);
			const to = bounds(target);
			const fromRatio = source.bridgeBox ? 0.5 : attachment(source.elements[0], 'bottom');
			const toRatio = target.bridgeBox ? 0.5 : attachment(target.elements[0], 'top');
			return {
				questionId: firstBridgeToExercise ? undefined : (source.questionId ?? target.questionId),
				d:
					source.feedback || target.feedback
						? feedbackCurve(
								from.left + from.width * fromRatio - origin.left,
								from.bottom - origin.top,
								to.left + to.width * toRatio - origin.left,
								to.top - origin.top
							)
						: curve(
								from.left + from.width * fromRatio - origin.left,
								from.bottom - origin.top,
								to.left + to.width * toRatio - origin.left,
								to.top - origin.top
							)
			};
		});
	}

	onMount(() => {
		let frame = 0;
		frame = requestAnimationFrame(updateLines);
		const updateOnFeedbackDemo = () => {
			for (const delay of [0, 340]) {
				window.setTimeout(() => {
					cancelAnimationFrame(frame);
					frame = requestAnimationFrame(updateLines);
				}, delay);
			}
		};
		window.addEventListener('exercise-path-update', updateOnFeedbackDemo);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener('exercise-path-update', updateOnFeedbackDemo);
		};
	});
</script>

<div bind:this={root} class={['exercise-path', { 'exercise-path-plain': plain }]}>
	<svg class="exercise-path-lines" width="100%" height="100%" aria-hidden="true">
		{#each lines as line}
			{@const course = line.questionId ? courseByQuestionId.get(line.questionId) : undefined}
			{@const answerKey =
				line.questionId && course ? answerStorageKey(course.id, line.questionId) : line.questionId}
			{@const pending = Boolean(answerKey && !$progress.answers[answerKey])}
			<path
				data-question-id={line.questionId}
				d={line.d}
				fill="none"
				stroke="var(--path-line-color, #111827)"
				stroke-dasharray={pending ? '7 7' : 'none'}
				stroke-width="2"
			/>
		{/each}
	</svg>
	<div bind:this={content} class="exercise-path-content prose max-w-none">
		{@render children()}
		{#if navigation}
			<ExerciseBridge title={navigationTitle ?? 'Continue'} noReporting showInToc={false}>
				<h2>{navigationTitle ?? 'Continue'}</h2>
				<div class="bridge-navigation">{@render navigation()}</div>
			</ExerciseBridge>
		{/if}
	</div>
</div>

<style>
	.exercise-path {
		--exercise-path-gap: clamp(9rem, 18vw, 15rem);
		position: relative;
	}

	.exercise-path-lines {
		position: absolute;
		inset: 0;
		overflow: visible;
		pointer-events: none;
	}

	.exercise-path-plain .exercise-path-lines {
		display: none;
	}

	:global(
		.exercise-path-plain
			.exercise-path-content
			> :is(.exercise-card, .exercise-feedback, .exercise-bridge)
	) {
		margin-top: 1.25rem;
		margin-inline: 0;
	}

	:global(.exercise-path-plain .exercise-path-content > .exercise-bridge .bridge-box),
	:global(.exercise-path-plain .exercise-path-content > .exercise-bridge .bridge-box-wide) {
		--bridge-width: 70%;
		width: var(--bridge-width);
		max-width: 100%;
		margin-left: 0;
		margin-right: auto;
		text-align: left;
	}

	:global(
		.exercise-path-content
			> :is(.exercise-card, .exercise-feedback, .exercise-bridge)
			+ :not(.exercise-feedback)
	),
	:global(
		.exercise-path-content
			> .exercise-card
			~ :not(.exercise-card, .exercise-feedback, .exercise-bridge)
			+ :is(.exercise-card, .exercise-bridge)
	) {
		margin-top: var(--exercise-path-gap);
	}
</style>
