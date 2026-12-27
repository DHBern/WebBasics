<script lang="ts">
	let { label, value }: { label: string; value: number } = $props();
</script>

<div
	class="summary-card flex items-center justify-between rounded-[1rem] border border-surface-border bg-white p-6 shadow-[0_2px_6px_rgb(15_23_42_/_4%)]"
>
	<span class="[font-size:0.875rem] text-[#475569]">{label}</span>
	<strong class="[font-size:1.75rem]">{value}</strong>
</div>
