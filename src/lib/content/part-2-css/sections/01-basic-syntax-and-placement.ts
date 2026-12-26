import type { CourseSectionDefinition } from '../../types.ts';
import { dragAndDrop, mcq, mcqOption } from '../../exercise-normalization.ts';

export const basicSyntaxAndPlacementSection: CourseSectionDefinition = {
	id: 'basic-syntax-and-placement',
	title: 'Basic Syntax and Placement',
	questions: {
		'placement': dragAndDrop({
			title: 'Placing CSS in HTML',
			question: 'CSS can be placed in different ways within an HTML document: inline, internal, and external. Match the three code examples with their placement types.',
			items: [
				{ id: 'inline', text: 'Inline styling' },
				{ id: 'internal', text: 'Internal style tag' },
				{ id: 'external', text: 'External script' }
			],
			targets: [
				{ id: 'inline-target', label: 'Inline', displayText: 'style="..."' },
				{ id: 'internal-target', label: 'Internal', displayText: '<style>...</style>' },
				{ id: 'external-target', label: 'External', displayText: '<link rel="stylesheet" href="...">' }
			],
			answerKey: {
				inline: 'inline-target',
				internal: 'internal-target',
				external: 'external-target'
			},
			codeExamples: {
				'external-target': `<!DOCTYPE html>
<html>
<head>
<link rel="stylesheet" href="mystyle.css">
</head>
<body>

<h1>This is a heading</h1>
<p>This is a paragraph.</p>

</body>
</html>`,
				'internal-target': `<!DOCTYPE html>
<html>
<head>
<style>
body {
  background-color: linen;
}

h1 {
  color: maroon;
  margin-left: 40px;
}
</style>
</head>
<body>

<h1>This is a heading</h1>
<p>This is a paragraph.</p>

</body>
</html>`,
				'inline-target': `<!DOCTYPE html>
<html>
<body>

<h1 style="color:blue;text-align:center;">This is a heading</h1>
<p style="color:red;">This is a paragraph.</p>

</body>
</html>`
			},
			'feedback': "Which way you should choose depends on the size of your project. Importantly, you don't have to choose just one way: inline styles, an internal <style> block, and an external stylesheet can all be used together."
		}),

		'basic-syntax': dragAndDrop({
			title: 'CSS Syntax',
			question: 'Place each label in the matching part of this nested CSS example.',
			items: [
				{ id: 'card-selector', text: 'Card selector' },
				{ id: 'text-color', text: 'Text color: navy' },
				{ id: 'card-padding', text: 'Card padding: 1rem' },
				{ id: 'title-selector', text: 'Title nested selector' },
				{ id: 'title-size', text: 'Title font size: 2rem' },
				{ id: 'featured-selector', text: 'Featured nested selector' },
				{ id: 'featured-background', text: 'Featured card background: lightyellow' }
			],
			targets: [
				{ id: 'card-selector-slot', label: 'Card selector', displayText: '.card' },
				{ id: 'text-color-slot', label: 'Text color: navy', displayText: 'color: navy;' },
				{ id: 'card-padding-slot', label: 'Card padding: 1rem', displayText: 'padding: 1rem;' },
				{ id: 'title-selector-slot', label: 'Title nested selector', displayText: '.title' },
				{ id: 'title-size-slot', label: 'Title font size: 2rem', displayText: 'font-size: 2rem;' },
				{ id: 'featured-selector-slot', label: 'Featured nested selector', displayText: '&.featured' },
				{ id: 'featured-background-slot', label: 'Featured card background: lightyellow', displayText: 'background-color: lightyellow;' }
			],
			answerKey: {
				'card-selector': 'card-selector-slot',
				'text-color': 'text-color-slot',
				'card-padding': 'card-padding-slot',
				'title-selector': 'title-selector-slot',
				'title-size': 'title-size-slot',
				'featured-selector': 'featured-selector-slot',
				'featured-background': 'featured-background-slot'
			},
			feedback:
				'A CSS rule starts with a selector and has a declaration block in braces. Each declaration pairs a property with a value. In this example, `&.featured` nests a selector that matches an element when it has both the outer `.card` context and the `.featured` class. `.title` is another nested selector that targets a title inside `.card`. The nesting selector `&` refers to the parent selector, so `&.featured` represents `.card.featured`.'
		})
	}
};
