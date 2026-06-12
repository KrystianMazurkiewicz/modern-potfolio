<script lang="ts">
	import '@fontsource-variable/archivo/wdth.css';
	import '@fontsource/ibm-plex-mono/400.css';
	import '@fontsource/ibm-plex-mono/500.css';
	import '../app.css';

	import { onNavigate, goto } from '$app/navigation';
	import { page } from '$app/state';
	import { detectLocale } from '$lib/i18n.svelte';
	import { prefersReducedMotion } from '$lib/motion/preferences';
	import SiteHeader from '$lib/components/SiteHeader.svelte';
	import SiteFooter from '$lib/components/SiteFooter.svelte';

	let { children } = $props();

	const inLab = $derived(page.url.pathname.startsWith('/lab'));

	// Saved choice, else IP country (NO → Norwegian), else English.
	$effect(() => {
		detectLocale();
	});

	// Cross-page continuity via the View Transitions API where available.
	onNavigate((navigation) => {
		if (!document.startViewTransition || prefersReducedMotion()) return;
		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});

	// The discoverable side door: typing "lab" anywhere opens the workbench.
	let keyBuffer = '';
	function onKeydown(e: KeyboardEvent) {
		if (e.metaKey || e.ctrlKey || e.altKey) return;
		const target = e.target as HTMLElement;
		if (target.closest('input, textarea, select, [contenteditable]')) return;
		if (e.key.length !== 1) return;
		keyBuffer = (keyBuffer + e.key.toLowerCase()).slice(-3);
		if (keyBuffer === 'lab' && !inLab) goto('/lab');
	}

	$effect(() => {
		document.documentElement.dataset.mode = inLab ? 'lab' : 'day';
	});
</script>

<svelte:window onkeydown={onKeydown} />

<a class="skip-link" href="#main">Skip to content</a>

<SiteHeader />

<main id="main">
	{@render children()}
</main>

<SiteFooter />

<style>
	main {
		min-height: 70vh;
	}
</style>
