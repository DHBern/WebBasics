import type { CourseSectionDefinition } from '../../types.ts';
import { dragAndDrop, mcq } from '../../exercise-normalization.ts';

export const advancedGridAndFlexboxSection: CourseSectionDefinition = {
	id: 'advanced-grid-and-flexbox',
	title: 'Advanced Concepts: Grid and Flexbox',
	questions: {
		'layout-axis': dragAndDrop({
			title: 'Flexbox or grid?',
			question:
				'Match each layout task to the system that is usually the clearest fit.',
			items: [
				{ id: 'row-buttons', text: 'Arrange buttons in a single row and distribute the space between them' },
				{ id: 'page-areas', text: 'Define named areas for a header, main content, sidebar, and footer' },
				{ id: 'card-wrap', text: 'Wrap cards across multiple rows as the container becomes narrower' },
				{ id: 'fixed-columns', text: 'Create a layout with equal columns and rows' }
			],
			targets: [
				{ id: 'flexbox', label: 'Flexbox' },
				{ id: 'grid', label: 'Grid' }
			],
			answerKey: {
				'row-buttons': 'flexbox',
				'page-areas': 'grid',
				'card-wrap': 'flexbox',
				'fixed-columns': 'grid'
			},
			feedback:
				'Flexbox distributes and aligns items along a main axis, and it is especially useful for toolbars or wrapping lists. Grid defines rows and columns and is especially useful for whole-page or two-dimensional layouts.'
		}),
		'flex-axis': mcq({
			title: 'Flexbox direction',
			question: 'Which declaration makes flex items run in a row from left to right by default?',
			options: [
				{ id: 'row', text: '`flex-direction: row;`', correct: true },
				{ id: 'column', text: '`flex-direction: column;`', correct: false },
				{ id: 'grid-row', text: '`grid-row: 1;`', correct: false },
				{ id: 'display-block', text: '`display: block;`', correct: false }
			],
			feedback:
				'The default flex direction is `row`, so items are placed along the horizontal main axis. `column` changes that axis to vertical. `grid-row` and `display: block` belong to different layout systems or modes.'
		})
	}
};
