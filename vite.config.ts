import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

const isVercel = Boolean(
	(globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env?.VERCEL
);

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			// Consult https://svelte.dev/docs/kit/integrations
			// for more information about preprocessors
			preprocess: vitePreprocess(),

			adapter: isVercel
				? adapter()
				: adapter({
						pages: 'build',
						assets: 'build',
						fallback: '404.html',
						precompress: false,
						strict: true
					}),
			paths: { base: '' },
			prerender: { handleHttpError: 'warn' }
		})
	]
});
