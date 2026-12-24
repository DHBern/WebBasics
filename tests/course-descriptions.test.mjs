import assert from 'node:assert/strict';
import test from 'node:test';
import {
	getQuestion,
	normalizeQuestion,
	questionRevision,
	getCourseQuestionList
} from '../src/lib/content/course.ts';
import { bonusQuestionIds } from '../src/lib/content/course-flow.ts';
import { answerStorageKey } from '../src/lib/storage-keys.ts';
import {
	renderInline,
	renderMarkdown,
	renderMixedInline,
	renderCodeBlock
} from '../src/lib/content/markdown.ts';
import { compile } from 'mdsvex';
import markdownLinks from '../src/lib/content/markdown-links.js';
import { analyzeSubmissions } from '../src/lib/content/analysis.ts';

test('browser storage keys namespace the same question ID per course', () => {
	assert.equal(answerStorageKey('html', 'shared-id'), 'html:shared-id');
	assert.equal(answerStorageKey('css', 'shared-id'), 'css:shared-id');
	assert.notEqual(answerStorageKey('html', 'shared-id'), answerStorageKey('css', 'shared-id'));
});
function codeText(html) {
	const code = html.match(/<code\b[^>]*>([\s\S]*?)<\/code>/)?.[1];
	assert.notEqual(code, undefined);
	return code
		.replace(/<\/?span\b[^>]*>/g, '')
		.replaceAll('&lt;', '<')
		.replaceAll('&gt;', '>')
		.replaceAll('&amp;', '&');
}
test('mixed inline text highlights only backtick-delimited code', () => {
	const html = renderMixedInline('Element: `p`');
	assert.match(html, /^Element: /);
	assert.equal((html.match(/<code\b/g) ?? []).length, 1);
	assert.match(html, /<code class="language-css">p<\/code>/);
});
test('code blocks explicitly highlight HTML and CSS languages', () => {
	const html = renderCodeBlock('<section><p>Text</p></section>', 'html');
	assert.match(html, /<pre class="language-html">/);
	assert.match(html, /<code class="language-html">/);
	assert.match(html, /token tag/);

	const css = renderCodeBlock('section { padding: 1rem; }', 'css');
	assert.match(css, /<pre class="language-css">/);
	assert.match(css, /<code class="language-css">/);
	assert.match(css, /token selector/);
	assert.match(css, /token property/);
});
test('Markdown links open a new tab in block and inline exercise text', () => {
	for (const render of [renderMarkdown, renderInline]) {
		for (const destination of ['https://example.com/', '/courses/html/comments/', '#details']) {
			const html = render(`[Read **more**](${destination} "Details")`);
			assert.match(html, /target="_blank"/);
			assert.match(html, /rel="noopener noreferrer"/);
			assert.match(html, /title="Details"/);
			assert.match(html, /Read <strong>more<\/strong>/);
		}
		assert.doesNotMatch(render('`[Example](https://example.com/)`'), /<a /);
	}
});
test('section Markdown links open new tabs without changing explicit navigation links', async () => {
	const result = await compile(
		'[Read more](https://example.com/)\n\n<a href="/courses/html/comments/">Next section</a>\n\n`[Example](https://example.com/)`',
		{ rehypePlugins: [markdownLinks] }
	);
	const link = result.code.match(/<a\s[^>]*>Read more<\/a>/)?.[0];
	assert.ok(link);
	assert.match(link, /href="https:\/\/example.com\/"/);
	assert.match(link, /target="_blank"/);
	assert.match(link, /rel="[^"]*\bnoopener\b[^"]*"/);
	assert.match(link, /rel="[^"]*\bnoreferrer\b[^"]*"/);
	assert.match(result.code, /<a href="\/courses\/html\/comments\/">Next section<\/a>/);
	assert.equal((result.code.match(/target="_blank"/g) ?? []).length, 1);
});
test('MCQ descriptions retain ordered paragraphs and code blocks inside the question', () => {
	const question = getQuestion('valid-html-comments');
	assert.equal(question.type, 'multiple-choice');
	assert.deepEqual(question.description, ['What are valid ways to wrap a comment in HTML?']);
	const blocks = [
		'Consider the following HTML:',
		'```html\n<p>Visible text</p><!-- internal note -->\n```',
		'Which statement is correct?'
	];
	const exercise = normalizeQuestion('example', {
		type: 'multiple-choice',
		title: 'Title',
		question: blocks,
		options: [{ id: 'a', text: 'A', correct: true }],
		feedback: ['Feedback paragraph.', '```html\n<p>Feedback example</p>\n```', 'Another paragraph.']
	});
	assert.deepEqual(exercise.description, blocks);
	const html = exercise.description.map(renderMarkdown).join('');
	assert.match(html, /<p>Consider the following HTML:<\/p>/);
	assert.match(html, /<pre\b[^>]*><code class="language-html">/);
	assert.match(codeText(html), /<p>Visible text<\/p>/);
	assert.match(html, /<p>Which statement is correct\?<\/p>/);
	const feedback = exercise.feedback.map(renderMarkdown).join('');
	assert.match(feedback, /<p>Feedback paragraph\.<\/p>/);
	assert.match(codeText(feedback), /<p>Feedback example<\/p>/);
	assert.match(feedback, /<p>Another paragraph\.<\/p>/);
	assert.match(
		renderMarkdown('One paragraph.\n\n```html\n<p>Code</p>\n```\n\nAnother paragraph.'),
		/<pre\b[^>]*><code class="language-html">/
	);
	const withoutDescription = normalizeQuestion('example-2', {
		type: 'multiple-choice',
		title: 'Title',
		options: [{ id: 'a', text: 'A', correct: true }],
		feedback: exercise.feedback
	});
	assert.equal(withoutDescription.options[0].id, 'a');
	assert.deepEqual(withoutDescription.feedback, exercise.feedback);
});
test('all exercise definitions normalize their runtime fields', () => {
	const items = [{ id: 'item', text: 'Item' }];
	const targets = [{ id: 'target', label: 'Target' }];
	const answerKey = { item: 'target' };
	const mcq = normalizeQuestion('m', {
		type: 'multiple-choice',
		title: 'Title',
		options: []
	});
	const input = normalizeQuestion('i', { type: 'input', title: 'Title' });
	const sort = normalizeQuestion('s', {
		type: 'sort',
		title: 'Title',
		question: 'Instructions',
		items,
		targets,
		answerKey
	});
	const dragAndDrop = normalizeQuestion('d', {
		type: 'drag-n-drop',
		title: 'Title',
		question: 'Instructions',
		items,
		targets,
		answerKey,
		feedback: 'Feedback'
	});
	assert.equal(mcq.type, 'multiple-choice');
	assert.equal(input.type, 'input');
	assert.equal(sort.type, 'sort');
	assert.equal(dragAndDrop.type, 'drag-n-drop');
});
test('specificity dropzones accept multiple selector items', () => {
	const question = getQuestion('selector-specificity');
	assert.equal(question?.type, 'drag-n-drop');
	if (question?.type !== 'drag-n-drop') return;
	assert.equal(question.targets.every((target) => target.acceptMultiple), true);
});
test('image sizing strategies match six descriptions to code examples', () => {
	const question = getQuestion('image-sizing-strategies');
	assert.equal(question?.type, 'drag-n-drop');
	if (question?.type !== 'drag-n-drop') return;
	assert.equal(question.items.length, 6);
	assert.equal(
		question.items.find((item) => item.id === 'fluid-auto')?.text,
		"Scales the image down to fit its container while the height follows the file's own proportions. No ratio needs to be known in advance, which makes this the default choice for ordinary content images."
	);
	assert.equal(question.targets.length, 6);
	assert.equal(Object.keys(question.answerKey).length, 6);
	assert.equal(question.codeExamples?.['fluid-auto-target']?.includes('height: auto'), true);
	assert.equal(question.codeExamples?.['cover-target']?.includes('object-fit: cover'), true);
	assert.equal(question.codeExamples?.['contain-target']?.includes('object-fit: contain'), true);
	assert.equal(question.codeExamples?.['fill-target']?.includes('object-fit: fill'), true);
	assert.equal(
		question.codeExamples?.['background-ratio-target']?.includes('background-size: cover'),
		true
	);
});
test('basic syntax examples use Markdown descriptions without becoming bonus IDs', () => {
	for (const [id, codeBlocks] of [
		['img-void-element', 1],
		['overlapping-tags', 1],
		['html-indentation', 3]
	]) {
		const question = getQuestion(id);
		const html = question.description.map(renderMarkdown).join('');
		assert.equal((html.match(/<pre\b/g) ?? []).length, codeBlocks);
		assert.match(html, /class="token tag"/);
		assert.notEqual(
			questionRevision({ ...question, description: ['Changed example'] }),
			questionRevision(question)
		);
	}
});
test('description edits invalidate only questions with changed descriptions', () => {
	const question = getQuestion('valid-html-comments');
	const revision = questionRevision(question);
	assert.notEqual(questionRevision({ ...question, description: ['Changed'] }), revision);
	const legacyQuestion = getQuestion('head-header-nav');
	assert.equal(
		questionRevision({ ...legacyQuestion, description: [] }),
		questionRevision(legacyQuestion)
	);
});
test('analysis preserves the exported description for historical revisions', () => {
	const description = ['A question', '```html\n<p>Example</p>\n```'];
	const [metric] = analyzeSubmissions([
		{
			format: 'webbasics-submission',
			formatVersion: 1,
			strandId: 'html',
			strandTitle: 'HTML',
			createdAt: '2026-11-11T00:00:00Z',
			answers: [
				{
					questionId: 'example',
					questionRevision: '1',
					sectionId: 'comments',
					sectionTitle: 'Comments',
					question: 'Title',
					description,
					type: 'multiple-choice',
					response: { selectedOptionIds: [] },
					correctResponse: { selectedOptionIds: [] },
					options: [],
					isCorrect: true
				}
			]
		}
	]);
	assert.deepEqual(metric.versions[0].description, description);
});
test('comment visibility links to a standalone input with the edited Markdown body', () => {
	const question = getQuestion('comment-visibility');
	const bonus = getQuestion('comment-visibility-activity');
	assert.equal(bonus.type, 'input');
	assert.ok(Array.isArray(bonus.description));
	assert.match(
		bonus.description.map(renderMarkdown).join(''),
		/<a [^>]*href="https:\/\/www\.wikipedia\.org\/">Wikipedia<\/a>/
	);
	assert.ok(bonusQuestionIds.has(bonus.id));
	assert.ok(
		!getCourseQuestionList('html')
			.filter((item) => !bonusQuestionIds.has(item.id))
			.some((item) => item.id === bonus.id)
	);
	const ordinary = normalizeQuestion('other', {
		type: 'multiple-choice',
		title: 'Title',
		options: [{ id: 'a', text: 'A', correct: true }]
	});
	assert.equal(ordinary.id, 'other');
});
test('block-only MCQs retain their content blocks', () => {
	const exercise = normalizeQuestion('block-only', {
		type: 'multiple-choice',
		title: 'Block-only question',
		blocks: [
			{
				type: 'markdown',
				text: 'Choose an answer.'
			}
		],
		options: [{ id: 'a', text: 'A', correct: true }]
	});
	assert.equal(exercise.description, undefined);
	assert.deepEqual(exercise.blocks, [
		{
			type: 'markdown',
			text: ['Choose an answer.']
		}
	]);
});
test('markdown blocks retain multi-row text arrays', () => {
	const exercise = normalizeQuestion('multirow-block', {
		type: 'multiple-choice',
		title: 'Multi-row block',
		question: 'Question text.',
		blocks: [
			{
				type: 'markdown',
				text: ['First row.', '```html\n<p>Second row</p>\n```']
			}
		],
		options: [{ id: 'a', text: 'A', correct: true }]
	});
	assert.deepEqual(exercise.description, ['Question text.']);
	assert.deepEqual(exercise.blocks, [
		{
			type: 'markdown',
			text: ['First row.', '```html\n<p>Second row</p>\n```']
		}
	]);
});
test('every exercise type accepts block-only content', () => {
	const blocks = [
		{
			type: 'markdown',
			text: 'Shared block content.'
		}
	];
	const definitions = [
		{
			type: 'multiple-choice',
			title: 'MCQ',
			blocks,
			options: [{ id: 'a', text: 'A', correct: true }]
		},
		{
			type: 'input',
			title: 'Input',
			blocks,
			fields: [{ id: 'answer', label: 'Answer' }]
		},
		{
			type: 'drag-n-drop',
			title: 'Drag and drop',
			blocks,
			items: [{ id: 'item', text: 'Item' }],
			targets: [{ id: 'target', label: 'Target' }],
			answerKey: { item: 'target' }
		},
		{
			type: 'sort',
			title: 'Sort',
			blocks,
			items: [{ id: 'item', text: 'Item' }],
			targets: [{ id: 'target', label: 'Target' }],
			answerKey: { item: 'target' }
		}
	];
	for (const [index, definition] of definitions.entries()) {
		const exercise = normalizeQuestion(`block-only-${index}`, definition);
		assert.deepEqual(exercise.blocks, [
			{
				type: 'markdown',
				text: ['Shared block content.']
			}
		]);
		if (exercise.type === 'drag-n-drop' || exercise.type === 'sort') {
			assert.equal(exercise.instructions, undefined);
		} else {
			assert.equal(exercise.description, undefined);
		}
	}
});
test('all exercise types preserve Markdown bodies, feedback and linked bonuses', () => {
	const blocks = ['First paragraph.', '```html\n<p>Code</p>\n```', 'Last paragraph.'];
	const feedback = ['Feedback paragraph.', '```html\n<!-- Explanation -->\n```'];
	const items = [{ id: 'item', text: 'Item' }];
	const targets = [{ id: 'target', label: 'Target' }];
	const key = { item: 'target' };
	for (const body of [blocks, blocks.join('\n\n')]) {
		const exercises = [
			normalizeQuestion('m', {
				type: 'multiple-choice',
				title: 'Title',
				question: body,
				options: [{ id: 'a', text: 'A', correct: true }],
				feedback: feedback
			}),
			normalizeQuestion('i', {
				type: 'input',
				title: 'Title',
				question: body,
				feedback: feedback
			}),
			normalizeQuestion('d', {
				type: 'drag-n-drop',
				title: 'Title',
				question: body,
				items: items,
				targets: targets,
				answerKey: key,
				feedback: feedback
			}),
			normalizeQuestion('s', {
				type: 'sort',
				title: 'Title',
				question: body,
				items: items,
				targets: targets,
				answerKey: key,
				feedback: feedback
			})
		];
		for (const exercise of exercises) {
			const description = exercise.description ?? exercise.instructions;
			const html = (Array.isArray(description) ? description : [description])
				.map(renderMarkdown)
				.join('');
			assert.match(html, /<p>First paragraph\.<\/p>/);
			assert.match(codeText(html), /<p>Code<\/p>/);
			assert.match(html, /<p>Last paragraph\.<\/p>/);
			assert.deepEqual(exercise.feedback, feedback);
			const changed =
				exercise.type === 'multiple-choice' || exercise.type === 'input'
					? { ...exercise, description: ['Changed'] }
					: { ...exercise, instructions: ['Changed'] };
			assert.notEqual(questionRevision(changed), questionRevision(exercise));
		}
	}
});
test('all exercise types preserve Markdown arrays in the title field', () => {
	const prompt = ['First paragraph.', '```html\n<p>Code</p>\n```', 'Last paragraph.'];
	const items = [{ id: 'item', text: 'Item' }];
	const targets = [{ id: 'target', label: 'Target' }];
	const key = { item: 'target' };
	const questions = [
		normalizeQuestion('d', {
			type: 'drag-n-drop',
			title: prompt,
			question: 'Instructions',
			items: items,
			targets: targets,
			answerKey: key
		}),
		normalizeQuestion('s', {
			type: 'sort',
			title: prompt,
			question: 'Instructions',
			items: items,
			targets: targets,
			answerKey: key
		}),
		normalizeQuestion('i', {
			type: 'input',
			title: prompt
		}),
		normalizeQuestion('m', {
			type: 'multiple-choice',
			title: prompt,
			options: [{ id: 'a', text: 'A', correct: true }]
		})
	];
	for (const question of questions) {
		assert.equal(question.prompt, prompt.join('\n\n'));
		const html = renderMarkdown(question.prompt);
		assert.match(html, /<p>First paragraph\.<\/p>/);
		assert.match(codeText(html), /<p>Code<\/p>/);
		assert.match(html, /<p>Last paragraph\.<\/p>/);
		assert.notEqual(
			questionRevision(question),
			questionRevision({ ...question, prompt: 'Changed' })
		);
	}
});
test('Markdown highlights HTML tags, attributes and comments without rendering the example', () => {
	const source = '<!-- note -->\n<button class="example" disabled>Click & learn</button>';
	const html = renderMarkdown(`\`\`\`html\n${source}\n\`\`\``);
	assert.match(html, /class="token tag"/);
	assert.match(html, /class="token attr-name"/);
	assert.match(html, /class="token attr-value"/);
	assert.match(html, /class="token comment"/);
	assert.doesNotMatch(html, /<button\b/);
	assert.equal(codeText(html), source);
});
test('unlabelled and unknown code fences remain escaped readable code', () => {
	for (const language of ['', 'unknown-language']) {
		const html = renderMarkdown(`\`\`\`${language}\n<p>Example & text</p>\n\`\`\``);
		assert.match(html, /<pre><code/);
		assert.doesNotMatch(html, /class="token/);
		assert.doesNotMatch(html, /<p>Example/);
		assert.equal(codeText(html).trimEnd(), '<p>Example & text</p>');
	}
});
test('text-elements explains semantics in grouped paragraphs and renders every taught element', () => {
	const question = getQuestion('text-elements');
	assert.equal(question.type, 'drag-n-drop');
	for (const item of question.items) {
		assert.ok(question.targets.some((target) => target.id === question.answerKey[item.id]));
	}
	const explanations = question.feedback.slice(0, -1).map(renderMarkdown).join('');
	assert.match(explanations, /<p><strong>Importance and emphasis\.<\/strong>/);
	assert.match(explanations, /<p><strong>Quotations and sources\.<\/strong>/);
	assert.match(explanations, /<strong>title of a work<\/strong>/);
	assert.doesNotMatch(explanations, /COMMENT ON/);
	const example = renderMarkdown(question.feedback.at(-1));
	for (const item of question.items) {
		const tag = item.id;
		assert.match(example, new RegExp(`<${tag}(?:\\s|>)`), `${item.text} has a rendered example`);
	}
	assert.match(example, /&lt;p class="transcription"&gt;/);
	assert.doesNotMatch(example, /<p class="transcription">/);
});
