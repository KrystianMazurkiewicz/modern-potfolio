<script lang="ts">
	import { page } from '$app/state';
	import { l, t } from '$lib/i18n.svelte';
	import Seo from '$lib/components/Seo.svelte';
</script>

<Seo
	title={l('Signal lost', 'Signal mistet')}
	description={l('This route does not exist.', 'Denne ruten finnes ikke.')}
	path={page.url.pathname}
/>

<div class="page err">
	<svg class="err__scheme" viewBox="0 0 400 80" aria-hidden="true">
		<path d="M10 40 H 180" fill="none" stroke="currentColor" stroke-width="2" />
		<path d="M196 32 l16 16 M212 32 l-16 16" stroke="var(--signal)" stroke-width="2.5" fill="none" />
		<path d="M228 40 H 390" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="5 6" opacity="0.4" />
	</svg>
	<p class="note note--signal">{page.status} · {t(l('route not found', 'fant ikke ruten'))}</p>
	<h1>{t(l('Signal lost.', 'Signalet er borte.'))}</h1>
	<p class="err__msg">
		{t(l('Nothing is wired to', 'Ingenting er koblet til'))}
		<code>{page.url.pathname}</code>.
		{t(
			l(
				'The line was probably moved, renamed, or never existed.',
				'Linjen ble trolig flyttet, endret navn, eller fantes aldri.'
			)
		)}
	</p>
	<nav class="err__routes" aria-label="Recovery routes">
		<a href="/">{t(l('Index', 'Indeks'))}</a>
		<a href="/work">{t(l('Work', 'Arbeid'))}</a>
		<a href="/contact">{t(l('Contact', 'Kontakt'))}</a>
	</nav>
</div>

<style>
	.err {
		padding-block: var(--s8) var(--s9);
		display: grid;
		gap: var(--s4);
		justify-items: start;
	}

	.err__scheme {
		width: min(24rem, 80%);
		color: var(--ink);
	}

	h1 {
		font-size: var(--text-hero);
		font-stretch: 88%;
	}

	.err__msg {
		color: var(--ink-soft);
		font-size: var(--text-l);
	}

	code {
		font-family: var(--font-mono);
		font-size: 0.85em;
		background: var(--paper-recessed);
		padding: 0.1em 0.4em;
		border-radius: var(--radius-s);
	}

	.err__routes {
		display: flex;
		gap: var(--s5);
		margin-top: var(--s4);
	}

	.err__routes a {
		font-family: var(--font-mono);
		font-size: var(--text-s);
		text-transform: uppercase;
		letter-spacing: 0.12em;
		color: var(--signal-text);
		text-decoration: none;
		border-bottom: 1px solid var(--signal);
		padding-bottom: 2px;
	}
</style>
