import type { CourseSectionDefinition } from '../../types.ts';
import { dragAndDrop, input, mcq } from '../../exercise-normalization.ts';

export const specificityInheritanceCascadeSection: CourseSectionDefinition = {
	id: 'specificity-inheritance-cascade',
	title: 'Handling Conflicts: Specificity, Inheritance and Cascade',
	questions: {
		'cascading-order': dragAndDrop({
			title: 'Cascading order',
			question:
				'Place each source of CSS where it wins or loses in the cascade. Two styles are at the same level.',
			items: [
				{ id: 'browser-defaults', text: 'Browser defaults' },
				{ id: 'external', text: 'External stylesheet' },
				{ id: 'internal', text: 'Internal `<style>` block' },
				{ id: 'inline', text: 'Inline `style` attribute' }
			],
			targets: [
				{ id: 'browser-target', label: 'Lowest priority (loses)' },
				{ id: 'author-target', label: 'Middle priority' },
				{ id: 'inline-target', label: 'Highest priority (wins)' }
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
				'Open your browser’s developer tools (F12, or right-click and choose **Inspect**) and try overpowering the background color.',
				'Find the div with class `.course-page-layout` in the DOM and add or change an inline style to overpower the background color supplied by the stylesheet. For example, use `style="background-color: tomato;"`.'
			],
			fields: [
				{ id: 'reload', label: 'What do you observe after reloading the page?' },
				{
					id: 'navigation',
					label: 'What do you observe when navigating away and back and what does this tell you about the element?'
				}
			],
			feedback: [
				'A page shown on screen is built as a so called **DOM (Document Object Model) tree**: an in-memory representation of HTML elements. Reloading or recreating the page restores its stylesheet rules and removes a temporary inline style you added only to the current DOM element.',
				'On navigation, some elements and pages are exchanged or recreated. This website is built in a way that navigation only replaces the relevant content without affecting the shared background element with `.course-page-layout`. Navigating back to the landing page however removes the background element from the DOM, and your inline style is lost even when returning to this page.'
			]
		}),
		'multiple-styles-same-level': mcq({
			title: 'Multiple styles on the same level',
			question: [
				'Compare the three variants and select the final heading color for each.'
			],
			options: [
				{ id: 'variant-1-green', text: '**1:** `green`', correct: true },
				{ id: 'variant-1-blue', text: '**1:** `blue`', correct: false },
				{ id: 'variant-1-red', text: '**1:** `red`', correct: false },
				{ id: 'variant-2-green', text: '**2:** `green`', correct: true },
				{ id: 'variant-2-blue', text: '**2:** `blue`', correct: false },
				{ id: 'variant-2-red', text: '**2:** `red`', correct: false },
				{ id: 'variant-3-red', text: '**3:** `red`', correct: true },
				{ id: 'variant-3-green', text: '**3:** `green`', correct: false },
				{ id: 'variant-3-blue', text: '**3:** `blue`', correct: false }
			],
			feedback: [
				'**1:** The external stylesheet is loaded first, then the internal `<style>` block declares `blue` and later `green`. The later declaration in the internal block wins, so `green` is the final color.',
				'**2:** Both declarations are in the same rule block. `green` appears last, so it overrides `blue` and wins.',
				'**3:** The internal block appears first, and the external stylesheet is loaded afterward. The external `h1` rule wins at the same cascade level, so `red` is the final color.',
				'The full order is more complicated than “last command wins,” because specificity and source priority are considered too.'
			]
		}),
		'selector-specificity': dragAndDrop({
			title: 'The four selector types',
			question:
				'Place the selector types where they win or lose by specificity. Element, class, attribute, and ID belong to one of these groups.',
			items: [
				{ id: 'element', text: 'Element: `p`' },
				{ id: 'attribute', text: 'Attribute: `[lang]`' },
				{ id: 'class', text: 'Class: `.card`' },
				{ id: 'id', text: 'ID: `#main`' }
			],
			targets: [
				{ id: 'element-specificity', label: 'Loses to every other selector type' },
				{ id: 'class-attribute-specificity', label: 'Wins over elements, loses to IDs' },
				{ id: 'id-specificity', label: 'Wins over every other selector type' }
			],
			answerKey: {
				element: 'element-specificity',
				attribute: 'class-attribute-specificity',
				class: 'class-attribute-specificity',
				id: 'id-specificity'
			},
			feedback:
				'Specificity decides which selector overpowers another. An ID overpowers a class or attribute, and a class or attribute overpowers an element. The element selector loses here, while the ID selector wins.\n\nIf two selectors have the same specificity, the one that appears later in the CSS wins. That is why source order matters at equal specificity.\n\nA class and an attribute selector have the same specificity level.\n\n```css\np { color: gray; }        /* element */\n.card { color: blue; }    /* class */\n[lang] { color: green; }  /* attribute */\n#main { color: red; }     /* ID */\n```\n\nAn element with `id=\"main\"`, `class=\"card\"`, and `lang=\"en\"` will be red.'
		}),
		'inheritance-inline-examples': mcq({
			title: 'Inheritance 1',
			question: [
				'Which text color is inherited or overridden in each example?',
				'**1:**\n```html\n<div style="color: red\">\n  <p>This text is a paragraph.</p>\n</div>\n```',
				'**2:**\n```html\n<div>\n  <p style=\"color: blue\">This text is a paragraph.</p>\n</div>\n```',
				'**3:**\n```html\n<div style=\"color: red\">\n  <p style=\"color: green\">This text is a paragraph.</p>\n</div>\n```',
				'Choose the matching result for the paragraph text in all three examples.'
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
				'The paragraph’s own inline style has priority over the inherited value. Thus, the first example is red, the second is blue, and the third is green.',
				'Code 2 has no styled parent here, so its blue color comes directly from the paragraph.'
			]
		}),
		'inheritance-opacity-card': mcq({
			title: 'Inheritance 2: Cards and contrast',
			question: [
				'Open this code in the [MDN Playground](https://developer.mozilla.org/en-US/play). What goes wrong, and how would you fix the second card?',
				'```html\n<html lang="en">\n<head>\n<style>\n.container {\n  display: flex;\n  flex-wrap: wrap;\n  column-gap: 20px;\n  row-gap: 20px;\n}\n.card {\n  background-color: rgb(0,0,255);\n  padding: 20px;\n  border-radius: 8px;\n  min-width: 300px;\n\n  h2 {\n    color: black;\n  }\n\n  p {\n    color: black;\n    font-size: 14px;\n  }\n}\n.card--second {\n  opacity: 0.2;\n}\n</style>\n</head>\n<body>\n  <div class="container">\n    <div class="card card--first\">\n      <h2>First Card</h2>\n      <p>This text lacks contrast to its background</p>\n    </div>\n    <div class="card card--second">\n      <h2>Second Card</h2>\n      <p>Well, this is not what I wanted...</p>\n    </div>\n  </div>\n</body>\n</html>\n```',
				'Select all statements that are true.'
			],
			options: [
				{
					id: 'background-first-card',
					text: '`background-color` is only applied to the first card, so it must be added to `.card--second` too.',
					correct: false
				},
				{
					id: 'opacity-children',
					text: '`opacity: 0.2` makes the whole card—including its text—transparent.',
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
				'This is a typical mistake: `.card` already gives both cards a blue background, but `opacity: 0.2` accidentally affects the whole second card, including its text.',
				'Unfortunately, there is no separate `background-opacity` property. Set transparency directly on the color with `rgba()`, for example `.card--second { background-color: rgba(0, 0, 255, 0.2); }`.',
				'This changes only the background’s transparency while keeping the headings and paragraphs fully opaque.'
			]
		})
	}
};
