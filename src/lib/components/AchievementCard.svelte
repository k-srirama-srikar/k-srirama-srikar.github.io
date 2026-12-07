<script lang="ts">
	import Icon from './Icon.svelte';
	import type { Achievement } from '#lib/types.ts';

	let { achievement }: { achievement: Achievement } = $props();
</script>

<div class="glass-card glass-card-interactive flex flex-col justify-between rounded-2xl p-4">
	<div>
		<div
			class="mb-1.5 flex items-center justify-between gap-2 font-mono text-xs tracking-wider text-[var(--accent)] uppercase"
		>
			<span class="truncate">{achievement.label}</span>
			{#if achievement.href}
				<a
					href={achievement.href}
					target="_blank"
					rel="noopener noreferrer"
					class="shrink-0 text-[var(--text-faint)] transition-colors hover:text-[var(--coral)]"
					aria-label="View profile"
				>
					<Icon name="external-link" size={12} />
				</a>
			{/if}
		</div>

		<div class="text-base font-semibold text-[var(--text-main)] tabular-nums">
			{achievement.value}
		</div>

		{#if achievement.detail}
			<p class="mt-1 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
				{achievement.detail}
			</p>
		{/if}
	</div>
</div>
