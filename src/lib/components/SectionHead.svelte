<script lang="ts">
	import type { Txt } from '$lib/data/projects';
	import { t } from '$lib/i18n.svelte';
	import { reveal } from '$lib/motion/reveal';

	interface Props {
		note: Txt;
		title: Txt;
		id?: string;
	}

	let { note, title, id }: Props = $props();
</script>

<header class="sh" {id}>
	<p class="note rv" use:reveal>{t(note)}</p>
	<h2 class="rv" use:reveal={{ delay: 80 }}>{t(title)}</h2>
	<div class="sh__rule rv" use:reveal={{ delay: 160 }} aria-hidden="true"></div>
</header>

<style>
	.sh {
		display: grid;
		gap: var(--s3);
		margin-bottom: var(--s6);
	}

	h2 {
		font-size: var(--text-2xl);
		font-stretch: 92%;
	}

	.sh__rule {
		height: 1px;
		background: var(--line);
		position: relative;
	}

	.sh__rule::before {
		content: '';
		position: absolute;
		left: 0;
		top: -2px;
		width: 3.5rem;
		height: 5px;
		background: var(--signal);
	}
</style>
