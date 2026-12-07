<script lang="ts">
	import Icon from './Icon.svelte';
	import profileData from '#lib/data/profile.json';
	import socialsData from '#lib/data/socials.json';

	let {
		isOpen,
		onClose,
		navItems
	}: {
		isOpen: boolean;
		onClose: () => void;
		navItems: Array<{ label: string; href: string }>;
	} = $props();
</script>

{#if isOpen}
	<button
		type="button"
		class="fixed inset-0 z-50 h-full w-full cursor-default border-none bg-black/45 backdrop-blur-xs transition-opacity"
		onclick={onClose}
		aria-label="Close menu backdrop"
	></button>

	<div
		class="glass-panel fixed inset-y-2 right-2 z-50 flex w-[min(20rem,calc(100vw-1rem))] flex-col justify-between rounded-3xl border p-5"
		role="dialog"
		aria-modal="true"
		aria-label="Navigation Menu"
	>
		<div class="space-y-4 overflow-y-auto">
			<div class="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3.5">
				<div class="flex min-w-0 items-center gap-3">
					<img
						src={profileData.avatar}
						alt={profileData.fullName}
						class="h-9 w-9 shrink-0 rounded-full object-cover ring-2 ring-[var(--primary-border)]"
					/>
					<div class="min-w-0">
						<h3 class="truncate text-sm font-semibold text-[var(--text-main)]">Srirama Srikar</h3>
					</div>
				</div>
				<button
					type="button"
					onclick={onClose}
					class="glass-pill inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--text-muted)] hover:text-[var(--text-main)]"
					aria-label="Close menu"
				>
					<Icon name="close" size={16} />
				</button>
			</div>

			<nav class="flex flex-col gap-0.5">
				{#each navItems as item}
					<a
						href={item.href}
						onclick={onClose}
						class="flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-[var(--text-muted)] transition-colors hover:bg-[var(--glass-pill-bg)] hover:text-[var(--text-main)]"
					>
						<span>{item.label}</span>
						<Icon name="arrow-right" size={13} class="opacity-60" />
					</a>
				{/each}
			</nav>
		</div>

		<div class="space-y-3.5 border-t border-[var(--border-subtle)] pt-4">
			<a
				href={profileData.resumeUrl}
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[var(--primary-btn)] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--primary-btn-hover)]"
			>
				<span>Resume (PDF)</span>
				<Icon name="external-link" size={15} />
			</a>

			<div class="flex items-center justify-center gap-2">
				{#each socialsData as social}
					<a
						href={social.href}
						target={social.href.startsWith('mailto:') ? undefined : '_blank'}
						rel={social.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
						class="glass-pill inline-flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-muted)] transition-colors hover:text-[var(--text-main)]"
						aria-label={social.label}
						title={social.label}
					>
						<Icon name={social.icon} size={16} />
					</a>
				{/each}
			</div>
		</div>
	</div>
{/if}
