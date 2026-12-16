import { error } from '@sveltejs/kit';
import { cssSections } from '#lib/content/course.js';
import type { EntryGenerator, PageLoad } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () =>
	cssSections.map((section) => ({ section: section.id }));

export const load: PageLoad = ({ params }) => {
	const section = cssSections.find((item) => item.id === params.section);
	if (!section) error(404, 'Course section not found.');
	return { section };
};
