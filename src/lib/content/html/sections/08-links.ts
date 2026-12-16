import type { CourseSectionDefinition } from '../../types.ts';
export const linksSection: CourseSectionDefinition = {
	id: 'links',
	title: 'Links and Anchors',
	questions: [
		{
			slug: 'nesting-anchors',
			type: 'multiple-choice',
			title: 'Nesting anchor tags',
			question: [
				'There are many ways in which anchors can be nested with other elements. Which of the following code snippets are valid HTML?',
				'**1:**\n```html\n<p>Here is a <a href="page.html">link</a> in text.</p>',
				'**2:**\n```html\n<span class="inline"><a href="page.html">click here</a></span>',
				'**3:**\n```html\n<a href="page.html"><span class="highlight">styled link</span></a>',
				'**4:**\n```html\n<h1><a href="/home">Welcome to our page!</a></h1>',
				'**5:**\n```html\n<a href="/index.html"><img src="pic.jpg" alt="image" /></a>'
			],
			options: [
				{
					id: 'anchor-paragraph',
					text: '1: Anchor tag inside a paragraph',
					correct: true
				},
				{
					id: 'anchor-span',
					text: '2: Anchor tag inside a span',
					correct: true
				},
				{
					id: 'span-anchor',
					text: '3: Anchor tag that contains a span',
					correct: true
				},
				{
					id: 'heading-anchor',
					text: '4: Anchor tag around a heading',
					correct: true
				},
				{
					id: 'image-anchor',
					text: '5: Anchor tag around an image',
					correct: true
				}
			],
			feedback:
				'All five examples are valid. Wrapping an image in a link is common for a [logo that links to the homepage](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Creating_links#image_links).'
		},
		{
			slug: 'link-target-blank',
			type: 'multiple-choice',
			title: 'Link targets',
			question: [
				'Where will this link open?',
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
			bonusId: 'meaningful-link-bonus',
			feedback: [
				'Attribute order does not matter, although consistent formatting helps readability.',
				'&nbsp;',
				'Oh, and since we are talking about readability...'
			]
		},
		{
			slug: 'meaningful-link-bonus',
			type: 'input',
			title: 'How would you rename the above link?',
			question:
				'As a preparation you may want to solve [three short exercises by MDN](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Test_your_skills/Links#links_3).'
		},
		{
			slug: 'link-title-accessibility',
			type: 'multiple-choice',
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
				'This means "that people relying on keyboard controls or touchscreens to navigate web pages will have difficulty accessing title information. If a title\'s information is truly important to the usability of the page, then you should present it in a manner that will be accessible to all users, for example by putting it in the regular text."<br>&mdash;[Quote: MDN](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Creating_links#adding_supporting_information_with_the_title_attribute)'
			]
		},
		{
			slug: 'buttons-vs-anchors',
			type: 'multiple-choice',
			title: 'Anchors vs. Buttons',
			question: "Given what you've just read above, choose the correct statements.",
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
				'Use anchors for navigation, such as `<a href="/foo/bar">`, and buttons for actions. CSS can make anchors look like buttons without changing their meaning.',
				'For accessibility limitations regarding buttons and anchors, check out the [challenges on a11yphant.com](https://a11yphant.com/challenges/buttons-vs-links).'
			]
		}
	]
};
