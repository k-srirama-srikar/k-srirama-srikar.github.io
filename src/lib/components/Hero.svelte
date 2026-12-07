<script lang="ts">
	import Icon from './Icon.svelte';
	import profileData from '#lib/data/profile.json';
	import socialsData from '#lib/data/socials.json';
</script>

<section id="hero" class="border-b border-[var(--border-subtle)] pt-5 pb-8 sm:pt-12 sm:pb-10">
	<div class="glass-card relative overflow-hidden rounded-3xl p-5 sm:p-8">
		<!-- Top accent bar -->
		<div
			class="pointer-events-none absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-[var(--primary)] via-[var(--accent)] to-[var(--sage)]"
		></div>

		<div class="flex flex-col justify-between gap-5 sm:flex-row sm:items-start sm:gap-8">
			<!-- Left Content -->
			<div class="flex-1 space-y-3.5 text-left sm:space-y-4">
				<div class="flex items-center justify-between gap-3.5 sm:block">
					<div class="min-w-0 flex-1">
						<h1
							class="text-[1.45rem] leading-tight font-semibold text-[var(--text-main)] sm:text-4xl"
						>
							{profileData.fullName}
						</h1>
						<p class="mt-1.5 text-xs text-[var(--text-faint)] italic sm:mt-2 sm:text-base">
							B.Tech. Data Science and Engineering, IIT Palakkad
						</p>
						<p class="mt-0.5 text-xs text-[var(--primary)] italic sm:text-base">
							Incoming Data Engineer at Texas Instruments
						</p>
					</div>

					<!-- Compact Mobile Avatar inline next to header -->
					<div class="shrink-0 sm:hidden">
						<div
							class="rounded-full bg-gradient-to-br from-[var(--primary-subtle)] via-[var(--accent-subtle)] to-[var(--sage-subtle)] p-1 ring-1 ring-[var(--border-main)]"
						>
							<div class="h-14 w-14 overflow-hidden rounded-full bg-[var(--bg-surface)]">
								<img
									src={profileData.avatar}
									alt={profileData.fullName}
									class="h-full w-full object-cover"
								/>
							</div>
						</div>
					</div>
				</div>

				<p class="max-w-xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
					Building across agentic AI workflows, distributed systems, compilers, and production
					backend engineering.
				</p>

				<!-- Primary Framed Actions (Bordered Pills) -->
				<div class="flex flex-wrap items-center gap-2 pt-0.5 text-xs sm:gap-2.5 sm:pt-1 sm:text-sm">
					<a
						href={profileData.resumeUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-1.5 rounded-full border border-[var(--primary-btn)] bg-[var(--primary-btn)] px-3.5 py-1.5 font-medium text-white shadow-xs transition-colors hover:bg-[var(--primary-btn-hover)] sm:px-4 sm:py-2"
					>
						<span>Resume (PDF)</span>
						<Icon name="external-link" size={14} />
					</a>
					<a
						href="/projects"
						class="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-medium text-[var(--text-main)] hover:border-[var(--primary-border)] hover:text-[var(--primary)] sm:px-4 sm:py-2"
					>
						<span>Projects</span>
						<Icon name="arrow-right" size={13} />
					</a>
					<a
						href="/blog"
						class="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-medium text-[var(--text-main)] hover:border-[var(--primary-border)] hover:text-[var(--primary)] sm:px-4 sm:py-2"
					>
						<Icon name="book-open" size={13} />
						<span>Writing &amp; Blogs</span>
					</a>
				</div>

				<!-- Underlined Links Row (Icons + Underline, Including Single Gmail/Email Link) -->
				<div class="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 sm:gap-x-5 sm:pt-2">
					{#each socialsData as social}
						<a
							href={social.href}
							target={social.href.startsWith('mailto:') ? undefined : '_blank'}
							rel={social.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
							class="editorial-link inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-faint)] hover:text-[var(--primary)]"
						>
							<Icon name={social.icon} size={13} />
							<span>{social.id === 'email' ? 'Gmail' : social.label}</span>
						</a>
					{/each}
				</div>
			</div>

			<!-- Desktop/Tablet Right: Circular Avatar with Subtle Halo -->
			<div class="hidden shrink-0 sm:block">
				<div
					class="rounded-full bg-gradient-to-br from-[var(--primary-subtle)] via-[var(--accent-subtle)] to-[var(--sage-subtle)] p-1.5 ring-1 ring-[var(--border-main)]"
				>
					<div class="h-32 w-32 overflow-hidden rounded-full bg-[var(--bg-surface)]">
						<img
							src={profileData.avatar}
							alt={profileData.fullName}
							class="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
						/>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
