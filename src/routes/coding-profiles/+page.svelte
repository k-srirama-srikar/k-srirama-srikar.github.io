<script lang="ts">
	import Icon from '#lib/components/Icon.svelte';
	import codingProfilesData from '#lib/data/coding-profiles.json';
	import SEO from '#lib/components/SEO.svelte';
	import { SITE_URL, createBreadcrumbSchema } from '#lib/seo.ts';

	const breadcrumbSchema = createBreadcrumbSchema([
		{ name: 'Home', url: `${SITE_URL}/` },
		{ name: 'Coding Profiles', url: `${SITE_URL}/coding-profiles` }
	]);
</script>

<SEO
	title="Coding Profiles | Kakaraparty Srirama Srikar"
	description="Competitive programming ratings, contest rankings, and problem-solving profiles on Codeforces (Specialist), LeetCode (Knight), AtCoder, CodeChef, and ICPC Amritapuri Regionals."
	canonicalUrl="{SITE_URL}/coding-profiles"
	keywords="Codeforces little_ghost, LeetCode k_srirama_srikar, AtCoder sri_sri, CodeChef ksriramasrikar, ICPC Amritapuri Regionals 2025, Competitive Programming, Kakaraparty Srirama Srikar, IIT Palakkad"
	structuredData={[breadcrumbSchema]}
/>

<div class="space-y-8 py-10 sm:py-12">
	<div class="border-b border-[var(--border-subtle)] pb-6">
		<h1 class="text-2xl font-semibold tracking-tight text-[var(--text-main)] sm:text-3xl">
			Coding Profiles
		</h1>
		<p class="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
			Competitive programming ratings, contest rankings, and algorithmic problem-solving profiles.
		</p>
	</div>

	<div class="space-y-4">
		{#each codingProfilesData as profile}
			<div
				class="glass-card glass-card-interactive flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center"
			>
				<div class="flex min-w-0 items-start gap-3.5">
					<div
						class="glass-pill mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[var(--text-main)]"
					>
						<Icon
							name={profile.id === 'codeforces'
								? 'codeforces'
								: profile.id === 'leetcode'
									? 'leetcode'
									: profile.id === 'atcoder'
										? 'atcoder'
										: 'award'}
							size={17}
						/>
					</div>
					<div class="min-w-0 space-y-1">
						<div class="flex flex-wrap items-center gap-2.5">
							<h2 class="text-base font-semibold text-[var(--text-main)] sm:text-lg">
								{profile.platform}
							</h2>
							<span class="font-mono text-xs text-[var(--text-faint)]">@{profile.handle}</span>
							{#if profile.title}
								<span
									class="glass-pill rounded-full px-2.5 py-0.5 font-mono text-xs font-medium {profile.badgeColor ||
										'text-[var(--text-main)]'}"
								>
									{profile.title}
								</span>
							{/if}
						</div>
						{#if profile.note}
							<p class="text-sm leading-relaxed text-[var(--text-muted)]">
								{profile.note}
							</p>
						{/if}
					</div>
				</div>

				<div
					class="flex shrink-0 items-center justify-between gap-2 pl-12 sm:flex-col sm:items-end sm:pl-0"
				>
					<div
						class="flex items-center gap-4 font-mono text-xs text-[var(--text-main)] tabular-nums"
					>
						{#if profile.rating}
							<span>Rating: <strong>{profile.rating}</strong></span>
						{/if}
						{#if profile.problemsSolved}
							<span>Solved: <strong>{profile.problemsSolved}</strong></span>
						{/if}
					</div>
					<a
						href={profile.href}
						target="_blank"
						rel="noopener noreferrer"
						class="editorial-link inline-flex items-center gap-1 text-xs font-medium text-[var(--text-main)]"
					>
						<span>Profile</span>
						<Icon name="external-link" size={11} />
					</a>
				</div>
			</div>
		{/each}
	</div>
</div>
