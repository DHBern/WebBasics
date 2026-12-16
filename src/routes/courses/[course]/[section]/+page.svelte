<script lang="ts">
	import { resolve } from '$app/paths';
	import { createDebugMode } from '#lib/debug.svelte.js';
	import CourseNavigation from '#lib/components/CourseNavigation.svelte';
	import ExercisePath from '#lib/components/ExercisePath.svelte';
	import SectionReport from '#lib/components/SectionReport.svelte';
	import UrlStructure from '#lib/content/html/sections/01-url-structure.svx';
	import Comments from '#lib/content/html/sections/02-comments.svx';
	import BasicSyntax from '#lib/content/html/sections/03-basic-syntax.svx';
	import WebpageStructure from '#lib/content/html/sections/04-webpage-structure.svx';
	import SemanticHtml from '#lib/content/html/sections/05-semantic-html.svx';
	import FormattingText from '#lib/content/html/sections/06-formatting-text.svx';
	import ListsTables from '#lib/content/html/sections/07-lists-tables.svx';
	import Links from '#lib/content/html/sections/08-links.svx';
	import Images from '#lib/content/html/sections/09-images.svx';
	import FormsButtons from '#lib/content/html/sections/10-forms-buttons.svx';
	import Embeddings from '#lib/content/html/sections/11-embeddings.svx';
	import BasicSyntaxAndPlacement from '#lib/content/part-2-css/sections/01-basic-syntax-and-placement.svx';
	import SelectorsAndCombinators from '#lib/content/part-2-css/sections/02-selectors-and-combinators.svx';
	import BoxModel from '#lib/content/part-2-css/sections/03-box-model.svx';
	import SpecificityInheritanceCascade from '#lib/content/part-2-css/sections/04-specificity-inheritance-cascade.svx';
	import ValuesAndUnits from '#lib/content/part-2-css/sections/05-values-and-units.svx';
	import CssImages from '#lib/content/part-2-css/sections/06-images.svx';
	import Text from '#lib/content/part-2-css/sections/07-text.svx';
	import Classnames from '#lib/content/part-2-css/sections/08-classnames.svx';
	import AdvancedFlow from '#lib/content/part-2-css/sections/09-advanced-flow.svx';
	import AdvancedGridAndFlexbox from '#lib/content/part-2-css/sections/10-advanced-grid-and-flexbox.svx';
	import AdvancedPseudoObjects from '#lib/content/part-2-css/sections/11-advanced-pseudo-objects.svx';
	import { downloadSubmission } from '#lib/content/submission.js';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	let downloadError = $state('');
	let downloading = $state(false);
	const debug = createDebugMode();
	const htmlComponents = {
		'url-structure': UrlStructure,
		comments: Comments,
		'basic-syntax': BasicSyntax,
		'webpage-structure': WebpageStructure,
		'semantic-html': SemanticHtml,
		'formatting-text': FormattingText,
		'lists-tables': ListsTables,
		links: Links,
		images: Images,
		'forms-buttons': FormsButtons,
		embeddings: Embeddings
	};
	const cssComponents = {
		'basic-syntax-and-placement': BasicSyntaxAndPlacement,
		'selectors-and-combinators': SelectorsAndCombinators,
		'box-model': BoxModel,
		'specificity-inheritance-cascade': SpecificityInheritanceCascade,
		'values-and-units': ValuesAndUnits,
		images: CssImages,
		text: Text,
		classnames: Classnames,
		'advanced-flow': AdvancedFlow,
		'advanced-grid-and-flexbox': AdvancedGridAndFlexbox,
		'advanced-pseudo-objects': AdvancedPseudoObjects
	};
	let sectionComponents = $derived(data.course.id === 'css' ? cssComponents : htmlComponents);
	let Content = $derived(sectionComponents[data.section.id as keyof typeof sectionComponents]);
	let currentIndex = $derived(
		data.course.sections.findIndex((section) => section.id === data.section.id)
	);
	let nextSection = $derived(data.course.sections[currentIndex + 1]);
	let previousSection = $derived(data.course.sections[currentIndex - 1]);

	async function exportResults() {
		if (data.course.id !== 'html') return;
		downloading = true;
		downloadError = '';
		try {
			await downloadSubmission(data.course.id);
		} catch (error) {
			downloadError =
				error instanceof Error ? error.message : 'The submission could not be exported.';
		} finally {
			downloading = false;
		}
	}
</script>

<svelte:head>
	<title>{data.section.title} — {data.course.title}</title>
</svelte:head>

<div class="course-page-layout">
	<CourseNavigation
		activeCourse={data.course.id as 'html' | 'css'}
		activeSection={data.section.id}
	/>
	<main class="course-content">
		<div class="mb-8">
			<a
				class="text-sm font-medium text-slate-600 underline underline-offset-4 hover:text-slate-950"
				href={`${resolve('/courses/[course]/welcome', { course: data.course.id })}/`}
			>
				← Course introduction
			</a>
		</div>
		{#key data.section.id}
			<ExercisePath
				navigation={sectionNavigation}
				navigationTitle={nextSection ? 'Next section' : 'Course end'}
			>
				<Content />
				<SectionReport sectionId={data.section.id} />
			</ExercisePath>
		{/key}
		{#if previousSection}
			<div class="mt-10 border-t border-slate-200 pt-6">
				<a
					class="button-secondary"
					href={`${resolve('/courses/[course]/[section]', {
						course: data.course.id,
						section: previousSection.id
					})}/${debug.query}`}>← Previous section</a
				>
			</div>
		{/if}
	</main>
</div>

{#snippet sectionNavigation()}
	{#if nextSection}
		<a
			class="button-primary"
			href={`${resolve('/courses/[course]/[section]', {
				course: data.course.id,
				section: nextSection.id
			})}/${debug.query}`}>Next section →</a
		>
	{:else if data.course.id === 'html'}
		<button class="button-primary" onclick={exportResults}
			>Download completed answers (.json)</button
		>
	{:else}
		<a
			class="button-primary"
			href={`${resolve('/courses/[course]/welcome', { course: data.course.id })}/`}
			>Back to course introduction</a
		>
	{/if}
{/snippet}
