<script lang="ts">
	import { pic } from '$lib/images';

	interface Props {
		key: string;
		alt: string;
		frame?: 'phone' | 'browser' | 'plain' | 'bare';
		sizes?: string;
		loading?: 'lazy' | 'eager';
		fetchpriority?: 'high' | 'auto';
		class?: string;
	}

	let {
		key,
		alt,
		frame = 'plain',
		sizes = '(min-width: 64rem) 50vw, 92vw',
		loading = 'lazy',
		fetchpriority = 'auto',
		class: className = ''
	}: Props = $props();

	const img = $derived(pic(key));
</script>

<figure class="pic pic--{frame} {className}" style:--aspect={img.aspect}>
	{#if frame === 'browser'}
		<div class="pic__bar" aria-hidden="true">
			<span></span><span></span><span></span>
		</div>
	{/if}
	<img
		src={img.src}
		srcset={img.srcset}
		{sizes}
		{alt}
		{loading}
		{fetchpriority}
		width={img.width}
		height={img.height}
		decoding="async"
	/>
</figure>

<style>
	.pic {
		margin: 0;
		position: relative;
	}

	.pic--plain img,
	.pic--browser {
		border: 1px solid var(--line);
		border-radius: var(--radius-s);
		overflow: hidden;
	}

	.pic--browser img {
		border-radius: 0;
	}

	/* device screenshots already carry their own bezel; just settle them */
	.pic--phone img {
		border-radius: var(--radius-m);
	}

	.pic--browser .pic__bar {
		display: flex;
		gap: 5px;
		padding: 8px 10px;
		border-bottom: 1px solid var(--line);
		background: var(--paper-raised);
	}

	.pic--browser .pic__bar span {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		border: 1px solid var(--line-strong);
	}

	img {
		width: 100%;
		background: var(--paper-recessed);
	}
</style>
