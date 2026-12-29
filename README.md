# Web Basics I

## Development

```sh
pnpm install
pnpm dev
```

## Add exercises

Each section has a TypeScript file and an `.svx` file:

- The section `.ts` file defines question data in its `questions` object. The object key is the exercise ID; keep it stable and unique within the section.
- The matching `.svx` file determines where the exercise appears. Add `<ExerciseCard question="exercise-id" />` using the same key.
- Use `<ExerciseBridge title="...">` in `.svx` for introductory, transitional, or closing text. Its contents support Markdown, and bridges can appear between exercises. The section automatically gets a separate navigation bridge, so keep Further Reading in its own bridge.

Bridge props:

- `children?: Snippet` is the bridge body; write it as Markdown in the `.svx` file.
- `id?: string` sets an explicit bridge ID.
- `title: string` is the bridge title.
- `size?: 'small' | 'wide'` controls the bridge width (default: `'small'`).
- `blocks?: ContentBlock[]` provides the body as content blocks instead of children.
- `showInToc?: boolean` controls whether the bridge appears in the table of contents (default: `true`).
- `demo?: boolean` marks the bridge as demo content (default: `false`).
- `compact?: boolean` uses compact, centered styling (default: `false`).
- `noReporting?: boolean` hides the report control on the bridge (default: `false`).

Question data uses `input`, `mcq`, `sort`, or `dragAndDrop` from `exercise-normalization.ts`. The helpers add the type; do not set `type` yourself.

### Shared fields and Markdown

Every definition requires `title` (`string | string[]`). It can also include:

- `question?: string | string[]` for the prompt or instructions.
- `feedback?: string | string[]` for feedback shown after submission.
- `blocks?: ContentBlock[]` for richer question content.

Question text, instructions, and feedback support Markdown, including fenced code blocks. Use an array of strings for multiple paragraphs.

Each content block has one of these shapes:

```ts
{ type: 'markdown', text: string | string[] }
{ type: 'component', component: 'padding-margin-strategies' | 'multiple-styles-grid' }
```

Some questions render a separate Svelte component for a richer example. Use a `component` block for a component registered in `ContentBlockRenderer.svelte`; its ID must match one of the listed names.

### Exercise types

Add the appropriate definition inside the section's `questions` object:

```ts
import type { CourseSectionDefinition } from '../../types.ts';
import { dragAndDrop, input, mcq, sort } from '../../exercise-normalization.ts';

export const exampleSection: CourseSectionDefinition = {
	id: 'example-section',
	title: 'Example section',
	questions: {
		'written-response': input({
			title: 'Explain your reasoning',
			question: 'Describe what you observe.',
			fields: [{ id: 'observation', label: 'What do you observe?' }],
			feedback: 'Compare your answer with the explanation above.'
		}),
		'multiple-choice': mcq({
			title: 'Choose the correct answers',
			question: 'Which statements are correct?',
			options: [
				{ id: 'first', text: 'First statement', correct: true },
				{ id: 'second', text: 'Second statement', correct: false }
			],
			feedback: ['The first statement is correct.', 'The second is not.'],
			blocks: [
				{ type: 'markdown', text: 'Review this example first:' },
				{ type: 'component', component: 'multiple-styles-grid' }
			]
		}),
		'sort-items': sort({
			title: 'Place each item',
			question: 'Match each item to its category.',
			items: [
				{ id: 'item-a', text: 'Item A' },
				{ id: 'item-b', text: 'Item B' }
			],
			targets: [
				{ id: 'category-a', label: 'Category A' },
				{ id: 'category-b', label: 'Category B' }
			],
			answerKey: { 'item-a': 'category-a', 'item-b': 'category-b' },
			feedback: 'Check each item against its category.'
		}),
		'drag-items': dragAndDrop({
			title: 'Place each label',
			question: 'Drag each label to the matching example.',
			items: [{ id: 'label-a', text: 'Label A' }],
			targets: [{ id: 'example-a', label: 'Example A', displayText: '`A`' }],
			answerKey: { 'label-a': 'example-a' },
			feedback: 'The label belongs with Example A.'
		})
	}
};
```

`input` also accepts optional `fields: { id, label }[]`. `mcq` requires `options: { id, text, correct }[]`. `sort` and `dragAndDrop` require:

- `items: { id, text, targetIds? }[]`
- `targets: { id, label, parentId?, prefix?, suffix?, displayText?, acceptMultiple? }[]`
- `answerKey: Record<string, string>` mapping item IDs to target IDs.

`dragAndDrop` also accepts optional `codeExamples: Record<string, string>`. Specialized placement layouts may expect these entries to be keyed by target ID; follow the matching existing example.

In the matching `.svx` file, import the components and add the exercise where it should appear. Bridges and exercises can be interleaved:

```svelte
<script>
	import ExerciseBridge from '#lib/components/ExerciseBridge.svelte';
	import ExerciseCard from '#lib/components/ExerciseCard.svelte';
</script>

<ExerciseBridge title="Before you start" size="wide">

## A short introduction

This is Markdown content between exercises.
</ExerciseBridge>

<ExerciseCard question="multiple-choice" />
```

Run `pnpm check` and `pnpm build` before submitting changes.
