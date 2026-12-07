<script lang="ts">
	import type { SkillGroup as SkillGroupType } from '#lib/types.ts';
	import { getSkillBadge } from '#lib/badges.ts';

	let { group }: { group: SkillGroupType } = $props();
</script>

<div
	class="glass-card flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-center sm:gap-6 sm:px-5"
>
	<h3
		class="shrink-0 font-mono text-xs font-medium tracking-wider text-[var(--coral)] uppercase sm:w-52"
	>
		{group.label}
	</h3>
	<div class="flex flex-1 flex-wrap items-center gap-2">
		{#each group.items as item}
			{@const badge = getSkillBadge(item)}
			{#if badge}
				<div class="inline-block transition-transform hover:-translate-y-0.5">
					<img src={badge.url} alt={badge.alt} class="h-7 w-auto rounded-md object-contain" />
				</div>
			{/if}
		{/each}
	</div>
</div>
