import type { CourseSectionDefinition } from '../../types.ts';
import { dragAndDrop, mcq } from '../../exercise-normalization.ts';

export const cssImagesSection: CourseSectionDefinition = {
	id: 'images',
	title: 'Images',
	questions: {
		'image-fit': dragAndDrop({
			title: 'Choose how an image fills its box',
			question:
				'Match each `object-fit` value to the result it describes.',
			items: [
				{ id: 'cover', text: '`cover`' },
				{ id: 'contain', text: '`contain`' },
				{ id: 'fill', text: '`fill`' }
			],
			targets: [
				{ id: 'cropped', label: 'Fills the box completely; some image area may be cropped' },
				{ id: 'complete', label: 'Shows the complete image; empty space may remain' },
				{ id: 'stretched', label: 'Stretches to match the box, which may change proportions' }
			],
			answerKey: {
				cover: 'cropped',
				contain: 'complete',
				fill: 'stretched'
			},
			feedback:
				'`cover` fills the box while preserving the image’s proportions, so the image may be cropped. `contain` preserves proportions and fits the whole image inside the box, leaving empty space if needed. `fill` stretches the image to fill the box and can distort its proportions.'
		}),
		'image-sizing': mcq({
			title: 'Responsive image sizing',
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
		})
	}
};

export const imagesSection = cssImagesSection;
