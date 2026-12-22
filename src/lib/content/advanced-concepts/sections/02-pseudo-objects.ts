import type { CourseSectionDefinition } from '../../types.ts';
import { mcq } from '../../exercise-normalization.ts';

export const pseudoObjectsSection: CourseSectionDefinition = {
	id: 'pseudo-objects',
	title: 'Pseudo-Objects',
	questions: {
		'pseudo-element-hover': mcq({
			title: 'Hovering pseudo-elements',
			question: [
				'Why will this code not work as expected?',
				'```css\n.important::before {\n  content: "⚠️";\n  position: relative;\n  margin-right: 5px;\n  opacity: 1;\n}\n\n.important:hover {\n  background-color: lightskyblue;\n}\n\n.important::after:hover {\n  background-color: green;\n}\n```'
			],
			options: [
				{
					id: 'pseudo-not-hovered',
					text: '`::before` and `::after` are pseudo-elements, not independently selectable HTML elements, so `::after:hover` does not create an expected hover state for the generated element.',
					correct: true
				},
				{
					id: 'hover-parent',
					text: 'Use `.important:hover::after` to style the generated `::after` content while the real `.important` element is hovered.',
					correct: true
				},
				{
					id: 'content-before-only',
					text: '`content` is only supported by `::before`, never by `::after`.',
					correct: false
				},
				{
					id: 'opacity-invalid',
					text: '`opacity: 1` makes the pseudo-element invisible.',
					correct: false
				}
			],
			feedback:
				'Pseudo-elements are generated content around a real element. They are not separate HTML elements that can independently receive `:hover`. Use `.important:hover::after` to style `::after` while the real `.important` element is hovered.'
		})
	}
};
