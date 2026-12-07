<script lang="ts">
	import Icon from './Icon.svelte';
	import type { EducationEntry } from '#lib/types.ts';

	let { entry }: { entry: EducationEntry } = $props();

	function formatDateRange(start: string, end: string | 'present'): string {
		const formatEnd = end === 'present' ? 'Present' : end;
		return `${start} - ${formatEnd}`;
	}
</script>

<article class="glass-card space-y-3 rounded-2xl p-4 sm:p-6">
	<div class="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
		<div class="flex items-start gap-3.5">
			<div
				class="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[var(--border-main)] bg-white p-1.5"
			>
				{#if entry.logo}
					<img src={entry.logo} alt={entry.institution} class="h-full w-full object-contain" />
				{:else}
					<Icon name="award" size={16} class="text-[var(--text-muted)]" />
				{/if}
			</div>
			<div>
				<h3 class="text-base font-semibold text-[var(--text-main)]">
					{entry.institution}
				</h3>
				<p class="text-sm text-[var(--text-muted)]">
					{entry.degree}
				</p>
			</div>
		</div>

		<div class="shrink-0 font-mono text-xs text-[var(--text-faint)] tabular-nums sm:text-right">
			<div>{formatDateRange(entry.startDate, entry.endDate)}</div>
			{#if entry.gpa}
				<div
					class="mt-1 inline-block rounded-full border border-[var(--sage-border)] bg-[var(--sage-subtle)] px-2.5 py-0.5 font-medium text-[var(--sage)]"
				>
					{entry.gpa}
				</div>
			{/if}
		</div>
	</div>

	{#if entry.highlights && entry.highlights.length > 0}
		<ul class="list-none space-y-1.5 text-sm leading-relaxed text-[var(--text-muted)] sm:pl-13">
			{#each entry.highlights as highlight}
				<li class="flex items-start gap-2.5">
					<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--sage)]"></span>
					<span>{highlight}</span>
				</li>
			{/each}
		</ul>
	{/if}
</article>
