<script lang="ts">
	import { isPending, projects } from '$lib/data/projects';
	import { l, t } from '$lib/i18n.svelte';
	import { reveal } from '$lib/motion/reveal';
	import Seo from '$lib/components/Seo.svelte';
	import Media from '$lib/components/Media.svelte';
</script>

<Seo
	title={l('Work', 'Arbeid')}
	description={l(
		'Work index: the Vegvesen trafikk app at Statens vegvesen, the Talent AutoPilot recruitment platform, and the prototypes and experiments built along the way.',
		'Arbeidsindeks: Vegvesen trafikk-appen hos Statens vegvesen, rekrutteringsplattformen Talent AutoPilot, og prototypene og eksperimentene bygget underveis.'
	)}
	path="/work"
/>

<div class="page">
	<header class="wk__head">
		<p class="note rv" use:reveal>
			{t(l('Work index', 'Arbeidsindeks'))} · {projects.length}
			{t(l('entries', 'oppføringer'))}
		</p>
		<h1 class="rv" use:reveal={{ delay: 80 }}>{t(l('Case files', 'Casefiler'))}</h1>
		<p class="wk__intro rv" use:reveal={{ delay: 160 }}>
			{t(
				l(
					'Every entry follows the same route — something unclear went in, something working came out. The first two are my actual jobs; the rest are prototypes and experiments. The status column says which is which.',
					'Hver oppføring følger samme rute — noe uklart gikk inn, noe fungerende kom ut. De to første er de faktiske jobbene mine; resten er prototyper og eksperimenter. Statuskolonnen sier hva som er hva.'
				)
			)}
		</p>
	</header>

	<ol class="wk__list">
		{#each projects as p, i (p.slug)}
			<li class="rv" use:reveal={{ delay: Math.min(i * 60, 240) }}>
				<a class="row" href="/work/{p.slug}">
					<span class="row__index note">{p.index}</span>
					<span class="row__main">
						<span class="row__title" style:view-transition-name="vt-title-{p.slug}">{t(p.title)}</span>
						<span class="row__prop">{t(p.proposition)}</span>
					</span>
					<span class="row__facts">
						<span class="note">{t(p.status)}</span>
						{#if !isPending(p.year)}
							<span class="row__year note">{t(p.year)}</span>
						{/if}
						<span class="row__roles">{p.roles.map(t).join(' · ')}</span>
					</span>
					<span class="row__thumb" aria-hidden="true">
						{#if p.hero}
							<Media media={p.hero} sizes="9rem" />
						{/if}
					</span>
				</a>
			</li>
		{/each}
	</ol>
</div>

<style>
	.wk__head {
		padding-block: var(--s7) var(--s6);
		display: grid;
		gap: var(--s4);
	}

	h1 {
		font-size: var(--text-2xl);
		font-stretch: 90%;
	}

	.wk__intro {
		color: var(--ink-soft);
		text-wrap: pretty;
	}

	.wk__list {
		list-style: none;
		margin: 0 0 var(--s8);
		padding: 0;
		border-top: 1px solid var(--line);
	}

	.row {
		display: grid;
		grid-template-columns: 3rem minmax(0, 5fr) minmax(0, 3fr) 9rem;
		gap: var(--s5);
		align-items: center;
		padding-block: var(--s5);
		border-bottom: 1px solid var(--line);
		text-decoration: none;
		transition: background var(--dur-1) var(--ease-swift);
	}

	.row:hover {
		background: var(--paper-raised);
	}

	.row__index {
		color: var(--signal-text);
	}

	.row__main {
		display: grid;
		gap: var(--s2);
	}

	.row__title {
		font-size: var(--text-xl);
		font-weight: 660;
		font-stretch: 94%;
		line-height: 1.05;
		letter-spacing: -0.015em;
	}

	.row:hover .row__title {
		color: var(--signal-text);
	}

	.row__prop {
		color: var(--ink-soft);
		font-size: var(--text-s);
		line-height: 1.5;
		max-width: 52ch;
		text-wrap: pretty;
	}

	.row__facts {
		display: grid;
		gap: var(--s2);
		justify-items: start;
	}

	.row__roles {
		font-size: var(--text-s);
		color: var(--ink-soft);
	}

	.row__thumb {
		width: 9rem;
		justify-self: end;
		opacity: 0.85;
		transition: opacity var(--dur-2) var(--ease-out), transform var(--dur-2) var(--ease-out);
	}

	.row:hover .row__thumb {
		opacity: 1;
		transform: translateY(-3px);
	}

	@media (max-width: 56rem) {
		.row {
			grid-template-columns: 2.25rem minmax(0, 1fr) 6rem;
			grid-template-areas:
				'index main thumb'
				'index facts thumb';
			row-gap: var(--s3);
		}

		.row__index {
			grid-area: index;
		}

		.row__main {
			grid-area: main;
		}

		.row__facts {
			grid-area: facts;
			display: flex;
			flex-wrap: wrap;
			gap: var(--s2) var(--s4);
		}

		.row__thumb {
			grid-area: thumb;
			width: 6rem;
		}

		.row__roles {
			display: none;
		}
	}
</style>
