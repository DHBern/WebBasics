<div class="not-prose">
	<p>In practice you always have to choose between different spacing strategies. Often the question comes down to whether to use padding or margin for spacing. Which spacing strategy do you think is the clearest in this multi-paragraph layout?</p>
	<pre class="mt-3 overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-50"><code>{`<section>
  <p>First paragraph</p>
  <p>Second paragraph</p>
  <p>Third paragraph</p>
</section>`}</code></pre>
	<p class="mt-3">In the visualisations padding is shown in <strong>purple</strong> and margin in <strong>yellow</strong>.</p>
	<div class="mt-3 grid grid-cols-1 gap-3 min-[1100px]:grid-cols-3" aria-label="Three padding and margin strategies">
		<div class="min-w-0">
			<div class="mb-2 font-bold">Strategy 1</div>
			<div class="min-h-[18rem] overflow-hidden border border-slate-500 text-[0.72rem] leading-[1.35] text-slate-700">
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
			<pre class="mt-3 overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-50"><code>{`section {
  padding: 2rem 3rem;
  margin-block: 1rem;
}

section p {
  margin: 0;
}

section p + p {
  margin-top: 1rem;
}`}</code></pre>
		</div>
		<div class="min-w-0">
			<div class="mb-2 font-bold">Strategy 2</div>
			<div class="min-h-[18rem] overflow-hidden border border-slate-500 text-[0.72rem] leading-[1.35] text-slate-700">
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
			<pre class="mt-3 overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-50"><code>{`section {
  padding: 1rem 3rem;
  margin-block: 1rem;
}

section p {
  margin: 1rem 0rem;
}`}</code></pre>
		</div>
		<div class="min-w-0">
			<div class="mb-2 font-bold">Strategy 3</div>
			<div class="min-h-[18rem] overflow-hidden border border-slate-500 text-[0.72rem] leading-[1.35] text-slate-700">
				<div class="border-t-[16px] border-b-[16px] border-yellow-200">
					<div class="bg-purple-300 px-[48px] py-[32px] outline outline-1 outline-blue-600">
						{#each ['First', 'Second', 'Third'] as name, index}
							<div class="bg-white outline outline-1 outline-blue-600">
								<div
									class="bg-purple-300"
									class:pt-0={index === 0}
									class:pt-[8px]={index > 0}
									class:pb-0={index === 2}
									class:pb-[8px]={index < 2}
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
			<pre class="mt-3 overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-50"><code>{`section {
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
}`}</code></pre>
		</div>
	</div>
</div>
