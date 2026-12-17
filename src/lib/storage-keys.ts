export function answerStorageKey(courseId: string, questionId: string): string {
	return `${courseId}:${questionId}`;
}

export function exerciseCommentStorageKey(courseId: string, questionId: string): string {
	return `${courseId}:${questionId}`;
}

export function sectionCommentStorageKey(courseId: string, sectionId: string): string {
	return `${courseId}:${sectionId}`;
}

export function courseStorageKey(courseId: string): string {
	return `webbasics.progress.v1:${courseId}`;
}

export const backgroundColorStorageKey = 'webbasics.background-color.v1';
