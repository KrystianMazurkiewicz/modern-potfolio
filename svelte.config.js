import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		adapter: adapter({
			// 404.html is served by most static hosts for unknown paths,
			// which renders the custom +error.svelte page.
			fallback: '404.html'
		}),
		prerender: {
			entries: ['*']
		}
	}
};

export default config;
