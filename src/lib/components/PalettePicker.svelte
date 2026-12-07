<script lang="ts">
	import { onMount } from 'svelte';
	import Icon from './Icon.svelte';

	interface PaletteOption {
		id: string;
		label: string;
		swatch: string;
	}

	const palettes: PaletteOption[] = [
		{ id: 'cyan', label: 'Cyan', swatch: '#06b6d4' },
		{ id: 'cobalt', label: 'Cobalt', swatch: '#3b82f6' },
		{ id: 'emerald', label: 'Emerald', swatch: '#10b981' },
		{ id: 'violet', label: 'Violet', swatch: '#8b5cf6' },
		{ id: 'rose', label: 'Rose', swatch: '#f43f5e' }
	];

	let activePalette = $state('cyan');
	let open = $state(false);
	let containerEl: HTMLDivElement | undefined = $state();

	onMount(() => {
		const saved =
			document.documentElement.dataset.palette || localStorage.getItem('palette') || 'cyan';
		activePalette = saved;
		document.documentElement.dataset.palette = saved;
	});

	function selectPalette(id: string) {
		activePalette = id;
		document.documentElement.dataset.palette = id;
		try {
			localStorage.setItem('palette', id);
		} catch {
			// Ignore storage quota / private mode issues
		}
		open = false;
	}

	function handleWindowClick(e: MouseEvent) {
		if (open && containerEl && !containerEl.contains(e.target as Node)) {
			open = false;
		}
	}

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape' && open) {
			open = false;
		}
	}

	const currentOption = $derived(palettes.find((p) => p.id === activePalette) ?? palettes[0]);
</script>

<svelte:window onclick={handleWindowClick} onkeydown={handleKeydown} />

<div class="relative" bind:this={containerEl}>
	<button
		type="button"
		onclick={() => (open = !open)}
		class="glass-pill inline-flex h-8 w-8 cursor-pointer items-center justify-center gap-1.5 rounded-full text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] md:w-auto md:px-2.5"
		aria-label="Change accent color theme"
		aria-expanded={open}
		title="Accent Color ({currentOption.label})"
	>
		<span
			class="h-3 w-3 rounded-full ring-1 ring-black/15 dark:ring-white/20"
			style="background-color: {currentOption.swatch}"
		></span>
		<span class="hidden font-mono text-[11px] md:inline">{currentOption.label}</span>
	</button>

	{#if open}
		<div
			class="glass-panel absolute right-0 z-50 mt-2 w-40 overflow-hidden rounded-2xl border p-1.5"
			role="menu"
			aria-label="Accent color themes"
		>
			<div
				class="px-2.5 py-1 font-mono text-[10px] tracking-wider text-[var(--text-faint)] uppercase"
			>
				Accent Theme
			</div>
			{#each palettes as palette}
				<button
					type="button"
					role="menuitemradio"
					aria-checked={activePalette === palette.id}
					onclick={() => selectPalette(palette.id)}
					class="flex w-full cursor-pointer items-center justify-between rounded-xl px-2.5 py-1.5 text-left text-xs font-medium transition-colors {activePalette ===
					palette.id
						? 'bg-[var(--primary-subtle)] text-[var(--primary)]'
						: 'text-[var(--text-muted)] hover:bg-[var(--glass-pill-bg)] hover:text-[var(--text-main)]'}"
				>
					<span class="flex items-center gap-2">
						<span class="h-2.5 w-2.5 rounded-full" style="background-color: {palette.swatch}"
						></span>
						<span>{palette.label}</span>
					</span>
					{#if activePalette === palette.id}
						<Icon name="check" size={12} />
					{/if}
				</button>
			{/each}
		</div>
	{/if}
</div>
