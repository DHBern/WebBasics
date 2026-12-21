import type { CourseSectionDefinition } from '../../types.ts';
import { dragAndDrop, mcq, mcqOption } from '../../exercise-normalization.ts';

export const basicSyntaxAndPlacementSection: CourseSectionDefinition = {
	id: 'basic-syntax-and-placement',
	title: 'Basic Syntax and Placement',
	questions: {
		'placement': dragAndDrop({
			title: 'Placing CSS in HTML //!OK',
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
			title: 'Basic Syntax //!TODO',
			question: 'CSS consists of a selector, atttributes and values. In newer versions of CSS selectors can be nested.',
			items: [
				{ id: 'selector', text: 'selector' },
				{ id: 'attribute-1', text: 'attribute-1' },
				{ id: 'attribute-2', text: 'attribute-2' },
				{ id: 'value-1', text: 'value-1' },
				{ id: 'value-2', text: 'value-2' }
			],
			targets: [
				{ id: 'selector', label: 'selector', displayText: '' },
				{ id: 'attribute-1', label: 'attribute-1', displayText: '' },
				{ id: 'attribute-2', label: 'attribute-2', displayText: '' },
				{ id: 'value-1', label: 'value-1', displayText: '' },
				{ id: 'value-2', label: 'value-2', displayText: '' }
			],
			answerKey: {
				selector: 'selector',
				"attribute-1": 'attribute-1',
				"attribute-2": 'attribute-2',
				"value-1": 'value-1',
				"value-2": 'value-2'
			}
		})
	}
};
