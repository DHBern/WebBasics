import type { CourseSectionDefinition } from '../../types.ts';
export const embeddingsSection: CourseSectionDefinition = {
	id: 'embeddings',
	title: 'Embeddings (iframe)',
	questions: [
		{
			slug: 'iframe-css-and-tracking',
			type: 'multiple-choice',
			title: '`<iframe>`',
			question: '“An `<iframe>` inherits the CSS of its parent page.”',
			options: [
				{
					id: 'inherits-css',
					text: 'Yes.',
					correct: false
				},
				{
					id: 'css-leaks',
					text: 'No, but we must prevent CSS leaking out of the iframe into our page.',
					correct: false
				},
				{
					id: 'isolated-css',
					text: 'No. The iframe document has its own styles; CSS does not cross the document boundary.',
					correct: true
				}
			],
			feedback: ''
			// 'An iframe is a separate document, so styles do not mix. An iframe is not automatically “completely sandboxed”: the `sandbox` attribute adds restrictions. Embedded third-party content may track visitors when it loads. [SRF article reference in source: TODO]'
		}
	]
};
