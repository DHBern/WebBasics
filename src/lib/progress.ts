import { browser } from '$app/env';
import { get, writable } from 'svelte/store';
import {
	getQuestion,
	courses,
	courseByQuestionId,
	questionSection,
	legacyCommentVisibilityRevision,
	questionRevision
} from './content/course.js';
import type {
	ExerciseComment,
	LearnerComment,
	SavedProgress,
	SubmittedAnswer
} from './content/types.js';
import {
	isExerciseComment,
	isLearnerComment,
	restoreComments,
	updateComment
} from './content/comments.js';
import {
	answerStorageKey,
	courseStorageKey,
	exerciseCommentStorageKey,
	sectionCommentStorageKey
} from './storage-keys.js';

const STORAGE_KEY = 'webbasics.progress.v1';

const emptyProgress: SavedProgress = {
	version: 1,
	answers: {},
	changeNotices: [],
	exerciseComments: {},
	sectionComments: {}
};

export const progress = writable<SavedProgress>(emptyProgress);
export const progressLoaded = writable(false);
export const progressError = writable('');

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null;
}

function isStringArray(value: unknown): value is string[] {
	return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function isSubmittedAnswer(value: unknown): value is SubmittedAnswer {
	if (!isRecord(value)) return false;
	return (
		typeof value.questionId === 'string' &&
		typeof value.revision === 'string' &&
		typeof value.submittedAt === 'string' &&
		(value.type === 'multiple-choice' ||
			value.type === 'drag-n-drop' ||
			value.type === 'sort' ||
			value.type === 'input') &&
		(value.type === 'input'
			? (value.isCorrect === null || typeof value.isCorrect === 'boolean') &&
				(typeof value.textResponse === 'string' ||
					(isRecord(value.textResponses) &&
						Object.values(value.textResponses).every((response) => typeof response === 'string')))
			: typeof value.isCorrect === 'boolean') &&
		(value.selectedOptionIds === undefined || isStringArray(value.selectedOptionIds)) &&
		(value.placements === undefined ||
			(isRecord(value.placements) &&
				Object.values(value.placements).every((targetId) => typeof targetId === 'string'))) &&
		(value.bonusResponse === undefined || typeof value.bonusResponse === 'string') &&
		(value.bonusSubmittedAt === undefined || typeof value.bonusSubmittedAt === 'string')
	);
}

function persist(next: SavedProgress) {
	if (!browser) return;
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
		for (const course of courses) {
			const courseAnswers: Record<string, SubmittedAnswer> = {};
			for (const [key, answer] of Object.entries(next.answers)) {
				if ((answer.courseId ?? courseByQuestionId.get(answer.questionId)?.id) === course.id) {
					courseAnswers[key] = answer;
				}
			}
			const courseExerciseComments: Record<string, ExerciseComment> = {};
			for (const [key, comment] of Object.entries(next.exerciseComments)) {
				if ((comment.courseId ?? 'html') === course.id) courseExerciseComments[key] = comment;
			}
			const courseSectionComments: Record<string, LearnerComment> = {};
			for (const [key, comment] of Object.entries(next.sectionComments)) {
				if ((comment.courseId ?? 'html') === course.id) courseSectionComments[key] = comment;
			}
			localStorage.setItem(
				courseStorageKey(course.id),
				JSON.stringify({
					...emptyProgress,
					answers: courseAnswers,
					changeNotices: next.changeNotices.filter((key) => key.startsWith(`${course.id}:`)),
					exerciseComments: courseExerciseComments,
					sectionComments: courseSectionComments
				})
			);
		}
	} catch (error) {
		progressError.set(
			error instanceof Error
				? `Could not save progress: ${error.message}`
				: 'Could not save progress.'
		);
		throw error;
	}
}

