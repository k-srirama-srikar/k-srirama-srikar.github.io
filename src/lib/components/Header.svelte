<script lang="ts">
	import ThemeToggle from './ThemeToggle.svelte';
	import PalettePicker from './PalettePicker.svelte';
	import Icon from './Icon.svelte';
	import MobileNav from './MobileNav.svelte';
	import profileData from '#lib/data/profile.json';

	let { onOpenCmd = () => {} }: { onOpenCmd?: () => void } = $props();

	let isDrawerOpen = $state(false);

	const mobileNavItems = [
		{ label: 'About', href: '/#about' },
		{ label: 'Experience', href: '/#experience' },
		{ label: 'Projects', href: '/projects' },
		{ label: 'Writing & Blogs', href: '/blog' },
		{ label: 'Skills', href: '/#skills' },
		{ label: 'Education', href: '/#education' },
		{ label: 'Leadership', href: '/#leadership' },
		{ label: 'Achievements', href: '/#achievements' },
		{ label: 'Coding Profiles', href: '/coding-profiles' },
		{ label: 'Contact', href: '/#contact' }
	];
</script>

<header class="pointer-events-none sticky top-3 z-40 w-full px-3.5 sm:px-7 lg:top-4">
	<div class="mx-auto flex w-full max-w-4xl items-center justify-end">
		<div
			class="glass-panel pointer-events-auto flex h-13 w-full items-center justify-between gap-2 rounded-2xl border px-3.5 transition-colors sm:h-14 sm:gap-4 sm:px-5 lg:h-auto lg:w-auto lg:rounded-full lg:px-2.5 lg:py-1.5"
		>
			<!-- Mobile / Tablet Brand (hidden on lg+ where Left Sidebar owns branding & nav) -->
			<a
				href="/"
				class="flex shrink-0 items-center gap-2.5 text-[var(--text-main)] transition-opacity hover:opacity-85 lg:hidden"
			>
				<img
					src={profileData.avatar}
					alt={profileData.fullName}
					class="h-8 w-8 shrink-0 rounded-full object-cover ring-2 ring-[var(--primary-border)]"
				/>
				<span class="text-sm font-semibold whitespace-nowrap sm:text-base">Srirama Srikar</span>
			</a>

			<!-- Utility Actions -->
			<div class="flex shrink-0 items-center gap-1.5 sm:gap-2">
				<button
					type="button"
					onclick={onOpenCmd}
					class="glass-pill inline-flex h-8 w-8 cursor-pointer items-center justify-center gap-1.5 rounded-full font-mono text-xs text-[var(--text-faint)] hover:text-[var(--text-main)] sm:w-auto sm:px-3"
					aria-label="Open command menu"
					title="Command Menu (Ctrl+K)"
				>
					<Icon name="search" size={13} />
					<span class="hidden sm:inline">Ctrl+K</span>
				</button>

				<PalettePicker />

				<ThemeToggle />

				<a
					href={profileData.resumeUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="hidden h-8 items-center gap-1.5 rounded-full border border-[var(--primary-border)] bg-[var(--primary-subtle)] px-3.5 text-xs font-medium text-[var(--primary)] backdrop-blur-md transition-colors hover:bg-[var(--primary-btn)] hover:text-white sm:inline-flex"
				>
					<span>Resume</span>
					<Icon name="external-link" size={12} />
				</a>

				<!-- Mobile & Tablet Menu Button -->
				<button
					type="button"
					onclick={() => (isDrawerOpen = !isDrawerOpen)}
					class="glass-pill inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[var(--text-muted)] hover:text-[var(--text-main)] lg:hidden"
					aria-label="Toggle navigation menu"
					title="Menu"
				>
					{#if isDrawerOpen}
						<Icon name="close" size={16} />
					{:else}
						<Icon name="menu" size={16} />
					{/if}
				</button>
			</div>
		</div>
	</div>
</header>

<MobileNav isOpen={isDrawerOpen} onClose={() => (isDrawerOpen = false)} navItems={mobileNavItems} />
