<script lang="ts">
	/** The systems signature: every project shown as input → output. */
	import type { Txt } from '$lib/data/projects';
	import { l, t } from '$lib/i18n.svelte';

	interface Props {
		input: Txt;
		output: Txt;
	}

	let { input, output }: Props = $props();
</script>

<p class="io">
	<span class="io__term">
		<span class="note">{t(l('In', 'Inn'))}</span>
		{t(input)}
	</span>
	<svg class="io__wire" viewBox="0 0 48 12" aria-hidden="true" preserveAspectRatio="none">
		<path d="M0 6 H40 M40 6 L34 2 M40 6 L34 10" fill="none" stroke="currentColor" stroke-width="1.5" />
	</svg>
	<span class="io__term">
		<span class="note">{t(l('Out', 'Ut'))}</span>
		{t(output)}
	</span>
</p>

<style>
	.io {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: var(--s2) var(--s3);
		font-size: var(--text-s);
		color: var(--ink-soft);
		max-width: none;
	}

	.io__term {
		display: inline-flex;
		align-items: baseline;
		gap: var(--s2);
	}

	.io__term .note {
		color: var(--signal-text);
	}

	.io__wire {
		width: 2rem;
		height: 0.6rem;
		color: var(--signal);
		flex: none;
		align-self: center;
	}
</style>
