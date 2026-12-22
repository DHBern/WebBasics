import type { CourseSectionDefinition } from '../../types.ts';
import { dragAndDrop, input, mcq } from '../../exercise-normalization.ts';

export const selectorsAndCombinatorsSection: CourseSectionDefinition = {
	id: 'selectors-and-combinators',
	title: 'Selectors and Combinators',
	questions: {
		'paragraph-selector-matching': dragAndDrop({
			title: 'Selectors',
			question:
				'Drag the selectors to a matching paragraph. If a selector matches multiple paragraphs, you can freely choose, where you place it. For example, `p` may be placed next to any paragraph.',
			items: [
				{
					id: 'selector-p',
					text: '`p`',
					targetIds: [
						'target-p',
						'target-intro',
						'target-two-classes',
						'target-id',
						'target-language',
						'target-class-language',
						'target-id-class',
						'target-data',
						'target-combined',
						'target-hidden'
					]
				},
				{ id: 'selector-intro', text: '`p.intro`', targetIds: ['target-intro', 'target-two-classes', 'target-class-language'] },
				{ id: 'selector-two-classes', text: '`p.intro.featured`' },
				{ id: 'selector-id', text: '`p#summary`', targetIds: ['target-id', 'target-id-class'] },
				{ id: 'selector-language', text: '`p[lang="en"]`', targetIds: ['target-language', 'target-class-language'] },
				{ id: 'selector-class-language', text: '`p.intro[lang="en"]`' },
				{ id: 'selector-id-class', text: '`p#summary.featured`' },
				{ id: 'selector-data', text: '`p.note[data-topic="css"]`' },
				{ id: 'selector-combined', text: '`p#warning.important[lang="de"]`' },
				{ id: 'selector-hidden', text: '`p[hidden]`' },
				{ id: 'selector-featured', text: '`p.featured`', targetIds: ['target-two-classes', 'target-id-class'] },
				{ id: 'selector-featured-only', text: '`.featured`', targetIds: ['target-two-classes', 'target-id-class'] },
				{ id: 'selector-universal-language', text: '`*[lang="en"]`', targetIds: ['target-language', 'target-class-language'] },
				{ id: 'selector-warning-id', text: '`#warning`', targetIds: ['target-combined'] },
				{ id: 'selector-hidden-attribute', text: '`[hidden]`', targetIds: ['target-hidden'] }
			],
			targets: [
				{ id: 'target-p', label: 'Plain paragraph', displayText: '`<p>Plain paragraph</p>`' },
				{ id: 'target-intro', label: 'Intro paragraph', displayText: '`<p class="intro">Intro paragraph</p>`' },
				{ id: 'target-two-classes', label: 'Featured intro', displayText: '`<p class="intro featured">Featured intro</p>`' },
				{ id: 'target-id', label: 'Summary', displayText: '`<p id="summary">Summary</p>`' },
				{ id: 'target-language', label: 'English paragraph', displayText: '`<p lang="en">English paragraph</p>`' },
				{ id: 'target-class-language', label: 'English intro', displayText: '`<p class="intro" lang="en">English intro</p>`' },
				{ id: 'target-id-class', label: 'Featured summary', displayText: '`<p id="summary" class="featured">Featured summary</p>`' },
				{ id: 'target-data', label: 'CSS note', displayText: '`<p class="note" data-topic="css">CSS note</p>`' },
				{ id: 'target-combined', label: 'German warning', displayText: '`<p id="warning" class="important" lang="de">German warning</p>`' },
				{ id: 'target-hidden', label: 'Hidden paragraph', displayText: '`<p hidden>Hidden paragraph</p>`' }
			],
			answerKey: {
				'selector-p': 'target-p',
				'selector-intro': 'target-intro',
				'selector-two-classes': 'target-two-classes',
				'selector-id': 'target-id',
				'selector-language': 'target-language',
				'selector-class-language': 'target-class-language',
				'selector-id-class': 'target-id-class',
				'selector-data': 'target-data',
				'selector-combined': 'target-combined',
				'selector-hidden': 'target-hidden',
				'selector-featured': 'target-two-classes',
				'selector-featured-only': 'target-two-classes',
				'selector-universal-language': 'target-language',
				'selector-warning-id': 'target-combined',
				'selector-hidden-attribute': 'target-hidden'
			},
			feedback:
				'Combined selectors like `p.intro.featured` or `p#summary.featured` require every part of the selector to match the same element. The more parts you combine, the more specific the selector becomes. We will come back to specificity in later exercises.'
		}),
		'css-dinner-feedback': input({
			title: "Let's have CSS Diner",
			question: [
				'Play the **first 10 levels** of [CSS Diner](https://flukeout.github.io/), which let you practice how to use descendant selectors, combinators, and selector lists. The sidebar keeps you covered with all you need to solve the exercises.',
				'Then write one word to a few sentences, about your learning experience.'
			]
		}),
		'class-selector-reuse': mcq({
			title: 'Reusing selectors',
			question: 'Which selector best reuses the same style for many paragraphs?',
			options: [
				{ id: 'class', text: `.intro`, correct: true },
				{ id: 'type', text: `p`, correct: false },
				{ id: 'id', text: `#intro`, correct: false },
				{ id: 'attribute', text: `[data-intro-type]`, correct: false }
			],
			feedback:
			[
				"A class selector can be reused on several elements: `.intro { ... }` styles every element assigned `class=\"intro\"`.",
				"The element selector `p` targets each and every paragraph, so it might be too broad.",
				"An ID `#intro` should identify only one element. HTML with multiple elements sharing the same ID is invalid. While it may still render in the browser, selectors can behave in unexpected ways, so don't rely on it.",
				"Selecting by data-attribute (e.g. `[data-intro-type=\"reviewed_by_editors\"]`) can be handy, if you want to differenciate between more than just two states. However, depending on your logic and context it might be better to split the logic in multiple classes (e.g. `.intro.by_editors` and `.intro.is_reviewed`)."
			]
		}),
		'overly-specific-selectors': mcq({
			title: 'Judge this selector',
			question:
				'```css\nbody article.latest p.intro {\n  background-color: blue;\n}\n```',
			options: [
				{
					id: 'invalid-css',
					text: 'This CSS is invalid',
					correct: false
				},
				{
					id: 'breaks-easy',
					text: 'This CSS will likely break.',
					correct: true
				},
				{
					id: 'avoid-overly-specific',
					text: 'This is correct CSS. But the selector is overly-specific.',
					correct: true
				},
				{
					id: 'paragraphs-have-no-color',
					text: 'Paragraphs cannot have a background color.',
					correct: false
				}
			],
			feedback: [
				'The selector is valid CSS, but it is tightly coupled to a long chain of elements and classes. It only matches a `p.intro` inside `article.latest` inside `body`. This makes it more difficult to reuse or maintain than a shorter selector. Prefer selectors that target the element you need with only as much specificity as necessary.',
				'See [Avoid overly-specific selectors](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Organizing#avoid_overly-specific_selectors) in MDN for further reading.'
			]
		})
	}
};
