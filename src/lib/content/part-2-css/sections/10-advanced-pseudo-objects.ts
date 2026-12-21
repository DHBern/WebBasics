import type { CourseSectionDefinition } from '../../types.ts';
import { mcq } from '../../exercise-normalization.ts';

export const advancedPseudoObjectsSection: CourseSectionDefinition = {
	id: 'advanced-pseudo-objects',
	title: 'Advanced Concepts: Pseudo-Objects',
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
					id: 'content-before-only',
					text: '`content` is only supported by `::before`, never by `::after`.',
					correct: false
				},
				{
					id: 'opacity-invalid',
					text: '`opacity: 1` makes the pseudo-element invisible.',
					correct: false
				},
				{
					id: 'hover-before-after',
					text: 'Use `.important:hover::after` to style the generated `::after` content while the real `.important` element is hovered.',
					correct: true
				},
				{
					id: 'hover-parent-only',
					text: 'The `.important:hover` rule is invalid, so hovering `.important` cannot change its background.',
					correct: false
				}
			],
			feedback:
				'Pseudo-elements such as `::before` and `::after` add generated content around an element, but they are not separate HTML elements that users can select independently. Hover the real `.important` element and then style the pseudo-element: `.important:hover::after { background-color: green; }`.\n\nThe original `.important:hover` rule is valid and changes the element itself to a light-sky-blue background. It does not make `::after:hover` an independent, reliably hoverable target.'
		})
	}
};
