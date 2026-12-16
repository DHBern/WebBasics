import type { CourseSection } from '../../types.ts';
import { dragAndDrop, input, mcq, option, sort } from '../../exercise-builders.ts';

export const basicSyntaxSection: CourseSection = {
	id: 'basic-syntax',
	title: 'Basic Syntax (Elements and Attributes)',
	questions: [
		dragAndDrop({
			slug: 'html-parts',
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
				{ id: 'disabled', text: 'Boolean attribute (disabled)' },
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
					label: 'Boolean attribute (disabled)',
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
				'In this example, the **element** consists of the opening tag, the content (`Click me`), and the closing tag. Attributes belong in the opening tag and provide additional information or settings.\n\nThe **`class` attribute** assigns class names, which CSS can use to select elements. Here, its value contains two class names: `link--external` and `text_large`. A space separates them; hyphens (`-`) and underscores (`_`) can be part of a class name. The name `link--external` follows a naming convention called **BEM**, where `--` indicates a variant. This convention helps people organize their code; HTML does not require it. Despite its name, the class does not make this button a link.\n\nThe **`style` attribute** contains CSS declarations applied directly to this element. In `border: 2px solid black;`, `border` is the property, and `2px solid black` is its value.\n\n**`disabled` is a boolean attribute:** its presence disables the button; leaving it out leaves the button enabled. A useful trap to remember: even `disabled="false"` disables the button—its presence, not the text of its value, is what matters.'
		}),
		mcq({
			slug: 'img-void-element',
			title: 'Debugging an image',
			question:
				'What is wrong with this HTML?\n\n```html\n<img src="../img/icon.jpeg" alt="Icon"></img>\n```',
			options: [
				option('correct', 'Everything is correct.', false),
				option('src', 'There is a mistake in the `src` attribute.', false),
				option('alt', 'There is a mistake in the `alt` attribute.', false),
				option('text', 'Text is missing between `<img>` and `</img>`.', false),
				option('void', 'An `<img>` element must not have a closing tag.', true)
			],
			feedback: [
				'`img` is a so called **void element** (also called **self-closing element**) and must not have an end tag. Write `<img src="..." alt="Icon">`. The optional trailing slash in `<img ... />` is permitted in HTML, but it is not required.',
				'Other common examples for void elements are `<br>` (for breaks), `<hr>` (for thematic breaks), and `<input>` (for text-inputs in forms).'
			]
		}),
		mcq({
			slug: 'overlapping-tags',
			title: 'Debugging Nested Elements',
			question:
				"What went wrong here?\n\n```html\n<p>I didn't expect to find the <em>neighbor's <strong>cat</em></strong> here!</p>\n```",
			options: [
				option('works', 'Everything works just fine.', false),
				option(
					'closing-order',
					'The closing `</strong>` tag should be before the closing `</em>` tag.',
					true
				),
				option(
					'browser-repairs',
					'Browsers may repair the markup and render the neighbor’s cat in italics and “cat” in bold.',
					true
				),
				option('invalid', 'This is invalid HTML.', true)
			],
			feedback: [
				'This is an important learning: **HTML tags must never intersect.** So `<strong>` must close before `<em>`.',
				"Browsers indeed may repair misnested formatting elements, but the source is invalid HTML. It is better to write correct markup in the first place. Tools like [Mozilla's HTML validator](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Debugging_HTML#html_validation) can help find errors."
			]
		}),
		mcq({
			slug: 'overlapping-marks',
			title: 'Multiple Comments',
			question:
				'Consider the following code snippet with two highlighted passages:\n\n```html\nLorem ipsum (/ˌlɔː.rəm ˈɪp.səm/ LOR-əm IP-səm) is a <mark data-comment="1">dummy\nor placeholder text commonly used in <mark data-comment="2">graphic design</mark>,\npublishing, and web development.</mark>```',
			options: [
				option('g-1', 'The text "graphic design" is part of comment 1', false),
				option('g-2', 'The text "graphic design" is part of comment 2', false),
				option('g-both', 'The text "graphic design" is part of both comments', true),
				option('w-1', 'The text "web development" is part of comment 1', true),
				option('w-2', 'The text "web development" is part of comment 2', false),
				option('w-b', 'The text "web development" is part of both comments', false),
				option('invalid', 'This is invalid HTML.', false)
			],
			feedback: [
				'This time the HTML is valid. However, the code may not do what you expect it to do, and again, this is related to the inability of HTML tags to intersect.',
				'Since `</ANY_ELEMENT>` always closes the last opened element of the same kind (in this case `<mark>`) comment 2 closes before "web development" making it part of only comment 1.',
				'In cases where comment 2 is fully contained within comment 1, we are just fine. **But what if the two comments would overlap?** In this case, we have to more explicit work (see the Bonus exercise).',
				"The syntax `data-comment`, by the way, is called a **data-attribute**. Data attributes allow you to invent almost any attribute name you like, just with the condition that it starts with `'data-'`"
			],
			bonusId: 'overlapping-marks-bonus'
		}),
		input({
			slug: 'overlapping-marks-bonus',
			title: 'Find a workaround for the overlapping marks',
			question: [
				'**Hint 1:** You have to introduce more `<mark>` elements.',
				'**Hint 2:** Use multiple attribute-values or data-attributes per `<mark>`.'
			]
		}),
		mcq({
			slug: 'html-indentation',
			title: 'Code Indentation',
			question:
				'Compare these three code snippets.\n\n**1. One line**\n\n```html\n<html><body><p>Why should I care about formatting?</p></body></html>\n```\n\n**2. Separate lines**\n\n```html\n<html>\n<body>\n<p>\nWhy should I care about formatting?\n</p>\n</body>\n</html>\n```\n\n**3. Consistent indentation**\n\n```html\n<html>\n\t<body>\n\t\t<p>Why should I care about formatting?</p>\n\t</body>\n</html>\n```',
			options: [
				option('all-valid', 'All three versions are valid HTML.', true),
				option('same-rendering', 'All three versions render the same in the browser.', true),
				option(
					'first-preferred',
					'The first version is preferred because it uses less space and therefore less bandwidth.',
					false
				),
				option(
					'third-readable',
					'The third version is preferred because it is easier to read.',
					true
				),
				option(
					'third-collaboration',
					'The third version is preferred because it simplifies collaboration.',
					true
				)
			],
			feedback:
				'Consistent formatting makes code easier to read and collaborate on. Tools such as [Prettier](https://www.youtube.com/watch?v=RIFWADZzSjM) can format code on demand or on save. Standard formatting avoids noisy diffs caused by each contributor reformatting code to personal taste.'
		})
	]
};
