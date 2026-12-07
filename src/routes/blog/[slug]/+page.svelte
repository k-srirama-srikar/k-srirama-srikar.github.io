<script lang="ts">
	import type { PageData } from './$types';
	import Icon from '#lib/components/Icon.svelte';
	import SEO from '#lib/components/SEO.svelte';
	import { SITE_URL, createBreadcrumbSchema } from '#lib/seo.ts';

	let { data }: { data: PageData } = $props();
	const post = $derived(data.post);

	const breadcrumbSchema = $derived(
		createBreadcrumbSchema([
			{ name: 'Home', url: `${SITE_URL}/` },
			{ name: 'Blog', url: `${SITE_URL}/blog` },
			{ name: post.title, url: `${SITE_URL}/blog/${post.slug}` }
		])
	);

	const blogSchema = $derived({
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		headline: post.title,
		description: post.summary,
		datePublished: post.date,
		author: {
			'@type': 'Person',
			name: 'Kakaraparty Srirama Srikar',
			url: `${SITE_URL}/`
		},
		keywords: post.tags.join(', '),
		url: `${SITE_URL}/blog/${post.slug}`
	});

	function formatDate(iso: string): string {
		const dt = new Date(`${iso}T00:00:00`);
		if (Number.isNaN(dt.getTime())) return iso;
		return dt.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
	}
</script>

<SEO
	title="{post.title} | Writing | Kakaraparty Srirama Srikar"
	description={post.summary}
	canonicalUrl="{SITE_URL}/blog/{post.slug}"
	type="article"
	keywords="{post.tags.join(', ')}, Kakaraparty Srirama Srikar"
	structuredData={[breadcrumbSchema, blogSchema]}
/>

<article class="space-y-8 py-10 sm:py-12">
	<div>
		<a
			href="/blog"
			class="glass-pill group inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-[var(--text-faint)] hover:text-[var(--text-main)]"
		>
			<Icon name="arrow-left" size={13} class="transition-transform group-hover:-translate-x-0.5" />
			<span>All blogs</span>
		</a>
	</div>

	<header class="glass-card space-y-4 rounded-3xl p-6 sm:p-8">
		<div class="flex flex-wrap items-center gap-2.5 font-mono text-xs text-[var(--text-faint)]">
			<span>{formatDate(post.date)}</span>
			<span>|</span>
			<span>{post.readingMinutes} min read</span>
		</div>

		<h1
			class="text-2xl leading-tight font-semibold tracking-tight text-[var(--text-main)] sm:text-4xl"
		>
			{post.title}
		</h1>

		<p class="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
			{post.summary}
		</p>

		<div class="flex flex-wrap gap-2 pt-1">
			{#each post.tags as tag}
				<span
					class="rounded-full border border-[var(--coral-border)] bg-[var(--coral-subtle)] px-3 py-0.5 font-mono text-xs text-[var(--coral)]"
				>
					{tag}
				</span>
			{/each}
		</div>

		{#if post.cover}
			<div
				class="mt-6 overflow-hidden rounded-3xl border border-[var(--border-main)] bg-[#F8F3EA] p-2"
			>
				<img src={post.cover} alt={post.title} class="h-auto w-full rounded-2xl object-cover" />
			</div>
		{/if}
	</header>

	<div class="glass-card prose-editorial rounded-3xl p-6 sm:p-8">
		{@html post.html}
	</div>

	{#if data.prevPost || data.nextPost}
		<nav
			aria-label="Article pagination"
			class="grid grid-cols-1 gap-4 border-t border-[var(--border-subtle)] pt-8 sm:grid-cols-2"
		>
			{#if data.prevPost}
				<a href="/blog/{data.prevPost.slug}" class="glass-card rounded-2xl p-4">
					<div class="font-mono text-xs text-[var(--text-faint)]">Newer</div>
					<div class="mt-1 text-sm font-semibold text-[var(--text-main)]">
						{data.prevPost.title}
					</div>
				</a>
			{:else}
				<div></div>
			{/if}

			{#if data.nextPost}
				<a
					href="/blog/{data.nextPost.slug}"
					class="glass-card rounded-2xl p-4 text-left sm:text-right"
				>
					<div class="font-mono text-xs text-[var(--text-faint)]">Older</div>
					<div class="mt-1 text-sm font-semibold text-[var(--text-main)]">
						{data.nextPost.title}
					</div>
				</a>
			{/if}
		</nav>
	{/if}
</article>
