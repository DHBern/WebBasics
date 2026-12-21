import type { CourseSectionDefinition } from '../../types.ts';
import { dragAndDrop, mcq } from '../../exercise-normalization.ts';

export const advancedFlowSection: CourseSectionDefinition = {
	id: 'advanced-flow',
	title: 'Advanced Concepts: Flow',
	questions: {
		'position-behaviour': dragAndDrop({
			title: 'Match positioning behaviour',
			question:
				'CSS positioning changes how an element participates in page flow. Match each position value with the behaviour that best describes it.',
			items: [
				{ id: 'static', text: '`static`' },
				{ id: 'relative', text: '`relative`' },
				{ id: 'absolute', text: '`absolute`' },
				{ id: 'fixed', text: '`fixed`' },
				{ id: 'sticky', text: '`sticky`' }
			],
			targets: [
				{ id: 'normal-flow', label: 'Uses normal flow and is not shifted by offsets' },
				{ id: 'visual-offset', label: 'Keeps its place in flow but can be visually shifted' },
				{ id: 'containing-block', label: 'Leaves normal flow and is positioned by a containing block' },
				{ id: 'viewport', label: 'Leaves normal flow and remains positioned relative to the viewport' },
				{ id: 'scroll-threshold', label: 'Starts in flow, then sticks after crossing a scroll threshold' }
			],
			answerKey: {
				static: 'normal-flow',
				relative: 'visual-offset',
				absolute: 'containing-block',
				fixed: 'viewport',
				sticky: 'scroll-threshold'
			},
			feedback:
				'`static` is normal flow. `relative` occupies its original flow position while offsets visually shift it. `absolute` is removed from normal flow and positioned relative to an appropriate ancestor or the initial containing block. `fixed` is positioned relative to the viewport and generally stays in place when the page scrolls. `sticky` begins in normal flow and stays at a defined threshold while scrolling within its containing block.'
		}),
		'flow-position-choice': mcq({
			title: 'When positioning is needed',
			question: 'An article has a main heading followed by several paragraphs. Which approach should usually come first?',
			options: [
				{
					id: 'normal-flow',
					text: 'Use normal document flow and adjust margins or spacing.',
					correct: true
				},
				{
					id: 'absolute-everything',
					text: 'Position every paragraph absolutely.',
					correct: false
				},
				{
					id: 'fixed-everything',
					text: 'Position every paragraph fixed.',
					correct: false
				},
				{
					id: 'random-offset',
					text: 'Offset every element until it looks correct.',
					correct: false
				}
			],
			feedback:
				'Normal flow is the most robust default for document content. Positioning is useful for special cases such as overlays or detached controls. It should not replace normal layout for every article element.'
		})
	}
};
