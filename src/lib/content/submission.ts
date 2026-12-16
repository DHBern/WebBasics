import { get } from 'svelte/store';
import {
	isPlacementCorrect,
	questionRevision,
	questionSection,
	strands,
	bonusQuestionIds
} from './course.js';
import { progress } from '#lib/progress.js';
import type { SubmissionFile, SubmissionPayload } from './types.js';

export function allQuestionsAnswered(strandId = 'html'): boolean {
	const strand = strands.find((item) => item.id === strandId);
	if (!strand) throw new Error(`Unknown course strand "${strandId}".`);
	const requiredQuestionList = strand.sections
		.flatMap((section) => section.questions)
		.filter((question) => !bonusQuestionIds.has(question.id));
	const answers = get(progress).answers;
	return requiredQuestionList.every((question) => answers[question.id]);
}

export async function makeSubmission(strandId = 'html'): Promise<SubmissionFile> {
	const strand = strands.find((item) => item.id === strandId);
	if (!strand) throw new Error(`Unknown course strand "${strandId}".`);
	const strandQuestions = strand.sections.flatMap((section) => section.questions);
	const requiredQuestionList = strandQuestions.filter(
		(question) => !bonusQuestionIds.has(question.id)
	);
	const saved = get(progress);
	const answers = saved.answers;
	if (!requiredQuestionList.every((question) => answers[question.id])) {
		throw new Error('Answer every interactive question before exporting.');
	}

	const payload: SubmissionPayload = {
		format: 'webbasics-submission',
		formatVersion: 1,
		strandId: strand.id,
		strandTitle: strand.title,
		createdAt: new Date().toISOString(),
		exerciseComments: Object.values(saved.exerciseComments),
		sectionComments: Object.values(saved.sectionComments),
		answers: strandQuestions
			.filter((question) => answers[question.id])
			.map((question) => {
				const section = questionSection(question.id);
				const submitted = answers[question.id];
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
					if (submitted.textResponse === undefined)
						throw new Error(`Missing response for question "${question.id}".`);
					return {
						...base,
						...(question.description?.length ? { description: question.description } : {}),
						response: { text: submitted.textResponse, submittedAt: submitted.submittedAt },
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
						: [question.instructions],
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
			})
	};

	const canonicalPayload = JSON.stringify(payload);
	const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(canonicalPayload));
	const checksum = Array.from(new Uint8Array(digest), (byte) =>
		byte.toString(16).padStart(2, '0')
	).join('');
	return { payload, checksum: { algorithm: 'SHA-256', value: checksum } };
}

export async function downloadSubmission(strandId = 'html') {
	const submission = await makeSubmission(strandId);
	const blob = new Blob([JSON.stringify(submission, null, 2)], { type: 'application/json' });
	const url = URL.createObjectURL(blob);
	const link = document.createElement('a');
	link.href = url;
	link.download = `${strandId}-questions-${new Date().toISOString().slice(0, 10)}.json`;
	link.click();
	URL.revokeObjectURL(url);
}
