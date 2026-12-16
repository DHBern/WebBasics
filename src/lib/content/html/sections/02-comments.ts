import type { CourseSectionDefinition } from '../../types.ts';
export const commentsSection: CourseSectionDefinition = {
	id: 'comments',
	title: 'Comments',
	questions: [
		{
			slug: 'valid-html-comments',
			type: 'multiple-choice',
			title: 'HTML Comment Syntax',
			question: ['What are valid ways to wrap a comment in HTML?'],
			options: [
				{
					id: 'html-comment',
					text: '`<!-- A comment -->`',
					correct: true
				},
				{
					id: 'multiline-html-comment',
					text: '`<!-- A multiline comment -->`',
					correct: true
				},
				{
					id: 'slash-comment',
					text: '`// ...`',
					correct: false
				},
				{
					id: 'c-comment',
					text: '`/* ... */`',
					correct: false
				}
			],
			feedback: [
				'Answers 1 and 2 use the HTML comment delimiters `<!--` and `-->`; HTML comments can span more than one line, for example:\n\n```html\n<!--\n  This comment\n  spans more than\n  one line.\n-->\n```\n\n',
				'`//` is used for JavaScript comments, while `/* ... */` is used for comments in CSS and JavaScript.'
			]
		},
		{
			slug: 'comment-visibility',
			type: 'multiple-choice',
			title: 'Comments Visibility',
			question: ['"Comments in HTML are invisible to the user." True or false?'],
			options: [
				{
					id: 'true',
					text: 'True',
					correct: true
				},
				{
					id: 'false',
					text: 'False',
					correct: true
				}
			],
			bonusId: 'comment-visibility-bonus',
			feedback:
				'Well, this was a tricky one: HTML comments are not displayed on the rendered page, but they remain visible in the HTML source. This means that anyone can inspect the source and read them. So NEVER put passwords or other secrets in comments.'
		},
		{
			slug: 'comment-visibility-bonus',
			type: 'input',
			title: "Let's test this on a real page!",
			question: [
				'Inspect the source code of [Wikipedia](https://www.wikipedia.org/) and look for HTML comments. Try Ctrl+U (Windows/Linux) or Cmd+U (macOS; the shortcut may vary by browser) to view the source. Alternatively, press F12 or right-click and choose Inspect to open developer tools. Search for `<!--` and report your findings below.'
			]
		}
	]
};
