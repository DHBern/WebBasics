import type { CourseSection } from '../../types.ts';
import { dragAndDrop, input, mcq, option, sort } from '../../exercise-builders.ts';

export const imagesSection: CourseSection = {
	id: 'images',
	title: 'Images',
	questions: [
		mcq({
			slug: 'image-relative-absolute-paths',
			title: 'Relative vs. absolute paths',
			question:
				'On a deeply nested sub-route `/about/team/teachers/index.html` you want to add an image which lives in your `/img` folder. Which paths work?',
			options: [
				option('deep-relative', '`../../../img/cat.webp`', true),
				option('root-relative', '`/img/cat.webp`', true),
				option('local-relative', '`img/cat.webp`', false)
			],
			feedback: [
				'The long relative path works, but is easy to break. A path beginning with `/` starts at the site root. `img/cat.webp`, however, looks for an `img` folder inside `teachers`.',
				'Please note, that all of this also applies to linking stylesheets and other assets.'
			]
		}),
		mcq({
			slug: 'image-alt-title',
			title: 'Image title and alt-text',
			question: [
				'For the dinosaur image with `alt`, `width`, `height`, and `title` attributes, choose all correct statements.',
				'```html\n<img\n	src="images/dinosaur.jpg"\n	alt="The head and torso of a dinosaur skeleton; it has a large head with long sharp teeth"\n	width="400"\n	height="341"\n	title="A T-Rex on display in the Manchester University Museum"\n/>'
			],
			options: [
				option(
					'alt-no-title',
					'An image with an `alt` attribute does not need a `title` attribute.',
					false
				),
				option(
					'title-caption',
					'The `title` attribute appears as a figure caption below the image.',
					false
				),
				option('title-tooltip', 'The `title` attribute can appear as a tooltip.', true)
			],
			feedback: [
				'The `title` attribute may appear as a tooltip; for captions use `<figcaption>`.',
				'Useful alternative text belongs in `alt`. This is the text that a screenreader would use to describe the image. The alt-text furthermore gets displayed before the image is downloaded&mdash;or in your email inbox, when you block external content to automatically load.'
			]
		}),
		mcq({
			slug: 'image-dimensions',
			title: 'Image Dimensions',
			question: [
				'Choose the correct statements about the image `width` and `height` attributes.',
				'```html\n<img\n  src="images/dinosaur.jpg"\n  width="400"\n  height="341"\n />\n'
			],
			options: [
				option('pixels', 'The dimension values are in pixels.', true),
				option(
					'css-properties',
					'`width` and `height` are passed here as inline CSS style-properties.',
					false
				),
				option(
					'style-alternative',
					'Dimensions could also be set with the `style` attribute.',
					true
				),
				option('resolution-double', 'Setting width to `200` doubles the image resolution.', false),
				option('resolution-half', 'Setting width to `200` halves the image resolution.', false),
				option(
					'proportional',
					'Changing just one of width or height always scales the image proportionally.',
					false
				)
			],
			feedback: [
				'HTML width and height values are CSS-pixel dimensions and affect the displayed size. If only one dimension is set, the browser can preserve the intrinsic aspect ratio; if both are set inconsistently, the image can be distorted.',
				"Width and height won\'t affect the resolution of the downloaded image. To make sure images load fast in your browser, you should optimize the image files for the web. This includes reducing its resolution to what is actually needed on the page.",
				'Besides image resolution, there are also different formats to be considered. A useful format for the web is `.webp`.'
			]
		})
	]
};
