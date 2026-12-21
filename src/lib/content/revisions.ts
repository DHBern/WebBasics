import type { InputQuestion, MultipleChoiceQuestion, Question } from './types';

function revisionHash(relevant: object): string {
	let hash = 2166136261;
	for (const character of JSON.stringify(relevant)) {
		hash = Math.imul(hash ^ character.charCodeAt(0), 16777619);
	}
	return (hash >>> 0).toString(16).padStart(8, '0');
}

export function legacyCommentVisibilityRevision(
	question: MultipleChoiceQuestion,
	bonus: InputQuestion
): string {
	return revisionHash({
		id: question.id,
		prompt: question.prompt,
		options: question.options.map(({ id, text, correct }) => ({
			id,
			text,
			correct
		})),
		bonusPrompt: bonus.prompt,
		...(question.description?.length ? { description: question.description } : {})
	});
}

export function questionRevision(question: Question): string {
	const relevant =
		question.type === 'multiple-choice'
			? {
					id: question.id,
					prompt: question.prompt,
					options: question.options.map(({ id, text, correct }) => ({
						id,
						text,
						correct
					})),
					...(question.description?.length ? { description: question.description } : {})
				}
			: question.type === 'input'
				? {
						id: question.id,
						prompt: question.prompt,
						...(question.description?.length ? { description: question.description } : {}),
						...(question.fields?.length ? { fields: question.fields } : {})
					}
				: {
						id: question.id,
						prompt: question.prompt,
						instructions: question.instructions,
						items: question.items,
						targets: question.targets,
						answerKey: question.answerKey
					};
	return revisionHash(relevant);
}
