<script lang="ts">
	import Icon from './Icon.svelte';
	import type { Project } from '#lib/types.ts';

	let {
		project,
		variant = 'featured'
	}: { project: Project; variant?: 'featured' | 'carousel' | 'compact' } = $props();

	function formatPeriod(start: string, end: string): string {
		if (!start) return '';
		const fmt = (d: string) => {
			if (d === 'present') return 'Present';
			const [y, m] = d.split('-');
			if (!m) return y;
			const months = [
				'Jan',
				'Feb',
				'Mar',
				'Apr',
				'May',
				'Jun',
				'Jul',
				'Aug',
				'Sep',
				'Oct',
				'Nov',
				'Dec'
			];
			return `${months[parseInt(m, 10) - 1]} ${y}`;
		};
		if (!end || start === end) return fmt(start);
		return `${fmt(start)} - ${fmt(end)}`;
	}

	function categoryStyle(category?: string): string {
		const cat = (category ?? '').toLowerCase();
		if (cat.includes('ai') || cat.includes('ml')) {
			return 'border-[var(--coral-border)] bg-[var(--coral-subtle)] text-[var(--coral)]';
		}
		if (cat.includes('compiler') || cat.includes('security')) {
			return 'border-[var(--sage-border)] bg-[var(--sage-subtle)] text-[var(--sage)]';
		}
		if (cat.includes('system') || cat.includes('graphics') || cat.includes('backend')) {
			return 'border-[var(--accent-border)] bg-[var(--accent-subtle)] text-[var(--accent)]';
		}
		return 'border-[var(--amber-border)] bg-[var(--amber-subtle)] text-[var(--amber)]';
	}
</script>

