<script lang="ts">
	import { courses, questionRevision } from '#lib/content/course.js';
	import { dashboardMetrics, dashboardSortBy } from '#lib/dashboard-state.js';
	import { renderDashboardMarkdown } from '#lib/content/markdown.js';
	import PlacementSubmission from '#lib/components/PlacementSubmission.svelte';

	function currentQuestion(courseId: string, questionId: string) {
		return courses
			.find((course) => course.id === courseId)
			?.sections.flatMap((section) => section.questions)
			.find((question) => question.id === questionId);
	}
</script>

<svelte:head>
	<title>Exercise results — Instructor analysis</title>
</svelte:head>

<section class="mt-8 scroll-mt-6" aria-labelledby="exercise-results-title">
	<div class="flex flex-wrap items-end justify-between gap-3">
		<div>
			<h2 id="exercise-results-title" class="text-2xl font-bold">Exercise results</h2>
			<p class="mt-1 text-sm text-slate-600">
				Results are grouped by question ID within each course, with separate revision breakdowns.
				Each revision keeps its original grading, options, and any submitted Bonus text responses.
				Wrong subtasks are summed across all submissions, and exercises are ranked by this total or
				by course order. Each gallery card represents one anonymous submission, not an identified
				student. Dates refer to JSON exports, not answer times.
			</p>
		</div>
		<label class="text-sm font-medium">
			Sort by
			<select
				class="ml-2 rounded-md border border-slate-300 bg-white px-2 py-1"
				bind:value={$dashboardSortBy}
			>
				<option value="wrong">Wrong subtasks</option>
				<option value="course">Section and exercise order</option>
			</select>
		</label>
	</div>

	{#if !$dashboardMetrics.length}
		<p class="mt-5 rounded-xl border border-dashed border-slate-300 bg-white p-6 text-slate-600">
			Upload valid submissions to see aggregate results.
		</p>
	{:else}
		<div class="mt-5 space-y-4">
			{#each $dashboardMetrics as metric (metric.key)}
				{@const current = currentQuestion(metric.courseId, metric.questionId)}
				{@const latest = metric.versions[0]}
				<details class="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
					<summary
						class="grid cursor-pointer grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 p-4 text-sm"
					>
						<div class="min-w-0">
							<span class="block text-xs font-semibold text-orange-700"
								>{latest.sectionTitle} · {latest.type}</span
							>
							<div class="prose mt-1 max-w-none font-semibold text-slate-900">
								{@html renderDashboardMarkdown(current?.prompt ?? latest.question)}
							</div>
							<span class="mt-1 block text-xs text-slate-500"
								>ID: {metric.questionId} · {metric.versions.length} revision(s)</span
							>
							{#if metric.versions.some((version) => !current || questionRevision(current) !== version.revision)}
								<span class="mt-1 block text-xs font-semibold text-amber-800"
									>Includes historical or unavailable versions — expand for export dates</span
								>
							{/if}
						</div>
						<span class="text-right font-semibold"
							>{metric.gradedAttempts ? `${metric.wrong} wrong subtasks` : 'Ungraded'}</span
						>
						<span class="text-right text-slate-500">{metric.attempts} tries</span>
					</summary>
					{#each metric.versions as version (version.revision + version.type)}
						{@const outdated = current && questionRevision(current) !== version.revision}
						<div class="border-t border-slate-200 bg-slate-50 px-4 py-4">
							<h3 class="text-sm font-semibold">
								Revision {version.revision}
								<span class={outdated || !current ? 'text-amber-800' : 'text-emerald-800'}>
									— {outdated
										? 'Outdated question/options'
										: current
											? 'Current version'
											: 'Question no longer available in this course'}
								</span>
							</h3>
							<div class="prose mt-2 max-w-none text-sm font-medium">
								{@html renderDashboardMarkdown(version.question)}
							</div>
							{#if version.description?.length}
								<div class="prose mt-2 max-w-none text-sm">
									{#each version.description as block}
										{@html renderDashboardMarkdown(block)}
									{/each}
								</div>
							{/if}
							<p class="mt-1 text-xs text-slate-600">
								Exported: <time datetime={version.firstExportedAt}>{version.firstExportedAt}</time>
								{#if version.firstExportedAt !== version.lastExportedAt}
									to <time datetime={version.lastExportedAt}>{version.lastExportedAt}</time>
								{/if}
							</p>
							{#if version.type === 'sort' || version.type === 'drag-n-drop'}
								<p class="mt-2 text-sm">
									{version.wrong} wrong subtasks · {version.attempts} tries
								</p>
								<h4 class="mt-4 text-sm font-semibold">Student placements</h4>
								<div class="placement-gallery mt-3">
									{#each version.placementResponses as response, index (index)}
										<article class="min-w-0 rounded-lg border border-slate-200 bg-white p-3">
											<h5 class="text-sm font-semibold">Submission {response.submission}</h5>
											<p class="mb-2 text-xs text-slate-500">Exported: {response.exportedAt}</p>
											<PlacementSubmission
												answer={response.answer}
												current={current?.type === 'sort' || current?.type === 'drag-n-drop'
													? current
													: undefined}
											/>
										</article>
									{/each}
								</div>
							{:else if version.type === 'multiple-choice'}
								<p class="mt-2 text-sm">
									{version.wrong} wrong subtasks · {version.attempts} tries
								</p>
								<h4 class="mt-4 text-sm font-semibold">Option selections</h4>
								{#if version.items.length}
									<ul class="mt-3 divide-y divide-slate-200">
										{#each version.items as item (item.id)}
											<li class="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
												<div class="prose min-w-0 max-w-none">
													{@html renderDashboardMarkdown(item.text)}
												</div>
												<span class="font-semibold">
													<span class={item.correctOption ? 'text-emerald-800' : 'text-rose-800'}
														>{item.checked} checked</span
													>
													/
													<span class={item.correctOption ? 'text-rose-800' : 'text-emerald-800'}
														>{item.attempts - item.checked} unchecked</span
													>
												</span>
											</li>
										{/each}
									</ul>
								{:else}
									<p class="mt-2 text-sm text-slate-600">
										This question has no individually analyzable choices/items.
									</p>
								{/if}
							{:else}
								<h4 class="mt-4 text-sm font-semibold">Text responses (ungraded)</h4>
								<ul class="mt-2 divide-y divide-slate-200">
									{#each version.textResponses as response, index (`${response.submittedAt}-${index}`)}
										<li class="py-3 text-sm">
											<p class="whitespace-pre-wrap">{response.response}</p>
											<p class="mt-2 text-xs text-slate-600">Submitted: {response.submittedAt}</p>
										</li>
									{/each}
								</ul>
							{/if}
							{#if version.bonusResponses.length}
								<h4 class="mt-5 text-sm font-semibold">Bonus text responses</h4>
								<ul class="mt-2 divide-y divide-slate-200">
									{#each version.bonusResponses as bonus, index (`${bonus.submittedAt}-${index}`)}
										<li class="py-3 text-sm">
											<div class="prose max-w-none font-semibold">
												{@html renderDashboardMarkdown(bonus.prompt)}
											</div>
											<p class="mt-1 whitespace-pre-wrap">{bonus.response}</p>
											<p class="mt-2 text-xs text-slate-600">Submitted: {bonus.submittedAt}</p>
										</li>
									{/each}
								</ul>
							{/if}
						</div>
					{/each}
				</details>
			{/each}
		</div>
	{/if}
</section>

<style>
	.placement-gallery {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 24rem), 1fr));
		gap: 1rem;
	}

	.placement-gallery article {
		overflow-x: auto;
	}
</style>
