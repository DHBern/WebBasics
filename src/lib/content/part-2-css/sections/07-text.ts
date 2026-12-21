import type { CourseSectionDefinition } from '../../types.ts';
import { dragAndDrop, mcq } from '../../exercise-normalization.ts';

export const textSection: CourseSectionDefinition = {
	id: 'text',
	title: 'Text',
	questions: {
		'text-spacing': dragAndDrop({
			title: 'Styling text is so much fun',
			question: [
				'This is just to give you an impression of how many text properties there are. Place each css-property next to the text appearance it controls.',
				'Note that not all properties start with `text-` but some start with `font-` or `letter-` etc. This is because some properties affect the overall layout of a paragraph, while others target specific text characteristics.',
			],
			items: [
				{ id: 'font-size', text: '`font-size`' },
				{ id: 'font-family', text: '`font-family`' },
				{ id: 'font-weight', text: '`font-weight`' },
				{ id: 'font-style', text: '`font-style`' },
				{ id: 'line-height', text: '`line-height`' },
				{ id: 'letter-spacing', text: '`letter-spacing`' },
				{ id: 'word-spacing', text: '`word-spacing`' },
				{ id: 'text-align', text: '`text-align`' },
				{ id: 'text-decoration', text: '`text-decoration`' },
				{ id: 'text-transform', text: '`text-transform`' },
				{ id: 'text-indent', text: '`text-indent`' },
				{ id: 'direction', text: '`direction`' },
				{ id: 'text-orientation', text: '`text-orientation`' },
				{ id: 'text-shadow', text: '`text-shadow`' },
				{ id: 'text-overflow', text: '`text-overflow`' }
			],
			targets: [
				{ id: 'character-size', label: 'Aa', displayText: 'DH folks love text' },
				{ id: 'font-choice', label: 'Serif letters', displayText: 'DH folks love text' },
				{ id: 'character-weight', label: 'Very bold', displayText: 'DH folks love text' },
				{ id: 'character-style', label: 'Very italic', displayText: 'DH folks love text' },
				{ id: 'line-distance', label: 'Wide line gaps', displayText: 'DH folks love text\nDH folks love text' },
				{ id: 'character-distance', label: 'W i d e letters', displayText: 'DH folks love text' },
				{ id: 'word-distance', label: 'Wide   word   gaps', displayText: 'DH folks love text' },
				{ id: 'horizontal-alignment', label: 'Aligned right', displayText: 'DH folks love text' },
				{ id: 'text-lines', label: 'Underlined', displayText: 'DH folks love text' },
				{ id: 'capitalization', label: 'UPPERCASE', displayText: 'DH folks love text' },
				{ id: 'first-line-indent', label: 'Indented first line', displayText: 'DH folks love text' },
				{ id: 'reading-direction', label: 'Right-to-left direction', displayText: 'DH folks love text' },
				{ id: 'vertical-orientation', label: 'Sideways vertical text', displayText: 'DH folks love text' },
				{ id: 'shadow', label: 'Shadow', displayText: 'DH folks love text' },
				{ id: 'overflow-marker', label: 'Very long text…', displayText: 'DH folks love text in digital archives, codebases, editions, databases, and many other humanities projects' }
			],
			answerKey: {
				'font-size': 'character-size',
				'font-family': 'font-choice',
				'font-weight': 'character-weight',
				'font-style': 'character-style',
				'line-height': 'line-distance',
				'letter-spacing': 'character-distance',
				'word-spacing': 'word-distance',
				'text-align': 'horizontal-alignment',
				'text-decoration': 'text-lines',
				'text-transform': 'capitalization',
				'text-indent': 'first-line-indent',
				'direction': 'reading-direction',
				'text-orientation': 'vertical-orientation',
				'text-shadow': 'shadow',
				'text-overflow': 'overflow-marker'
			},
			feedback:
				'Typefaces and font properties control the appearance of characters: `font-family`, `font-size`, `font-weight`, and `font-style` choose and shape the glyph presentation.\n\nSpacing properties control layout: `line-height`, `letter-spacing`, and `word-spacing` affect vertical and horizontal distances.\n\nAlignment and decoration use `text-align`, `text-decoration`, and `text-transform`. `text-indent`, `text-shadow`, `direction`, `text-orientation`, and `text-overflow` handle first-line indentation, shadows, reading and writing direction, and overflow markers.'
		}),
		'text-alignment': mcq({
			title: 'Text alignment',
			question: 'Which declaration aligns an element’s text to the right edge of its containing block?',
			options: [
				{ id: 'text-align-right', text: '`text-align: right;`', correct: true },
				{ id: 'align-right', text: '`align: right;`', correct: false },
				{ id: 'float-right', text: '`float: right;`', correct: false },
				{ id: 'text-right', text: '`text-right: true;`', correct: false }
			],
			feedback:
				'`text-align` controls the alignment of inline text and other inline content inside a block. `float: right` moves the whole element, and `align` is not the property for this kind of paragraph alignment.'
		})
	}
};
