<script lang="ts">
	import Icon from './Icon.svelte';
	import profileData from '#lib/data/profile.json';
	import socialsData from '#lib/data/socials.json';

	const currentYear = new Date().getFullYear();
</script>

<footer
	id="contact"
	class="mt-10 border-t border-[var(--border-subtle)] py-8 transition-colors sm:mt-12 sm:py-10"
>
	<div class="mx-auto max-w-4xl space-y-6 px-3.5 sm:px-7">
		<div
			class="glass-card flex flex-col justify-between gap-4 rounded-3xl p-5 sm:flex-row sm:items-center sm:p-6"
		>
			<div>
				<p class="text-base font-semibold text-[var(--text-main)]">{profileData.fullName}</p>
				<p class="mt-0.5 font-mono text-xs text-[var(--text-faint)]">{profileData.currentStatus}</p>
			</div>

			<a
				href="mailto:{profileData.email}"
				class="inline-flex max-w-full items-center gap-2 self-start rounded-full border border-[var(--primary-border)] bg-[var(--primary-subtle)] px-3.5 py-2 text-xs font-medium break-all text-[var(--primary)] transition-colors hover:bg-[var(--primary-btn)] hover:text-white sm:self-auto sm:px-4 sm:text-sm"
			>
				<Icon name="mail" size={14} class="shrink-0" />
				<span>{profileData.email}</span>
			</a>
		</div>

		<div
			class="flex flex-col justify-between gap-4 px-2 font-mono text-xs text-[var(--text-faint)] sm:flex-row sm:items-center"
		>
			<div class="flex flex-wrap items-center gap-3">
				{#each socialsData as social}
					<a
						href={social.href}
						target={social.href.startsWith('mailto:') ? undefined : '_blank'}
						rel={social.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
						class="transition-colors hover:text-[var(--text-main)]"
					>
						{social.id === 'email' ? 'Gmail' : social.label}
					</a>
				{/each}
			</div>

			<div class="flex items-center gap-3">
				<a href="/projects" class="transition-colors hover:text-[var(--text-main)]">Projects</a>
				<span>|</span>
				<a href="/blog" class="transition-colors hover:text-[var(--text-main)]">Blogs</a>
				<span>|</span>
				<span>© {currentYear}</span>
				<span>|</span>
				<a
					href="https://github.com/k-srirama-srikar/k-srirama-srikar.github.io"
					target="_blank"
					rel="noopener noreferrer"
					class="transition-colors hover:text-[var(--text-main)]"
				>
					Source
				</a>
			</div>
		</div>
	</div>
</footer>
