<script lang="ts">
	import Icon from './Icon.svelte';
	import type { ExperienceEntry } from '#lib/types.ts';

	let { entry }: { entry: ExperienceEntry } = $props();

	function formatDateRange(start: string, end: string | 'present'): string {
		const format = (d: string) => {
			if (d === 'present') return 'Present';
			const [y, m] = d.split('-');
			if (!m) return y;
			const months = [
				'Jan',
				'Feb',
				'Mar',
				'Apr',
				'May',
				'Jun',
				'Jul',
				'Aug',
				'Sep',
				'Oct',
				'Nov',
				'Dec'
			];
			return `${months[parseInt(m, 10) - 1]} ${y}`;
		};
		return `${format(start)} - ${format(end)}`;
	}
</script>

<article class="glass-card space-y-4 rounded-3xl p-4 sm:p-7">
	<div class="flex flex-col justify-between gap-2.5 sm:flex-row sm:items-start">
		<div class="flex items-start gap-3.5">
			<div
				class="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[var(--border-main)] bg-white p-1.5"
			>
				{#if entry.logo}
					<img src={entry.logo} alt={entry.company} class="h-full w-full object-contain" />
				{:else}
					<Icon name="terminal" size={16} class="text-[var(--text-muted)]" />
				{/if}
			</div>
			<div>
				<h3 class="text-base font-semibold text-[var(--text-main)] sm:text-lg">
					{entry.company}
				</h3>
				<p class="text-sm font-medium text-[var(--accent)]">
					{entry.title}
				</p>
			</div>
		</div>

		<div class="shrink-0 font-mono text-xs text-[var(--text-faint)] tabular-nums sm:text-right">
			<div class="glass-pill inline-block rounded-full px-2.5 py-0.5 text-[var(--text-muted)]">
				{formatDateRange(entry.startDate, entry.endDate)}
			</div>
			{#if entry.location}
				<div class="mt-1">{entry.location}</div>
			{/if}
		</div>
	</div>

	<ul class="list-none space-y-2.5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
		{#each entry.bullets as bullet}
			<li class="flex items-start gap-3">
				<span class="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--coral)]"></span>
				<span>{bullet}</span>
			</li>
		{/each}
	</ul>

	{#if entry.skills && entry.skills.length > 0}
		<div class="flex flex-wrap items-center gap-1.5 pt-1">
			{#each entry.skills as skill}
				<span class="linear-chip rounded-full px-2.5 py-0.5 font-mono text-xs">
					{skill}
				</span>
			{/each}
		</div>
	{/if}
</article>
