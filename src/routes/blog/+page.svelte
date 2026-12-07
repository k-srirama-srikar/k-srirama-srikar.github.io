<script lang="ts">
	import Icon from '#lib/components/Icon.svelte';
	import SEO from '#lib/components/SEO.svelte';
	import { allBlogPosts } from '#lib/blog.ts';
	import { SITE_URL, createBreadcrumbSchema } from '#lib/seo.ts';

	const breadcrumbSchema = createBreadcrumbSchema([
		{ name: 'Home', url: `${SITE_URL}/` },
		{ name: 'Writing & Blogs', url: `${SITE_URL}/blog` }
	]);

	let selectedTag = $state('All');
	let searchQuery = $state('');

	const allTags = ['All', ...new Set(allBlogPosts.flatMap((p) => p.tags))];

	const filteredPosts = $derived(
		allBlogPosts.filter((post) => {
			const matchesTag = selectedTag === 'All' || post.tags.includes(selectedTag);
			const q = searchQuery.trim().toLowerCase();
			const matchesQuery =
				q === '' ||
				post.title.toLowerCase().includes(q) ||
				post.summary.toLowerCase().includes(q) ||
				post.tags.some((t) => t.toLowerCase().includes(q));
			return matchesTag && matchesQuery;
		})
	);

	function formatDate(iso: string): string {
		const dt = new Date(`${iso}T00:00:00`);
		if (Number.isNaN(dt.getTime())) return iso;
		return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
	}
</script>

<SEO
	title="Writing & Blogs | Kakaraparty Srirama Srikar"
	description="Essays, engineering notes, and reflections on software architecture, systems programming, compilers, and AI tooling."
	canonicalUrl="{SITE_URL}/blog"
	structuredData={[breadcrumbSchema]}
/>

<div class="space-y-8 py-10 sm:py-12">
	<div
		class="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-end"
	>
		<div>
			<h1 class="text-2xl font-semibold tracking-tight text-[var(--text-main)] sm:text-3xl">
				Writing &amp; Blogs
			</h1>
			<p class="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
				Essays, engineering write-ups, and strong opinions on systems, tools, and lessons from
				building software.
			</p>
		</div>
		<span class="shrink-0 font-mono text-xs text-[var(--text-faint)] tabular-nums">
			Showing {filteredPosts.length} of {allBlogPosts.length}
		</span>
	</div>

	<!-- Compact Single-Row Filter Bar (Search + Topic Select) -->
	<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
		<div class="relative w-full sm:max-w-sm">
			<input
				type="text"
				bind:value={searchQuery}
				placeholder="Search blogs..."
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

		{#if allTags.length > 1}
			<div class="flex items-center gap-2">
				<label for="topic-filter" class="font-mono text-xs text-[var(--text-faint)]">Topic</label>
				<select
					id="topic-filter"
					bind:value={selectedTag}
					class="glass-pill cursor-pointer rounded-2xl px-3.5 py-2 text-xs font-medium text-[var(--text-main)] focus:border-[var(--primary)]"
				>
					{#each allTags as tag}
						<option value={tag}>{tag === 'All' ? 'All Topics' : tag}</option>
					{/each}
				</select>
			</div>
		{/if}
	</div>

	{#if filteredPosts.length > 0}
		<div class="space-y-6">
			{#each filteredPosts as post}
				<a
					href="/blog/{post.slug}"
					class="glass-card group block overflow-hidden rounded-3xl hover:-translate-y-0.5"
				>
					<div class="grid grid-cols-1 items-center gap-5 p-5 sm:p-6 md:grid-cols-12">
						<div class="space-y-3 {post.cover ? 'md:col-span-7' : 'md:col-span-12'}">
							<div
								class="flex flex-wrap items-center gap-2.5 font-mono text-xs text-[var(--text-faint)]"
							>
								<span>{formatDate(post.date)}</span>
								<span>|</span>
								<span>{post.readingMinutes} min read</span>
							</div>

							<h2
								class="text-lg font-semibold text-[var(--text-main)] transition-colors group-hover:text-[var(--primary)] sm:text-xl"
							>
								{post.title}
							</h2>

							<p class="text-sm leading-relaxed text-[var(--text-muted)]">
								{post.summary}
							</p>

							<div class="flex flex-wrap items-center justify-between gap-3 pt-1">
								<span class="font-mono text-[11px] text-[var(--text-faint)]">
									{post.tags.slice(0, 3).join(' / ')}
								</span>
								<span
									class="inline-flex items-center gap-1 text-xs font-medium text-[var(--primary)]"
								>
									<span>Read blog</span>
									<Icon name="arrow-right" size={12} />
								</span>
							</div>
						</div>

						{#if post.cover}
							<div class="md:col-span-5">
								<div
									class="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#F8F3EA]"
								>
									<img
										src={post.cover}
										alt={post.title}
										class="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
									/>
								</div>
							</div>
						{/if}
					</div>
				</a>
			{/each}
		</div>
	{:else}
		<div
			class="space-y-3 rounded-3xl border border-dashed border-[var(--border-main)] py-12 text-center"
		>
			<p class="text-sm font-medium text-[var(--text-muted)]">
				No blogs found matching your filter.
			</p>
			<button
				type="button"
				onclick={() => {
					selectedTag = 'All';
					searchQuery = '';
				}}
				class="editorial-link cursor-pointer text-xs font-medium text-[var(--primary)]"
			>
				Reset filters
			</button>
		</div>
	{/if}
</div>
