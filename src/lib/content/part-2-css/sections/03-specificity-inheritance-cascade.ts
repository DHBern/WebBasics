import type { CourseSectionDefinition } from '../../types.ts';
import { dragAndDrop, input, mcq } from '../../exercise-normalization.ts';

export const specificityInheritanceCascadeSection: CourseSectionDefinition = {
	id: 'specificity-inheritance-cascade',
	title: 'Handling Conflicts: the Cascade',
	questions: {
		'cascading-origin': dragAndDrop({
			title: 'Origin types',
			question:
			[
				'As already stated in the first section of the CSS course, inline styles, an internal `<style>` block, and external stylesheets can all be used together. Browser default styles and user presets are yet another source of CSS. Depending on where a style is defined,it wins or loses in the cascade.',
				'Place each origin of CSS where it wins or loses in the cascade. Two origins rank at the same level.'
			],
			items: [
				{ id: 'browser-defaults', text: 'Browser defaults' },
				{ id: 'external', text: 'External stylesheet' },
				{ id: 'internal', text: 'Internal `<style>` block' },
				{ id: 'inline', text: 'Inline `style="..."` attribute' }
			],
			targets: [
				{ id: 'browser-target', label: 'Lowest priority (loses)', acceptMultiple: true},
				{ id: 'author-target', label: 'Middle priority', acceptMultiple: true},
				{ id: 'inline-target', label: 'Highest priority (wins)', acceptMultiple: true}
			],
			answerKey: {
				'browser-defaults': 'browser-target',
				external: 'author-target',
				internal: 'author-target',
				inline: 'inline-target'
			},
			feedback:
				'Browser defaults have the lowest priority. Styles defined in an external stylesheet or in an internal `<style>` block are at the same cascade level. An inline `style` attribute has higher priority.\n\nWe will come back to what happens when multiple declarations are set at the same level.'
		}),
		'overpowering-css': input({
			title: 'Overpowering CSS',
			question: [
				'Open your browser’s developer tools (F12, or right-click and choose "Inspect") and try overpowering the background color.',
				'Find the div with class `.course-page-layout` in the DOM and add or change an inline style to overpower the background color supplied by the stylesheet. For example, use `style="background-color: tomato;"`.'
			],
			fields: [
				{ id: 'reload', label: 'What do you observe after reloading the page?' },
				{
					id: 'navigation',
					label: 'What do you observe when navigating away and back? And what does this tell us about the element?'
				}
			],
			feedback: [
				'A page shown on screen is built as a so called **DOM (Document Object Model) tree**: an in-memory representation of HTML elements. This is where you add your temporary inline style.',
				'**Reloading** the page means recreating it from scratch. This restores its stylesheet rules and removes your temporary inline style.',
				'**On navigation**, some elements and pages are exchanged or recreated. This website is built in a way that navigation only replaces the relevant content without affecting the shared background element. Navigating back to the landing page however removes the course background element from the DOM, and your inline style is lost even when returning to this page.'
			]
		}),
		'selector-specificity': dragAndDrop({
			title: 'Specificity',
			question:
				'Place the five selector types by specificity. The more specific a selector is, the higher its priority when applying styles. Two selectors have the same specificity.',
			items: [
				{ id: 'element', text: 'Element selector (`p`)' },
				{ id: 'attribute', text: 'Attribute selector (`[lang]`)' },
				{ id: 'class', text: 'Class selector (`.card`)' },
				{ id: 'id', text: 'ID selector (`#main`)' },
				{ id: 'global', text: 'Global selector (`*`)' }
			],
			targets: [
				{
					id: 'global-specificity',
					label: 'Lowest specificity (loses)',
					acceptMultiple: true
				},
				{
					id: 'element-specificity',
					label: '',
					acceptMultiple: true
				},
				{
					id: 'class-attribute-specificity',
					label: '',
					acceptMultiple: true
				},
				{
					id: 'id-specificity',
					label: 'Highest specificity (wins)',
					acceptMultiple: true
				}
			],
			answerKey: {
				element: 'element-specificity',
				attribute: 'class-attribute-specificity',
				class: 'class-attribute-specificity',
				id: 'id-specificity',
				global: 'global-specificity'
			},
			feedback:[
				'An ID overpowers a class or attribute, and a class or attribute overpowers an element. The element selector loses here, while the ID selector wins. A class and an attribute selector have the same specificity level.',
				'Since selectors in CSS are often some combination of individual selectors (e.g. `p.intro[lang="ro"] span.highlight`), their specificity must be calculated based on the individual components. If you are curious about the precise algorithm, check out the [MDN documentation on specificity](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Specificity#selector_weight_categories). However, for everyday coding practice, this is of minor importance.'
			]
		}),
		'cascade-order': mcq({
			title: 'Order of declarations',
			question: 'Compare the three code variants and select the final heading color for each.',
			blocks: [
				{
					type: 'markdown',
					text: [
						'Assume `external.css` contains:',
						'```css\nh1 {\n  color: red;\n}\n```'
					]
				},
				{
					type: 'component',
					component: 'multiple-styles-grid'
				}
			],
			options: [
				{ id: 'variant-1-green', text: '**1:** `green`', correct: true },
				{ id: 'variant-1-blue', text: '**1:** `blue`', correct: false },
				{ id: 'variant-1-red', text: '**1:** `red`', correct: false },
				{ id: 'variant-2-green', text: '**2:** `green`', correct: true },
				{ id: 'variant-2-blue', text: '**2:** `blue`', correct: false },
				{ id: 'variant-2-red', text: '**2:** `red`', correct: false },
				{ id: 'variant-3-green', text: '**3:** `green`', correct: false },
				{ id: 'variant-3-blue', text: '**3:** `blue`', correct: false },
				{ id: 'variant-3-red', text: '**3:** `red`', correct: true }
			],
			feedback: [

				'**1:** The external stylesheet is loaded first, then the internal `<style>` block declares `blue` and later `green`. The later declaration in the internal block wins, so `green` is the final color.',
				'**2:** Whether declarations are made in the same rule block or not does not matter. The later one wins at the same cascade level.',
				'**3:** The external stylesheet is loaded last, so it overrides the internal declarations and wins at the same cascade level. `red` is the final color.'
			]
		}),
		'last-wins': mcq({
			title: 'Recap on the full cascade',
			question: "As a consequence of the cascade, does the last declaration always win?",
			options: [
				{ id: 'yes', text: 'Yes', correct: false },
				{ id: 'no', text: 'No', correct: true }
			],
			feedback: [
				'Order matters only when two declarations for the same property have already tied on everything above it: same importance, same origin, same specificity.',
				'In CSS, the resolution order for a given property on a given element is essentially:',
				'1. **Importance** (see below)',
				'2. **Origin** (author, user, or user-agent)',
				'3. **Specificity** (ID, class, attribute, element)',
				'4. **Source order** (later declarations override earlier ones if all above are equal)',
				'You can also think of the cascade in terms of overpowering: Specificity overpowers source order. Origin overpowers specificity. Importance overpowers everything else.'
			]
		}),
		'inheritance-inline-examples': mcq({
			title: 'Inheritance 1',
			question: [
				'Select all matching text colors for the paragraph elements in each code block.',
				'**1:**\n```html\n<div style="color: red\">\n  <p>This text is a paragraph.</p>\n</div>\n```',
				'**2:**\n```html\n<div>\n  <p style=\"color: blue\">This text is a paragraph.</p>\n</div>\n```',
				'**3:**\n```html\n<div style=\"color: red\">\n  <p style=\"color: green\">This text is a paragraph.</p>\n</div>\n```'
			],
			options: [
				{
					id: 'one-red',
					text: '**1:** red',
					correct: true
				},
				{
					id: 'one-black',
					text: '**1:** black (browser default)',
					correct: false
				},
				{
					id: 'two-blue',
					text: '**2:** blue',
					correct: true
				},
				{
					id: 'three-red',
					text: '**3:** red (parent wins)',
					correct: false
				},
				{
					id: 'three-green',
					text: '**3:** green (child wins)',
					correct: true
				},
				{
					id: 'three-black',
					text: '**3:** black (browser fallback due to conflict)',
					correct: false
				}
			],
			feedback: [
				'Inheritance means that some styles on a parent element are passed to child elements. Here, the `<p>` inside the red `<div>` inherits red unless it has its own color.',
				'The paragraph’s own inline style has priority over the inherited value. Thus, the first example is red, the second is blue, and the third is green.'
			]
		}),
		'inheritance-opacity-card': mcq({
			title: 'Debugging exercise',
			question: [
				'Open this code in the [MDN Playground](https://developer.mozilla.org/en-US/play). What goes wrong, and how would you fix the second card?',
				'```html\n<html lang="en">\n<head>\n<style>\n.container {\n  display: flex;\n  flex-wrap: wrap;\n  column-gap: 20px;\n  row-gap: 20px;\n}\n.card {\n  background-color: rgb(0,0,255);\n  padding: 20px;\n  border-radius: 8px;\n  min-width: 300px;\n\n  h2 {\n    color: black;\n  }\n\n  p {\n    color: black;\n    font-size: 14px;\n  }\n}\n.card--second {\n  opacity: 0.2;\n}\n</style>\n</head>\n<body>\n  <div class="container">\n    <div class="card card--first\">\n      <h2>First Card</h2>\n      <p>This text lacks contrast to its background.</p>\n    </div>\n    <div class="card card--second">\n      <h2>Second Card</h2>\n      <p>Well, this is not what I wanted...</p>\n    </div>\n  </div>\n</body>\n</html>\n```',
				'Select all statements that are true.'
			],
			options: [
				{
					id: 'inheritance-problem',
					text: 'The heading and paragraph inside the second card inherit the card\’s opacity.',
					correct: false
				},
				{
					id: 'background-first-card',
					text: '`background-color` is only applied to the first card, so it must be added to `.card--second` too.',
					correct: false
				},
				{
					id: 'opacity-children',
					text: '`opacity: 0.2` makes the whole card transparent, including its text.',
					correct: true
				},
				{
					id: 'rgba-background',
					text: 'Use `.card--second { background-color: rgba(0, 0, 255, 0.2); }` instead.',
					correct: true
				},
				{
					id: 'move-elements',
					text: 'Move both headings and paragraphs outside their cards.',
					correct: false
				}
			],
			feedback: [
				'This is a typical mistake with opacity, however it\'s not an inheritance problem. Otherwise, if you inspect the code in the DevTools, `opacity` would show up as an inherited property on the text elements. The fact that it does only show up on the card itself indicates that the issue must be resolved on the card\'s level.',
				'The real problem is that `opacity: 0.2` affects the entire element, not just its background. Unfortunately, there is no separate `background-opacity` property.',
				'Instead, set transparency directly on the color with `rgba()`, for example `.card--second { background-color: rgba(0, 0, 255, 0.2); }`. This changes only the background color\’s transparency while keeping the headings and paragraphs fully opaque.'
			]
		})
	}
};
