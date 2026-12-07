<script lang="ts">
	import type { PageData } from './$types';
	import Icon from '#lib/components/Icon.svelte';
	import SEO from '#lib/components/SEO.svelte';
	import { SITE_URL, createBreadcrumbSchema } from '#lib/seo.ts';

	let { data }: { data: PageData } = $props();
	const project = $derived(data.project);

	const breadcrumbSchema = $derived(
		createBreadcrumbSchema([
			{ name: 'Home', url: `${SITE_URL}/` },
			{ name: 'Projects', url: `${SITE_URL}/projects` },
			{ name: project.title, url: `${SITE_URL}/projects/${project.slug}` }
		])
	);

	const softwareSchema = $derived({
		'@context': 'https://schema.org',
		'@type': 'SoftwareSourceCode',
		name: project.title,
		description: project.summary,
		programmingLanguage: project.stack.join(', '),
		author: {
			'@type': 'Person',
			name: 'Kakaraparty Srirama Srikar',
			url: `${SITE_URL}/`
		},
		codeRepository: project.links.github || undefined,
		url: `${SITE_URL}/projects/${project.slug}`
	});
</script>

<SEO
	title="{project.title} | Kakaraparty Srirama Srikar"
	description={project.summary}
	canonicalUrl="{SITE_URL}/projects/{project.slug}"
	type="article"
	keywords="{project.title}, {project.stack.join(', ')}, Kakaraparty Srirama Srikar, IIT Palakkad"
	structuredData={[breadcrumbSchema, softwareSchema]}
/>

<div class="space-y-8 py-10 sm:py-12">
	<!-- Top Breadcrumb -->
	<div>
		<a
			href="/projects"
			class="glass-pill group inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-[var(--text-faint)] hover:text-[var(--text-main)]"
		>
			<Icon name="arrow-left" size={14} class="transition-transform group-hover:-translate-x-0.5" />
			<span>Back to projects</span>
		</a>
	</div>

	<!-- Header Area -->
	<div class="glass-card space-y-4 rounded-3xl p-6 sm:p-8">
		<div class="flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--text-faint)]">
			{#if project.category}
				<span class="tracking-wider uppercase">{project.category}</span>
			{/if}
			{#if project.startDate}
				<span>|</span>
				<span class="tabular-nums">
					{project.startDate}{#if project.endDate && project.endDate !== project.startDate}{' - '}{project.endDate ===
						'present'
							? 'Present'
							: project.endDate}{/if}
				</span>
			{/if}
		</div>

		<h1
			class="text-2xl leading-tight font-semibold tracking-tight text-[var(--text-main)] sm:text-3xl"
		>
			{project.title}
		</h1>

		<p class="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
			{project.summary}
		</p>

		<!-- Stack -->
		<div class="flex flex-wrap items-center gap-1.5 pt-1">
			{#each project.stack as tech}
				<span class="linear-chip rounded px-2 py-0.5 font-mono text-xs">
					{tech}
				</span>
			{/each}
		</div>

		<!-- Links -->
		<div class="flex flex-wrap items-center gap-5 pt-2 text-sm">
			{#if project.links.github}
				<a
					href={project.links.github}
					target="_blank"
					rel="noopener noreferrer"
					class="editorial-link inline-flex items-center gap-1.5 font-medium text-[var(--text-main)]"
				>
					<Icon name="github" size={15} />
					<span>
						{#if project.links.backend}Frontend Repository{:else}Source Code{/if}
					</span>
				</a>
			{/if}

			{#if project.links.backend}
				<a
					href={project.links.backend}
					target="_blank"
					rel="noopener noreferrer"
					class="editorial-link inline-flex items-center gap-1.5 font-medium text-[var(--text-main)]"
				>
					<Icon name="github" size={15} />
					<span>Backend Repository</span>
				</a>
			{/if}

			{#if project.links.demo}
				<a
					href={project.links.demo}
					target="_blank"
					rel="noopener noreferrer"
					class="editorial-link inline-flex items-center gap-1.5 font-medium text-[var(--text-main)]"
				>
					<Icon name="external-link" size={14} />
					<span>Live Deployment</span>
				</a>
			{/if}

			{#if project.links.note}
				<span class="font-mono text-xs text-[var(--text-faint)]">
					{project.links.note}
				</span>
			{/if}
		</div>
	</div>

	<!-- Editorial Diagram / Illustration -->
	{#if project.illustration}
		<div
			class="overflow-hidden rounded-3xl border border-[var(--border-main)] bg-[#F8F3EA] p-2 shadow-xs"
		>
			<img
				src={project.illustration}
				alt="{project.title} architecture diagram"
				class="h-auto w-full rounded-2xl object-cover"
			/>
		</div>
	{/if}

	<!-- Overview -->
	{#if project.overview}
		<section class="glass-card space-y-2.5 rounded-3xl p-6 sm:p-7">
			<h2 class="text-lg font-semibold text-[var(--text-main)]">Overview</h2>
			<p class="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
				{project.overview}
			</p>
		</section>
	{/if}

	<!-- Problem -->
	{#if project.problem}
		<section class="glass-card space-y-2.5 rounded-3xl p-6 sm:p-7">
			<h2 class="text-lg font-semibold text-[var(--text-main)]">Problem</h2>
			<p class="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
				{project.problem}
			</p>
		</section>
	{/if}

	<!-- Architecture & Process -->
	{#if project.approach}
		<section class="glass-card space-y-2.5 rounded-3xl p-6 sm:p-7">
			<h2 class="text-lg font-semibold text-[var(--text-main)]">Architecture and Design</h2>
			<p class="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
				{project.approach}
			</p>
		</section>
	{/if}

	<!-- Implementation Highlights -->
	<section class="glass-card space-y-3 rounded-3xl p-6 sm:p-7">
		<h2 class="text-lg font-semibold text-[var(--text-main)]">Implementation Highlights</h2>
		<ul class="list-none space-y-2.5">
			{#each project.highlights as highlight}
				<li
					class="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base"
				>
					<span class="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]"></span>
					<span>{highlight}</span>
				</li>
			{/each}
		</ul>
	</section>

	<!-- Results / Outcomes -->
	{#if project.results && project.results.length > 0}
		<section class="glass-card space-y-3 rounded-3xl p-6 sm:p-7">
			<h2 class="text-lg font-semibold text-[var(--text-main)]">Outcomes</h2>
			<ul class="list-none space-y-2.5">
				{#each project.results as res}
					<li
						class="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base"
					>
						<span class="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]"></span>
						<span>{res}</span>
					</li>
				{/each}
			</ul>
		</section>
	{/if}

	<!-- Footer Navigation -->
	<div
		class="flex items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-8 text-sm"
	>
		<a
			href="/projects"
			class="editorial-link inline-flex items-center gap-1.5 font-medium text-[var(--text-main)]"
		>
			<Icon name="arrow-left" size={14} />
			<span>All projects</span>
		</a>
		<a
			href="/#contact"
			class="inline-flex items-center gap-1.5 font-medium text-[var(--text-faint)] transition-colors hover:text-[var(--text-main)]"
		>
			<span>Contact</span>
			<Icon name="arrow-right" size={14} />
		</a>
	</div>
</div>
