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
import { basicSyntaxAndPlacementSection } from './part-2-css/sections/01-basic-syntax-and-placement.ts';
import { selectorsAndCombinatorsSection } from './part-2-css/sections/02-selectors-and-combinators.ts';
import { specificityInheritanceCascadeSection } from './part-2-css/sections/03-specificity-inheritance-cascade.ts';
import { valuesAndUnitsSection } from './part-2-css/sections/04-values-and-units.ts';
import { boxModelSection } from './part-2-css/sections/05-box-model.ts';
import { flowGridAndFlexboxSection } from './advanced-concepts/sections/01-flow-grid-and-flexbox.ts';
import { pseudoObjectsSection } from './advanced-concepts/sections/02-pseudo-objects.ts';
import { developerToolsSection } from './advanced-concepts/sections/03-developer-tools.ts';
import { browserCompatibilitySection } from './advanced-concepts/sections/04-browser-compatibility.ts';
import { advancedCssSelectorsSection } from './advanced-concepts/sections/05-advanced-css-selectors.ts';
import { namingClassesSection } from './advanced-concepts/sections/06-naming-classes.ts';
import { tailwindCssSection } from './advanced-concepts/sections/07-tailwind-css.ts';
import { frameworksSection } from './advanced-concepts/sections/08-frameworks.ts';
import { componentLibrariesSection } from './advanced-concepts/sections/09-component-libraries.ts';
import { accessibilitySection } from './advanced-concepts/sections/10-accessibility.ts';
import { staticWebsitesSection } from './advanced-concepts/sections/11-static-websites.ts';
import { normalizeSection } from './exercise-normalization.ts';

export {
	isPlacementCorrect,
	normalizeQuestion,
	normalizeSection,
	mcq,
	mcqOption,
	input,
	dragAndDrop,
	sort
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
		'Review HTML syntax, document and URL structure, comments, semantics, text, lists, links, images, forms, and embedded content.',
	sections: htmlSections
};

export const cssSections: CourseSection[] = [
	normalizeSection(basicSyntaxAndPlacementSection),
	normalizeSection(selectorsAndCombinatorsSection),
	normalizeSection(specificityInheritanceCascadeSection),
	normalizeSection(valuesAndUnitsSection),
	normalizeSection(boxModelSection)
];

export const advancedConceptsSections: CourseSection[] = [
	normalizeSection(flowGridAndFlexboxSection),
	normalizeSection(pseudoObjectsSection),
	normalizeSection(developerToolsSection),
	normalizeSection(browserCompatibilitySection),
	normalizeSection(advancedCssSelectorsSection),
	normalizeSection(namingClassesSection),
	normalizeSection(tailwindCssSection),
	normalizeSection(frameworksSection),
	normalizeSection(componentLibrariesSection),
	normalizeSection(accessibilitySection),
	normalizeSection(staticWebsitesSection)
];

export const cssCourse: Course = {
	id: 'css',
	title: 'CSS Questions',
	description:
		'Review CSS syntax and placement, selectors, the box model, cascade, values and units, images, typography, positioning, Flexbox and Grid, and pseudo-elements.',
	sections: cssSections
};

export const courses: Course[] = [
	htmlCourse,
	cssCourse,
	{
		id: 'advanced-concepts',
		title: 'Advanced Concepts',
		description:
			'Explore flow and layout, generated content, browser tools, compatibility, selectors, naming, frameworks, accessibility, and static websites.',
		sections: advancedConceptsSections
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
