<script lang="ts">
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import type { Project } from '#lib/types.ts';
	import rawProjects from '#lib/data/projects.json';

	import SEO from '#lib/components/SEO.svelte';
	import { SITE_URL, createBreadcrumbSchema } from '#lib/seo.ts';

	const projects = rawProjects as Project[];

	const breadcrumbSchema = createBreadcrumbSchema([
		{ name: 'Home', url: `${SITE_URL}/` },
		{ name: 'Projects', url: `${SITE_URL}/projects` }
	]);

	const projectListSchema = {
		'@context': 'https://schema.org',
		'@type': 'ItemList',
		name: 'Software Projects by Kakaraparty Srirama Srikar',
		itemListElement: projects.map((p, idx) => ({
			'@type': 'ListItem',
			position: idx + 1,
			name: p.title,
			description: p.summary,
			url: `${SITE_URL}/projects/${p.slug}`
		}))
	};

	let selectedCategory = $state('All');
	let searchQuery = $state('');

	const categories = [
		'All',
		...new Set(projects.map((p) => p.category).filter(Boolean) as string[])
	];

	const filteredProjects = $derived(
		projects.filter((project) => {
			const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
			const q = searchQuery.trim().toLowerCase();
			const matchesQuery =
				q === '' ||
				project.title.toLowerCase().includes(q) ||
				project.summary.toLowerCase().includes(q) ||
				(project.category ?? '').toLowerCase().includes(q) ||
				project.stack.some((s) => s.toLowerCase().includes(q));
			return matchesCategory && matchesQuery;
		})
	);
</script>

<SEO
	title="Projects | Kakaraparty Srirama Srikar"
	description="Index of software engineering, compilers, GPU programming, distributed systems, and machine learning projects by Kakaraparty Srirama Srikar (IIT Palakkad)."
	canonicalUrl="{SITE_URL}/projects"
	structuredData={[breadcrumbSchema, projectListSchema]}
/>

<div class="space-y-8 py-10 sm:py-12">
	<div
		class="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-end"
	>
		<div>
			<h1 class="text-2xl font-semibold tracking-tight text-[var(--text-main)] sm:text-3xl">
				Projects
			</h1>
			<p class="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
				Systems software, networking, compilers, GPU kernels, backend platforms, and open-source
				repositories.
			</p>
		</div>
		<span class="shrink-0 font-mono text-xs text-[var(--text-faint)] tabular-nums">
			Showing {filteredProjects.length} of {projects.length}
		</span>
	</div>

	<div class="flex flex-col gap-3">
		<div class="relative w-full sm:max-w-sm">
			<input
				type="text"
				bind:value={searchQuery}
				placeholder="Search projects or technologies..."
				class="glass-pill w-full rounded-2xl py-2.5 pr-9 pl-10 text-sm text-[var(--text-main)] placeholder-[var(--text-faint)] focus:border-[var(--primary)]"
			/>
			<div
				class="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[var(--text-faint)]"
			>
				<Icon name="search" size={14} />
			</div>
			{#if searchQuery}
				<button
					type="button"
					onclick={() => (searchQuery = '')}
					class="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-[var(--text-faint)] hover:text-[var(--text-main)]"
					aria-label="Clear search"
				>
					<Icon name="close" size={13} />
				</button>
			{/if}
		</div>

		<div class="flex scrollbar-none items-center gap-2 overflow-x-auto pb-1">
			{#each categories as category}
				<button
					type="button"
					onclick={() => (selectedCategory = category)}
					class="cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-all {selectedCategory ===
					category
						? 'bg-[var(--primary-btn)] text-white shadow-xs'
						: 'glass-pill text-[var(--text-muted)] hover:text-[var(--text-main)]'}"
				>
					{category}
				</button>
			{/each}
		</div>
	</div>

	{#if filteredProjects.length > 0}
		<div class="grid grid-cols-1 gap-4 md:grid-cols-2">
			{#each filteredProjects as project}
				<ProjectCard {project} variant="compact" />
			{/each}
		</div>
	{:else}
		<div class="space-y-3 border-t border-[var(--border-subtle)] py-12 text-center">
			<p class="text-sm font-medium text-[var(--text-muted)]">
				No projects found matching your filter.
			</p>
			<button
				type="button"
				onclick={() => {
					selectedCategory = 'All';
					searchQuery = '';
				}}
				class="editorial-link cursor-pointer text-xs font-medium text-[var(--text-main)]"
			>
				Reset filters
			</button>
		</div>
	{/if}
</div>
