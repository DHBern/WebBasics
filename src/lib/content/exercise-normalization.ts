import type {
	ContentBlock,
	CourseSection,
	CourseSectionDefinition,
	DragAndDropQuestion,
	DragAndDropQuestionDefinition,
	DragAndDropQuestionDefinitionInput,
	InputQuestion,
	InputQuestionDefinition,
	InputQuestionDefinitionInput,
	MultipleChoiceQuestion,
	MultipleChoiceQuestionDefinition,
	MultipleChoiceQuestionDefinitionInput,
	Option,
	PlacementQuestion,
	Question,
	QuestionDefinition,
	SortQuestion,
	SortQuestionDefinition,
	SortQuestionDefinitionInput
} from './types';

/** Create a multiple-choice definition with the exact MCQ option shape. */
export function mcq(
	definition: MultipleChoiceQuestionDefinitionInput
): MultipleChoiceQuestionDefinition {
	return { ...definition, type: 'multiple-choice' };
}

/** Create an MCQ option: use text for display and correct for correctness. */
export function mcqOption(id: string, text: string, correct: boolean): Option {
	return { id, text, correct };
}

export function input(definition: InputQuestionDefinitionInput): InputQuestionDefinition {
	return { ...definition, type: 'input' };
}

export function dragAndDrop(
	definition: DragAndDropQuestionDefinitionInput
): DragAndDropQuestionDefinition {
	return { ...definition, type: 'drag-n-drop' };
}

export function sort(definition: SortQuestionDefinitionInput): SortQuestionDefinition {
	return { ...definition, type: 'sort' };
}

function titleText(title: string | string[]): string {
	return Array.isArray(title) ? title.join('\n\n') : title;
}

function descriptionBlocks(question: string | string[] | undefined): string[] | undefined {
	if (question === undefined) return undefined;
	return typeof question === 'string' ? [question] : question;
}

function normalizeBlocks(blocks: ContentBlock[] | undefined): ContentBlock[] | undefined {
	if (blocks === undefined) return undefined;
	return blocks.map((block) =>
		block.type === 'markdown'
			? {
					type: 'markdown',
					text: typeof block.text === 'string' ? [block.text] : block.text
				}
			: block
	);
}

export function normalizeQuestion(slug: string, definition: QuestionDefinition): Question {
	const base = {
		id: slug,
		prompt: titleText(definition.title),
		feedback: definition.feedback,
		...(definition.blocks ? { blocks: normalizeBlocks(definition.blocks) } : {})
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
			description: descriptionBlocks(definition.question),
			...(definition.fields ? { fields: definition.fields } : {})
		};
		return question;
	}
	if (definition.type === 'drag-n-drop') {
		const question: DragAndDropQuestion = {
			...base,
			type: 'drag-n-drop',
			...(definition.question !== undefined
				? { instructions: descriptionBlocks(definition.question) }
				: {}),
			items: definition.items,
			targets: definition.targets,
			answerKey: definition.answerKey,
			codeExamples: definition.codeExamples
		};
		return question;
	}
	const question: SortQuestion = {
		...base,
		type: 'sort',
		...(definition.question !== undefined
			? { instructions: descriptionBlocks(definition.question) }
			: {}),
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
			normalizeQuestion(slug, question)
		),
		lesson: definition.lesson
	};
}

export function isPlacementCorrect(
	question: PlacementQuestion,
	itemId: string,
	targetId: string
): boolean {
	if (question.type === 'drag-n-drop') {
		const item = question.items.find((candidate) => candidate.id === itemId);
		if (item?.targetIds?.includes(targetId)) return true;
	}
	return question.answerKey[itemId] === targetId;
}
