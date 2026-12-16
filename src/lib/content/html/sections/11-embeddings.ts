import type { CourseSection } from '../../types.ts';
import { dragAndDrop, input, mcq, option, sort } from '../../exercise-builders.ts';

export const embeddingsSection: CourseSection = {
	id: 'embeddings',
	title: 'Embeddings (iframe)',
	questions: [
		mcq({
			slug: 'iframe-css-and-tracking',
			title: '`<iframe>`',
			question: '“An `<iframe>` inherits the CSS of its parent page.”',
			options: [
				option('inherits-css', 'Yes.', false),
				option(
					'css-leaks',
					'No, but we must prevent CSS leaking out of the iframe into our page.',
					false
				),
				option(
					'isolated-css',
					'No. The iframe document has its own styles; CSS does not cross the document boundary.',
					true
				)
			],
			feedback: ''
			// 'An iframe is a separate document, so styles do not mix. An iframe is not automatically “completely sandboxed”: the `sandbox` attribute adds restrictions. Embedded third-party content may track visitors when it loads. [SRF article reference in source: TODO]'
		})
	]
};
