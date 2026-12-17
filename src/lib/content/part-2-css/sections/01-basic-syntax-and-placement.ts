import type { CourseSectionDefinition } from '../../types.ts';
import { dragAndDrop, mcq, mcqOption } from '../../exercise-normalization.ts';

export const basicSyntaxAndPlacementSection: CourseSectionDefinition = {
	id: 'basic-syntax-and-placement',
	title: 'Basic Syntax and Placement',
	questions: {
		'placement-names': dragAndDrop({
			title: 'Placement Names',
			question: 'CSS can be placed in different ways within an HTML document: inline, internal, and external. Match the three code examples with their placement types.',
			items: [
				{ id: 'inline', text: 'Inline' },
				{ id: 'internal', text: 'Internal' },
				{ id: 'external', text: 'External' }
			],
			targets: [
				{ id: 'inline-target', label: 'Inline', displayText: 'style="..."' },
				{ id: 'internal-target', label: 'Internal', displayText: '<style>...</style>' },
				{ id: 'external-target', label: 'External', displayText: '<link rel="stylesheet" href="...">' }
			],
			answerKey: {
				inline: 'inline-target',
				internal: 'internal-target',
				external: 'external-target'
			}
		}),
		'foo': mcq({
			title: 'Foo Question',
			question: 'Select the correct answer for foo.',
			options: [
				mcqOption('a', 'Option A', true),
				mcqOption('b', 'Option B', false),
				mcqOption('c', 'Option C', false)
			]
		})
	}
};
