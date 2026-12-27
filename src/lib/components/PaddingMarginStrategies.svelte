<script lang="ts">
	import { renderCodeBlock } from '#lib/content/markdown.js';
</script>

<div class="not-prose">
	<div class="padding-margin-code">
		{@html renderCodeBlock(
			`<section>
  <p>First paragraph</p>
  <p>Second paragraph</p>
  <p>Third paragraph</p>
</section>`,
			'html'
		)}
	</div>

	<style>
		.padding-margin-code {
			margin-top: 0.75rem;
		}

		.padding-margin-code :global(pre) {
			overflow-x: auto;
			margin: 0;
			border-radius: 0.5rem;
			background: #0f172a;
			padding: 1rem;
			color: #f8fafc;
			font-size: 0.875rem;
		}

		.padding-margin-code :global(pre code) {
			background: transparent;
			color: inherit;
		}

		.padding-margin-code :global(.token.tag),
		.padding-margin-code :global(.token.selector) {
			color: #fb7185;
		}
		.padding-margin-code :global(.token.attr-name),
		.padding-margin-code :global(.token.property) {
			color: #c4b5fd;
		}
		.padding-margin-code :global(.token.attr-value),
		.padding-margin-code :global(.token.string) {
			color: #6ee7b7;
		}
		.padding-margin-code :global(.token.punctuation),
		.padding-margin-code :global(.token.operator) {
			color: #cbd5e1;
		}
	</style>
	<p class="mt-3">
		In the visualisations padding is shown in <strong>purple</strong> and margin in
		<strong>yellow</strong>.
	</p>
	<div
		class="mt-3 grid grid-cols-1 gap-3 min-[1100px]:grid-cols-3"
		aria-label="Three padding and margin strategies"
	>
		<div class="min-w-0">
			<div class="mb-2 font-bold">Strategy 1</div>
			<div
				class="min-h-[18rem] overflow-hidden border border-slate-500 text-[0.72rem] leading-[1.35] text-slate-700"
			>
				<div class="border-t-[16px] border-b-[16px] border-yellow-200">
					<div class="bg-purple-300 px-[48px] py-[32px] outline outline-1 outline-blue-600">
						{#each ['First', 'Second', 'Third'] as name, index}
							{#if index > 0}<div class="h-[16px] bg-yellow-200"></div>{/if}
							<div class="bg-white outline outline-1 outline-blue-600">
								{name} paragraph with enough text to show the paragraph box and its line breaks.
							</div>
						{/each}
					</div>
				</div>
			</div>
			<div class="padding-margin-code">
				{@html renderCodeBlock(
					`section {
  padding: 2rem 3rem;
  margin-block: 1rem;
}

section p {
  margin: 0;
}

section p + p {
  margin-top: 1rem;
}`,
					'css'
				)}
			</div>
		</div>
		<div class="min-w-0">
			<div class="mb-2 font-bold">Strategy 2</div>
			<div
				class="min-h-[18rem] overflow-hidden border border-slate-500 text-[0.72rem] leading-[1.35] text-slate-700"
			>
				<div class="border-t-[16px] border-b-[16px] border-yellow-200">
					<div class="bg-purple-300 px-[48px] py-[16px] outline outline-1 outline-blue-600">
						{#each ['First', 'Second', 'Third'] as name}
							<div class="h-[16px] bg-yellow-200"></div>
							<div class="bg-white outline outline-1 outline-blue-600">
								{name} paragraph with enough text to show the paragraph box and its line breaks.
							</div>
						{/each}
						<div class="h-[16px] bg-yellow-200"></div>
					</div>
				</div>
			</div>
			<div class="padding-margin-code">
				{@html renderCodeBlock(
					`section {
  padding: 1rem 3rem;
  margin-block: 1rem;
}

section p {
  margin: 1rem 0rem;
}`,
					'css'
				)}
			</div>
		</div>
		<div class="min-w-0">
			<div class="mb-2 font-bold">Strategy 3</div>
			<div
				class="min-h-[18rem] overflow-hidden border border-slate-500 text-[0.72rem] leading-[1.35] text-slate-700"
			>
				<div class="border-t-[16px] border-b-[16px] border-yellow-200">
					<div class="bg-purple-300 px-[48px] py-[32px] outline outline-1 outline-blue-600">
						{#each ['First', 'Second', 'Third'] as name, index}
							<div class="bg-white outline outline-1 outline-blue-600">
								<div
									class={[
										'bg-purple-300',
										{
											'pt-0': index === 0,
											'pt-[8px]': index > 0,
											'pb-0': index === 2,
											'pb-[8px]': index < 2
										}
									]}
								>
									<div class="bg-white">
										{name} paragraph with enough text to show the paragraph box and its line breaks.
									</div>
								</div>
							</div>
						{/each}
					</div>
				</div>
			</div>
			<div class="padding-margin-code">
				{@html renderCodeBlock(
					`section {
  padding: 2rem 3rem;
  margin-block: 1rem;
}

section p {
  padding: 0.5rem 0rem;
  margin: 0;
}

section p:first-child {
  padding-top: 0;
}

section p:last-child {
  padding-bottom: 0;
}`,
					'css'
				)}
			</div>
		</div>
	</div>
</div>
