<script lang="ts">
	import { renderMarkdown } from '#lib/content/markdown.js';
</script>

<div class="multiple-styles-grid">
	{#each [
		['1', `<link rel="stylesheet" href="external.css">\n\n<style>\n  h1 {\n    color: blue;\n  }\n  h1 {\n    color: green;\n  }\n</style>`],
		['2', `<link rel="stylesheet" href="external.css">\n\n<style>\n  h1 {\n    color: blue;\n    color: green;\n  }\n</style>`],
		['3', `<style>\n  h1 {\n    color: blue;\n  }\n  h1 {\n    color: green;\n  }\n</style>\n\n<link rel="stylesheet" href="external.css">`]
	] as [number, code] (number)}
		<div class="multiple-styles-card">
			<strong>{number}</strong>
			{@html renderMarkdown(`\`\`\`html\n${code}\n\`\`\``)}
		</div>
	{/each}
</div>
