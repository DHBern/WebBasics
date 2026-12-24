export type SectionQuestionFlow = {
	questionId: string;
	bonusId?: string;
};

export type CourseSectionFlow = Record<string, SectionQuestionFlow[]>;

export const courseSectionFlows: Record<string, CourseSectionFlow> = {
	html: {
		comments: [{ questionId: 'comment-visibility', bonusId: 'comment-visibility-activity' }],
		'basic-syntax': [{ questionId: 'overlapping-marks', bonusId: 'overlapping-marks-bonus' }],
		links: [{ questionId: 'link-title-accessibility', bonusId: 'meaningful-link-bonus' }]
	},
	css: {
		'specificity-inheritance-cascade': [
			{ questionId: 'cascading-origin', bonusId: 'overpowering-css-bonus' }
		]
	}
};

export const bonusQuestionIds = new Set(
	Object.values(courseSectionFlows).flatMap((sections) =>
		Object.values(sections).flatMap((flow) =>
			flow.flatMap((item) => (item.bonusId ? [item.bonusId] : []))
		)
	)
);

export function getBonusQuestionId(
	courseId: string,
	sectionId: string,
	questionId: string
): string | undefined {
	return courseSectionFlows[courseId]?.[sectionId]?.find((item) => item.questionId === questionId)
		?.bonusId;
}
