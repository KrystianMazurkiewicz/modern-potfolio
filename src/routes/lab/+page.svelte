<script lang="ts">
	import { labEntries } from '$lib/data/lab';
	import { l, t } from '$lib/i18n.svelte';
	import { reveal } from '$lib/motion/reveal';
	import Seo from '$lib/components/Seo.svelte';
	import PulseGrid from '$lib/components/PulseGrid.svelte';
</script>

<Seo
	title="Lab"
	description={l(
		'The workbench: experiments, prototypes and unfinished ideas — including the Pulse Grid sequencer and notes on locally hosted AI.',
		'Arbeidsbenken: eksperimenter, prototyper og uferdige idéer — inkludert Pulse Grid-sequenceren og notater om lokalt hostet AI.'
	)}
	path="/lab"
/>

<div class="page lab">
	<header class="lab__head">
		<p class="note rv" use:reveal>
			{t(l('Workbench · lights off, machines on', 'Arbeidsbenk · lyset av, maskinene på'))}
		</p>
		<h1 class="rv" use:reveal={{ delay: 60 }}>{t(l('The Lab', 'Laben'))}</h1>
		<p class="lab__intro rv" use:reveal={{ delay: 120 }}>
			{t(
				l(
					'The rest of this site is work people can rely on. This page is not that. It’s experiments, sketches and half-finished ideas — I keep them because playing with small, odd things keeps the serious work sharp. Nothing here is a product. Some of it is just fun.',
					'Resten av denne siden er arbeid folk kan stole på. Denne siden er ikke det. Det er eksperimenter, skisser og halvferdige idéer — jeg tar vare på dem fordi å leke med små, rare ting holder det seriøse arbeidet skarpt. Ingenting her er et produkt. Noe av det er bare gøy.'
				)
			)}
		</p>
	</header>

	{#each labEntries as entry, i (entry.id)}
		<article class="lab__entry rv" use:reveal id={entry.id}>
			<header class="lab__entry-head">
				<p class="note">
					{t(l('Bench', 'Benk'))}
					{String(i + 1).padStart(2, '0')} · {t(entry.kind)} ·
					<span class:lab__live={entry.status === 'live'} class:lab__planned={entry.status === 'planned'}>
						{entry.status === 'live' ? t(l('● live', '● i drift')) : t(l('○ reserved', '○ reservert'))}
					</span>
				</p>
				<h2>{t(entry.title)}</h2>
				<p class="lab__desc">{t(entry.description)}</p>
			</header>

			{#if entry.id === 'pulse-grid'}
				<PulseGrid />
			{:else if entry.id === 'local-ai-bench'}
				<p class="lab__link">
					<a href="/work/local-ai">{t(l('Current state → Local AI case file', 'Nåværende tilstand → Lokal AI-casefilen'))}</a>
				</p>
			{/if}
		</article>
	{/each}

	<footer class="lab__foot rv" use:reveal>
		<p class="note">{t(l('Exit', 'Utgang'))}</p>
		<a href="/">{t(l('← Back to the main floor', '← Tilbake til hovedetasjen'))}</a>
	</footer>
</div>

<style>
	.lab__head {
		padding-block: var(--s7) var(--s6);
		display: grid;
		gap: var(--s4);
	}

	h1 {
		font-size: var(--text-hero);
		font-stretch: 88%;
	}

	.lab__intro {
		color: var(--ink-soft);
		font-size: var(--text-l);
		line-height: 1.55;
		max-width: 48rem;
		text-wrap: pretty;
	}

	.lab__entry {
		border-top: 1px solid var(--line);
		padding-block: var(--s6);
		display: grid;
		gap: var(--s5);
	}

	.lab__entry-head {
		display: grid;
		gap: var(--s3);
	}

	.lab__entry h2 {
		font-size: var(--text-xl);
		font-stretch: 92%;
	}

	.lab__desc {
		color: var(--ink-soft);
		line-height: 1.6;
		max-width: 52ch;
	}

	.lab__live {
		color: var(--signal-text);
	}

	.lab__planned {
		color: var(--steel);
	}

	.lab__link a {
		font-family: var(--font-mono);
		font-size: var(--text-s);
		color: var(--signal-text);
		text-decoration: none;
	}

	.lab__link a:hover {
		text-decoration: underline;
	}

	.lab__foot {
		border-top: 1px solid var(--line);
		padding-block: var(--s6);
		display: grid;
		gap: var(--s3);
	}

	.lab__foot a {
		text-decoration: none;
		font-weight: 640;
	}

	.lab__foot a:hover {
		color: var(--signal-text);
	}
</style>
