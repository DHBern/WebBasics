import type { CourseSectionDefinition } from '../../types.ts';
import { mcq, input } from '../../exercise-normalization.ts';

export const linksSection: CourseSectionDefinition = {
	id: 'links',
	title: 'Links and Anchors',
	questions: {
		'nesting-anchors': mcq({
			title: 'Nesting Anchor Tags',
			question: [
				'There are many ways in which anchors can be nested with other elements. Which of the following code snippets are valid HTML?'
			],
			options: [
				{
					id: 'anchor-paragraph',
					text: 'Anchor tag inside a paragraph\n\n```html\n<p>Here is a <a href="page.html">link</a> in text.</p>\n```',
					correct: true
				},
				{
					id: 'anchor-span',
					text: 'Anchor tag inside a span\n\n```html\n<span class="inline"><a href="page.html">click here</a></span>\n```',
					correct: true
				},
				{
					id: 'span-anchor',
					text: 'Anchor tag that contains a span\n\n```html\n<a href="page.html"><span class="highlight">styled link</span></a>\n```',
					correct: true
				},
				{
					id: 'heading-anchor',
					text: 'Anchor tag inside a heading\n\n```html\n<h1><a href="/home">Welcome to our page!</a></h1>\n```',
					correct: true
				},
				{
					id: 'image-anchor',
					text: 'Anchor tag around an image\n\n```html\n<a href="/index.html"><img src="pic.jpg" alt="image" /></a>\n```',
					correct: true
				}
			],
			feedback: [
				'All five examples are valid HTML.',
				'Wrapping an image in a link is common for a [logo that links to the homepage](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Creating_links#image_links). For headings, in turn, you would rather link the heading text itself rather than wrapping the entire heading in an anchor. This preserves text flow and ensures better accessibility.',
				'Nesting `<a>` and `<span>` is valid HTML. But if both the anchor and the span contain exactly the same text portion, you can achieve the same effect without the extra span element.'
		]
		}),
		'link-target-blank': mcq({
			title: 'Link Targets',
			question: [
				'Where will this linked website open?',
				'```html\nPlease find the source material <a href="https://en.wikipedia.org/wiki/HTML" target="_blank">here</a>!'
			],
			options: [
				{
					id: 'same-tab',
					text: 'In the existing browser tab.',
					correct: false
				},
				{
					id: 'new-tab',
					text: 'In a new browser tab.',
					correct: true
				},
				{
					id: 'attribute-order',
					text: 'It will not open because the attributes are in the wrong order.',
					correct: false
				},
				{
					id: 'title-required',
					text: 'It will not open because anchors require a `title` attribute.',
					correct: false
				},
				{
					id: 'avoid-here',
					text: 'Hyperlink text such as “here” or “click here” should be avoided.',
					correct: true
				}
			],
			feedback: [
				'`target="_blank"` makes the linked website open in a new tab. Attribute order does not matter, although consistent formatting helps readability.',
			]
		}),
		'meaningful-link-bonus': input({
			title: 'Naming Links',
			question:
				'How would you rename the link text in the previous exercise? As a preparation you may want to solve [three short exercises by MDN](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Test_your_skills/Links#links_3).'
		}),
		'link-title-accessibility': mcq({
			title: 'Link titles',
			question: 'Choose the correct statements.',
			options: [
				{
					id: 'title-tooltip',
					text: 'The optional `title` attribute can provide a tooltip.',
					correct: true
				},
				{
					id: 'title-accessibility',
					text: 'The `title` attribute automatically makes a link more accessible.',
					correct: false
				}
			],
			feedback: [
				"Do not confuse an anchor’s `title` with an image's `alt` attribute. While the latter indeed is intended to improve accessibility (it is read by screenreaders) a link title is only revealed as a tooltip on mouse hover.",
				'This means "that people relying on keyboard controls or touchscreens to navigate web pages will have difficulty accessing title information. If a title\'s information is truly important to the usability of the page, then you should present it in a manner that will be accessible to all users, for example by putting it in the regular text."<br>[Quote: MDN](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Creating_links#adding_supporting_information_with_the_title_attribute)'
			]
		}),
		'buttons-vs-anchors': mcq({
			title: 'Repeat, repeat, repeat...',
			question: "Given what you've just learnt, choose the correct statements.",
			options: [
				{
					id: 'anchors-style',
					text: 'Anchor elements can be styled to look like fancy three-dimensional buttons.',
					correct: true
				},
				{
					id: 'link-preview',
					text: 'A benefit of anchors for navigation is the small URL preview in the bottom left of your browser window when you hover a hyperlink.',
					correct: true
				},
				{
					id: 'semantic-choice',
					text: 'Choose HTML elements for semantic meaning rather than their default appearance.',
					correct: true
				}
			],
			feedback: [
				'CSS can make anchors look like buttons without changing their meaning. So again: use anchors for navigation, such as `<a href="/foo/bar">`, and buttons for actions.'
			]
		})
	}
};
