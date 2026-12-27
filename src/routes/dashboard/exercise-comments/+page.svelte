<script lang="ts">
	import { resolve } from '$app/paths';
	import { dashboardExerciseComments } from '#lib/dashboard-state.js';
	import { renderDashboardMarkdown } from '#lib/content/markdown.js';

	let groups = $derived.by(() => {
		const result = new Map<string, Map<string, (typeof $dashboardExerciseComments)[number][]>>();
		for (const comment of $dashboardExerciseComments) {
			const courseName = comment.course ?? 'Unknown course';
			let sections = result.get(courseName);
			if (!sections) {
				sections = new Map();
				result.set(courseName, sections);
			}
			const sectionName = comment.sectionTitle || 'Unknown section';
			const comments = sections.get(sectionName) ?? [];
			comments.push(comment);
			sections.set(sectionName, comments);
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
	<title>Exercise comments — Instructor analysis</title>
</svelte:head>

<section class="mt-8 scroll-mt-6" aria-labelledby="exercise-comments-title">
	<h2 id="exercise-comments-title" class="text-2xl font-bold">Exercise comments</h2>
	{#if $dashboardExerciseComments.length}
		<div class="mt-3 space-y-3">
			{#each groups as [courseName, sections]}
				{@const count = [...sections.values()].reduce(
					(total, comments) => total + comments.length,
					0
				)}
				<details class="overflow-hidden rounded-xl border border-slate-200 bg-white">
					<summary class="flex cursor-pointer items-center justify-between gap-4 p-4 font-semibold">
						<span>{courseName}</span>
						<span class="text-sm font-normal text-slate-600"
							>{count} {count === 1 ? 'comment' : 'comments'}</span
						>
					</summary>
					<div class="space-y-3 border-t border-slate-200 p-3">
						{#each sections as [sectionName, comments]}
							<details class="overflow-hidden rounded-lg border border-slate-200 bg-white">
								<summary
									class="flex cursor-pointer items-center justify-between gap-4 p-3 text-sm font-semibold"
								>
									<span>{sectionName}</span>
									<span class="font-normal text-slate-600"
										>{comments.length}
										{comments.length === 1 ? 'comment' : 'comments'}</span
									>
								</summary>
								<ul class="divide-y divide-slate-200 border-t border-slate-200 px-4">
									{#each comments as comment, index (index)}
										<li class="py-4">
											<a
												class="block"
												href={commentUrl(comment.courseId, comment.sectionId, comment.targetId)}
												target="_blank"
												rel="noopener noreferrer"
											>
												<div class="flex items-start justify-between gap-4">
													<div class="min-w-0 flex-1">
														<div class="prose max-w-none font-semibold">
															{@html renderDashboardMarkdown(comment.title)}
														</div>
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
				</details>
			{/each}
		</div>
	{:else}
		<p class="mt-3 text-sm text-slate-600">No exercise comments in the included submissions.</p>
	{/if}
</section>
