import type {
	CourseSection,
	InputQuestion,
	MultipleChoiceQuestion,
	Question,
	Strand
} from './types';
import { urlStructureSection } from './html/sections/01-url-structure.ts';
import { commentsSection } from './html/sections/02-comments.ts';
import { basicSyntaxSection } from './html/sections/03-basic-syntax.ts';
import { webpageStructureSection } from './html/sections/04-webpage-structure.ts';
import { semanticHtmlSection } from './html/sections/05-semantic-html.ts';
import { formattingTextSection } from './html/sections/06-formatting-text.ts';
import { listsTablesSection } from './html/sections/07-lists-tables.ts';
import { linksSection } from './html/sections/08-links.ts';
import { imagesSection } from './html/sections/09-images.ts';
import { formsButtonsSection } from './html/sections/10-forms-buttons.ts';
import { embeddingsSection } from './html/sections/11-embeddings.ts';
import { normalizeSection } from './exercise-normalization.ts';

export {
	isPlacementCorrect,
	normalizeQuestion,
	normalizeSection
} from './exercise-normalization.ts';

export const htmlSections: CourseSection[] = [
	normalizeSection(urlStructureSection),
	normalizeSection(commentsSection),
	normalizeSection(basicSyntaxSection),
	normalizeSection(webpageStructureSection),
	normalizeSection(semanticHtmlSection),
	normalizeSection(formattingTextSection),
	normalizeSection(listsTablesSection),
	normalizeSection(linksSection),
	normalizeSection(imagesSection),
	normalizeSection(formsButtonsSection),
	normalizeSection(embeddingsSection)
];

export const htmlStrand: Strand = {
	id: 'html',
	title: 'HTML Questions',
	description:
		'Review HTML structure, semantics, text, links, images, forms, and embedded content.',
	sections: htmlSections
};

export const cssSections: CourseSection[] = [
	{ id: 'basic-syntax-and-placement', title: 'Basic Syntax and Placement', questions: [] },
	{ id: 'selectors-and-combinators', title: 'Selectors and Combinators', questions: [] },
	{ id: 'box-model', title: 'Box Model', questions: [] },
	{
		id: 'specificity-inheritance-cascade',
		title: 'Handling Conflicts: Specificity, Inheritance and Cascade',
		questions: []
	},
	{ id: 'values-and-units', title: 'Values and units', questions: [] },
	{ id: 'images', title: 'Images', questions: [] },
	{ id: 'text', title: 'Text', questions: [] },
	{ id: 'classnames', title: 'Classnames', questions: [] },
	{ id: 'advanced-flow', title: 'Advanced Concepts: Flow', questions: [] },
	{ id: 'advanced-grid-and-flexbox', title: 'Advanced Concepts: Grid and Flexbox', questions: [] },
	{ id: 'advanced-pseudo-objects', title: 'Advanced Concepts: Pseudo-Objects', questions: [] }
];

export const cssStrand: Strand = {
	id: 'css',
	title: 'CSS Questions',
	description: 'Review CSS syntax, layout, the cascade, values, typography, and images.',
	sections: cssSections
};

export const strands: Strand[] = [
	htmlStrand,
	cssStrand,
	{
		id: 'advanced-concepts',
		title: 'Advanced Concepts',
		description: 'Advanced course questions will be added later.',
		sections: []
	}
];

export const questionList: Question[] = strands.flatMap((strand) =>
	strand.sections.flatMap((section) => section.questions)
);

export const bonusQuestionIds = new Set([
	'comment-visibility-bonus',
	'overlapping-marks-bonus',
	'meaningful-link-bonus'
]);
export const requiredQuestionList = questionList.filter(
	(question) => !bonusQuestionIds.has(question.id)
);

export const getQuestion = (id: string) => questionList.find((question) => question.id === id);
export const questionSection = (questionId: string) =>
	strands
		.flatMap((strand) => strand.sections)
		.find((section) => section.questions.some((question) => question.id === questionId));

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
						...(question.description?.length ? { description: question.description } : {})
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
