<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { Tabs } from 'bits-ui';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import SummaryCard from '#lib/components/SummaryCard.svelte';
	import {
		dashboardCounts,
		dashboardFiles,
		dashboardImportError,
		dashboardImporting,
		importDashboardFiles
	} from '#lib/dashboard-state.js';

	let { children }: { children: import('svelte').Snippet } = $props();

	let activeTab = $derived(
		page.url.pathname.includes('/exercise-results')
			? 'exercise-results'
			: page.url.pathname.includes('/exercise-comments')
				? 'exercise-comments'
				: 'section-comments'
	);

	function selectTab(value: string) {
		if (value === 'section-comments') {
			goto(resolve('/dashboard/section-comments'));
		} else if (value === 'exercise-comments') {
			goto(resolve('/dashboard/exercise-comments'));
		} else {
			goto(resolve('/dashboard/exercise-results'));
		}
	}
</script>

<svelte:head>
	<title>Instructor analysis — Web Basics I</title>
</svelte:head>

<main class="min-h-screen bg-slate-50 text-slate-900">
	<SiteHeader href="/" label="← Courses" wide />
	<div class="mx-auto max-w-7xl px-6 py-10">
		<p class="text-sm font-semibold tracking-widest text-orange-700 uppercase">Instructor tools</p>
		<h1 class="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Submission analysis</h1>
		<p class="mt-4 max-w-3xl leading-relaxed text-slate-600">
			Upload multiple JSON submissions to compare question and option error rates. Files are read
			and analyzed in this browser only; they are not sent to a server or saved by this dashboard.
		</p>

		<Tabs.Root value={activeTab} onValueChange={selectTab} activationMode="manual" class="mt-6">
			<Tabs.List class="grid max-w-2xl grid-cols-3 rounded-xl border border-slate-200 bg-white p-1">
				<Tabs.Trigger
					value="section-comments"
					class="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 data-[state=active]:bg-orange-100 data-[state=active]:text-orange-900"
				>
					Section comments
				</Tabs.Trigger>
				<Tabs.Trigger
					value="exercise-comments"
					class="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 data-[state=active]:bg-orange-100 data-[state=active]:text-orange-900"
				>
					Exercise comments
				</Tabs.Trigger>
				<Tabs.Trigger
					value="exercise-results"
					class="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 data-[state=active]:bg-orange-100 data-[state=active]:text-orange-900"
				>
					Exercise results
				</Tabs.Trigger>
			</Tabs.List>
		</Tabs.Root>

		<section class="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
			<label for="submission-files" class="block font-semibold">Upload student JSON files</label>
			<p class="mt-1 text-sm text-slate-600">
				Multiple submissions can be selected at once. Exact duplicate files are excluded.
			</p>
			<input
				id="submission-files"
				class="mt-4 block w-full max-w-xl rounded-lg border border-slate-300 p-2 text-sm file:mr-4 file:rounded-md file:border-0 file:bg-slate-100 file:px-3 file:py-2 file:font-semibold"
				type="file"
				accept=".json,application/json"
				multiple
				onchange={importDashboardFiles}
				disabled={$dashboardImporting}
			/>
			{#if $dashboardImporting}<p class="mt-2 text-sm text-slate-600" role="status">
					Reading files…
				</p>{/if}
			{#if $dashboardImportError}<p class="mt-2 text-sm text-rose-800" role="alert">
					{$dashboardImportError}
				</p>{/if}
		</section>

		<div class="mt-6 grid gap-4 sm:grid-cols-3">
			<SummaryCard label="Valid submissions" value={$dashboardCounts.valid} />
			<SummaryCard label="Invalid checksums" value={$dashboardCounts.invalid} />
			<SummaryCard label="Duplicates" value={$dashboardCounts.duplicates} />
		</div>

		{#if $dashboardFiles.some((file) => !file.checksumValid || file.duplicate)}
			<section class="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
				<h2 class="font-semibold">Files requiring attention</h2>
				<ul class="mt-3 space-y-3">
					{#each $dashboardFiles.filter((file) => !file.checksumValid || file.duplicate) as file, index (file.name + index)}
						<li
							class="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 text-sm"
						>
							<span><strong>{file.name}</strong> — {file.error}</span>
							{#if file.payload && !file.checksumValid && !file.duplicate}
								<label class="inline-flex items-center gap-2">
									<input type="checkbox" bind:checked={file.includeInvalid} />
									Include in analysis anyway
								</label>
							{/if}
						</li>
					{/each}
				</ul>
			</section>
		{/if}

		{@render children()}
	</div>
</main>
