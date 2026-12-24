import type { CourseSectionDefinition } from '../../types.ts';
import { dragAndDrop, sort } from '../../exercise-normalization.ts';

export const formattingTextSection: CourseSectionDefinition = {
	id: 'formatting-text',
	title: 'Formatting Text',
	questions: {
		'heading-order': sort({
			title: 'Headings',
			question: 'Reorder the valid headings and move invalid elements into the discard area.',
			items: [
				{ id: 'h0', text: '<h0>' },
				{ id: 'h1', text: '<h1>' },
				{ id: 'h2', text: '<h2>' },
				{ id: 'h3', text: '<h3>' },
				{ id: 'h4', text: '<h4>' },
				{ id: 'h5', text: '<h5>' },
				{ id: 'h6', text: '<h6>' },
				{ id: 'h7', text: '<h7>' },
				{ id: 'h8', text: '<h8>' }
			],
			targets: [
				{ id: 'heading-position-1', label: 'Smallest' },
				{ id: 'heading-position-2', label: '2' },
				{ id: 'heading-position-3', label: '3' },
				{ id: 'heading-position-4', label: '4' },
				{ id: 'heading-position-5', label: '5' },
				{ id: 'heading-position-6', label: 'Largest' },
				{ id: 'invalid-headings', label: 'Not valid HTML headings' }
			],
			answerKey: {
				h6: 'heading-position-1',
				h5: 'heading-position-2',
				h4: 'heading-position-3',
				h3: 'heading-position-4',
				h2: 'heading-position-5',
				h1: 'heading-position-6',
				h0: 'invalid-headings',
				h7: 'invalid-headings',
				h8: 'invalid-headings'
			},
			feedback:
				'The valid heading elements are `<h1>` through `<h6>`. `<h1>` is the largest heading level and `<h6>` the smallest; `<h0>`, `<h7>` and `<h8>` do not exist.'
		}),
		'text-elements': dragAndDrop({
			title: 'Elements for textual mark-up',
			question: [
				'There are **many** HTML elements for formatting text and you don\'t need to memorize all of them. Still, it is important that you know they exist and what they mean; this is what this exercise is about.',
				'Match each element with its meaning. **Focus on what it communicates, not just how the browser displays it.**'
			],
			items: [
				{ id: 'p', text: '`<p>`' },
				{ id: 'strong', text: '`<strong>`' },
				{ id: 'em', text: '`<em>`' },
				{ id: 'b', text: '`<b>`' },
				{ id: 'i', text: '`<i>`' },
				{ id: 'br', text: '`<br>`' },
				{ id: 'hr', text: '`<hr>`' },
				{ id: 'q', text: '`<q>`' },
				{ id: 'blockquote', text: '`<blockquote>`' },
				{ id: 'cite', text: '`<cite>`' },
				{ id: 'pre', text: '`<pre>`' },
				{ id: 'span', text: '`<span>`' },
				{ id: 'mark', text: '`<mark>`' },
				{ id: 'small', text: '`<small>`' },
				{ id: 'sub', text: '`<sub>`' },
				{ id: 'sup', text: '`<sup>`' },
				{ id: 'abbr', text: '`<abbr>`' },
				{ id: 'code', text: '`<code>`' },
				{ id: 'del', text: '`<del>`' },
				{ id: 'ins', text: '`<ins>`' }
			],
			targets: [
				{ id: 'p', label: 'A paragraph' },
				{ id: 'strong', label: 'Strong importance, seriousness, or urgency' },
				{ id: 'em', label: 'Stress emphasis' },
				{ id: 'b', label: 'Attention without extra importance, such as a keyword' },
				{ id: 'i', label: 'An alternate voice or convention, such as a technical term' },
				{ id: 'br', label: 'A line break within text' },
				{ id: 'hr', label: 'A thematic break between passages' },
				{ id: 'q', label: 'A short quotation within a sentence' },
				{ id: 'blockquote', label: 'A quotation in its own block' },
				{ id: 'cite', label: 'The title of a work being referenced' },
				{ id: 'pre', label: 'Text with preserved whitespace and line breaks' },
				{ id: 'span', label: 'A generic inline container with no special meaning' },
				{ id: 'mark', label: 'Text highlighted as relevant in the current context' },
				{ id: 'small', label: 'Side comments or small print' },
				{ id: 'sub', label: 'Subscript, such as the number in a chemical formula' },
				{ id: 'sup', label: 'Superscript, such as an exponent or footnote marker' },
				{ id: 'abbr', label: 'An abbreviation or acronym' },
				{ id: 'code', label: 'A fragment of computer code' },
				{ id: 'del', label: 'Text deleted from a document' },
				{ id: 'ins', label: 'Text inserted into a document' }
			],
			answerKey: {
				p: 'p',
				strong: 'strong',
				em: 'em',
				b: 'b',
				i: 'i',
				br: 'br',
				hr: 'hr',
				q: 'q',
				blockquote: 'blockquote',
				cite: 'cite',
				pre: 'pre',
				span: 'span',
				mark: 'mark',
				small: 'small',
				sub: 'sub',
				sup: 'sup',
				abbr: 'abbr',
				code: 'code',
				del: 'del',
				ins: 'ins'
			},
			feedback: [
				'As discussed in the section on semantic HTML, it is important to always choose an element for its purpose, not simply because it looks bold, italic, or small. For purely visual styling, use `<span>` with CSS as a neutral container instead.',
				'**Importance and emphasis.** `<strong>` marks importance, seriousness, or urgency; `<em>` marks stress emphasis. Compare “Do **not** touch the manuscript” with “I said *this* manuscript, not that one.” Browsers commonly show them in bold and italic, respectively, but the meaning is the reason to use them.',
				'**Attention and alternate voices.** `<b>` draws attention without adding importance, for example to a keyword in a summary. `<i>` marks text set apart by convention or voice, such as a technical term, a taxonomic name, or a thought. Neither is merely a request for a font style, eventhough their naming hints that they once were created for formatting, and later repurposed.',
				'**Paragraphs and breaks.** `<p>` groups a paragraph. `<br>` breaks a line within text, useful for verse or an address; do not pile up line breaks to create paragraph margins. `<hr>` marks a thematic break, often displayed as a horizontal line. Both `<br>` and `<hr>` are void elements, so they have no closing tags.',
				'**Quotations and sources.** `<q>` marks a short inline quotation; browsers normally supply quotation marks. `<blockquote>` marks a quotation in a separate block, often indented. `<cite>` identifies the title of a work, not the name of its author. The optional `cite` *attribute* on `<q>` or `<blockquote>` can hold a source URL, but does not create a visible reference.',
				'**Preserving text and showing code.** `<pre>` preserves spaces and line breaks, useful when spacing matters in a transcription. `<code>` identifies computer code; combine `<pre><code>…</code></pre>` for a code block. To display literal HTML tags, escape angle brackets as `&lt;` and `&gt;`, which prevents the browser from interpreting them as elements.',
				'**Abbreviations and titles.** `<abbr>` marks an abbreviation; the element takes an argument `title` which can supply its expansion, which is shown as a hover hint. Explain unfamiliar abbreviations in the visible text too, since tooltips are not accessible to everyone.',
				'**Raised or lowered text.** `<sub>` and `<sup>` represent conventional subscripts and superscripts, such as H₂O and x², rather than arbitrary visual positioning.',
				'**Annotations.** `<mark>` highlights text relevant to the current context, such as a search match. `<small>` marks side comments or small print.',
				'**Document changes.** `<del>` marks a deletion and `<ins>` an insertion. They can help communicate an editorial correction, often shown with a strike-through and an underline. For scholarly transcriptions, explain your editorial conventions: HTML alone does not distinguish every kind of correction or uncertainty.'
			]
		}),
		'block-inline-elements': dragAndDrop({
			title: 'Block and Inline Elements',
			question: ['Place each element in its usual display category: block or inline.'],
			items: [
				{ id: 'p', text: '`<p>`' },
				{ id: 'h1', text: '`<h1>`' },
				{ id: 'h4', text: '`<h4>`' },
				{ id: 'strong', text: '`<strong>`' },
				{ id: 'em', text: '`<em>`' },
				{ id: 'b', text: '`<b>`' },
				{ id: 'i', text: '`<i>`' },
				{ id: 'q', text: '`<q>`' },
				{ id: 'blockquote', text: '`<blockquote>`' },
				{ id: 'span', text: '`<span>`' },
				{ id: 'div', text: '`<div>`' },
				{ id: 'a', text: '`<a>`' },
				{ id: 'img', text: '`<img>`' },
				{ id: 'main', text: '`<main>`' }
			],
			targets: [
				{ id: 'block', label: 'Block' },
				{ id: 'inline', label: 'Inline' }
			],
			answerKey: {
				p: 'block',
				h1: 'block',
				h4: 'block',
				strong: 'inline',
				em: 'inline',
				b: 'inline',
				i: 'inline',
				q: 'inline',
				blockquote: 'block',
				span: 'inline',
				div: 'block',
				a: 'inline',
				img: 'inline',
				main: 'block'
			},
			feedback: [
				'Note, these are the elements’ default browser display categories. CSS can change them.',
				'For example, `<img style="display:block" />` makes the image behave like it was a block element, eventhough it natively would flow inline with the text.'
			]
		})
	}
};