{#if variant === 'featured'}
	<!-- Spotlight Card with Editorial Illustration -->
	<article
		class="glass-card glass-card-interactive group overflow-hidden rounded-3xl p-4 hover:-translate-y-0.5 sm:p-6"
	>
		<div class="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
			<div class="space-y-3 {project.illustration ? 'md:col-span-7' : 'md:col-span-12'}">
				<div class="flex flex-wrap items-center justify-between gap-2">
					{#if project.category}
						<span
							class="inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium {categoryStyle(
								project.category
							)}"
						>
							{project.category}
						</span>
					{/if}
					<span class="font-mono text-xs text-[var(--text-faint)] tabular-nums">
						{formatPeriod(project.startDate, project.endDate)}
					</span>
				</div>

				<h3 class="text-lg font-semibold text-[var(--text-main)] sm:text-xl">
					{#if project.hasCaseStudy}
						<a href="/projects/{project.slug}" class="editorial-link">
							{project.title}
						</a>
					{:else if project.links.github}
						<a
							href={project.links.github}
							target="_blank"
							rel="noopener noreferrer"
							class="editorial-link"
						>
							{project.title}
						</a>
					{:else}
						{project.title}
					{/if}
				</h3>

				<p class="text-sm leading-relaxed text-[var(--text-muted)]">
					{project.summary}
				</p>

				<div class="flex flex-wrap items-center gap-1.5 pt-1">
					{#each project.stack.slice(0, 5) as tech}
						<span class="linear-chip rounded-full px-2.5 py-0.5 font-mono text-[11px]">
							{tech}
						</span>
					{/each}
				</div>

				<div class="flex flex-wrap items-center gap-3 pt-2 text-xs font-medium">
					{#if project.hasCaseStudy}
						<a
							href="/projects/{project.slug}"
							class="inline-flex items-center gap-1.5 rounded-full bg-[var(--primary-subtle)] px-3.5 py-1.5 text-[var(--primary)] transition-colors hover:bg-[var(--primary-btn)] hover:text-white"
						>
							<span>Case Study</span>
							<Icon name="arrow-right" size={12} />
						</a>
					{/if}
					{#if project.links.github}
						<a
							href={project.links.github}
							target="_blank"
							rel="noopener noreferrer"
							class="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[var(--text-muted)] hover:text-[var(--text-main)]"
						>
							<Icon name="github" size={13} />
							<span>GitHub</span>
						</a>
					{/if}
				</div>
			</div>

			{#if project.illustration}
				<div class="md:col-span-5">
					<a
						href={project.hasCaseStudy ? `/projects/${project.slug}` : project.links.github || '#'}
						class="block overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#F8F3EA] p-1.5 transition-transform duration-300 group-hover:scale-[1.015]"
						tabindex="-1"
					>
						<img
							src={project.illustration}
							alt="{project.title} architecture diagram"
							class="h-auto w-full rounded-xl object-cover"
						/>
					</a>
				</div>
			{/if}
		</div>
	</article>
{:else if variant === 'carousel'}
	<!-- Vertical Slide Card for Homepage Horizontal Carousel -->
	<article
		class="glass-card glass-card-interactive group flex h-full flex-col justify-between rounded-3xl p-4 hover:-translate-y-0.5 sm:p-5"
	>
		<div class="space-y-3">
			{#if project.illustration}
				<a
					href={project.hasCaseStudy ? `/projects/${project.slug}` : project.links.github || '#'}
					class="block overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#F8F3EA] p-1.5"
					tabindex="-1"
				>
					<img
						src={project.illustration}
						alt="{project.title} architecture diagram"
						class="aspect-[16/10] w-full rounded-xl object-cover transition-transform duration-300 group-hover:scale-[1.02]"
					/>
				</a>
			{/if}

			<div class="flex flex-wrap items-center justify-between gap-1.5">
				{#if project.category}
					<span
						class="inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium {categoryStyle(
							project.category
						)}"
					>
						{project.category}
					</span>
				{/if}
				<span class="font-mono text-[11px] text-[var(--text-faint)] tabular-nums">
					{formatPeriod(project.startDate, project.endDate)}
				</span>
			</div>

			<h3 class="line-clamp-2 text-base leading-snug font-semibold text-[var(--text-main)]">
				{#if project.hasCaseStudy}
					<a href="/projects/{project.slug}" class="editorial-link">
						{project.title}
					</a>
				{:else if project.links.github}
					<a
						href={project.links.github}
						target="_blank"
						rel="noopener noreferrer"
						class="editorial-link"
					>
						{project.title}
					</a>
				{:else}
					{project.title}
				{/if}
			</h3>

			<p class="line-clamp-3 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
				{project.summary}
			</p>
		</div>

		<div class="mt-4 space-y-3 border-t border-[var(--border-subtle)] pt-3">
			<div class="flex flex-wrap items-center gap-1">
				{#each project.stack.slice(0, 3) as tech}
					<span class="linear-chip rounded-full px-2 py-0.5 font-mono text-[10px]">
						{tech}
					</span>
				{/each}
			</div>

			<div class="flex flex-wrap items-center gap-2.5 text-xs font-medium">
				{#if project.hasCaseStudy}
					<a
						href="/projects/{project.slug}"
						class="inline-flex items-center gap-1 rounded-full bg-[var(--primary-subtle)] px-3 py-1 text-[var(--primary)] transition-colors hover:bg-[var(--primary-btn)] hover:text-white"
					>
						<span>Case Study</span>
						<Icon name="arrow-right" size={12} />
					</a>
				{/if}
				{#if project.links.github}
					<a
						href={project.links.github}
						target="_blank"
						rel="noopener noreferrer"
						class="glass-pill inline-flex items-center gap-1 rounded-full px-3 py-1 text-[var(--text-muted)] hover:text-[var(--text-main)]"
					>
						<Icon name="github" size={12} />
						<span>GitHub</span>
					</a>
				{/if}
			</div>
		</div>
	</article>
{:else}
	<!-- Compact Curved Index Card for /projects -->
	<article
		class="glass-card glass-card-interactive flex flex-col justify-between rounded-2xl p-4 hover:-translate-y-0.5 sm:p-5"
	>
		<div>
			<div class="mb-2.5 flex flex-wrap items-center justify-between gap-2">
				{#if project.category}
					<span
						class="inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium {categoryStyle(
							project.category
						)}"
					>
						{project.category}
					</span>
				{/if}

				<div class="flex shrink-0 items-center gap-2">
					{#if project.featured}
						<span
							class="rounded-full bg-[var(--amber-subtle)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--amber)]"
						>
							Spotlight
						</span>
					{/if}
					{#if project.startDate}
						<span class="font-mono text-xs text-[var(--text-faint)] tabular-nums">
							{formatPeriod(project.startDate, project.endDate)}
						</span>
					{/if}
				</div>
			</div>

			<h3 class="text-base font-semibold text-[var(--text-main)] sm:text-lg">
				{#if project.hasCaseStudy}
					<a href="/projects/{project.slug}" class="editorial-link">
						{project.title}
					</a>
				{:else if project.links.github}
					<a
						href={project.links.github}
						target="_blank"
						rel="noopener noreferrer"
						class="editorial-link"
					>
						{project.title}
					</a>
				{:else}
					{project.title}
				{/if}
			</h3>

			<p class="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--text-muted)]">
				{project.summary}
			</p>
		</div>

		<div class="mt-4 border-t border-[var(--border-subtle)] pt-3">
			<div class="flex flex-wrap gap-1.5">
				{#each project.stack.slice(0, 5) as tech}
					<span class="linear-chip rounded-full px-2.5 py-0.5 font-mono text-xs">
						{tech}
					</span>
				{/each}
			</div>

			<div class="mt-3 flex items-center gap-4 text-xs font-medium">
				{#if project.hasCaseStudy}
					<a
						href="/projects/{project.slug}"
						class="editorial-link inline-flex items-center gap-1 text-[var(--coral)]"
					>
						<span>Case Study</span>
						<Icon name="arrow-right" size={12} />
					</a>
				{/if}
				{#if project.links.github}
					<a
						href={project.links.github}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-1 text-[var(--text-faint)] transition-colors hover:text-[var(--text-main)]"
					>
						<Icon name="github" size={13} />
						<span>GitHub</span>
					</a>
				{/if}
				{#if project.links.demo}
					<a
						href={project.links.demo}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-1 text-[var(--text-faint)] transition-colors hover:text-[var(--text-main)]"
					>
						<Icon name="external-link" size={12} />
						<span>Demo</span>
					</a>
				{/if}
				{#if project.links.note}
					<span class="font-mono text-xs text-[var(--text-faint)]">{project.links.note}</span>
				{/if}
			</div>
		</div>
	</article>
{/if}
