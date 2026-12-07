<script lang="ts">
	import Sidebar from '#lib/components/Sidebar.svelte';
	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import CommandMenu from '#lib/components/CommandMenu.svelte';
	import '../app.css';

	let { children } = $props();
	let isCmdOpen = $state(false);
</script>

<svelte:head>
	<link rel="icon" type="image/png" href="/images/c2img.png" />
	<link rel="apple-touch-icon" href="/images/c2img.png" />
</svelte:head>

<div
	class="relative isolate flex min-h-screen bg-transparent text-[var(--text-main)] transition-colors duration-200 selection:bg-[var(--primary-btn)] selection:text-white"
>
	<!-- Rich Luminous Aurora Mesh & Line-Art Backdrop for Liquid Glass Refraction -->
	<div class="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
		<div
			class="absolute -top-24 right-[6%] h-[34rem] w-[34rem] rounded-full blur-3xl"
			style="background: radial-gradient(circle, var(--aurora-1) 0%, transparent 70%);"
		></div>
		<div
			class="absolute top-[16%] left-[12%] h-[34rem] w-[34rem] rounded-full blur-3xl"
			style="background: radial-gradient(circle, var(--aurora-2) 0%, transparent 70%);"
		></div>
		<div
			class="absolute right-[24%] bottom-[-8rem] h-[32rem] w-[32rem] rounded-full blur-3xl"
			style="background: radial-gradient(circle, var(--aurora-3) 0%, transparent 70%);"
		></div>
		<svg
			viewBox="0 0 1200 800"
			class="h-full w-full opacity-[0.14] dark:opacity-[0.11]"
			fill="none"
		>
			<path
				d="M-60 170 C 210 70, 420 290, 720 140 C 960 20, 1100 180, 1280 90"
				stroke="var(--primary)"
				stroke-width="2"
				stroke-dasharray="7 7"
			/>
			<path
				d="M-40 540 C 260 440, 480 680, 780 510 C 980 400, 1120 550, 1260 470"
				stroke="var(--accent)"
				stroke-width="1.8"
				stroke-dasharray="5 9"
			/>
			<circle
				cx="1030"
				cy="210"
				r="90"
				stroke="var(--sage)"
				stroke-width="1.5"
				stroke-dasharray="4 6"
			/>
			<circle
				cx="150"
				cy="610"
				r="68"
				stroke="var(--primary)"
				stroke-width="1.5"
				stroke-dasharray="4 6"
			/>
		</svg>
	</div>

	<!-- Sticky Left Sidebar on Desktop/Laptop (lg+) -->
	<Sidebar />

	<!-- Main Content Column -->
	<div class="relative z-10 flex min-w-0 flex-1 flex-col">
		<Header onOpenCmd={() => (isCmdOpen = true)} />

		<main class="mx-auto w-full max-w-4xl flex-1 px-3.5 sm:px-7">
			{@render children()}
		</main>

		<Footer />
	</div>

	<!-- Command Menu (Cmd+K / Ctrl+K) -->
	<CommandMenu bind:isOpen={isCmdOpen} />
</div>
