import { error } from '@sveltejs/kit';
import { strands } from '#lib/content/course.js';
import type { EntryGenerator, PageLoad } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () =>
	strands.flatMap((course) =>
		course.id === 'html' || course.id === 'css'
			? course.sections.map((section) => ({ course: course.id, section: section.id }))
			: []
	);

export const load: PageLoad = ({ params }) => {
	const course = strands.find((strand) => strand.id === params.course);
	const section = course?.sections.find((item) => item.id === params.section);
	if (!course || !section) error(404, 'Course section not found.');
	return { course, section };
};
