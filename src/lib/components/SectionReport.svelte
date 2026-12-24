<script lang="ts">
	import { progress, saveSectionComment } from '#lib/progress.js';
	import { sectionCommentStorageKey } from '#lib/storage-keys.js';
	import ExerciseBridge from './ExerciseBridge.svelte';
	import ReportEditor from './ReportEditor.svelte';

	let { sectionId, courseId }: { sectionId: string; courseId: string } = $props();
	let commentKey = $derived(sectionCommentStorageKey(courseId, sectionId));
</script>

<ExerciseBridge title="Help improve this section" size="wide" noReporting showInToc={false}>
	<h2>Help improve this section</h2>
	<p>Tell us what you liked most or what you found difficult. Is there something you think we should change?</p>
	
	<ReportEditor
		saved={$progress.sectionComments[commentKey]?.text}
		save={(text) => saveSectionComment(sectionId, text)}
	/>
</ExerciseBridge>
