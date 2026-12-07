<script lang="ts">
	import { page } from '$app/state';
	import Icon from '#lib/components/Icon.svelte';
</script>

<svelte:head>
	<title>Page Not Found | Kakaraparty Srirama Srikar</title>
</svelte:head>

<div class="flex min-h-[60vh] flex-col items-center justify-center px-4 py-16 text-center">
	<div class="glass-card max-w-lg rounded-3xl p-8 sm:p-10">
		<div
			class="glass-pill mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-xl text-[var(--primary)]"
		>
			<Icon name="terminal" size={22} />
		</div>

		<h1
			class="text-4xl font-semibold tracking-tight text-[var(--text-main)] tabular-nums sm:text-5xl"
		>
			{page.status || 404}
		</h1>

		<p class="mt-3 max-w-md text-sm text-[var(--text-muted)] sm:text-base">
			{page.error?.message || 'The requested page could not be found.'}
		</p>

		<div class="mt-8 flex flex-wrap items-center justify-center gap-3">
			<a
				href="/"
				class="linear-btn-primary inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium sm:text-sm"
			>
				<Icon name="arrow-left" size={14} />
				<span>Return Home</span>
			</a>
			<a
				href="/projects"
				class="linear-btn-secondary inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium sm:text-sm"
			>
				<span>View Projects</span>
			</a>
		</div>
	</div>
</div>
