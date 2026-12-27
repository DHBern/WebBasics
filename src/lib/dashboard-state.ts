import { derived, writable } from 'svelte/store';
import { analyzeSubmissions } from './content/analysis.js';
import { courses } from './content/course.js';
import { isExerciseComment, isLearnerComment } from './content/comments.js';
import type { SubmissionFile, SubmissionPayload } from './content/types.js';

export type ImportedFile = {
	name: string;
	label: string;
	payload: SubmissionPayload | null;
	checksum: string;
	checksumValid: boolean;
	duplicate: boolean;
	includeInvalid: boolean;
	error: string;
};

export const dashboardFiles = writable<ImportedFile[]>([]);
export const dashboardImportError = writable('');
export const dashboardImporting = writable(false);
export const dashboardSortBy = writable<'wrong' | 'course'>('wrong');

export const dashboardAnalyzableFiles = derived(dashboardFiles, (files) =>
	files.filter(
		(file) => file.payload && !file.duplicate && (file.checksumValid || file.includeInvalid)
	)
);

export const dashboardCounts = derived(dashboardFiles, (files) => ({
	valid: files.filter((file) => file.payload && file.checksumValid && !file.duplicate).length,
	invalid: files.filter((file) => file.payload && !file.checksumValid && !file.duplicate).length,
	duplicates: files.filter((file) => file.duplicate).length
}));

export const dashboardMetrics = derived(
	[dashboardAnalyzableFiles, dashboardSortBy],
	([$files, $sortBy]) => {
		const payloads = $files.flatMap((file) => (file.payload ? [file.payload] : []));
		const exerciseOrder = courses.flatMap((course) =>
			course.sections.flatMap((section) =>
				section.questions.map((question) => JSON.stringify([course.id, question.id]))
			)
		);
		return analyzeSubmissions(payloads).sort((a, b) => {
			if ($sortBy === 'course') {
				const first = exerciseOrder.indexOf(a.key);
				const second = exerciseOrder.indexOf(b.key);
				return (
					(first < 0 ? Infinity : first) - (second < 0 ? Infinity : second) ||
					a.versions[0].sectionTitle.localeCompare(b.versions[0].sectionTitle) ||
					a.versions[0].question.localeCompare(b.versions[0].question)
				);
			}
			return b.wrong - a.wrong || a.questionId.localeCompare(b.questionId);
		});
	}
);

export const dashboardExerciseComments = derived(dashboardAnalyzableFiles, (files) =>
	files.flatMap((file) =>
		(file.payload?.exerciseComments ?? []).map((comment) => ({
			...comment,
			file: file.name,
			fileLabel: file.label,
			course: file.payload?.courseTitle ?? file.payload?.strandTitle,
			courseId: file.payload?.courseId ?? file.payload?.strandId ?? ''
		}))
	)
);

export const dashboardSectionComments = derived(dashboardAnalyzableFiles, (files) =>
	files.flatMap((file) =>
		(file.payload?.sectionComments ?? []).map((comment) => ({
			...comment,
			file: file.name,
			fileLabel: file.label,
			course: file.payload?.courseTitle ?? file.payload?.strandTitle,
			courseId: file.payload?.courseId ?? file.payload?.strandId ?? ''
		}))
	)
);

function isObject(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null;
}

