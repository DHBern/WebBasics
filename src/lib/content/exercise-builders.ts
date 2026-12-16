import type {
	DragAndDropQuestion,
	InputQuestion,
	MultipleChoiceQuestion,
	PlacementQuestion,
	Question,
	SortItem,
	SortQuestion,
	SortTarget
} from './types.ts';

type Feedback = Question['feedback'];

type ExerciseConfig = {
	slug: string;
	title: string | string[];
	question?: string | string[];
	feedback?: Feedback;
	bonusId?: string;
};

type PlacementConfig = ExerciseConfig & {
	question: string | string[];
	items: SortItem[];
	targets: SortTarget[];
	answerKey: Record<string, string>;
};

function exerciseFields({ slug, title, feedback, bonusId }: ExerciseConfig) {
	return {
		id: slug,
		prompt: Array.isArray(title) ? title.join('\n\n') : title,
		feedback,
		bonusId
	};
}

function descriptionBlocks(question: ExerciseConfig['question']) {
	return typeof question === 'string' ? [question] : question;
}

export const mcq = (
	config: ExerciseConfig & { options: MultipleChoiceQuestion['options'] }
): MultipleChoiceQuestion => ({
	...exerciseFields(config),
	type: 'multiple-choice',
	description: descriptionBlocks(config.question),
	options: config.options
});

export const input = (config: ExerciseConfig): InputQuestion => ({
	...exerciseFields(config),
	type: 'input',
	description: descriptionBlocks(config.question)
});

export const option = (id: string, text: string, correct: boolean) => ({
	id,
	text,
	correct
});

export const dragAndDrop = (config: PlacementConfig): DragAndDropQuestion => ({
	...exerciseFields(config),
	type: 'drag-n-drop',
	instructions: config.question,
	items: config.items,
	targets: config.targets,
	answerKey: config.answerKey
});

export const sort = (config: PlacementConfig): SortQuestion => ({
	...exerciseFields(config),
	type: 'sort',
	instructions: config.question,
	items: config.items,
	targets: config.targets,
	answerKey: config.answerKey
});

export function isPlacementCorrect(
	question: PlacementQuestion,
	itemId: string,
	targetId: string
): boolean {
	return question.answerKey[itemId] === targetId;
}
