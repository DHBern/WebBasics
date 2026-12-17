import { error } from '@sveltejs/kit';
import { courses } from '#lib/content/course.js';
import type { EntryGenerator, PageLoad } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () =>
	courses
		.filter((course) => course.id === 'html' || course.id === 'css')
		.map((course) => ({ course: course.id }));

export const load: PageLoad = ({ params }) => {
	const course = courses.find((item) => item.id === params.course);
	if (!course) error(404, 'Course not found.');
	return { course };
};