function isStringArray(value: unknown): value is string[] {
	return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function isStringMap(value: unknown): value is Record<string, string> {
	return isObject(value) && Object.values(value).every((item) => typeof item === 'string');
}

function uploadLabel(index: number): string {
	let label = '';
	for (let value = index + 1; value > 0; value = Math.floor((value - 1) / 26)) {
		label = String.fromCharCode(65 + ((value - 1) % 26)) + label;
	}
	return label;
}

function isQuestionAnswer(value: unknown): value is SubmissionPayload['answers'][number] {
	if (!isObject(value) || !isObject(value.response) || !isObject(value.correctResponse))
		return false;
	if (
		typeof value.questionId !== 'string' ||
		typeof value.questionRevision !== 'string' ||
		typeof value.sectionId !== 'string' ||
		typeof value.sectionTitle !== 'string' ||
		typeof value.question !== 'string' ||
		(value.type !== 'multiple-choice' &&
			value.type !== 'drag-n-drop' &&
			value.type !== 'sort' &&
			value.type !== 'input') ||
		(value.type === 'input'
			? value.isCorrect !== null && typeof value.isCorrect !== 'boolean'
			: typeof value.isCorrect !== 'boolean')
	) {
		return false;
	}
	if (value.description !== undefined && !isStringArray(value.description)) return false;
	if (
		value.targets !== undefined &&
		(!Array.isArray(value.targets) ||
			!value.targets.every(
				(target) =>
					isObject(target) && typeof target.id === 'string' && typeof target.label === 'string'
			))
	)
		return false;
	if (
		value.bonusResponse !== undefined &&
		(!isObject(value.bonusResponse) ||
			typeof value.bonusResponse.prompt !== 'string' ||
			typeof value.bonusResponse.response !== 'string' ||
			typeof value.bonusResponse.submittedAt !== 'string' ||
			!Number.isFinite(Date.parse(value.bonusResponse.submittedAt)))
	)
		return false;
	if (
		value.options !== undefined &&
		(!Array.isArray(value.options) ||
			!value.options.every(
				(option) =>
					isObject(option) &&
					typeof option.id === 'string' &&
					typeof option.text === 'string' &&
					typeof option.correct === 'boolean' &&
					typeof option.selected === 'boolean'
			))
	)
		return false;
	if (
		value.items !== undefined &&
		(!Array.isArray(value.items) ||
			!value.items.every(
				(item) =>
					isObject(item) &&
					typeof item.id === 'string' &&
					typeof item.text === 'string' &&
					typeof item.correctTargetId === 'string' &&
					(item.selectedTargetId === null || typeof item.selectedTargetId === 'string') &&
					typeof item.correct === 'boolean'
			))
	)
		return false;
	if (value.type === 'multiple-choice') {
		return (
			isStringArray(value.response.selectedOptionIds) &&
			isStringArray(value.correctResponse.selectedOptionIds) &&
			Array.isArray(value.options)
		);
	}
	if (value.type === 'input') {
		return (
			(value.response.text === undefined || typeof value.response.text === 'string') &&
			(value.response.textResponses === undefined ||
				(isObject(value.response.textResponses) &&
					Object.values(value.response.textResponses).every(
						(response) => typeof response === 'string'
					))) &&
			(value.response.text !== undefined || isObject(value.response.textResponses)) &&
			(value.response.submittedAt === undefined ||
				(typeof value.response.submittedAt === 'string' &&
					Number.isFinite(Date.parse(value.response.submittedAt))))
		);
	}
	return (
		isStringMap(value.response.placements) &&
		isStringMap(value.correctResponse.placements) &&
		Array.isArray(value.items)
	);
}

function isSubmissionFile(value: unknown): value is SubmissionFile {
	if (!isObject(value) || !isObject(value.payload) || !isObject(value.checksum)) return false;
	const payload = value.payload;
	return (
		payload.format === 'webbasics-submission' &&
		payload.formatVersion === 1 &&
		(typeof payload.courseId === 'string' || typeof payload.strandId === 'string') &&
		(typeof payload.courseTitle === 'string' || typeof payload.strandTitle === 'string') &&
		typeof payload.createdAt === 'string' &&
		Number.isFinite(Date.parse(payload.createdAt)) &&
		(payload.exerciseComments === undefined ||
			(Array.isArray(payload.exerciseComments) &&
				payload.exerciseComments.every(isExerciseComment))) &&
		(payload.sectionComments === undefined ||
			(Array.isArray(payload.sectionComments) &&
				payload.sectionComments.every(isLearnerComment))) &&
		Array.isArray(payload.answers) &&
		payload.answers.every(isQuestionAnswer) &&
		value.checksum.algorithm === 'SHA-256' &&
		typeof value.checksum.value === 'string' &&
		/^[0-9a-f]{64}$/i.test(value.checksum.value)
	);
}

async function sha256(value: string): Promise<string> {
	const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
	return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

export async function importDashboardFiles(event: Event): Promise<void> {
	const input = event.currentTarget;
	if (!(input instanceof HTMLInputElement) || !input.files?.length) return;
	dashboardImporting.set(true);
	dashboardImportError.set('');
	const added: ImportedFile[] = [];
	try {
		for (const file of Array.from(input.files)) {
			try {
				const parsed: unknown = JSON.parse(await file.text());
				if (!isSubmissionFile(parsed)) {
					added.push({
						name: file.name,
						label: '',
						payload: null,
						checksum: '',
						checksumValid: false,
						duplicate: false,
						includeInvalid: false,
						error: 'Unsupported or malformed submission JSON.'
					});
					continue;
				}
				const actual = await sha256(JSON.stringify(parsed.payload));
				added.push({
					name: file.name,
					label: '',
					payload: parsed.payload,
					checksum: parsed.checksum.value,
					checksumValid: actual === parsed.checksum.value.toLowerCase(),
					duplicate: false,
					includeInvalid: false,
					error: actual === parsed.checksum.value.toLowerCase() ? '' : 'Checksum mismatch.'
				});
			} catch (error) {
				added.push({
					name: file.name,
					label: '',
					payload: null,
					checksum: '',
					checksumValid: false,
					duplicate: false,
					includeInvalid: false,
					error: error instanceof Error ? error.message : 'Could not read this file.'
				});
			}
		}

		dashboardFiles.update((existing) => {
			const seen = new Set(
				existing.filter((file) => file.checksum).map((file) => file.checksum.toLowerCase())
			);
			for (const file of added) {
				if (file.checksum && seen.has(file.checksum.toLowerCase())) {
					file.duplicate = true;
					file.error = 'Duplicate submission; excluded from totals.';
				} else if (file.checksum) {
					seen.add(file.checksum.toLowerCase());
				}
			}
			const combined = [...existing, ...added];
			let validIndex = 0;
			for (const imported of combined) {
				if (imported.payload && imported.checksumValid && !imported.duplicate) {
					imported.label = uploadLabel(validIndex++);
				} else {
					imported.label = '';
				}
			}
			return combined;
		});
	} finally {
		dashboardImporting.set(false);
		input.value = '';
	}
}
