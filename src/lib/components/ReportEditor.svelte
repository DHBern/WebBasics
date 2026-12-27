<script lang="ts">
	import Button from './Button.svelte';

	let {
		saved = '',
		save,
		demo = false,
		onSaved
	}: {
		saved?: string;
		save: (text: string) => void;
		demo?: boolean;
		onSaved?: () => void;
	} = $props();
	const id = $props.id();
	let draft = $state('');
	let editing = $state(false);
	let error = $state('');
	let status = $state('');
	let text = $derived(editing ? draft : saved);

	function submit(event: SubmitEvent) {
		event.preventDefault();
		error = '';
		status = '';
		try {
			if (demo) {
				status = 'Example only: this comment was not saved.';
				return;
			}
			save(text);
			editing = false;
			status = text.trim() ? 'Comment saved in this browser.' : 'Comment removed.';
			onSaved?.();
		} catch (cause) {
			error = cause instanceof Error ? cause.message : 'Your comment could not be saved.';
		}
	}

	function handleKeydown(event: KeyboardEvent) {
		if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
			event.preventDefault();
			const form = (event.currentTarget as HTMLTextAreaElement).form;
			form?.requestSubmit();
		}
	}
</script>

<form onsubmit={submit}>
	<label for={id} class="mt-3 block text-sm font-semibold">Your comment (optional)</label>
	<textarea
		{id}
		class="mt-2 block w-full rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-900"
		rows="4"
		value={text}
		oninput={(event) => {
			draft = event.currentTarget.value;
			editing = true;
			status = '';
		}}
		onkeydown={handleKeydown}
	></textarea>
	<p class="mt-2 text-xs text-slate-600">
		Saved comments stay in this browser and are included in your JSON export. You can edit them at
		any time. Save an empty comment to remove a previously saved one.
	</p>
	<Button type="submit" variant="secondary" class="mt-3"
		>{saved ? 'Save changes' : 'Save comment'}</Button
	>
	{#if status}<p class="mt-2 text-sm text-slate-600" role="status">{status}</p>{/if}
	{#if error}<p class="mt-2 text-sm text-rose-800" role="alert">{error}</p>{/if}
</form>
