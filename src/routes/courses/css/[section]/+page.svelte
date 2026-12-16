<script lang="ts">
	import { resolve } from '$app/paths';
	import { createDebugMode } from '#lib/debug.svelte.js';
	import CourseNavigation from '#lib/components/CourseNavigation.svelte';
	import ExercisePath from '#lib/components/ExercisePath.svelte';
	import SectionReport from '#lib/components/SectionReport.svelte';
	import BasicSyntaxAndPlacement from '#lib/content/part-2-css/sections/01-basic-syntax-and-placement.svx';
	import SelectorsAndCombinators from '#lib/content/part-2-css/sections/02-selectors-and-combinators.svx';
	import BoxModel from '#lib/content/part-2-css/sections/03-box-model.svx';
	import SpecificityInheritanceCascade from '#lib/content/part-2-css/sections/04-specificity-inheritance-cascade.svx';
	import ValuesAndUnits from '#lib/content/part-2-css/sections/05-values-and-units.svx';
	import Images from '#lib/content/part-2-css/sections/06-images.svx';
	import Text from '#lib/content/part-2-css/sections/07-text.svx';
	import Classnames from '#lib/content/part-2-css/sections/08-classnames.svx';
	import AdvancedFlow from '#lib/content/part-2-css/sections/09-advanced-flow.svx';
	import AdvancedGridAndFlexbox from '#lib/content/part-2-css/sections/10-advanced-grid-and-flexbox.svx';
	import AdvancedPseudoObjects from '#lib/content/part-2-css/sections/11-advanced-pseudo-objects.svx';
	import { cssSections } from '#lib/content/course.js';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const debug = createDebugMode();
	const sectionComponents = {
		'basic-syntax-and-placement': BasicSyntaxAndPlacement,
		'selectors-and-combinators': SelectorsAndCombinators,
		'box-model': BoxModel,
		'specificity-inheritance-cascade': SpecificityInheritanceCascade,
		'values-and-units': ValuesAndUnits,
		images: Images,
		text: Text,
		classnames: Classnames,
		'advanced-flow': AdvancedFlow,
		'advanced-grid-and-flexbox': AdvancedGridAndFlexbox,
		'advanced-pseudo-objects': AdvancedPseudoObjects
	} satisfies Record<string, typeof BasicSyntaxAndPlacement>;
	let Content = $derived(sectionComponents[data.section.id as keyof typeof sectionComponents]);
	let currentIndex = $derived(cssSections.findIndex((section) => section.id === data.section.id));
	let nextSection = $derived(cssSections[currentIndex + 1]);
	let previousSection = $derived(cssSections[currentIndex - 1]);
</script>

<svelte:head>
	<title>{data.section.title} — CSS Questions</title>
</svelte:head>

<div class="course-page-layout">
	<CourseNavigation activeCourse="css" activeSection={data.section.id} />
	<main class="course-content">
		<div class="mb-8">
			<a
				class="text-sm font-medium text-slate-600 underline underline-offset-4 hover:text-slate-950"
				href={resolve('courses/css/welcome/')}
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
					href={`${resolve('/courses/css/[section]', { section: previousSection.id })}/${debug.query}`}
					>← Previous section</a
				>
			</div>
		{/if}
	</main>
</div>

{#snippet sectionNavigation()}
	{#if nextSection}
		<a
			class="button-primary"
			href={`${resolve('/courses/css/[section]', { section: nextSection.id })}/${debug.query}`}
			>Next section →</a
		>
	{:else}
		<a class="button-primary" href={resolve('courses/css/welcome/')}>Back to course introduction</a>
	{/if}
{/snippet}