export function hydrateProgress() {
	if (!browser || get(progressLoaded)) return;
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		const parsed: unknown = raw ? JSON.parse(raw) : emptyProgress;
		if (!isRecord(parsed) || !isRecord(parsed.answers)) {
			throw new Error('Saved progress has an unexpected format.');
		}

		const savedAnswers = parsed.answers;
		const notices = isStringArray(parsed.changeNotices)
			? parsed.changeNotices.map((notice) => {
					if (notice.includes(':')) return notice;
					const course = courseByQuestionId.get(notice);
					return course ? answerStorageKey(course.id, notice) : notice;
				})
			: [];
		const restored: SavedProgress = {
			version: 1,
			answers: {},
			changeNotices: [...notices],
			exerciseComments: restoreComments(parsed.exerciseComments, isExerciseComment),
			sectionComments: restoreComments(parsed.sectionComments, isLearnerComment)
		};

		const exerciseComments: Record<string, ExerciseComment> = {};
		for (const [storedKey, comment] of Object.entries(restored.exerciseComments)) {
			const questionId = storedKey.includes(':')
				? storedKey.slice(storedKey.indexOf(':') + 1)
				: comment.targetId;
			const course =
				courseByQuestionId.get(questionId) ??
				courses.find((item) => item.sections.some((section) => section.id === comment.sectionId));
			const section =
				questionSection(questionId) ??
				course?.sections.find((item) => item.id === comment.sectionId);
			const key = course ? exerciseCommentStorageKey(course.id, questionId) : storedKey;
			exerciseComments[key] = {
				...comment,
				targetId: questionId,
				courseId: course?.id ?? comment.courseId,
				sectionId: section?.id ?? comment.sectionId,
				sectionTitle: section?.title ?? comment.sectionTitle
			};
		}
		restored.exerciseComments = exerciseComments;

		const sectionComments: Record<string, LearnerComment> = {};
		for (const [storedKey, comment] of Object.entries(restored.sectionComments)) {
			const sectionId = storedKey.includes(':')
				? storedKey.slice(storedKey.indexOf(':') + 1)
				: comment.targetId;
			const course = courses.find((item) =>
				item.sections.some((section) => section.id === sectionId)
			);
			const key = course ? sectionCommentStorageKey(course.id, sectionId) : storedKey;
			sectionComments[key] = {
				...comment,
				targetId: sectionId,
				courseId: course?.id,
				sectionId
			};
		}
		restored.sectionComments = sectionComments;

		for (const [storedKey, value] of Object.entries(savedAnswers)) {
			if (!isSubmittedAnswer(value)) continue;
			const id = storedKey.includes(':')
				? storedKey.slice(storedKey.indexOf(':') + 1)
				: value.questionId;
			const question = getQuestion(id);
			if (!question) continue;
			const course = courseByQuestionId.get(id);
			const section = questionSection(id);
			const storageKey = course ? answerStorageKey(course.id, id) : id;
			const migratedValue: SubmittedAnswer = {
				...value,
				questionId: id,
				courseId: course?.id,
				sectionId: section?.id
			};
			if (id === 'comment-visibility' && question.type === 'multiple-choice') {
				const bonus = getQuestion('comment-visibility-activity');
				if (
					bonus?.type === 'input' &&
					value.revision === legacyCommentVisibilityRevision(question, bonus)
				) {
					const { bonusResponse, bonusSubmittedAt, ...answer } = value;
					restored.answers[storageKey] = {
						...answer,
						questionId: id,
						courseId: course?.id,
						sectionId: section?.id,
						revision: questionRevision(question)
					};
					if (bonusResponse?.trim()) {
						const bonusCourse = courseByQuestionId.get(bonus.id);
						const bonusSection = questionSection(bonus.id);
						const bonusKey = bonusCourse ? answerStorageKey(bonusCourse.id, bonus.id) : bonus.id;
						restored.answers[bonusKey] = {
							questionId: bonus.id,
							courseId: bonusCourse?.id,
							sectionId: bonusSection?.id,
							revision: questionRevision(bonus),
							submittedAt: bonusSubmittedAt ?? value.submittedAt,
							type: 'input',
							textResponse: bonusResponse,
							isCorrect: null
						};
					}
					continue;
				}
			}
			if (value.type !== question.type || value.revision !== questionRevision(question)) {
				restored.changeNotices.push(storageKey);
				continue;
			}
			restored.answers[storageKey] = migratedValue;
		}

		for (const course of courses) {
			const rawCourse = localStorage.getItem(courseStorageKey(course.id));
			if (!rawCourse) continue;
			const courseProgress: unknown = JSON.parse(rawCourse);
			if (!isRecord(courseProgress) || !isRecord(courseProgress.answers)) continue;
			for (const [key, value] of Object.entries(courseProgress.answers)) {
				if (!isSubmittedAnswer(value)) continue;
				const questionId = key.includes(':') ? key.slice(key.indexOf(':') + 1) : value.questionId;
				const question = getQuestion(questionId);
				if (question && value.type !== question.type) {
					restored.changeNotices.push(answerStorageKey(course.id, questionId));
					continue;
				}
				const section = questionSection(questionId);
				restored.answers[answerStorageKey(course.id, questionId)] = {
					...value,
					questionId,
					courseId: course.id,
					sectionId: section?.id
				};
			}
			if (isStringArray(courseProgress.changeNotices)) {
				restored.changeNotices.push(...courseProgress.changeNotices);
			}
			const courseExerciseComments = restoreComments(
				courseProgress.exerciseComments,
				isExerciseComment
			);
			for (const [key, comment] of Object.entries(courseExerciseComments)) {
				const questionId = key.includes(':') ? key.slice(key.indexOf(':') + 1) : comment.targetId;
				const section =
					questionSection(questionId) ??
					course.sections.find((item) => item.id === comment.sectionId);
				restored.exerciseComments[exerciseCommentStorageKey(course.id, questionId)] = {
					...comment,
					targetId: questionId,
					courseId: course.id,
					sectionId: section?.id ?? comment.sectionId,
					sectionTitle: section?.title ?? comment.sectionTitle
				};
			}
			const courseSectionComments = restoreComments(
				courseProgress.sectionComments,
				isLearnerComment
			);
			for (const [key, comment] of Object.entries(courseSectionComments)) {
				const sectionId = key.includes(':') ? key.slice(key.indexOf(':') + 1) : comment.targetId;
				restored.sectionComments[sectionCommentStorageKey(course.id, sectionId)] = {
					...comment,
					targetId: sectionId,
					courseId: course.id,
					sectionId
				};
			}
		}

		restored.changeNotices = [...new Set(restored.changeNotices)];
		progress.set(restored);
		if (JSON.stringify(restored) !== raw) persist(restored);
		progressLoaded.set(true);
	} catch (error) {
		progressError.set(
			error instanceof Error
				? `Could not restore saved progress: ${error.message}`
				: 'Could not restore saved progress.'
		);
		progressLoaded.set(true);
	}
}

