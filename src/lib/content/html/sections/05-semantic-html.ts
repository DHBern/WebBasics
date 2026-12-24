import type { CourseSectionDefinition } from '../../types.ts';
import { mcq, input } from '../../exercise-normalization.ts';

export const semanticHtmlSection: CourseSectionDefinition = {
	id: 'semantic-html',
	title: 'Semantic HTML',
	questions: {
		'semantic-definition': input({
			title: 'Explain in your own words',
			question: [
				'Think of three HTML elements you know (you can use this [full list of HTML elements](https://www.w3schools.com/tags/ref_byfunc.asp)). **Reflect on their semantic meaning and explain what distinguishes them from `<div>` and `<span>`.**',
				'For your learning outcome it\'s important you answer in your own words before you continue to the next exercise. If you are really unsure, you can [catch up here](https://scrimba.com/frontend-path-c0j/~0xid?embed=&via=mdn).'
			]
		}),
		'html-without-css': mcq({
			title: 'Without CSS',
			question: '"A website without CSS will appear completely unstyled."',
			options: [
				{
					id: 'true',
					text: 'True',
					correct: false
				},
				{
					id: 'false',
					text: 'False',
					correct: true
				}
			],
			feedback:
				'The reason why this is wrong, is that **browsers apply default styles** to semantic HTML. Note, however, that the result will differ between browsers.'
		}),
		'html-full-of-divs': mcq({
			title: 'About `<div>` and `<span>`',
			question: [
				'Consider these two button componenets',
				'```html\n<div>\n\t<div>\n\t\t<div>Link A</div>\n\t</div>\n\t<div>\n\t\t<div>Link B</div>\n\t</div>\n</div>',
				'',
				'```html\n<ul>\n\t<li>\n\t\t<a>Link A</a>\n\t</li>\n\t<li>\n\t\t<a>Link B</a>\n\t</li>\n</ul>'
			],
			options: [
				{
					id: 'div-for-everything',
					text: '`<div>` has no semantic meaning, so you can use them for everything.',
					correct: true
				},
				{
					id: 'styling',
					text: 'With the propper CSS, both code-blocks can be styled exactly the same.',
					correct: true
				},
				{
					id: 'div-vs-span',
					text: '`<div>` could be replaced with `<span>` with just the same effect.',
					correct: false
				}
			],
			feedback: [
				'While the first answer technically is correct, **you should never do this.** `<div>` elements are meant as structural wrappers around other elements, but not to replace semantic elements. Even if it seems to produce the same output at first glance.',
				"It's true, that `<div>` elements can be visually styled and functionally enhanced to resemble their semantic counter-parts. But usually there is little reason to do so. The opposite, however, i.e. *removing* or *overriding* default browser styling of semantic elements, is a pretty common technique, if you prefer to start styling from scratch.",
				"Lastly, it's true that `<span>` has no semantic meaning either. However, there is an important difference between `<div>` and `<span>` which we will cover just in a bit. In short: `<div>` is a block-element, which means it behaves like a rectangular box, whereas `<span>` appears inline, able to wrap around corners. Therefore the given code snippet with just `<span>` would style very differently."
			]
		})
	}
};
