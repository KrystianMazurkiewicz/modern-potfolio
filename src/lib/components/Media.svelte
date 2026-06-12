<script lang="ts">
	import type { CaseMedia } from '$lib/data/projects';
	import { isPlaceholderMedia } from '$lib/data/projects';
	import Pic from './Pic.svelte';
	import PlaceholderFrame from './PlaceholderFrame.svelte';

	interface Props {
		media: CaseMedia;
		sizes?: string;
		loading?: 'lazy' | 'eager';
		fetchpriority?: 'high' | 'auto';
	}

	let { media, sizes, loading = 'lazy', fetchpriority = 'auto' }: Props = $props();
</script>

{#if isPlaceholderMedia(media)}
	<PlaceholderFrame label={media.placeholder} ratio={media.ratio} />
{:else}
	<Pic key={media.key} alt={media.alt} frame={media.frame ?? 'plain'} {sizes} {loading} {fetchpriority} />
{/if}
