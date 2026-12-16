import type {
	CourseSection,
	CourseSectionDefinition,
	DragAndDropQuestion,
	InputQuestion,
	MultipleChoiceQuestion,
	PlacementQuestion,
	Question,
	QuestionDefinition,
	SortQuestion
} from './types';

function titleText(title: string | string[]): string {
	return Array.isArray(title) ? title.join('\n\n') : title;
}

function descriptionBlocks(question: string | string[] | undefined): string[] | undefined {
	if (question === undefined) return undefined;
	return typeof question === 'string' ? [question] : question;
}

export function normalizeQuestion(definition: QuestionDefinition, slug?: string): Question {
	const id = slug ?? definition.slug;
	if (!id) throw new Error('A question definition must have a slug.');
	const base = {
		id,
		prompt: titleText(definition.title),
		feedback: definition.feedback,
		bonusId: definition.bonusId
	};

	if (definition.type === 'multiple-choice') {
		const question: MultipleChoiceQuestion = {
			...base,
			type: 'multiple-choice',
			description: descriptionBlocks(definition.question),
			options: definition.options
		};
		return question;
	}
	if (definition.type === 'input') {
		const question: InputQuestion = {
			...base,
			type: 'input',
			description: descriptionBlocks(definition.question)
		};
		return question;
	}
	if (definition.type === 'drag-n-drop') {
		const question: DragAndDropQuestion = {
			...base,
			type: 'drag-n-drop',
			instructions: definition.question,
			items: definition.items,
			targets: definition.targets,
			answerKey: definition.answerKey
		};
		return question;
	}
	const question: SortQuestion = {
		...base,
		type: 'sort',
		instructions: definition.question,
		items: definition.items,
		targets: definition.targets,
		answerKey: definition.answerKey
	};
	return question;
}

export function normalizeSection(definition: CourseSectionDefinition): CourseSection {
	return {
		id: definition.id,
		title: definition.title,
		questions: Object.entries(definition.questions).map(([slug, question]) =>
			normalizeQuestion(question, slug)
		),
		lesson: definition.lesson
	};
}

export function isPlacementCorrect(
	question: PlacementQuestion,
	itemId: string,
	targetId: string
): boolean {
	return question.answerKey[itemId] === targetId;
}
