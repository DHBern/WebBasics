<script lang="ts">
	import { resolve } from '$app/paths';
	import { dashboardSectionComments } from '#lib/dashboard-state.js';

	let groups = $derived.by(() => {
		const result = new Map<string, (typeof $dashboardSectionComments)[number][]>();
		for (const comment of $dashboardSectionComments) {
			const courseName = comment.course ?? 'Unknown course';
			const comments = result.get(courseName) ?? [];
			comments.push(comment);
			result.set(courseName, comments);
		}
		return result;
	});

	function commentUrl(courseId: string, sectionId: string, targetId: string) {
		if (!courseId || !sectionId) return '#';
		return `${resolve('/courses/[course]/[section]', {
			course: courseId,
			section: sectionId
		})}/#${encodeURIComponent(targetId)}`;
	}
</script>

<svelte:head>
	<title>Section comments — Instructor analysis</title>
</svelte:head>

<section class="mt-8 scroll-mt-6" aria-labelledby="section-comments-title">
	<h2 id="section-comments-title" class="text-2xl font-bold">Section comments</h2>
	{#if $dashboardSectionComments.length}
		<div class="mt-3 space-y-3">
			{#each groups as [courseName, comments]}
				<details class="overflow-hidden rounded-xl border border-slate-200 bg-white">
					<summary class="flex cursor-pointer items-center justify-between gap-4 p-4 font-semibold">
						<span>{courseName}</span>
						<span class="text-sm font-normal text-slate-600"
							>{comments.length} {comments.length === 1 ? 'comment' : 'comments'}</span
						>
					</summary>
					<ul class="divide-y divide-slate-200 border-t border-slate-200 px-4">
						{#each comments as comment, index (index)}
							<li class="py-4">
								<a
									class="block"
									href={commentUrl(comment.courseId, comment.targetId, comment.targetId)}
									target="_blank"
									rel="noopener noreferrer"
								>
									<div class="flex items-start justify-between gap-4">
										<div class="min-w-0 flex-1">
											<h3 class="font-semibold">{comment.title}</h3>
											<p class="mt-2 whitespace-pre-wrap break-words">{comment.text}</p>
										</div>
										<span
											class="flex-none text-sm font-bold text-slate-700"
											title={`Updated: ${comment.updatedAt}`}>{comment.fileLabel}</span
										>
									</div>
								</a>
							</li>
						{/each}
					</ul>
				</details>
			{/each}
		</div>
	{:else}
		<p class="mt-3 text-sm text-slate-600">No section comments in the included submissions.</p>
	{/if}
</section>
