<script lang="ts">
	import { tick } from 'svelte';
	import { goto } from '$app/navigation';
	import Icon from './Icon.svelte';
	import profileData from '#lib/data/profile.json';
	import rawProjects from '#lib/data/projects.json';
	import { allBlogPosts } from '#lib/blog.ts';
	import type { Project } from '#lib/types.ts';

	let { isOpen = $bindable(false) }: { isOpen: boolean } = $props();

	interface CommandItem {
		id: string;
		group: string;
		label: string;
		hint?: string;
		icon: string;
		action: () => void;
	}

	const projects = rawProjects as Project[];
	let query = $state('');
	let activeIndex = $state(0);
	let copied = $state(false);
	let inputEl: HTMLInputElement | undefined = $state();
	let listEl: HTMLDivElement | undefined = $state();

	function scrollActiveIntoView() {
		const activeBtn = listEl?.querySelector<HTMLButtonElement>(`[data-cmd-index="${activeIndex}"]`);
		activeBtn?.scrollIntoView({ block: 'nearest' });
	}

	function close() {
		isOpen = false;
		query = '';
		activeIndex = 0;
	}

	function toggleTheme() {
		const isDark = document.documentElement.classList.toggle('dark');
		localStorage.setItem('theme', isDark ? 'dark' : 'light');
		close();
	}

	function copyEmail() {
		navigator.clipboard?.writeText(profileData.email);
		copied = true;
		setTimeout(() => {
			copied = false;
			close();
		}, 700);
	}

	function setPalette(id: string) {
		document.documentElement.dataset.palette = id;
		try {
			localStorage.setItem('palette', id);
		} catch {
			// Ignore storage errors
		}
		close();
	}

	const baseCommands: CommandItem[] = $derived([
		{
			id: 'home',
			group: 'Navigation',
			label: 'Home',
			hint: '/',
			icon: 'terminal',
			action: () => {
				goto('/');
				close();
			}
		},
		{
			id: 'projects',
			group: 'Navigation',
			label: `All Projects (${projects.length})`,
			hint: '/projects',
			icon: 'cpu',
			action: () => {
				goto('/projects');
				close();
			}
		},
		{
			id: 'blog',
			group: 'Navigation',
			label: `Writing & Blogs (${allBlogPosts.length})`,
			hint: '/blog',
			icon: 'book-open',
			action: () => {
				goto('/blog');
				close();
			}
		},
		{
			id: 'profiles',
			group: 'Navigation',
			label: 'Coding Profiles',
			hint: '/coding-profiles',
			icon: 'award',
			action: () => {
				goto('/coding-profiles');
				close();
			}
		},
		{
			id: 'resume',
			group: 'Navigation',
			label: 'Resume (PDF)',
			hint: '/resume.pdf',
			icon: 'external-link',
			action: () => {
				window.open(profileData.resumeUrl, '_blank', 'noopener,noreferrer');
				close();
			}
		},
		{
			id: 'sec-about',
			group: 'Sections',
			label: 'About',
			hint: '#about',
			icon: 'book-open',
			action: () => {
				goto('/#about');
				close();
			}
		},
		{
			id: 'sec-exp',
			group: 'Sections',
			label: 'Experience',
			hint: '#experience',
			icon: 'briefcase',
			action: () => {
				goto('/#experience');
				close();
			}
		},
		{
			id: 'sec-skills',
			group: 'Sections',
			label: 'Skills',
			hint: '#skills',
			icon: 'sparkles',
			action: () => {
				goto('/#skills');
				close();
			}
		},
		{
			id: 'sec-edu',
			group: 'Sections',
			label: 'Education',
			hint: '#education',
			icon: 'book-open',
			action: () => {
				goto('/#education');
				close();
			}
		},
		{
			id: 'theme',
			group: 'Actions',
			label: 'Toggle Light / Dark Theme',
			hint: 'Theme',
			icon: 'sun',
			action: toggleTheme
		},
		{
			id: 'palette-cyan',
			group: 'Actions',
			label: 'Accent Color: Cyan',
			hint: 'Palette',
			icon: 'sparkles',
			action: () => setPalette('cyan')
		},
		{
			id: 'palette-cobalt',
			group: 'Actions',
			label: 'Accent Color: Cobalt',
			hint: 'Palette',
			icon: 'sparkles',
			action: () => setPalette('cobalt')
		},
		{
			id: 'palette-emerald',
			group: 'Actions',
			label: 'Accent Color: Emerald',
			hint: 'Palette',
			icon: 'sparkles',
			action: () => setPalette('emerald')
		},
		{
			id: 'palette-violet',
			group: 'Actions',
			label: 'Accent Color: Violet',
			hint: 'Palette',
			icon: 'sparkles',
			action: () => setPalette('violet')
		},
		{
			id: 'palette-rose',
			group: 'Actions',
			label: 'Accent Color: Rose',
			hint: 'Palette',
			icon: 'sparkles',
			action: () => setPalette('rose')
		},
		{
			id: 'email',
			group: 'Actions',
			label: copied ? 'Copied Email Address' : `Copy Email (${profileData.email})`,
			hint: 'Copy',
			icon: 'mail',
			action: copyEmail
		}
	]);

	const projectCommands: CommandItem[] = projects.map((p) => ({
		id: `proj-${p.slug}`,
		group: 'Projects',
		label: p.title,
		hint: p.category || p.stack[0],
		icon: p.hasCaseStudy ? 'arrow-right' : 'github',
		action: () => {
			if (p.hasCaseStudy) {
				goto(`/projects/${p.slug}`);
			} else if (p.links.github) {
				window.open(p.links.github, '_blank', 'noopener,noreferrer');
			}
			close();
		}
	}));

	const blogCommands: CommandItem[] = allBlogPosts.map((post) => ({
		id: `blog-${post.slug}`,
		group: 'Writing',
		label: post.title,
		hint: `/blog/${post.slug}`,
		icon: 'book-open',
		action: () => {
			goto(`/blog/${post.slug}`);
			close();
		}
	}));

	const allCommands = $derived([...baseCommands, ...blogCommands, ...projectCommands]);

	const filtered = $derived(
		allCommands.filter((item) => {
			const q = query.trim().toLowerCase();
			if (!q) return true;
			return (
				item.label.toLowerCase().includes(q) ||
				item.group.toLowerCase().includes(q) ||
				(item.hint ?? '').toLowerCase().includes(q)
			);
		})
	);

	$effect(() => {
		if (activeIndex >= filtered.length) {
			activeIndex = 0;
		}
	});

	$effect(() => {
		if (isOpen && inputEl) {
			setTimeout(() => inputEl?.focus(), 10);
		}
	});

	function handleGlobalKeydown(e: KeyboardEvent) {
		if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
			e.preventDefault();
			isOpen = !isOpen;
			return;
		}
		if (!isOpen) return;
		if (e.key === 'Escape') {
			e.preventDefault();
			close();
		} else if (e.key === 'ArrowDown') {
			e.preventDefault();
			if (filtered.length > 0) {
				activeIndex = (activeIndex + 1) % filtered.length;
				tick().then(scrollActiveIntoView);
			}
		} else if (e.key === 'ArrowUp') {
			e.preventDefault();
			if (filtered.length > 0) {
				activeIndex = (activeIndex - 1 + filtered.length) % filtered.length;
				tick().then(scrollActiveIntoView);
			}
		} else if (e.key === 'Enter' && filtered[activeIndex]) {
			e.preventDefault();
			filtered[activeIndex].action();
		}
	}
