<script lang="ts">
	import Hero from '#lib/components/Hero.svelte';
	import About from '#lib/components/About.svelte';
	import SectionHeader from '#lib/components/SectionHeader.svelte';
	import ExperienceCard from '#lib/components/ExperienceCard.svelte';
	import EducationCard from '#lib/components/EducationCard.svelte';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import SkillGroup from '#lib/components/SkillGroup.svelte';
	import AchievementCard from '#lib/components/AchievementCard.svelte';
	import PositionCard from '#lib/components/PositionCard.svelte';
	import Icon from '#lib/components/Icon.svelte';

	import type {
		ExperienceEntry,
		EducationEntry,
		Project,
		SkillGroup as SkillGroupType,
		Achievement,
		Position
	} from '#lib/types.ts';

	import rawExperience from '#lib/data/experience.json';
	import rawEducation from '#lib/data/education.json';
	import rawProjects from '#lib/data/projects.json';
	import rawSkills from '#lib/data/skills.json';
	import rawAchievements from '#lib/data/achievements.json';
	import rawPositions from '#lib/data/positions.json';
	import { allBlogPosts } from '#lib/blog.ts';

	import SEO from '#lib/components/SEO.svelte';
	import { SITE_URL, personSchema, websiteSchema, profilePageSchema } from '#lib/seo.ts';

	const experienceData = rawExperience as ExperienceEntry[];
	const educationData = rawEducation as EducationEntry[];
	const projectsData = rawProjects as Project[];
	const skillsData = rawSkills as SkillGroupType[];
	const achievementsData = rawAchievements as Achievement[];
	const positionsData = rawPositions as Position[];

	const featuredProjects = projectsData.filter((p) => p.featured);
	const recentPosts = allBlogPosts.slice(0, 2);

	let showMoreEducation = $state(false);
	const primaryEducation = educationData.filter((e) => e.id === 'iit-palakkad');
	const secondaryEducation = educationData.filter((e) => e.id !== 'iit-palakkad');

	function formatBlogDate(iso: string): string {
		const dt = new Date(`${iso}T00:00:00`);
		if (Number.isNaN(dt.getTime())) return iso;
		return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
	}
</script>

<SEO
	title="Kakaraparty Srirama Srikar | Software Engineer"
	description="Portfolio of Kakaraparty Srirama Srikar, B.Tech. Data Science and Engineering student at IIT Palakkad and Incoming Data Engineer at Texas Instruments."
	canonicalUrl="{SITE_URL}/"
	structuredData={[personSchema, websiteSchema, profilePageSchema]}
/>

<!-- 1. Hero -->
<Hero />

<!-- 2. About -->
<About />

