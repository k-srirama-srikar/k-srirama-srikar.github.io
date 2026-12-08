<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import Icon from './Icon.svelte';
	import profileData from '#lib/data/profile.json';
	import socialsData from '#lib/data/socials.json';

	let activeSection = $state('hero');

	const pageItems = [
		{ id: 'hero', label: 'Overview', href: '/', icon: 'terminal' },
		{ id: 'about', label: 'About', href: '/#about', icon: 'book-open' },
		{ id: 'experience', label: 'Experience', href: '/#experience', icon: 'briefcase' },
		{
			id: 'projects',
			label: 'Projects',
			href: '/projects',
			sectionHref: '/#projects',
			icon: 'cpu'
		},
		{ id: 'writing', label: 'Blogs', href: '/blog', sectionHref: '/#writing', icon: 'sparkles' },
		{ id: 'skills', label: 'Skills', href: '/#skills', icon: 'code' },
		{ id: 'education', label: 'Education', href: '/#education', icon: 'award' },
		{ id: 'leadership', label: 'Leadership', href: '/#leadership', icon: 'users' },
		{ id: 'achievements', label: 'Achievements', href: '/#achievements', icon: 'trophy' },
		{ id: 'coding-profiles', label: 'Profiles', href: '/coding-profiles', icon: 'codeforces' }
	];

	function isItemActive(id: string): boolean {
		const path = page.url.pathname;
		if (path.startsWith('/projects')) return id === 'projects';
		if (path.startsWith('/blog')) return id === 'writing';
		if (path.startsWith('/coding-profiles')) return id === 'coding-profiles';
		if (path === '/') return activeSection === id;
		return false;
	}

	onMount(() => {
		let observer: IntersectionObserver | null = null;

		const attachObserver = () => {
			observer?.disconnect();
			if (window.location.pathname !== '/') return;

			const ids = [
				'hero',
				'about',
				'experience',
				'projects',
				'writing',
				'skills',
				'education',
				'leadership',
				'achievements'
			];
			const elements = ids
				.map((id) => document.getElementById(id))
				.filter((el): el is HTMLElement => Boolean(el));

			if (elements.length === 0) return;

			observer = new IntersectionObserver(
				(entries) => {
					const visible = entries
						.filter((e) => e.isIntersecting)
						.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
					if (visible.length > 0 && visible[0].target.id) {
						activeSection = visible[0].target.id;
					}
				},
				{
					rootMargin: '-18% 0px -60% 0px',
					threshold: [0.05, 0.25, 0.6]
				}
			);

			for (const el of elements) {
				observer.observe(el);
			}
		};

		attachObserver();

		const onScrollTop = () => {
			if (window.location.pathname === '/' && window.scrollY < 140) {
				activeSection = 'hero';
			}
		};
		window.addEventListener('scroll', onScrollTop, { passive: true });

		return () => {
			observer?.disconnect();
			window.removeEventListener('scroll', onScrollTop);
		};
	});

	$effect(() => {
		// Re-evaluate section highlights cleanly when pathname changes back to /
		if (page.url.pathname === '/' && typeof document !== 'undefined') {
			const hash = page.url.hash.replace('#', '');
			if (hash) {
				activeSection = hash;
			} else if (window.scrollY < 140) {
				activeSection = 'hero';
			}
		}
	});
</script>

<aside
	aria-label="Primary sidebar"
	class="glass-panel sticky top-4 z-20 my-4 ml-4 hidden h-[calc(100vh-2rem)] overflow-y-auto rounded-3xl border px-4 py-5 lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:justify-between"
>
	<div class="space-y-5">
		<!-- Brand -->
		<a
			href="/"
			class="group flex items-center gap-3 border-b border-[var(--border-subtle)] px-2 pb-4 transition-opacity hover:opacity-90"
		>
			<img
				src={profileData.avatar}
				alt={profileData.fullName}
				class="h-10 w-10 shrink-0 rounded-full object-cover ring-2 ring-[var(--primary-border)] transition-transform duration-200 group-hover:scale-105"
			/>
			<div class="min-w-0">
				<div class="truncate text-sm font-semibold text-[var(--text-main)]">Srirama Srikar</div>
			</div>
		</a>

		<!-- Highlighted Navigation Links -->
		<nav class="space-y-1">
			{#each pageItems as item}
				{@const active = isItemActive(item.id)}
				<a
					href={item.href}
					onclick={() => {
						if (item.href === '/' || item.href.startsWith('/#')) {
							activeSection = item.id;
						}
					}}
					aria-current={active ? 'page' : undefined}
					class="group flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-all {active
						? 'border border-[var(--primary-border)] bg-[var(--primary-subtle)] text-[var(--primary)] shadow-2xs backdrop-blur-md'
						: 'border border-transparent text-[var(--text-faint)] hover:bg-[var(--glass-pill-bg)] hover:text-[var(--text-main)]'}"
				>
					<span class="flex items-center gap-2.5">
						<span
							class="h-4 w-1 rounded-full transition-colors {active
								? 'bg-[var(--primary)]'
								: 'bg-transparent group-hover:bg-[var(--border-hover)]'}"
						></span>
						<span>{item.label}</span>
					</span>
					{#if item.href === '/projects' || item.href === '/blog' || item.href === '/coding-profiles'}
						<Icon
							name="arrow-right"
							size={12}
							class={active ? 'opacity-100' : 'opacity-40 group-hover:opacity-90'}
						/>
					{/if}
				</a>
			{/each}
		</nav>
	</div>

	<!-- Bottom CTA + Quick Links -->
	<div class="space-y-3 border-t border-[var(--border-subtle)] pt-4">
		<a
			href={profileData.resumeUrl}
			target="_blank"
			rel="noopener noreferrer"
			class="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--primary-btn)] px-4 py-2 text-xs font-medium text-white shadow-xs transition-colors hover:bg-[var(--primary-btn-hover)]"
		>
			<span>Resume (PDF)</span>
			<Icon name="external-link" size={13} />
		</a>

		<div class="flex flex-wrap items-center justify-center gap-3 pt-1">
			{#each socialsData as social}
				<a
					href={social.href}
					target={social.href.startsWith('mailto:') ? undefined : '_blank'}
					rel={social.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
					class="text-[var(--text-faint)] transition-colors hover:text-[var(--primary)]"
					aria-label={social.id === 'email' ? 'Gmail' : social.label}
					title={social.id === 'email' ? 'Gmail' : social.label}
				>
					<Icon name={social.icon} size={14} />
				</a>
			{/each}
		</div>
	</div>
</aside>