</script>

<svelte:window onkeydown={handleGlobalKeydown} />

{#if isOpen}
	<div class="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[14vh]">
		<button
			type="button"
			class="fixed inset-0 h-full w-full cursor-default border-none bg-black/60 backdrop-blur-xs"
			onclick={close}
			aria-label="Close command menu"
		></button>

		<div
			class="glass-panel relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border"
			role="dialog"
			aria-modal="true"
			aria-label="Command Menu"
		>
			<!-- Search Input -->
			<div class="flex items-center gap-2.5 border-b border-[var(--border-subtle)] px-4 py-3">
				<Icon name="search" size={15} class="text-[var(--text-faint)]" />
				<input
					bind:this={inputEl}
					bind:value={query}
					oninput={() => {
						activeIndex = 0;
						listEl?.scrollTo({ top: 0 });
					}}
					type="text"
					placeholder="Jump to a section, project, or action..."
					class="w-full border-none bg-transparent text-sm text-[var(--text-main)] placeholder-[var(--text-faint)] focus:outline-none"
				/>
				<kbd
					class="rounded border border-[var(--border-main)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-faint)]"
				>
					ESC
				</kbd>
			</div>

			<!-- Command List -->
			<div bind:this={listEl} class="max-h-80 space-y-0.5 overflow-y-auto p-2">
				{#if filtered.length > 0}
					{#each filtered as item, idx}
						<button
							type="button"
							data-cmd-index={idx}
							onclick={item.action}
							onmouseenter={() => (activeIndex = idx)}
							class="flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-left transition-colors {idx ===
							activeIndex
								? 'bg-[var(--primary-subtle)] text-[var(--text-main)]'
								: 'text-[var(--text-muted)] hover:bg-[var(--glass-pill-bg)]'}"
						>
							<span class="flex min-w-0 items-center gap-2.5">
								<Icon
									name={item.icon}
									size={14}
									class={idx === activeIndex ? 'text-[var(--accent)]' : 'text-[var(--text-faint)]'}
								/>
								<span class="truncate text-sm">{item.label}</span>
							</span>
							{#if item.hint}
								<span class="shrink-0 font-mono text-[11px] text-[var(--text-faint)]">
									{item.hint}
								</span>
							{/if}
						</button>
					{/each}
				{:else}
					<p class="py-8 text-center text-sm text-[var(--text-faint)]">
						No matching commands or projects.
					</p>
				{/if}
			</div>
		</div>
	</div>
{/if}
