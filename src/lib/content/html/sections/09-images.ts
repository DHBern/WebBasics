import type { CourseSectionDefinition } from '../../types.ts';
export const imagesSection: CourseSectionDefinition = {
	id: 'images',
	title: 'Images',
	questions: [
		{
			slug: 'image-relative-absolute-paths',
			type: 'multiple-choice',
			title: 'Relative vs. absolute paths',
			question:
				'On a deeply nested sub-route `/about/team/teachers/index.html` you want to add an image which lives in your `/img` folder. Which paths work?',
			options: [
				{
					id: 'deep-relative',
					text: '`../../../img/cat.webp`',
					correct: true
				},
				{
					id: 'root-relative',
					text: '`/img/cat.webp`',
					correct: true
				},
				{
					id: 'local-relative',
					text: '`img/cat.webp`',
					correct: false
				}
			],
			feedback: [
				'The long relative path works, but is easy to break. A path beginning with `/` starts at the site root. `img/cat.webp`, however, looks for an `img` folder inside `teachers`.',
				'Please note, that all of this also applies to linking stylesheets and other assets.'
			]
		},
		{
			slug: 'image-alt-title',
			type: 'multiple-choice',
			title: 'Image title and alt-text',
			question: [
				'For the dinosaur image with `alt`, `width`, `height`, and `title` attributes, choose all correct statements.',
				'```html\n<img\n	src="images/dinosaur.jpg"\n	alt="The head and torso of a dinosaur skeleton; it has a large head with long sharp teeth"\n	width="400"\n	height="341"\n	title="A T-Rex on display in the Manchester University Museum"\n/>'
			],
			options: [
				{
					id: 'alt-no-title',
					text: 'An image with an `alt` attribute does not need a `title` attribute.',
					correct: false
				},
				{
					id: 'title-caption',
					text: 'The `title` attribute appears as a figure caption below the image.',
					correct: false
				},
				{
					id: 'title-tooltip',
					text: 'The `title` attribute can appear as a tooltip.',
					correct: true
				}
			],
			feedback: [
				'The `title` attribute may appear as a tooltip; for captions use `<figcaption>`.',
				'Useful alternative text belongs in `alt`. This is the text that a screenreader would use to describe the image. The alt-text furthermore gets displayed before the image is downloaded&mdash;or in your email inbox, when you block external content to automatically load.'
			]
		},
		{
			slug: 'image-dimensions',
			type: 'multiple-choice',
			title: 'Image Dimensions',
			question: [
				'Choose the correct statements about the image `width` and `height` attributes.',
				'```html\n<img\n  src="images/dinosaur.jpg"\n  width="400"\n  height="341"\n />\n'
			],
			options: [
				{
					id: 'pixels',
					text: 'The dimension values are in pixels.',
					correct: true
				},
				{
					id: 'css-properties',
					text: '`width` and `height` are passed here as inline CSS style-properties.',
					correct: false
				},
				{
					id: 'style-alternative',
					text: 'Dimensions could also be set with the `style` attribute.',
					correct: true
				},
				{
					id: 'resolution-double',
					text: 'Setting width to `200` doubles the image resolution.',
					correct: false
				},
				{
					id: 'resolution-half',
					text: 'Setting width to `200` halves the image resolution.',
					correct: false
				},
				{
					id: 'proportional',
					text: 'Changing just one of width or height always scales the image proportionally.',
					correct: false
				}
			],
			feedback: [
				'HTML width and height values are CSS-pixel dimensions and affect the displayed size. If only one dimension is set, the browser can preserve the intrinsic aspect ratio; if both are set inconsistently, the image can be distorted.',
				"Width and height won\'t affect the resolution of the downloaded image. To make sure images load fast in your browser, you should optimize the image files for the web. This includes reducing its resolution to what is actually needed on the page.",
				'Besides image resolution, there are also different formats to be considered. A useful format for the web is `.webp`.'
			]
		}
	]
};
