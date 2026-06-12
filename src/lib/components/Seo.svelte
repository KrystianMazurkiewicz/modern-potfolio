<script lang="ts">
	import { site } from '$lib/data/site';

	interface Props {
		title?: string;
		description?: string;
		/** Path beginning with /, used for canonical + og:url. */
		path?: string;
		ogImage?: string;
		jsonLd?: Record<string, unknown>;
	}

	let { title, description = site.description, path = '/', ogImage = '/og-default.png', jsonLd }: Props = $props();

	const fullTitle = $derived(title ? `${title} — ${site.name}` : `${site.name} — ${site.role}`);
	const canonical = $derived(`${site.url}${path === '/' ? '' : path}`);
	const jsonLdString = $derived(
		jsonLd ? `<${'script'} type="application/ld+json">${JSON.stringify(jsonLd)}</${'script'}>` : ''
	);
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={`${site.url}${ogImage}`} />
	<meta name="twitter:card" content="summary_large_image" />
	{@html jsonLdString}
</svelte:head>
