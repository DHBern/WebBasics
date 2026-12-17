import type { CourseSectionDefinition } from '../../types.ts';
import { input, mcq } from '../../exercise-normalization.ts';

export const selectorsAndCombinatorsSection: CourseSectionDefinition = {
	id: 'selectors-and-combinators',
	title: 'Selectors and Combinators',
	questions: {
		'css-dinner-feedback': input({
			title: 'CSS Diner',
			question:
				'Play the **first 10 levels** of [CSS Diner](https://flukeout.github.io/) and write one sentence describing what you noticed about CSS selectors.'
		}),
		'overly-specific-selectors': mcq({
			title: 'Judge this selector',
			question:
				'```css\nbody article.myarticle p.myintro {\n  border: 1px solid #cccccc;\n}\n```',
			options: [
				{
					id: 'breaks-css',
					text: 'This CSS will break',
					correct: false
				},
				{
					id: 'totally-fine',
					text: 'This is correct CSS and totally fine.',
					correct: false
				},
				{
					id: 'avoid-overly-specific',
					text: 'This is correct CSS. However, one should avoid overly-specific selectors.',
					correct: true
				}
			],
			feedback: [
				'The selector is valid CSS, but it is tightly coupled to a long chain of elements and classes. It only matches a `p.myintro` inside `article.myarticle` inside `body`, and it is more difficult to reuse or maintain than a shorter selector.',
				'Prefer selectors that target the element you need with only as much specificity as necessary. See [Avoid overly-specific selectors](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Organizing#avoid_overly-specific_selectors) in MDN for further reading.'
			]
		})
	}
};