export function saveAnswer(answer: SubmittedAnswer) {
	const current = get(progress);
	const course = courseByQuestionId.get(answer.questionId);
	const section = questionSection(answer.questionId);
	const migratedAnswer: SubmittedAnswer = {
		...answer,
		courseId: course?.id,
		sectionId: section?.id
	};
	const storageKey = course ? answerStorageKey(course.id, answer.questionId) : answer.questionId;
	const existing = current.answers[storageKey];
	if (existing && (existing.type !== 'input' || answer.type !== 'input')) {
		throw new Error('This question has already been answered.');
	}
	const next: SavedProgress = {
		...current,
		answers: { ...current.answers, [storageKey]: migratedAnswer }
	};
	persist(next);
	progress.set(next);
}

export function clearChangeNotice(questionId: string) {
	const current = get(progress);
	const course = courseByQuestionId.get(questionId);
	const storageKey = course ? answerStorageKey(course.id, questionId) : questionId;
	if (!current.changeNotices.includes(storageKey)) return;
	const next = {
		...current,
		changeNotices: current.changeNotices.filter((id) => id !== storageKey)
	};
	persist(next);
	progress.set(next);
}

export function resetProgress() {
	persist(emptyProgress);
	progress.set(emptyProgress);
	progressError.set('');
}

export function resetCourseExercises(courseId: string) {
	const current = get(progress);
	const next: SavedProgress = {
		...current,
		answers: Object.fromEntries(
			Object.entries(current.answers).filter(([key]) => !key.startsWith(`${courseId}:`))
		),
		changeNotices: current.changeNotices.filter((key) => !key.startsWith(`${courseId}:`))
	};
	persist(next);
	progress.set(next);
	progressError.set('');
}

export function resetCourseComments(courseId: string) {
	const current = get(progress);
	const next: SavedProgress = {
		...current,
		exerciseComments: Object.fromEntries(
			Object.entries(current.exerciseComments).filter(
				([key, comment]) => {
					const ownerCourse =
						comment.courseId ??
						courseByQuestionId.get(comment.targetId)?.id ??
						(key.startsWith(`${courseId}:`) ? courseId : '');
					return ownerCourse !== courseId;
				}
			)
		),
		sectionComments: Object.fromEntries(
			Object.entries(current.sectionComments).filter(
				([key, comment]) => {
					const owner =
						courses.find((course) =>
							course.sections.some((candidate) => candidate.id === comment.targetId)
						);
					const ownerCourse =
						comment.courseId ??
						owner?.id ??
						(key.startsWith(`${courseId}:`) ? courseId : '');
					return ownerCourse !== courseId;
				}
			)
		)
	};
	persist(next);
	progress.set(next);
	progressError.set('');
}

export function saveExerciseComment(
	questionId: string,
	text: string,
	targetTitle?: string,
	targetSectionId?: string
) {
	const question = getQuestion(questionId);
	if (!question && !targetTitle) {
		throw new Error('The exercise for this comment could not be found.');
	}
	const course =
		courseByQuestionId.get(questionId) ??
		courses.find((item) => item.sections.some((section) => section.id === targetSectionId));
	const section =
		questionSection(questionId) ?? course?.sections.find((item) => item.id === targetSectionId);
	const current = get(progress);
	const key = course ? exerciseCommentStorageKey(course.id, questionId) : questionId;
	const next = {
		...current,
		exerciseComments: updateComment(
			current.exerciseComments,
			{
				targetId: question?.id ?? questionId,
				title: question?.prompt ?? targetTitle ?? questionId,
				sectionId: section?.id ?? targetSectionId ?? '',
				sectionTitle: section?.title ?? '',
				revision: question ? questionRevision(question) : '',
				text,
				updatedAt: new Date().toISOString(),
				courseId: course?.id
			},
			key
		)
	};
	persist(next);
	progress.set(next);
}

export function saveSectionComment(sectionId: string, text: string) {
	const course = courses.find((item) => item.sections.some((section) => section.id === sectionId));
	const section = course?.sections.find((section) => section.id === sectionId);
	if (!section) throw new Error('The section for this comment could not be found.');
	const current = get(progress);
	const key = course ? sectionCommentStorageKey(course.id, sectionId) : sectionId;
	const next = {
		...current,
		sectionComments: updateComment(
			current.sectionComments,
			{
				targetId: section.id,
				title: section.title,
				text,
				updatedAt: new Date().toISOString(),
				courseId: course?.id,
				sectionId
			},
			key
		)
	};
	persist(next);
	progress.set(next);
}
