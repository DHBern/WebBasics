import { error } from '@sveltejs/kit';
import { strands } from '#lib/content/course.js';
import type { EntryGenerator, PageLoad } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () =>
	strands
		.filter((strand) => strand.id === 'html' || strand.id === 'css')
		.map((strand) => ({ course: strand.id }));

export const load: PageLoad = ({ params }) => {
	const course = strands.find((strand) => strand.id === params.course);
	if (!course) error(404, 'Course not found.');
	return { course };
};
