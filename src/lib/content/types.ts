export type Option = {
	/** Stable option ID used in submissions. */
	id: string;
	/** Text displayed for this answer option. */
	text: string;
	/** Whether this is a correct answer. */
	correct: boolean;
};

export type SortItem = {
	id: string;
	text: string;
};

export type SortTarget = {
	id: string;
	label: string;
	parentId?: string;
	prefix?: string;
	suffix?: string;
	displayText?: string;
};

type QuestionBase = {
	id: string;
	prompt: string;
	feedback?: string | string[];
};

export type MultipleChoiceQuestion = QuestionBase & {
	type: 'multiple-choice';
	description?: string[];
	options: Option[];
};

export type DragAndDropQuestion = QuestionBase & {
	type: 'drag-n-drop';
	instructions: string | string[];
	items: SortItem[];
	targets: SortTarget[];
	answerKey: Record<string, string>;
	codeExamples?: Record<string, string>;
};

export type SortQuestion = QuestionBase & {
	type: 'sort';
	instructions: string | string[];
	items: SortItem[];
	targets: SortTarget[];
	answerKey: Record<string, string>;
};

export type InputQuestion = QuestionBase & {
	type: 'input';
	description?: string[];
};

export type PlacementQuestion = DragAndDropQuestion | SortQuestion;
export type Question = MultipleChoiceQuestion | PlacementQuestion | InputQuestion;

type QuestionDefinitionBase = {
	title: string | string[];
	question?: string | string[];
	feedback?: string | string[];
};

export type MultipleChoiceQuestionDefinition = QuestionDefinitionBase & {
	type: 'multiple-choice';
	options: Option[];
};

export type MultipleChoiceQuestionDefinitionInput = QuestionDefinitionBase & {
	options: Option[];
};

export type DragAndDropQuestionDefinition = QuestionDefinitionBase & {
	type: 'drag-n-drop';
	question: string | string[];
	items: SortItem[];
	targets: SortTarget[];
	answerKey: Record<string, string>;
	codeExamples?: Record<string, string>;
};

export type DragAndDropQuestionDefinitionInput = QuestionDefinitionBase & {
	question: string | string[];
	items: SortItem[];
	targets: SortTarget[];
	answerKey: Record<string, string>;
	codeExamples?: Record<string, string>;
};

export type SortQuestionDefinition = QuestionDefinitionBase & {
	type: 'sort';
	question: string | string[];
	items: SortItem[];
	targets: SortTarget[];
	answerKey: Record<string, string>;
};

export type SortQuestionDefinitionInput = QuestionDefinitionBase & {
	question: string | string[];
	items: SortItem[];
	targets: SortTarget[];
	answerKey: Record<string, string>;
};

export type InputQuestionDefinition = QuestionDefinitionBase & {
	type: 'input';
};

export type InputQuestionDefinitionInput = QuestionDefinitionBase;

export type PlacementQuestionDefinition = DragAndDropQuestionDefinition | SortQuestionDefinition;
export type QuestionDefinition =
	MultipleChoiceQuestionDefinition | PlacementQuestionDefinition | InputQuestionDefinition;

export type CourseSectionDefinition = {
	id: string;
	title: string;
	questions: Record<string, QuestionDefinition>;
	lesson?: string;
};

export type CourseSection = {
	id: string;
	title: string;
	questions: Question[];
	lesson?: string;
};

export type Course = {
	id: string;
	title: string;
	description: string;
	sections: CourseSection[];
};

export type SubmittedAnswer = {
	questionId: string;
	courseId?: string;
	sectionId?: string;
	revision: string;
	submittedAt: string;
	type: Question['type'];
	selectedOptionIds?: string[];
	placements?: Record<string, string>;
	textResponse?: string;
	bonusResponse?: string;
	bonusSubmittedAt?: string;
	isCorrect: boolean | null;
};

export type SavedProgress = {
	version: 1;
	answers: Record<string, SubmittedAnswer>;
	changeNotices: string[];
	exerciseComments: Record<string, ExerciseComment>;
	sectionComments: Record<string, LearnerComment>;
};

export type LearnerComment = {
	targetId: string;
	title: string;
	text: string;
	updatedAt: string;
	courseId?: string;
	sectionId?: string;
};

export type ExerciseComment = LearnerComment & {
	sectionId: string;
	sectionTitle: string;
	revision: string;
};

export type SubmissionPayload = {
	format: 'webbasics-submission';
	formatVersion: 1;
	courseId: string;
	courseTitle: string;
	strandId?: string;
	strandTitle?: string;
	createdAt: string;
	exerciseComments?: ExerciseComment[];
	sectionComments?: LearnerComment[];
	answers: Array<{
		questionId: string;
		questionRevision: string;
		sectionId: string;
		sectionTitle: string;
		question: string;
		description?: string[];
		type: Question['type'];
		response: {
			selectedOptionIds?: string[];
			placements?: Record<string, string>;
			text?: string;
			submittedAt?: string;
		};
		correctResponse: {
			selectedOptionIds?: string[];
			placements?: Record<string, string>;
		};
		options?: Array<{
			id: string;
			text: string;
			correct: boolean;
			selected: boolean;
		}>;
		items?: Array<{
			id: string;
			text: string;
			correctTargetId: string;
			selectedTargetId: string | null;
			correct: boolean;
		}>;
		targets?: SortTarget[];
		bonusResponse?: {
			prompt: string;
			response: string;
			submittedAt: string;
		};
		isCorrect: boolean | null;
	}>;
};

export type SubmissionFile = {
	payload: SubmissionPayload;
	checksum: {
		algorithm: 'SHA-256';
		value: string;
	};
};
