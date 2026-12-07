<script lang="ts">
	type AccentTone = 'terracotta' | 'cobalt' | 'sage' | 'amber';

	let {
		title,
		subtitle = '',
		accent = 'cobalt'
	}: { title: string; subtitle?: string; accent?: AccentTone } = $props();

	const accentMap: Record<AccentTone, string> = {
		terracotta: 'bg-[var(--coral)]',
		cobalt: 'bg-[var(--accent)]',
		sage: 'bg-[var(--sage)]',
		amber: 'bg-[var(--amber)]'
	};
</script>

<div class="mb-6">
	<div class="flex items-center gap-3">
		<span class="h-5 w-1.5 shrink-0 rounded-full {accentMap[accent]}"></span>
		<h2 class="text-xl font-semibold tracking-tight text-[var(--text-main)] sm:text-2xl">
			{title}
		</h2>
	</div>
	{#if subtitle}
		<p class="mt-1.5 max-w-2xl pl-4 text-sm text-[var(--text-muted)]">
			{subtitle}
		</p>
	{/if}
</div>
