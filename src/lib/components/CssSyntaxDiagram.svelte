<script lang="ts">
	import type { Snippet } from 'svelte';

	let { targetSlot }: { targetSlot: Snippet<[string]> } = $props();
</script>

<div class="css-syntax-example mt-5" aria-label="Nested CSS syntax example">
	<div class="css-syntax-line">
		<div class="css-syntax-slot css-syntax-slot-selector">
			{@render targetSlot('card-selector-slot')}
		</div>
		<span class="css-syntax-literal css-syntax-brace"> {'{'}</span>
	</div>
	<div class="css-syntax-line css-syntax-indent">
		<div class="css-syntax-slot css-syntax-slot-declaration">
			{@render targetSlot('text-color-slot')}
		</div>
	</div>
	<div class="css-syntax-line css-syntax-indent">
		<div class="css-syntax-slot css-syntax-slot-declaration">
			{@render targetSlot('card-padding-slot')}
		</div>
	</div>
	<div class="css-syntax-line css-syntax-indent">
		<div class="css-syntax-slot css-syntax-slot-selector">
			{@render targetSlot('featured-selector-slot')}
		</div>
		<span class="css-syntax-literal css-syntax-brace"> {'{'}</span>
	</div>
	<div class="css-syntax-line css-syntax-indent css-syntax-indent-double">
		<div class="css-syntax-slot css-syntax-slot-declaration">
			{@render targetSlot('featured-background-slot')}
		</div>
	</div>
	<div class="css-syntax-line css-syntax-indent css-syntax-nested">
		<span class="css-syntax-literal css-syntax-brace">{'}'}</span>
	</div>
	<div class="css-syntax-line css-syntax-indent">
		<div class="css-syntax-slot css-syntax-slot-selector">
			{@render targetSlot('title-selector-slot')}
		</div>
		<span class="css-syntax-literal css-syntax-brace"> {'{'}</span>
	</div>
	<div class="css-syntax-line css-syntax-indent css-syntax-indent-double">
		<div class="css-syntax-slot css-syntax-slot-declaration">
			{@render targetSlot('title-size-slot')}
		</div>
	</div>
	<div class="css-syntax-line css-syntax-indent css-syntax-nested">
		<span class="css-syntax-literal css-syntax-brace">{'}'}</span>
	</div>
	<div class="css-syntax-line">
		<span class="css-syntax-literal css-syntax-brace">{'}'}</span>
	</div>
</div>