<!-- 3. Experience -->
<section id="experience" class="scroll-mt-16 border-b border-[var(--border-subtle)] py-8 sm:py-10">
	<SectionHeader title="Experience" accent="cobalt" />
	<div class="space-y-5 sm:space-y-6">
		{#each experienceData as exp}
			<ExperienceCard entry={exp} />
		{/each}
	</div>
</section>

<!-- 4. Spotlight Projects -->
<section id="projects" class="scroll-mt-16 border-b border-[var(--border-subtle)] py-8 sm:py-10">
	<div class="mb-5 flex items-center justify-between gap-2 sm:mb-6 sm:gap-4">
		<div class="flex min-w-0 items-center gap-2.5 sm:gap-3">
			<span class="h-5 w-1.5 shrink-0 rounded-full bg-[var(--coral)]"></span>
			<h2 class="truncate text-lg font-semibold tracking-tight text-[var(--text-main)] sm:text-2xl">
				Spotlight Projects
			</h2>
		</div>

		<a
			href="/projects"
			class="glass-pill inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-[11px] font-medium text-[var(--text-main)] hover:border-[var(--primary-border)] hover:text-[var(--primary)] sm:gap-1.5 sm:px-3.5 sm:py-1.5 sm:text-sm"
		>
			<span>All {projectsData.length} Projects</span>
			<Icon name="arrow-right" size={12} />
		</a>
	</div>

	<div class="space-y-4 sm:space-y-5">
		{#each featuredProjects as project}
			<ProjectCard {project} variant="featured" />
		{/each}
	</div>
</section>

<!-- 5. Recent Writing & Blogs -->
{#if recentPosts.length > 0}
	<section id="writing" class="scroll-mt-16 border-b border-[var(--border-subtle)] py-8 sm:py-10">
		<div class="mb-5 flex items-center justify-between gap-2 sm:mb-6 sm:gap-4">
			<div class="flex min-w-0 items-center gap-2.5 sm:gap-3">
				<span class="h-5 w-1.5 shrink-0 rounded-full bg-[var(--sage)]"></span>
				<h2
					class="truncate text-lg font-semibold tracking-tight text-[var(--text-main)] sm:text-2xl"
				>
					Writing &amp; Blogs
				</h2>
			</div>

			<a
				href="/blog"
				class="glass-pill inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-[11px] font-medium text-[var(--text-main)] hover:border-[var(--sage-border)] hover:text-[var(--sage)] sm:gap-1.5 sm:px-3.5 sm:py-1.5 sm:text-sm"
			>
				<span>All Blogs</span>
				<Icon name="arrow-right" size={12} />
			</a>
		</div>

		<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
			{#each recentPosts as post}
				<a
					href="/blog/{post.slug}"
					class="glass-card group flex flex-col justify-between rounded-3xl p-5 hover:-translate-y-0.5"
				>
					<div class="space-y-2.5">
						<div class="flex items-center gap-2 font-mono text-xs text-[var(--text-faint)]">
							<span>{formatBlogDate(post.date)}</span>
							<span>|</span>
							<span>{post.readingMinutes} min read</span>
						</div>
						<h3
							class="text-base font-semibold text-[var(--text-main)] transition-colors group-hover:text-[var(--sage)] sm:text-lg"
						>
							{post.title}
						</h3>
						<p class="line-clamp-3 text-sm leading-relaxed text-[var(--text-muted)]">
							{post.summary}
						</p>
					</div>

					<div class="mt-4 flex items-center justify-between gap-2 pt-2">
						<span class="font-mono text-[11px] text-[var(--text-faint)]">
							{post.tags.slice(0, 2).join(' / ')}
						</span>
						<span class="inline-flex items-center gap-1 text-xs font-medium text-[var(--sage)]">
							<span>Read</span>
							<Icon name="arrow-right" size={12} />
						</span>
					</div>
				</a>
			{/each}
		</div>
	</section>
{/if}

<!-- 6. Skills -->
<section id="skills" class="scroll-mt-16 border-b border-[var(--border-subtle)] py-8 sm:py-10">
	<SectionHeader title="Skills" accent="amber" />
	<div class="space-y-3">
		{#each skillsData as group}
			<SkillGroup {group} />
		{/each}
	</div>
</section>

<!-- 7. Education -->
<section id="education" class="scroll-mt-16 border-b border-[var(--border-subtle)] py-8 sm:py-10">
	<SectionHeader title="Education" accent="sage" />
	<div class="space-y-4">
		{#each primaryEducation as edu}
			<EducationCard entry={edu} />
		{/each}

		{#if secondaryEducation.length > 0}
			<div class="pt-1">
				<button
					type="button"
					onclick={() => (showMoreEducation = !showMoreEducation)}
					class="glass-pill inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs text-[var(--text-faint)] hover:text-[var(--text-main)]"
					aria-expanded={showMoreEducation}
				>
					<Icon name={showMoreEducation ? 'chevron-up' : 'chevron-down'} size={13} />
					<span>{showMoreEducation ? 'Hide earlier schooling' : 'Show earlier schooling'}</span>
				</button>

				{#if showMoreEducation}
					<div class="mt-4 space-y-4">
						{#each secondaryEducation as edu}
							<EducationCard entry={edu} />
						{/each}
					</div>
				{/if}
			</div>
		{/if}
	</div>
</section>

<!-- 8. Leadership -->
<section id="leadership" class="scroll-mt-16 border-b border-[var(--border-subtle)] py-8 sm:py-10">
	<SectionHeader title="Leadership & Positions" accent="amber" />
	<div class="space-y-4">
		{#each positionsData as position}
			<PositionCard {position} />
		{/each}
	</div>
</section>

<!-- 9. Achievements -->
<section id="achievements" class="scroll-mt-16 py-8 sm:py-10">
	<div class="mb-5 flex items-center justify-between gap-2 sm:mb-6 sm:gap-4">
		<div class="flex min-w-0 items-center gap-2.5 sm:gap-3">
			<span class="h-5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"></span>
			<h2 class="truncate text-lg font-semibold tracking-tight text-[var(--text-main)] sm:text-2xl">
				Achievements
			</h2>
		</div>

		<a
			href="/coding-profiles"
			class="glass-pill inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-[11px] font-medium text-[var(--text-main)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] sm:gap-1.5 sm:px-3.5 sm:py-1.5 sm:text-sm"
		>
			<span>Coding Profiles</span>
			<Icon name="arrow-right" size={12} />
		</a>
	</div>

	<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
		{#each achievementsData as achievement}
			<AchievementCard {achievement} />
		{/each}
	</div>
</section>
