<script lang="ts">
	import { onMount } from 'svelte';
	import type { Snippet } from 'svelte';
	import Icon from './Icon.svelte';

	type AccentTone = 'terracotta' | 'cobalt' | 'sage' | 'amber';

	let {
		title,
		accent = 'cobalt',
		viewAllHref = '',
		viewAllLabel = '',
		ariaLabel,
		children
	}: {
		title: string;
		accent?: AccentTone;
		viewAllHref?: string;
		viewAllLabel?: string;
		ariaLabel: string;
		children: Snippet;
	} = $props();

	const accentStyles: Record<AccentTone, { bar: string; hover: string }> = {
		terracotta: {
			bar: 'bg-[var(--coral)]',
			hover: 'hover:border-[var(--primary-border)] hover:text-[var(--primary)]'
		},
		cobalt: {
			bar: 'bg-[var(--accent)]',
			hover: 'hover:border-[var(--accent-border)] hover:text-[var(--accent)]'
		},
		sage: {
			bar: 'bg-[var(--sage)]',
			hover: 'hover:border-[var(--sage-border)] hover:text-[var(--sage)]'
		},
		amber: {
			bar: 'bg-[var(--amber)]',
			hover: 'hover:border-[var(--amber-border)] hover:text-[var(--amber)]'
		}
	};

	let trackEl: HTMLDivElement | undefined = $state();
	let canScrollLeft = $state(false);
	let canScrollRight = $state(false);

	const isScrollable = $derived(canScrollLeft || canScrollRight);

	function updateScrollState() {
		if (!trackEl) return;
		const { scrollLeft, scrollWidth, clientWidth } = trackEl;
		canScrollLeft = scrollLeft > 4;
		canScrollRight = scrollLeft + clientWidth < scrollWidth - 4;
	}

	function slideBy(direction: -1 | 1) {
		if (!trackEl) return;
		const step = Math.max(Math.round(trackEl.clientWidth * 0.7), 260);
		trackEl.scrollBy({ left: direction * step, behavior: 'smooth' });
	}

	onMount(() => {
		updateScrollState();
		if (!trackEl) return;
		const ro = new ResizeObserver(() => updateScrollState());
		ro.observe(trackEl);
		return () => ro.disconnect();
	});
</script>

<div class="mb-5 flex flex-wrap items-center justify-between gap-2 sm:mb-6 sm:gap-4">
	<div class="flex min-w-0 items-center gap-2.5 sm:gap-3">
		<span class="h-5 w-1.5 shrink-0 rounded-full {accentStyles[accent].bar}"></span>
		<h2 class="truncate text-lg font-semibold tracking-tight text-[var(--text-main)] sm:text-2xl">
			{title}
		</h2>
	</div>

	<div class="flex shrink-0 items-center gap-1.5 sm:gap-2">
		{#if isScrollable}
			<div class="flex items-center gap-1.5" role="group" aria-label="{title} slider controls">
				<button
					type="button"
					onclick={() => slideBy(-1)}
					disabled={!canScrollLeft}
					aria-label="Scroll {title} left"
					class="glass-pill inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[var(--text-main)] transition-opacity disabled:cursor-default disabled:opacity-35 sm:h-8 sm:w-8 {accentStyles[
						accent
					].hover}"
				>
					<Icon name="chevron-left" size={14} />
				</button>
				<button
					type="button"
					onclick={() => slideBy(1)}
					disabled={!canScrollRight}
					aria-label="Scroll {title} right"
					class="glass-pill inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[var(--text-main)] transition-opacity disabled:cursor-default disabled:opacity-35 sm:h-8 sm:w-8 {accentStyles[
						accent
					].hover}"
				>
					<Icon name="chevron-right" size={14} />
				</button>
			</div>
		{/if}

		{#if viewAllHref && viewAllLabel}
			<a
				href={viewAllHref}
				class="glass-pill inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-[11px] font-medium text-[var(--text-main)] sm:gap-1.5 sm:px-3.5 sm:py-1.5 sm:text-sm {accentStyles[
					accent
				].hover}"
			>
				<span>{viewAllLabel}</span>
				<Icon name="arrow-right" size={12} />
			</a>
		{/if}
	</div>
</div>

<div
	bind:this={trackEl}
	onscroll={updateScrollState}
	role="region"
	aria-label={ariaLabel}
	class="-mx-1 flex snap-x snap-mandatory scrollbar-none items-stretch gap-4 overflow-x-auto scroll-smooth px-1 py-2"
>
	{@render children()}
</div>
