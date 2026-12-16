import type { CourseSectionDefinition } from '../../types.ts';
export const semanticHtmlSection: CourseSectionDefinition = {
	id: 'semantic-html',
	title: 'Semantic HTML',
	questions: [
		{
			slug: 'semantic-definition',
			type: 'input',
			title: 'Recap: Define with examples',
			question: [
				'Give a few examples of semantic HTML elements (e.g. from the previous section) and explain what distinguishes them from `<div>` and `<span>`. If you are unsure, you can [catch up here](https://developer.mozilla.org/en-US/curriculum/core/semantic-html/).',
				"It's important for your learning, that you answer in your own words."
			]
		},
		{
			slug: 'html-without-css',
			type: 'multiple-choice',
			title: 'No CSS',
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
		},
		{
			slug: 'html-full-of-divs',
			type: 'multiple-choice',
			title: 'How about `<divs>`?',
			question: [
				'Consider these two button componenets',
				'```html\n<div>\n\t<div>\n\t\t<div>Link A</div>\n\t</div>\n\t<div>\n\t\t<div>Link B</div>\n\t</div>\n</div>',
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
				'So, while the first answer technically is correct, **you should never do this.** `<div>` elements are meant as structural wrappers around other elements, but not to replace semantic elements. Even if it seems to produce the same output at first glance.',
				"It's true, that `<div>` elements can be styled to *visually (!)* resemble their semantic counter-parts. You can also do the oposite and *remove* or *overwrite* default browser styling from semantic elements. This, by the way, is a pretty common technique, if you prefer to start styling from scratch.",
				"Lastly, it's true that `<span>` has no semantic meaning either. However, there is an important difference between `<div>` and `<span>` which we will cover just in a bit. In short: `<div>` is a block-element, which means it behaves like a rectangular box, whereas `<span>` appears inline, able to wrap around corners. Therefore the given code snippet with just `<span>` would style very differently."
			]
		}
	]
};
