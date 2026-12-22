import type { CourseSectionDefinition } from '../../types.ts';
import { dragAndDrop, mcq } from '../../exercise-normalization.ts';

export const valuesAndUnitsSection: CourseSectionDefinition = {
	id: 'values-and-units',
	title: 'Values and units',
	questions: {
		'css-unit-matching': dragAndDrop({
			title: 'Length Units',
			question: [
				'Each CSS property has specific units it accepts. Different units are useful for print or screen.',
				'Move each CSS unit or unitless value to the explanation that describes it.'
			],
			items: [
				{ id: 'rem', text: '`rem`' },
				{ id: 'em', text: '`em`' },
				{ id: 'vw', text: '`vw`' },
				{ id: 'vh', text: '`vh`' },
				{ id: 'percent', text: '`%`' },
				{ id: 'px', text: '`px`' },
				{ id: 'in', text: '`in`' },
				{ id: 'pt', text: '`pt`' }
			],
			targets: [
				{ id: 'root-font-target', label: 'Font size of the root element' },
				{ id: 'element-font-target', label: 'Font size of the current element' },
				{ id: 'viewport-width-target', label: '1% of the viewport width' },
				{ id: 'viewport-height-target', label: '1% of the viewport height' },
				{ id: 'containing-block-target', label: 'Percentage of the containing block' },
				{ id: 'pixel-target', label: 'A device pixel-based absolute unit' },
				{ id: 'inch-target', label: 'Inches' },
				{ id: 'point-target', label: 'Points, commonly used in print' }
			],
			answerKey: {
				rem: 'root-font-target',
				em: 'element-font-target',
				vw: 'viewport-width-target',
				vh: 'viewport-height-target',
				percent: 'containing-block-target',
				px: 'pixel-target',
				in: 'inch-target',
				pt: 'point-target'
			},
			feedback:
				[
					'**Relative units:** Relative units depend on the surrounding container or the viewport. Many properties accept percentages (e.g. `width: 50%`) or unitless values (e.g. `line-height: 1.5`), which are usually measured relative to the parent element. For font sizes, `rem` refers to the root element’s font size, while `em` refers to the font size of the element or inherited context in which it is used. `vw` and `vh` are relative to the viewport width and height. Viewport units can be tricky to handle on phones, since a smartphone keyboard can change the visible viewport height. However, this behavior varies across browsers and operating-systems. Prefer modern dynamic viewport units such as `dvh` when a design must react to the browser interface or keyboard.',
					'**Absolute units:** For print, `in` and `pt` are the preferred absolute units, whereas on screens, `px` is commonly used. Confusingly, `px` does not mean a physical device pixel; instead it scales with the device\’s pixel density (1px = 1/96th of an inch or roughly 1/4th of a millimeter).',
				]
		}),
		'css-colors': mcq({
			title: 'Color Values',
			question: 'In CSS colors can be represented in many different ways. Which statements are correct?',
			options: [
				{
					id: 'named-only',
					text: 'CSS colors can only be written as named colors or hexadecimal values.',
					correct: false
				},
				{
					id: 'hex',
					text: '`#336699` is a hexadecimal color value.',
					correct: true
				},
				{
					id: 'rgb',
					text: '`rgb(51, 102, 153)` represents a blue color, since the blue component (153) is higher than the red (51) and green (102) components.',
					correct: true
				},
				{
					id: 'alpha',
					text: '`The last value in `rgba(51, 102, 153, 0.5)` or `hsla(210, 50%, 40%, 0.5)` is called alpha or alpha channel and adds transparency.',
					correct: true
				},
				{
					id: 'opacity',
					text: '`An alpha-value of 1 menas fully transparent.',
					correct: false
				}

			],
			feedback:
				[
					'`#ff6347` (hexadecimal), `rgb(255, 99, 71)`, `hsl(9, 100%, 64%)` and `tomato` all describe the same CSS color.',
					'An alpha value controls transparency. However don\'t get confused by the naming, as an alpha of 1 is fully opaque and 0 is fully transparent. Modern CSS can also use an eight-digit hex value such as `#33669980`, where the last two digits specify alpha.',
					'**Trick:** In VSCodium you can use the built-in color picker to select colors visually and [change between different color notations](https://www.youtube.com/shorts/N-JC6DIADQg).'
				]
		}),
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
		'image-sizing': mcq({
			title: 'Image sizing',
			question: 'Which CSS rule is the clearest starting point for a fluid image?',
			options: [
				{
					id: 'fluid',
					text: '`img { max-width: 100%; height: auto; }`',
					correct: true
				},
				{
					id: 'fixed-width',
					text: '`img { width: 600px; }`',
					correct: false
				},
				{
					id: 'fixed-height',
					text: '`img { height: 300px; }`',
					correct: false
				},
				{
					id: 'overflow',
					text: '`img { width: 200%; }`',
					correct: false
				}
			],
			feedback:
				'A max-width keeps an image from overflowing a smaller container, while `height: auto` preserves the image’s aspect ratio. Fixed widths or heights are useful in limited cases, but they can cause overflow or distortion on smaller screens.'
		}),
		'image-sizing-strategies': dragAndDrop({
			title: 'Image sizing strategies',
			question: 'Match each short description to the corresponding HTML and CSS example.',
			items: [
				{ id: 'fluid-auto', text: "Scales the image down to fit its container while the height follows the file's own proportions. No ratio needs to be known in advance, which makes this the default choice for ordinary content images." },
				{ id: 'fixed-ratio-box', text: "The image takes the full width and its height is derived from the ratio, so the box keeps a widescreen shape at any size. If the file's proportions differ from 16:9 it is stretched to fit, since no `object-fit` is involved." },
				{ id: 'cover', text: 'The image is scaled uniformly until it covers the 4:3 frame, so proportions are preserved and the overflowing parts are cropped. Use it when the shape matters more than showing everything.' },
				{ id: 'contain', text: "The image is scaled to fit entirely inside the square with proportions intact, leaving empty bands where it doesn't match the shape. Use it when nothing may be cut off." },
				{ id: 'fill', text: 'The image is stretched independently on each axis to match the 3:1 box exactly, which distorts it unless the file already has that ratio. This is the default behaviour of `object-fit`.' },
				{ id: 'background-ratio', text: 'An empty element gets its shape from `aspect-ratio`, and the picture is painted behind it rather than laid out as content. `background-size: cover` behaves like `object-fit: cover` (filling, cropping, no distortion), `contain` would letterbox, and `center` keeps the crop balanced.' }
			],
			targets: [
				{ id: 'fluid-auto-target', label: 'Fluid image example' },
				{ id: 'fixed-ratio-target', label: 'Fixed-ratio image box example' },
				{ id: 'cover-target', label: '`object-fit: cover` example' },
				{ id: 'contain-target', label: '`object-fit: contain` example' },
				{ id: 'fill-target', label: '`object-fit: fill` example' },
				{ id: 'background-ratio-target', label: 'Background image ratio example' }
			],
			answerKey: {
				'fluid-auto': 'fluid-auto-target',
				'fixed-ratio-box': 'fixed-ratio-target',
				cover: 'cover-target',
				contain: 'contain-target',
				fill: 'fill-target',
				'background-ratio': 'background-ratio-target'
			},
			codeExamples: {
				'fluid-auto-target': '```html\n<img src="image.jpg" alt="Sample image" width="1200" height="800">\n```\n\n```css\nimg {\n  max-width: 100%;\n  height: auto;\n}\n```',
				'fixed-ratio-target': '```html\n<img src="image.jpg" alt="Sample image" width="1600" height="900">\n```\n\n```css\nimg {\n  width: 100%;\n  aspect-ratio: 16 / 9;\n}\n```',
				'cover-target': '```html\n<img src="image.jpg" alt="Sample image" width="800" height="600">\n```\n\n```css\nimg {\n  width: 100%;\n  aspect-ratio: 4 / 3;\n  object-fit: cover;\n}\n```',
				'contain-target': '```html\n<img src="image.jpg" alt="Sample image" width="400" height="400">\n```\n\n```css\nimg {\n  width: 100%;\n  aspect-ratio: 1 / 1;\n  object-fit: contain;\n}\n```',
				'fill-target': '```html\n<img src="image.jpg" alt="Sample image" width="1200" height="400">\n```\n\n```css\nimg {\n  width: 100%;\n  aspect-ratio: 3 / 1;\n  object-fit: fill;\n}\n```',
				'background-ratio-target': '```html\n<div></div>\n```\n\n```css\ndiv {\n  width: 100%;\n  aspect-ratio: 16 / 9;\n  background-image: url(image.jpg);\n  background-size: cover;\n  background-position: center;\n  background-repeat: no-repeat;\n}\n```'
			},
			feedback: [
				'**Choosing between `auto` and `aspect-ratio`**',
				'Use `height: auto` when the image itself should decide the height. It preserves the file’s proportions, needs no ratio to be known in advance, and is the right choice for ordinary content images that should display in full.',
				'Use `aspect-ratio` when the box needs a fixed shape regardless of the image inside it. This is useful for cards and grids, reserving media space before loading, and sizing a container for an image that will be cropped with `object-fit: cover`. It needs only one dimension set; if both width and height are set, the ratio is ignored.',
				'The two combine naturally: give the box an `aspect-ratio` and a fluid width, then use `object-fit: cover` to fill the shape without distortion or `contain` to show the whole image. `object-fit: fill` stretches the image independently on both axes and can distort it.',
				'For a background image, put the shape on an empty element with `aspect-ratio`, then use `background-size: cover` for filling and cropping, `contain` for letterboxing, and `background-position: center` to balance the visible crop.'
			]
		}),
		'border-shorthand': mcq({
			title: 'Border shorthand',
			question: [
				'Start with these separate declarations. Which statements below gives the same final styling?',
				'```css\nborder-width: 1px;\nborder-style: solid;\nborder-color: blue;\n```'
			],
			options: [
				{
					id: 'variant-1-equivalent',
					text: '`border: 1px solid blue;`',
					correct: true
				},
				{
					id: 'variant-2-equivalent',
					text: '`border: blue solid 1px;`',
					correct: true
				},
				{
					id: 'missing-style-default',
					text: '`border: 1px blue;` (`solid` can be omitted as it is the default border style).',
					correct: false
				},
				{
					id: 'later-width-correct',
					text: '`border: 2px black solid; border-width: 1px;`',
					correct: true
				}
			],
			feedback:
				['Border shorthand values may appear in different orders. `1px solid blue` and `blue solid 1px` are both valid and both equivalent to the three separate declarations.',
				'`solid` is not the default border style: the default is `none`. Therefore `border: 1px blue;` does not create the same solid blue border, unless you explicitly set `border-style: solid` in a separate declaration.',
				'In `border: 2px black solid; border-width: 1px;`, the shorthand sets width `2px`, style `solid`, and color `black`; the later `border-width: 1px` overrides only the width. This is valid, but very ugly.']
		}),
		'padding-shorthand': mcq({
			title: 'Four-side shorthand',
			question: [
				'The Four-side shorthand is another useful shorthand you should know. It is a general pattern for CSS properties that set top, right, bottom, and left values at once. Margin and padding are common examples.',
				'The shorthand allows you to set either 1, 2, 3, or 4 values for the sides at once. How do they break down to the individual sides?',
				'```css\npadding: 10px;\npadding: 10px 20px;\npadding: 10px 20px 30px;\npadding: 10px 20px 30px 40px;\n```',
			],
			options: [
				{
					id: 'one-value',
					text: '`padding: 10px;` sets all four sides to `10px`.',
					correct: true
				},
				{
					id: 'two-value',
					text: '`padding: 10px 20px;` sets top/bottom to `10px` and left/right to `20px`.',
					correct: true
				},
				{
					id: 'four-value',
					text: '`padding: 10px 20px 30px 40px;` sets top, right, bottom, and left.',
					correct: true
				},
				{
					id: 'clockwise-wrong',
					text: '`padding: 10px 20px 30px 40px;` sets top, left, bottom, and right.',
					correct: false
				},
				{
					id: 'three-value',
					text: '`padding: 10px 20px 30px;` sets top, left/right, and bottom.',
					correct: true
				},
				{
					id: 'one-value-override',
					text: '`padding: 10px; padding-bottom: 20px;` sets all sides to `10px` and bottom to `20px` (override).',
					correct: true
				},
				{
					id: 'one-value-addition',
					text: '`padding: 10px; padding-bottom: 20px;` sets all sides to `10px` and bottom to `30px` (10 + 20 = 30).',
					correct: false
				}
			],
			feedback:[
				'Remember... ',
				'- Four values are in clockwise order: top, right, bottom, left.\n- Three values are top, horizontal, and bottom.\n- Two values are vertical and horizontal\n- One value applies to all sides.',
				'Similar as with the border shorthand, later declarations override earlier ones for the same property.'
			]
		})
	}
};
