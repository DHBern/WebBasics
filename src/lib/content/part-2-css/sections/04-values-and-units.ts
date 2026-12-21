import type { CourseSectionDefinition } from '../../types.ts';
import { dragAndDrop, mcq } from '../../exercise-normalization.ts';

export const valuesAndUnitsSection: CourseSectionDefinition = {
	id: 'values-and-units',
	title: 'Values and units',
	questions: {
		'css-unit-matching': dragAndDrop({
			title: 'Match CSS units',
			question:
				'Move each CSS unit or unitless value to the explanation that describes it.',
			items: [
				{ id: 'rem', text: '`rem`' },
				{ id: 'em', text: '`em`' },
				{ id: 'vw', text: '`vw`' },
				{ id: 'vh', text: '`vh`' },
				{ id: 'percent', text: `%` },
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
				'`rem` refers to the root element’s font size, while `em` refers to the font size of the element or inherited context in which it is used. `vw` and `vh` are relative to the viewport width and height.\n\n`%` depends on the property: for example, width percentages refer to the containing block, while some font-size percentages refer to the parent font size. `px` is screen-oriented, while `in` and `pt` are absolute print-oriented units.\n\nViewport units can be surprising on phones. A smartphone keyboard can change the visible viewport height, and browser and operating-system handling of `vh` is not fully consistent. Prefer modern dynamic viewport units such as `dvh` when a design must react to the browser interface or keyboard.'
		}),
		'css-colors': mcq({
			title: 'Ways to express CSS colors',
			question: 'Which statements about CSS colors are correct?',
			options: [
				{
					id: 'hex',
					text: '`#336699` is a hexadecimal color value.',
					correct: true
				},
				{
					id: 'rgb',
					text: '`rgb(51, 102, 153)` can represent the same blue as `#336699`.',
					correct: true
				},
				{
					id: 'rgba',
					text: '`rgba(51, 102, 153, 0.5)` adds transparency to that blue.',
					correct: true
				},
				{
					id: 'hsla',
					text: '`hsla()` is also a color notation that can include an alpha value.',
					correct: true
				},
				{
					id: 'hex-alpha',
					text: '`#33669980` has no effect unless JavaScript is used.',
					correct: false
				},
				{
					id: 'named-only',
					text: 'CSS colors can only be written as named colors or hexadecimal values.',
					correct: false
				}
			],
			feedback:
				'Hexadecimal notation, RGB/RGBA, HSL/HSLA, named colors, and newer color functions can all describe CSS colors. An alpha value controls transparency. Modern CSS can also use an eight-digit hex value such as `#33669980`, where the last two digits specify alpha.'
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
					text: 'border: 1px solid blue;',
					correct: true
				},
				{
					id: 'variant-2-equivalent',
					text: 'border: blue solid 1px;',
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
				'Border shorthand values may appear in different orders. `1px solid blue` and `blue solid 1px` are both valid and both equivalent to the three separate declarations.\n\n`solid` is not the default border style: the default is `none`. Therefore `border: 1px blue;` does not create the same solid blue border.\n\nIn `border: 2px black solid; border-width: 1px;`, the shorthand sets width `2px`, style `solid`, and color `black`; the later `border-width: 1px` overrides only the width. This is valid, but very ugly.'
		}),
		'padding-shorthand': mcq({
			title: 'Four-side shorthand',
			question: [
				'The Four-side shorthand is another useful shorthand you should know. It is a general pattern for CSS properties that set top, right, bottom, and left values at once. Margin and padding are common examples.',
				'The example below uses padding.',
				'```css\npadding: 10px;\npadding: 10px 20px;\npadding: 10px 20px 30px 40px;\n```'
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
					id: 'one-value-overwrite',
					text: '`padding: 10px; padding-bottom: 20px;` sets all sides to `10px` and bottom to `20px` (overwritten).',
					correct: true
				},
				{
					id: 'one-value-addition',
					text: '`padding: 10px; padding-bottom: 20px;` sets all sides to `10px` and bottom to `30px` (`10px + 20px`).',
					correct: false
				}
			],
			feedback:[
				'Remember... ',
				'- Four values are in clockwise order: top, right, bottom, left.',
				'- Three values are top, horizontal, and bottom.',
				'- Two values are vertical and horizontal',
				'- One value applies to all sides.',
				'Similar as with border shorthand, later declarations overwrite earlier ones for the same property.'
			]
		})
	}
};
