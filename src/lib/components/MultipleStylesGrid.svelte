<script lang="ts">
	import { renderMarkdown } from '#lib/content/markdown.js';
</script>

<div class="multiple-styles-grid my-4 grid grid-cols-3 items-start gap-3 max-[1100px]:grid-cols-1">
	{#each [
		['1', `<link rel="stylesheet" href="external.css">\n\n<style>\n  h1 {\n    color: blue;\n  }\n  h1 {\n    color: green;\n  }\n</style>`],
		['2', `<link rel="stylesheet" href="external.css">\n\n<style>\n  h1 {\n    color: blue;\n    color: green;\n  }\n</style>`],
		['3', `<style>\n  h1 {\n    color: blue;\n  }\n  h1 {\n    color: green;\n  }\n</style>\n\n<link rel="stylesheet" href="external.css">`]
	] as [number, code] (number)}
		<div class="multiple-styles-card">
			<strong>{number}</strong>
			{@html renderMarkdown(`\`\`\`html\n${code}\n\`\`\``)}
		</div>

		<style>
			.multiple-styles-card {
				min-width: 0;
				overflow: hidden;
				border: 1px solid #e2e8f0;
				border-radius: 0.75rem;
				background: #f8fafc;
				padding: 0.75rem;
			}

			.multiple-styles-card :global(pre) {
				max-height: 22rem;
				overflow: auto;
				margin: 0.75rem 0 0;
				font-size: 0.78rem;
			}
		</style>
	{/each}
</div>
