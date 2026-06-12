<script lang="ts">
	import { site } from '$lib/data/site';
	import type { Txt } from '$lib/data/projects';
	import { t } from '$lib/i18n.svelte';

	interface Props {
		title?: Txt;
		description?: Txt;
		/** Path beginning with /, used for canonical + og:url. */
		path?: string;
		ogImage?: string;
		jsonLd?: Record<string, unknown>;
	}

	let { title, description = site.description, path = '/', ogImage = '/og-default.png', jsonLd }: Props = $props();

	const fullTitle = $derived(
		title ? `${t(title)} — ${site.name}` : `${site.name} — ${t(site.role)}`
	);
	const canonical = $derived(`${site.url}${path === '/' ? '' : path}`);
	const jsonLdString = $derived(
		jsonLd ? `<${'script'} type="application/ld+json">${JSON.stringify(jsonLd)}</${'script'}>` : ''
	);
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={t(description)} />
	<link rel="canonical" href={canonical} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={t(description)} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={`${site.url}${ogImage}`} />
	<meta name="twitter:card" content="summary_large_image" />
	{@html jsonLdString}
</svelte:head>
