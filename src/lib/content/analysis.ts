import type { SubmissionPayload } from './types.js';

type ItemMetric = {
	id: string;
	text: string;
	attempts: number;
	wrong: number;
	checked: number;
	correctOption: boolean;
};

type RevisionMetric = {
	revision: string;
	sectionTitle: string;
	question: string;
	description?: string[];
	type: SubmissionPayload['answers'][number]['type'];
	firstExportedAt: string;
	lastExportedAt: string;
	attempts: number;
	wrong: number;
	items: ItemMetric[];
	bonusResponses: Array<{ prompt: string; response: string; submittedAt: string }>;
	textResponses: Array<{ response: string; submittedAt: string }>;
	placementResponses: Array<{
		submission: number;
		exportedAt: string;
		answer: SubmissionPayload['answers'][number];
	}>;
};

export type QuestionMetric = {
	key: string;
	courseId: string;
	questionId: string;
	attempts: number;
	wrong: number;
	gradedAttempts: number;
	versions: RevisionMetric[];
};

export function analyzeSubmissions(payloads: SubmissionPayload[]): QuestionMetric[] {
	const grouped = new Map<string, QuestionMetric>();
	for (const [submissionIndex, payload] of payloads.entries()) {
		const exportedAt = new Date(payload.createdAt).toISOString();
		const courseId = payload.courseId ?? payload.strandId ?? 'unknown';
		for (const answer of payload.answers) {
			const key = JSON.stringify([courseId, answer.questionId]);
			let metric = grouped.get(key);
			if (!metric) {
				metric = {
					key,
					courseId,
					questionId: answer.questionId,
					attempts: 0,
					wrong: 0,
					gradedAttempts: 0,
					versions: []
				};
				grouped.set(key, metric);
			}
			let version = metric.versions.find(
				(candidate) =>
					candidate.revision === answer.questionRevision && candidate.type === answer.type
			);
			if (!version) {
				version = {
					revision: answer.questionRevision,
					sectionTitle: answer.sectionTitle,
					question: answer.question,
					description: answer.description,
					type: answer.type,
					firstExportedAt: exportedAt,
					lastExportedAt: exportedAt,
					attempts: 0,
					wrong: 0,
					items: [],
					bonusResponses: [],
					textResponses: [],
					placementResponses: []
				};
				metric.versions.push(version);
			}
			if (exportedAt < version.firstExportedAt) version.firstExportedAt = exportedAt;
			if (exportedAt > version.lastExportedAt) version.lastExportedAt = exportedAt;
			metric.attempts++;
			version.attempts++;
			if (answer.isCorrect !== null) metric.gradedAttempts++;
			if (answer.bonusResponse) version.bonusResponses.push(answer.bonusResponse);
			if (answer.type === 'input' && answer.response.text !== undefined) {
				version.textResponses.push({
					response: answer.response.text,
					submittedAt: answer.response.submittedAt ?? exportedAt
				});
			}
			if (answer.type === 'sort' || answer.type === 'drag-n-drop') {
				version.placementResponses.push({
					submission: submissionIndex + 1,
					exportedAt,
					answer
				});
			}

			const itemAnswers = answer.type === 'multiple-choice' ? answer.options : answer.items;
			for (const item of itemAnswers ?? []) {
				let itemMetric = version.items.find((candidate) => candidate.id === item.id);
				if (!itemMetric) {
					itemMetric = {
						id: item.id,
						text: item.text,
						attempts: 0,
						wrong: 0,
						checked: 0,
						correctOption: 'selected' in item && item.correct
					};
					version.items.push(itemMetric);
				}
				itemMetric.attempts++;
				const wrong = 'selected' in item ? item.correct !== item.selected : !item.correct;
				if ('selected' in item) {
					if (item.selected) itemMetric.checked++;
				}
				if (wrong) {
					itemMetric.wrong++;
					version.wrong++;
					metric.wrong++;
				}
			}
		}
	}
	for (const metric of grouped.values()) {
		metric.versions.sort(
			(a, b) =>
				b.lastExportedAt.localeCompare(a.lastExportedAt) || a.revision.localeCompare(b.revision)
		);
	}
	return [...grouped.values()];
}
