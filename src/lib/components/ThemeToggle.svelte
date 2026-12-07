<script lang="ts">
	import { onMount } from 'svelte';
	import Icon from './Icon.svelte';

	let isDark = $state(true);

	onMount(() => {
		isDark = document.documentElement.classList.contains('dark');
	});

	function toggleTheme() {
		isDark = !isDark;
		if (isDark) {
			document.documentElement.classList.add('dark');
			localStorage.setItem('theme', 'dark');
		} else {
			document.documentElement.classList.remove('dark');
			localStorage.setItem('theme', 'light');
		}
	}
</script>

<button
	type="button"
	onclick={toggleTheme}
	class="glass-pill inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[var(--text-muted)] hover:text-[var(--text-main)]"
	aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
	title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
>
	{#if isDark}
		<Icon name="sun" size={15} />
	{:else}
		<Icon name="moon" size={15} />
	{/if}
</button>
