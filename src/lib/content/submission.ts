import { get } from 'svelte/store';
import {
	isPlacementCorrect,
	questionRevision,
	questionSection,
	getCourse,
	getCourseQuestionList,
	courses,
	courseByQuestionId
} from './course.js';
import { bonusQuestionIds } from './course-flow.js';
import { progress } from '#lib/progress.js';
import { answerStorageKey } from '#lib/storage-keys.js';
import type { Question, SavedProgress, SubmissionFile, SubmissionPayload } from './types.js';

function serializeQuestionAnswer(
	courseId: string,
	question: Question,
	answers: SavedProgress['answers']
): SubmissionPayload['answers'][number] {
	const section = questionSection(question.id);
	const submitted = answers[answerStorageKey(courseId, question.id)];
	if (!section || !submitted) throw new Error(`Missing data for question "${question.id}".`);
	const base = {
		questionId: question.id,
		questionRevision: questionRevision(question),
		sectionId: section.id,
		sectionTitle: section.title,
		question: question.prompt,
		type: question.type,
		isCorrect: submitted.isCorrect
	};
	if (question.type === 'input') {
		if (submitted.textResponse === undefined && submitted.textResponses === undefined)
			throw new Error(`Missing response for question "${question.id}".`);
		return {
			...base,
			...(question.description?.length ? { description: question.description } : {}),
			response: {
				text: submitted.textResponse,
				textResponses: submitted.textResponses,
				submittedAt: submitted.submittedAt
			},
			correctResponse: {}
		};
	}
	if (question.type === 'multiple-choice') {
		const selected = new Set(submitted.selectedOptionIds ?? []);
		return {
			...base,
			...(question.description?.length ? { description: question.description } : {}),
			response: { selectedOptionIds: [...selected] },
			correctResponse: {
				selectedOptionIds: question.options
					.filter((option) => option.correct)
					.map((option) => option.id)
			},
			options: question.options.map((option) => ({
				id: option.id,
				text: option.text,
				correct: option.correct,
				selected: selected.has(option.id)
			}))
		};
	}
	const placements = submitted.placements ?? {};
	return {
		...base,
		description: Array.isArray(question.instructions)
			? question.instructions
			: question.instructions
				? [question.instructions]
				: [],
		response: { placements },
		correctResponse: { placements: question.answerKey },
		targets: question.targets,
		items: question.items.map((item) => ({
			id: item.id,
			text: item.text,
			correctTargetId: question.answerKey[item.id] ?? '',
			selectedTargetId: placements[item.id] ?? null,
			correct: isPlacementCorrect(question, item.id, placements[item.id] ?? '')
		}))
	};
}

export function allQuestionsAnswered(courseId = 'html'): boolean {
	const course = getCourse(courseId);
	if (!course) throw new Error(`Unknown course "${courseId}".`);
	const requiredQuestionList = getCourseQuestionList(courseId).filter(
		(question) => !bonusQuestionIds.has(question.id)
	);
	const answers = get(progress).answers;
	return requiredQuestionList.every((question) => answers[answerStorageKey(courseId, question.id)]);
}

export async function makeSubmission(courseId = 'html'): Promise<SubmissionFile> {
	const course = getCourse(courseId);
	if (!course) throw new Error(`Unknown course "${courseId}".`);
	const courseQuestions = getCourseQuestionList(courseId);
	const requiredQuestionList = courseQuestions.filter(
		(question) => !bonusQuestionIds.has(question.id)
	);
	const saved = get(progress);
	const answers = saved.answers;
	if (!requiredQuestionList.every((question) => answers[answerStorageKey(courseId, question.id)])) {
		throw new Error('Answer every interactive question before exporting.');
	}

	const payload: SubmissionPayload = {
		format: 'webbasics-submission',
		formatVersion: 1,
		courseId: course.id,
		courseTitle: course.title,
		createdAt: new Date().toISOString(),
		exerciseComments: Object.values(saved.exerciseComments).filter(
			(comment) =>
				(comment.courseId ?? courseByQuestionId.get(comment.targetId)?.id) === course.id
		),
		sectionComments: Object.values(saved.sectionComments).filter((comment) => {
			const owner = courses.find((item) =>
				item.sections.some((section) => section.id === comment.targetId)
			);
			return (comment.courseId ?? owner?.id) === course.id;
		}),
		answers: courseQuestions
			.filter((question) => answers[answerStorageKey(courseId, question.id)])
			.map((question) => serializeQuestionAnswer(courseId, question, answers))
	};

	const canonicalPayload = JSON.stringify(payload);
	const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(canonicalPayload));
	const checksum = Array.from(new Uint8Array(digest), (byte) =>
		byte.toString(16).padStart(2, '0')
	).join('');
	return { payload, checksum: { algorithm: 'SHA-256', value: checksum } };
}

export async function downloadSubmission(courseId = 'html') {
	const submission = await makeSubmission(courseId);
	const blob = new Blob([JSON.stringify(submission, null, 2)], { type: 'application/json' });
	const url = URL.createObjectURL(blob);
	const link = document.createElement('a');
	link.href = url;
	link.download = `${courseId}-questions-${new Date().toISOString().slice(0, 10)}.json`;
	link.click();
	URL.revokeObjectURL(url);
}

export async function makeCommentsSubmission(courseId = 'html'): Promise<SubmissionFile> {
	const course = getCourse(courseId);
	if (!course) throw new Error(`Unknown course "${courseId}".`);
	const saved = get(progress);

	const exerciseComments = Object.values(saved.exerciseComments).filter(
		(comment) => comment.courseId === courseId
	);
	const sectionComments = Object.values(saved.sectionComments).filter(
		(comment) => comment.courseId === courseId
	);

	const payload: SubmissionPayload = {
		format: 'webbasics-submission',
		formatVersion: 1,
		courseId: course.id,
		courseTitle: course.title,
		createdAt: new Date().toISOString(),
		exerciseComments,
		sectionComments,
		answers: []
	};

	const canonicalPayload = JSON.stringify(payload);
	const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(canonicalPayload));
	const checksum = Array.from(new Uint8Array(digest), (byte) =>
		byte.toString(16).padStart(2, '0')
	).join('');
	return { payload, checksum: { algorithm: 'SHA-256', value: checksum } };
}

export async function downloadCommentsSubmission(courseId = 'html') {
	const submission = await makeCommentsSubmission(courseId);
	const blob = new Blob([JSON.stringify(submission, null, 2)], { type: 'application/json' });
	const url = URL.createObjectURL(blob);
	const link = document.createElement('a');
	link.href = url;
	link.download = `${courseId}-comments-${new Date().toISOString().slice(0, 10)}.json`;
	link.click();
	URL.revokeObjectURL(url);
}
