function slug(value: string): string {
	return value
		.toLowerCase()
		.normalize('NFKD')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
}

export function exerciseBridgeId(sectionId: string | undefined, title: string, id?: string): string {
	const bridgeSlug = slug(id ?? title) || 'bridge';
	const sectionSlug = sectionId ? slug(sectionId) : '';
	return sectionSlug ? `${sectionSlug}-${bridgeSlug}` : bridgeSlug;
}
