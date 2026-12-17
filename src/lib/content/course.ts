import type { Course, CourseSection, Question } from './types';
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

export const htmlCourse: Course = {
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

export const cssCourse: Course = {
	id: 'css',
	title: 'CSS Questions',
	description: 'Review CSS syntax, layout, the cascade, values, typography, and images.',
	sections: cssSections
};

export const courses: Course[] = [
	htmlCourse,
	cssCourse,
	{
		id: 'advanced-concepts',
		title: 'Advanced Concepts',
		description: 'Advanced course questions will be added later.',
		sections: []
	}
];

export const questionList: Question[] = courses.flatMap((course) =>
	course.sections.flatMap((section) => section.questions)
);

export function getCourse(courseId: string): Course | undefined {
	return courses.find((course) => course.id === courseId);
}

export function getCourseQuestionList(courseId: string): Question[] {
	return getCourse(courseId)?.sections.flatMap((section) => section.questions) ?? [];
}

export const questionById = new Map(questionList.map((question) => [question.id, question]));

export const sectionByQuestionId = new Map(
	courses.flatMap((course) =>
		course.sections.flatMap((section) =>
			section.questions.map((question) => [question.id, section] as const)
		)
	)
);

export const courseByQuestionId = new Map(
	courses.flatMap((course) =>
		course.sections.flatMap((section) =>
			section.questions.map((question) => [question.id, course] as const)
		)
	)
);

export const getQuestion = (id: string) => questionById.get(id);
export const questionSection = (questionId: string) => sectionByQuestionId.get(questionId);

export { legacyCommentVisibilityRevision, questionRevision } from './revisions.ts';
