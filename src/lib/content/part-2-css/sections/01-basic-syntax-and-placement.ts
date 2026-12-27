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
			question: 'Place each label in the matching part of this CSS example.',
			blocks: [
				{
					type: 'markdown',
					text: '```html\n<div class="card">\n  <h2 class="title">Standard card</h2>\n  <p>Lorem ipsum dolor sit amet.</p>\n</div>\n\n<div class="card featured">\n  <h2 class="title">Featured card</h2>\n  <p>Lorem ipsum dolor sit amet.</p>\n</div>\n```'
				}
			],
			items: [
				{ id: 'card-selector', text: 'Card selector' },
				{ id: 'text-color', text: 'Color declaration of card' },
				{ id: 'card-padding', text: 'Padding declaration of card' },
				{ id: 'title-selector', text: 'Title selector' },
				{ id: 'title-size', text: 'Font size declaration of title' },
				{ id: 'featured-selector', text: 'Featured card selector' },
				{ id: 'featured-background', text: 'Background color declaration of featured card' }
			],
			targets: [
				{ id: 'card-selector-slot', label: 'Card selector', displayText: '.card' },
				{ id: 'text-color-slot', label: 'Card text color declaration', displayText: 'color: blue;' },
				{ id: 'card-padding-slot', label: 'Card padding declaration', displayText: 'padding: 1rem;' },
				{ id: 'title-selector-slot', label: 'Card title selector', displayText: '.title' },
				{ id: 'title-size-slot', label: 'Card title font size declaration', displayText: 'font-size: 2rem;' },
				{ id: 'featured-selector-slot', label: 'Featured card selector', displayText: '.card.featured' },
				{ id: 'featured-background-slot', label: 'Featured card background color declaration', displayText: 'background-color: lightyellow;' }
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
			feedback: [
				'A CSS rule starts with a selector and has a declaration block in braces. Each declaration pairs a property with a value.',
				'A `.title` selector matches every element with the `title` class, not only titles inside cards. If only card titles should match, you can write `.card .title` as a descendant selector:\n\n```css\n.card .title {\n  font-size: 2rem;\n}\n```\n\nThe same match can be expressed by nesting `.title` inside `.card`:\n\n```css\n.card {\n  /* other declarations */\n\n  .title {\n    font-size: 2rem;\n  }\n}\n```',
				'The `.card.featured` rule targets elements that have both the `card` and `featured` classes. Alternatively you could also place the featured rule inside the `.card` :\n\n```css\n.card {\n  /* other declarations */\n\n  &.featured {\n    background-color: lightyellow;\n  }\n}\n```\n\nHere `&.featured` is equivalent to `.card.featured`. The nesting selector `&` refers to the parent `.card` selector.',
				'The next section covers CSS selectors in more detail.'
			]
		})
	}
};
