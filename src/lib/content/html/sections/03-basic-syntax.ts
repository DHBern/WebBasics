import type { CourseSectionDefinition } from '../../types.ts';
import { mcq, input, dragAndDrop } from '../../exercise-normalization.ts';

export const basicSyntaxSection: CourseSectionDefinition = {
	id: 'basic-syntax',
	title: 'Basic Syntax (Elements and Attributes)',
	questions: {
		'html-parts': dragAndDrop({
			title: 'Parts of an HTML element',
			question: 'Place each label at the matching bracket in the HTML example.',
			items: [
				{ id: 'element', text: 'Element' },
				{ id: 'opening-tag', text: 'Opening tag' },
				{ id: 'closing-tag', text: 'Closing tag' },
				{ id: 'class-attribute', text: 'class-attribute' },
				{ id: 'class-name', text: 'class-attribute name' },
				{ id: 'class-names', text: 'class-names' },
				{ id: 'style-attribute', text: 'style-attribute' },
				{ id: 'style-name', text: 'style-attribute name' },
				{ id: 'style-value', text: 'CSS declarations' },
				{ id: 'disabled', text: 'Boolean attribute' },
				{ id: 'content', text: 'Content' }
			],
			targets: [
				{ id: 'element-slot', label: 'Whole element' },
				{
					id: 'opening-slot',
					label: 'Opening tag',
					parentId: 'element-slot'
				},
				{
					id: 'class-attribute-slot',
					label: 'class-attribute',
					parentId: 'opening-slot'
				},
				{
					id: 'class-name-slot',
					label: 'class-attribute name',
					parentId: 'class-attribute-slot'
				},
				{
					id: 'class-names-slot',
					label: 'class-names',
					parentId: 'class-attribute-slot'
				},
				{
					id: 'style-attribute-slot',
					label: 'style-attribute',
					parentId: 'opening-slot'
				},
				{
					id: 'style-name-slot',
					label: 'style-attribute name',
					parentId: 'style-attribute-slot'
				},
				{
					id: 'style-value-slot',
					label: 'CSS declarations',
					parentId: 'style-attribute-slot'
				},
				{
					id: 'disabled-slot',
					label: 'Boolean attribute',
					parentId: 'opening-slot'
				},
				{ id: 'content-slot', label: 'Content', parentId: 'element-slot' },
				{
					id: 'closing-slot',
					label: 'Closing tag',
					parentId: 'element-slot'
				}
			],
			answerKey: {
				element: 'element-slot',
				'opening-tag': 'opening-slot',
				'class-attribute': 'class-attribute-slot',
				'class-name': 'class-name-slot',
				'class-names': 'class-names-slot',
				'style-attribute': 'style-attribute-slot',
				'style-name': 'style-name-slot',
				'style-value': 'style-value-slot',
				disabled: 'disabled-slot',
				content: 'content-slot',
				'closing-tag': 'closing-slot'
			},
			feedback:
				[
					'In this example, the text "Click me" is wrapped in a button element, with an opening tag `<button>` and a closing tag `</button>`. Attributes belong in the opening tag and provide additional information or settings.',
					'The **class attribute** assigns class names, which CSS and Javascript can use to select elements. Here, its value contains two class names: `btn` and `btn--primary`. A space separates them; hyphens (`-`) and underscores (`_`) can be part of a class name. The name `btn--primary` follows a naming convention called **BEM**, where `--` indicates a variant. This convention helps developers organize their code; HTML does not require it. Class names do not carry any inherent meaning by themselves, they are just identifiers.',
					'The **style attribute** contains CSS declarations applied directly to this element.',
					'`disabled` is a **boolean attribute:** its presence disables the button; leaving it out leaves the button enabled. A useful trap to remember: `disabled="true"` and `disabled="false"` both disable the button—its presence, not the text of its value, is what matters.'
				]
		}),
		'img-void-element': mcq({
			title: 'Debugging an image',
			question:
				'What is wrong with this HTML?\n\n```html\n<img src="../img/icon.jpeg" alt="Icon"></img>\n```',
			options: [
				{
					id: 'correct',
					text: 'Everything is correct.',
					correct: false
				},
				{
					id: 'src',
					text: 'There is a mistake in the `src` attribute.',
					correct: false
				},
				{
					id: 'alt',
					text: 'There is a mistake in the `alt` attribute.',
					correct: false
				},
				{
					id: 'text',
					text: 'Text is missing between `<img>` and `</img>`.',
					correct: false
				},
				{
					id: 'void',
					text: 'An `<img>` element must not have a closing tag.',
					correct: true
				}
			],
			feedback: [
				'`img` is a so called **void element** (also called **self-closing element**) and must not have an end tag. Just write `<img src="..." alt="Icon">`. The optional trailing slash in `<img ... />` is permitted in HTML, but it is not required.',
				'Other common examples for void elements are `<br>` (for breaks), `<hr>` (for thematic breaks), and `<input>` (for text-inputs in forms).'
			]
		}),
		'overlapping-tags': mcq({
			title: 'Nested elements',
			question:
				"What went wrong here?\n\n```html\n<p>I didn't expect to find the <em>neighbor's <strong>cat</em></strong> here!</p>\n```",
			options: [
				{
					id: 'works',
					text: 'Everything works just fine.',
					correct: false
				},
				{
					id: 'closing-order',
					text: 'The closing `</strong>` tag should be before the closing `</em>` tag.',
					correct: true
				},
				{
					id: 'browser-repairs',
					text: 'Browsers may repair the markup and render the neighbor’s cat in italics and “cat” in bold.',
					correct: true
				},
				{
					id: 'invalid',
					text: 'This is invalid HTML.',
					correct: true
				}
			],
			feedback: [
				'This is an important learning: **HTML tags must never intersect.** So `<strong>` must close before `<em>`.',
				"Browsers indeed may repair misnested formatting elements. Don't rely on this and write correct markup in the first place. Tools like [Mozilla's HTML validator](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Debugging_HTML#html_validation) can help find errors."
			]
		}),
		'overlapping-marks': mcq({
			title: 'Nested comments',
			question:
				'Consider the following code snippet with two highlighted passages with some comment:\n\n```html\nLorem ipsum (/ˌlɔː.rəm ˈɪp.səm/ LOR-əm IP-səm) is a <mark data-comment="Comment for first marked\ntext segment">dummy or placeholder text commonly used in <mark data-comment="Comment for second\nmarked text segment">graphic design</mark>,publishing, and web development.</mark>\n```',
			options: [
				{
					id: 'g-1',
					text: 'The first comment includes the text "graphic design"',
					correct: true
				},
				{
					id: 'g-2',
					text: 'The second comment includes the text "graphic design"',
					correct: true
				},
				{
					id: 'w-1',
					text: 'The first comment includes the text "web development"',
					correct: true
				},
				{
					id: 'w-2',
					text: 'The second comment includes the text "web development"',
					correct: false
				},
				{
					id: 'invalid',
					text: 'This is invalid HTML.',
					correct: false
				}
			],
			feedback: [
				'This time the HTML is valid. However, the code may not do what you expect it to do, and again, this is related to the inability of HTML tags to intersect.',
				'Since `</ANY_ELEMENT>` always closes the last opened element of the same kind (in this case `<mark>`) the second comment\'s mark closes before "web development" making it part of only the first comment.',
				'In cases where comment 2 is fully contained within comment 1, we are just fine. **But what if the two comments would overlap?** In this case, we have to do more explicit work (see the Bonus exercise).',
				"`data-comment`, by the way, is called a **data-attribute**. Data attributes allow you to invent almost any attribute name you like, just with the condition that it starts with `'data-'`"
			]
		}),
		'overlapping-marks-bonus': input({
			title: 'Find a workaround for the overlapping marks',
			question: [
				'**Hint 1:** You have to introduce more `<mark>` elements.',
				'**Hint 2:** Use multiple attribute-values or data-attributes per `<mark>`.'
			]
		}),
		'html-indentation': mcq({
			title: 'Code indentation',
			question:
				'Compare these three code snippets.\n\n**1. One line**\n\n```html\n<html><body><p>Why should I care about formatting?</p></body></html>\n```\n\n**2. Separate lines**\n\n```html\n<html>\n<body>\n<p>\nWhy should I care about formatting?\n</p>\n</body>\n</html>\n```\n\n**3. Consistent indentation**\n\n```html\n<html>\n\t<body>\n\t\t<p>Why should I care about formatting?</p>\n\t</body>\n</html>\n```',
			options: [
				{
					id: 'all-valid',
					text: 'All three versions are valid HTML.',
					correct: true
				},
				{
					id: 'same-rendering',
					text: 'All three versions render the same in the browser.',
					correct: true
				},
				{
					id: 'first-preferred',
					text: 'The first version is preferred because it uses less space and therefore less bandwidth.',
					correct: false
				},
				{
					id: 'third-readable',
					text: 'The third version is preferred because it is easier to read.',
					correct: true
				},
				{
					id: 'third-collaboration',
					text: 'The third version is preferred because it simplifies collaboration.',
					correct: true
				}
			],
			feedback:
				'Consistent formatting makes code easier to read and collaborate on. Tools such as [Prettier](https://www.youtube.com/watch?v=RIFWADZzSjM) can auto-format code on demand or whenever you save your document. Standard formatting avoids noisy diffs in a shared git repository caused by each contributor reformatting code to personal taste.'
		})
	}
};
