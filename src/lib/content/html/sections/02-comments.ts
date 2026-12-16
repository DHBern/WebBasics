import type { CourseSection } from '../../types.ts';
import { dragAndDrop, input, mcq, option, sort } from '../../exercise-builders.ts';

export const commentsSection: CourseSection = {
	id: 'comments',
	title: 'Comments',
	questions: [
		mcq({
			slug: 'valid-html-comments',
			title: 'HTML Comment Syntax',
			question: ['What are valid ways to wrap a comment in HTML?'],
			options: [
				option('html-comment', '`<!-- A comment -->`', true),
				option('multiline-html-comment', '`<!-- A multiline comment -->`', true),
				option('slash-comment', '`// ...`', false),
				option('c-comment', '`/* ... */`', false)
			],
			feedback: [
				'Answers 1 and 2 use the HTML comment delimiters `<!--` and `-->`; HTML comments can span more than one line, for example:\n\n```html\n<!--\n  This comment\n  spans more than\n  one line.\n-->\n```\n\n',
				'`//` is used for JavaScript comments, while `/* ... */` is used for comments in CSS and JavaScript.'
			]
		}),
		mcq({
			slug: 'comment-visibility',
			title: 'Comments Visibility',
			question: ['"Comments in HTML are invisible to the user." True or false?'],
			options: [option('true', 'True', true), option('false', 'False', true)],
			feedback:
				'Well, this was a tricky one: HTML comments are not displayed on the rendered page, but they remain visible in the HTML source. This means that anyone can inspect the source and read them. So NEVER put passwords or other secrets in comments.',
			bonusId: 'comment-visibility-bonus'
		}),
		input({
			slug: 'comment-visibility-bonus',
			title: "Let's test this on a real page!",
			question: [
				'Inspect the source code of [Wikipedia](https://www.wikipedia.org/) and look for HTML comments. Try Ctrl+U (Windows/Linux) or Cmd+U (macOS; the shortcut may vary by browser) to view the source. Alternatively, press F12 or right-click and choose Inspect to open developer tools. Search for `<!--` and report your findings below.'
			]
		})
	]
};
