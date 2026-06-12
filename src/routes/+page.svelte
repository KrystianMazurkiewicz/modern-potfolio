<script lang="ts">
	import { featured, prototypes, projects, isPending } from '$lib/data/projects';
	import { capabilities } from '$lib/data/capabilities';
	import { site } from '$lib/data/site';
	import { l, t } from '$lib/i18n.svelte';
	import { reveal } from '$lib/motion/reveal';
	import Seo from '$lib/components/Seo.svelte';
	import HeroSchematic from '$lib/components/HeroSchematic.svelte';
	import SectionHead from '$lib/components/SectionHead.svelte';
	import ProjectModule from '$lib/components/ProjectModule.svelte';

	const personJsonLd = {
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: site.name,
		jobTitle: 'Full-Stack Developer',
		email: `mailto:${site.email}`,
		address: { '@type': 'PostalAddress', addressLocality: 'Drammen', addressCountry: 'NO' },
		worksFor: { '@type': 'Organization', name: 'Statens vegvesen' },
		knowsAbout: ['Full-stack development', 'Product design', 'UX/UI', 'AI and automation'],
		url: site.url
	};
</script>

<Seo path="/" jsonLd={personJsonLd} />

<!-- ──────────────────────────────── hero ─────────────────────────────── -->
<section class="hero page">
	<p class="hero__id note">
		Krystian Mazurkiewicz · {t(site.role)} · {t(site.location)}
	</p>
	<h1 class="hero__title" aria-label={t(site.tagline)}>
		{#if t(site.tagline).startsWith('Unclear')}
			<span class="hero__line"><span>Unclear ideas in.</span></span>
			<span class="hero__line hero__line--2"><span>Working systems <em>out.</em></span></span>
		{:else}
			<span class="hero__line"><span>Uklare idéer inn.</span></span>
			<span class="hero__line hero__line--2"><span>Fungerende systemer <em>ut.</em></span></span>
		{/if}
	</h1>

	<HeroSchematic />

	<div class="hero__feet">
		<p class="hero__now">
			{#if t(site.tagline).startsWith('Unclear')}
				I’m Krystian — a full-stack developer in Drammen, Norway. By day I build
				<strong>Vegvesen trafikk</strong>, Norway’s national traffic app, at Statens vegvesen.
				The rest of the time I’m building <strong>Talent AutoPilot</strong>, an AI recruitment
				startup, as co-founder.
			{:else}
				Jeg er Krystian — fullstackutvikler i Drammen. Til daglig bygger jeg
				<strong>Vegvesen trafikk</strong>, Norges nasjonale trafikkapp, hos Statens vegvesen.
				Resten av tiden bygger jeg <strong>Talent AutoPilot</strong>, en AI-rekrutteringsstartup,
				som medgründer.
			{/if}
		</p>
		<p class="note" aria-hidden="true">{t(l('↓ the systems below', '↓ systemene nedenfor'))}</p>
	</div>
</section>

<!-- ──────────────────────────── selected work ────────────────────────── -->
<section class="work page" aria-labelledby="work-title">
	<SectionHead
		note={l('Day job & startup · modules 01–02', 'Jobb og startup · modul 01–02')}
		title={l('Systems currently in motion', 'Systemer i bevegelse')}
		id="work-title"
	/>

	{#each featured as project, i (project.slug)}
		<ProjectModule {project} flip={i % 2 === 1} />
	{/each}
</section>

<!-- ───────────────────────── prototypes & studies ────────────────────── -->
<section class="proto page" aria-labelledby="proto-title">
	<SectionHead
		note={l('Archive · modules 03–07', 'Arkiv · modul 03–07')}
		title={l('Built to learn', 'Bygget for å lære')}
		id="proto-title"
	/>
	<p class="proto__intro rv" use:reveal>
		{t(
			l(
				'Prototypes, studies and experiments. None of these run in production — they were built to prove a workflow, pass a course, or answer a question. Kept here because they show the route, not just the destination.',
				'Prototyper, studier og eksperimenter. Ingen av disse kjører i produksjon — de ble bygget for å bevise en arbeidsflyt, bestå et emne eller besvare et spørsmål. De står her fordi de viser ruta, ikke bare målet.'
			)
		)}
	</p>
	<ol class="proto__list">
		{#each prototypes as p, i (p.slug)}
			<li class="rv" use:reveal={{ delay: i * 60 }}>
				<a href="/work/{p.slug}">
					<span class="note">{p.index} · {t(p.status)}{isPending(p.year) ? '' : ` · ${t(p.year)}`}</span>
					<span class="proto__name">{t(p.title)}</span>
					<span class="proto__prop">{t(p.proposition)}</span>
				</a>
			</li>
		{/each}
	</ol>
	<p class="work__more rv" use:reveal>
		<a href="/work"
			>{t(l('Full work index', 'Full arbeidsindeks'))} — {String(projects.length).padStart(2, '0')}
			{t(l('entries', 'oppføringer'))} <span aria-hidden="true">→</span></a
		>
	</p>
</section>

<!-- ─────────────────────────── capabilities strip ────────────────────── -->
<section class="caps page" aria-labelledby="caps-title">
	<SectionHead
		note={l('Capabilities · stations A–F', 'Kompetanse · stasjon A–F')}
		title={l('One person, the whole route', 'Én person, hele ruta')}
		id="caps-title"
	/>
	<p class="caps__intro rv" use:reveal>
		{t(
			l(
				'Every project above passed through the same six stations — sometimes with a team, sometimes with me running all of them. The full map, with proof, is on the profile.',
				'Hvert prosjekt over har vært gjennom de samme seks stasjonene — noen ganger med et team, noen ganger med meg på alle sammen. Hele kartet, med bevis, ligger på profilen.'
			)
		)}
	</p>
	<ol class="caps__row">
		{#each capabilities as cap, i (cap.id)}
			<li class="rv" use:reveal={{ delay: i * 70 }}>
				<a href="/profile#capabilities">
					<span class="note note--signal">{cap.stage}</span>
					<span class="caps__name">{t(cap.name)}</span>
				</a>
			</li>
		{/each}
	</ol>
</section>

<!-- ─────────────────────────────── contact ───────────────────────────── -->
<section class="cta page" aria-labelledby="cta-title">
	<div class="cta__box rv" use:reveal>
		<p class="note">{t(l('Open input', 'Åpen inngang'))}</p>
		<h2 id="cta-title">
			{#if t(site.tagline).startsWith('Unclear')}
				Have an unclear idea?<br />That’s the accepted format.
			{:else}
				Har du en uklar idé?<br />Det er formatet som godtas her.
			{/if}
		</h2>
		<div class="cta__actions">
			<a class="cta__mail" href="mailto:{site.email}">{site.email}</a>
			<a class="cta__alt" href="/contact">{t(l('Contact details', 'Kontaktinfo'))} →</a>
		</div>
	</div>
</section>

<style>
	/* hero */
	.hero {
		padding-block: var(--s7) var(--s8);
		display: grid;
		gap: var(--s6);
	}

	.hero__id {
		color: var(--ink-soft);
	}

	.hero__title {
		font-size: var(--text-hero);
		font-stretch: 88%;
		font-weight: 700;
		letter-spacing: -0.025em;
		line-height: 0.98;
		max-width: 18ch;
	}

	.hero__line {
		display: block;
		overflow: hidden;
	}

	.hero__line span {
		display: inline-block;
		animation: rise var(--dur-3) var(--ease-out) both;
	}

	.hero__line--2 span {
		animation-delay: 130ms;
	}

	.hero__line em {
		font-style: normal;
		color: var(--signal-text);
	}

	@keyframes rise {
		from {
			transform: translateY(110%);
		}
		to {
			transform: none;
		}
	}

	.hero__feet {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		gap: var(--s5);
		flex-wrap: wrap;
	}

	.hero__now {
		color: var(--ink-soft);
		max-width: 44ch;
		text-wrap: pretty;
	}

	.hero__now strong {
		color: var(--ink);
		font-weight: 640;
	}

	/* work */
	.work {
		padding-block: var(--s7) 0;
	}

	/* the section head already draws a rule; the first module shouldn't add a second */
	.work :global(.mod:first-of-type) {
		border-top: 0;
		padding-top: var(--s4);
	}

	.work__more {
		padding-top: var(--s6);
		border-top: 1px solid var(--line);
	}

	.work__more a {
		font-family: var(--font-mono);
		font-size: var(--text-s);
		letter-spacing: 0.08em;
		text-transform: uppercase;
		text-decoration: none;
		color: var(--ink-soft);
	}

	.work__more a:hover {
		color: var(--signal-text);
	}

	/* prototypes & studies */
	.proto {
		padding-block: var(--s7);
	}

	.proto__intro {
		color: var(--ink-soft);
		margin-bottom: var(--s6);
	}

	.proto__list {
		list-style: none;
		margin: 0 0 var(--s6);
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
		gap: 1px;
		background: var(--line);
		border: 1px solid var(--line);
	}

	.proto__list a {
		display: grid;
		gap: var(--s2);
		align-content: start;
		padding: var(--s4);
		height: 100%;
		background: var(--paper);
		text-decoration: none;
		transition: background var(--dur-1) var(--ease-swift);
	}

	.proto__list a:hover {
		background: var(--paper-raised);
	}

	.proto__name {
		font-weight: 640;
		font-size: var(--text-l);
		font-stretch: 94%;
	}

	.proto__list a:hover .proto__name {
		color: var(--signal-text);
	}

	.proto__prop {
		color: var(--ink-soft);
		font-size: var(--text-s);
		line-height: 1.5;
	}

	/* capabilities strip */
	.caps {
		padding-block: var(--s7);
	}

	.caps__intro {
		color: var(--ink-soft);
		margin-bottom: var(--s6);
	}

	.caps__row {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr));
		gap: 1px;
		background: var(--line);
		border: 1px solid var(--line);
	}

	.caps__row a {
		display: grid;
		gap: var(--s2);
		padding: var(--s4);
		background: var(--paper);
		text-decoration: none;
		height: 100%;
		transition: background var(--dur-1) var(--ease-swift);
	}

	.caps__row a:hover {
		background: var(--paper-raised);
	}

	.caps__name {
		font-weight: 640;
		font-size: var(--text-m);
		font-stretch: 94%;
	}

	/* contact cta */
	.cta {
		padding-block: var(--s7) var(--s8);
	}

	.cta__box {
		border: 1px solid var(--line-strong);
		border-radius: var(--radius-m);
		padding: clamp(var(--s5), 6vw, var(--s7));
		display: grid;
		gap: var(--s5);
		background:
			radial-gradient(circle at 1px 1px, var(--line) 1px, transparent 0) 0 0 / 22px 22px,
			var(--paper-raised);
	}

	.cta__box h2 {
		font-size: var(--text-2xl);
		font-stretch: 90%;
	}

	.cta__actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--s4) var(--s5);
	}

	.cta__mail {
		font-size: var(--text-l);
		font-weight: 640;
		text-decoration: none;
		border-bottom: 2px solid var(--signal);
		padding-bottom: 2px;
	}

	.cta__mail:hover {
		color: var(--signal-text);
	}

	.cta__alt {
		font-family: var(--font-mono);
		font-size: var(--text-s);
		color: var(--ink-soft);
		text-decoration: none;
	}

	.cta__alt:hover {
		color: var(--ink);
		text-decoration: underline;
	}

	@media (prefers-reduced-motion: reduce) {
		.hero__line span {
			animation: none;
		}
	}
</style>
