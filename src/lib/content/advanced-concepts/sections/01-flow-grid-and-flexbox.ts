import type { CourseSectionDefinition } from '../../types.ts';
import { dragAndDrop } from '../../exercise-normalization.ts';

export const flowGridAndFlexboxSection: CourseSectionDefinition = {
	id: 'flow-grid-and-flexbox',
	title: 'Flow, Grid and Flexbox',
	questions: {
		'flow-position-use-cases': dragAndDrop({
			title: 'Position values in practice',
			question:
				'Match typical layout and interface use cases with the CSS position value that fits best.',
			items: [
				{ id: 'article-content', text: 'Main article paragraphs and headings in document order' },
				{ id: 'list-spacing', text: 'A list whose items retain normal spacing and just need a small visual nudge' },
				{ id: 'card-badge', text: 'A notification badge placed in the corner of a card' },
				{ id: 'dropdown-menu', text: 'A dropdown menu anchored to a button' },
				{ id: 'dialog-close', text: 'A close button positioned inside a dialog' },
				{ id: 'fixed-navigation', text: 'A navigation bar that remains visible while the page scrolls' },
				{ id: 'cookie-banner', text: 'A cookie banner anchored to the viewport' },
				{ id: 'section-heading', text: 'A section heading that sticks while that section scrolls' },
				{ id: 'table-header', text: 'A table header that remains visible while the table scrolls' }
			],
			targets: [
				{ id: 'static', label: '`static`', acceptMultiple: true },
				{ id: 'relative', label: '`relative`', acceptMultiple: true },
				{ id: 'absolute', label: '`absolute`', acceptMultiple: true },
				{ id: 'fixed', label: '`fixed`', acceptMultiple: true },
				{ id: 'sticky', label: '`sticky`', acceptMultiple: true }
			],
			answerKey: {
				'article-content': 'static',
				'list-spacing': 'relative',
				'card-badge': 'absolute',
				'dropdown-menu': 'absolute',
				'dialog-close': 'absolute',
				'fixed-navigation': 'fixed',
				'cookie-banner': 'fixed',
				'section-heading': 'sticky',
				'table-header': 'sticky'
			},
			feedback:
				'Use `static` for ordinary document content. `relative` keeps an element in normal flow but allows a small visual offset. `absolute` removes an element from flow and positions it relative to an appropriate containing block. `fixed` follows the viewport. `sticky` begins in flow and remains at a threshold while scrolling within its containing block.'
		}),
		'layout-axis': dragAndDrop({
			title: 'Flexbox or grid?',
			question: 'Match each layout task to the system that is usually the clearest fit.',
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
				'Flexbox distributes and aligns items along a main axis and is useful for toolbars or wrapping lists. Grid defines rows and columns and is useful for whole-page or two-dimensional layouts.'
		})
	}
};
