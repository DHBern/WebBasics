import assert from 'node:assert/strict';
import test from 'node:test';
import { getQuestion, isPlacementCorrect, questionRevision } from '../src/lib/content/course.ts';

test('box-model layers use ordered sort positions from inside to outside', () => {
	const question = getQuestion('box-model-layers');
	assert.equal(question.type, 'sort');
	assert.deepEqual(
		question.items.map((item) => item.id),
		['content', 'padding', 'border', 'margin']
	);
	for (const [index, item] of question.items.entries()) {
		assert.equal(question.answerKey[item.id], question.targets[index].id);
		assert.ok(isPlacementCorrect(question, item.id, question.targets[index].id));
		assert.equal(isPlacementCorrect(question, item.id, question.targets[(index + 1) % 4].id), false);
	}
	assert.notEqual(
		questionRevision(question),
		questionRevision({
			...question,
			type: 'drag-n-drop',
			targets: [
				{ id: 'innermost', label: 'Innermost' },
				{ id: 'inside-border', label: '' },
				{ id: 'edge', label: '' },
				{ id: 'outermost', label: 'Outermost' }
			],
			answerKey: {
				content: 'innermost',
				padding: 'inside-border',
				border: 'edge',
				margin: 'outermost'
			}
		})
	);
});
