<script lang="ts">
	import Icon from './Icon.svelte';
	import type { Position } from '#lib/types.ts';

	let { position }: { position: Position } = $props();

	function formatDateRange(start?: string, end?: string | 'present'): string {
		if (!start) return '';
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
		const formatEnd = end === 'present' ? 'Present' : end ? format(end) : 'Present';
		return `${format(start)} - ${formatEnd}`;
	}
</script>

<article class="glass-card space-y-3 rounded-2xl p-4 sm:p-6">
	<div class="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
		<div class="flex items-start gap-3.5">
			<div
				class="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[var(--border-main)] bg-white p-1.5"
			>
				{#if position.logo}
					<img src={position.logo} alt={position.org} class="h-full w-full object-contain" />
				{:else}
					<Icon name="terminal" size={16} class="text-[var(--text-muted)]" />
				{/if}
			</div>
			<div>
				<h3 class="text-base font-semibold text-[var(--text-main)]">
					{position.org}
				</h3>
				{#if position.roles && position.roles.length > 0}
					<div class="mt-1 flex flex-wrap items-center gap-2 text-xs">
						{#each position.roles as r, i}
							<span
								class={i === 0
									? 'rounded-full border border-[var(--amber-border)] bg-[var(--amber-subtle)] px-2.5 py-0.5 font-medium text-[var(--amber)]'
									: 'text-[var(--text-faint)]'}
							>
								{r.role} ({formatDateRange(r.startDate, r.endDate)})
							</span>
						{/each}
					</div>
				{:else if position.role}
					<p class="text-sm text-[var(--amber)]">{position.role}</p>
				{/if}
			</div>
		</div>
	</div>

	<p class="text-sm leading-relaxed text-[var(--text-muted)] sm:pl-13">
		{position.description}
	</p>

	{#if position.highlights && position.highlights.length > 0}
		<ul class="list-none space-y-1.5 text-sm leading-relaxed text-[var(--text-muted)] sm:pl-13">
			{#each position.highlights as highlight}
				<li class="flex items-start gap-2.5">
					<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--amber)]"></span>
					<span>{highlight}</span>
				</li>
			{/each}
		</ul>
	{/if}
</article>
