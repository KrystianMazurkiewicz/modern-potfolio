<script lang="ts">
	import { capabilities } from '$lib/data/capabilities';
	import { projects } from '$lib/data/projects';
	import { site } from '$lib/data/site';
	import { l, t } from '$lib/i18n.svelte';
	import { reveal } from '$lib/motion/reveal';
	import Seo from '$lib/components/Seo.svelte';
	import SectionHead from '$lib/components/SectionHead.svelte';
	import Pic from '$lib/components/Pic.svelte';

	function projectTitle(slug: string) {
		const p = projects.find((p) => p.slug === slug);
		return p ? t(p.title) : slug;
	}
</script>

<Seo
	title={l('Profile', 'Profil')}
	description={l(
		'Krystian Mazurkiewicz — full-stack developer at Statens vegvesen and co-founder of Talent AutoPilot, based in Drammen, Norway. Capabilities across product, UX, frontend, backend, delivery and AI.',
		'Krystian Mazurkiewicz — fullstackutvikler hos Statens vegvesen og medgründer av Talent AutoPilot, basert i Drammen. Kompetanse innen produkt, UX, frontend, backend, leveranse og AI.'
	)}
	path="/profile"
/>

<div class="page">
	<!-- ── operator card ── -->
	<section class="pf">
		<div class="pf__text">
			<p class="note rv" use:reveal>{t(l('Profile · the person', 'Profil · personen'))}</p>
			<h1 class="rv" use:reveal={{ delay: 60 }}>
				{t(
					l(
						'The interesting part of software starts before the first line of code.',
						'Den interessante delen av programvare starter før første kodelinje.'
					)
				)}
			</h1>
			<div class="pf__bio">
				<p class="rv" use:reveal={{ delay: 120 }}>
					{t(
						l(
							'I’m a full-stack developer in Drammen, Norway. By day I work at Statens vegvesen on Vegvesen trafikk, the national traffic app — across the whole stack: the React Native app, the Kotlin and Spring Boot backends, and the dashboards that tell us how it is all going.',
							'Jeg er fullstackutvikler i Drammen. Til daglig jobber jeg hos Statens vegvesen med Vegvesen trafikk, den nasjonale trafikkappen — i hele stakken: React Native-appen, Kotlin- og Spring Boot-backendene, og dashbordene som forteller oss hvordan det går.'
						)
					)}
				</p>
				<p class="rv" use:reveal={{ delay: 180 }}>
					{t(
						l(
							'Alongside that I’m co-founder and co-CEO of Talent AutoPilot, an AI recruitment platform built on the conviction that screening software must be able to explain its own decisions.',
							'Ved siden av er jeg medgründer og co-CEO i Talent AutoPilot, en AI-rekrutteringsplattform bygget på overbevisningen om at screeningprogramvare må kunne forklare sine egne beslutninger.'
						)
					)}
				</p>
				<p class="rv" use:reveal={{ delay: 240 }}>
					{t(
						l(
							'I’m most useful when a problem is still foggy — when the workflow lives in someone’s head, the data is scattered, and nobody has decided what the product actually is. Discovery, UX, frontend, backend, integrations, deployment: I’ve shipped through every station, and I’d rather make a system work than make a slide about it.',
							'Jeg er mest nyttig når et problem fortsatt er tåkete — når arbeidsflyten bor i hodet på noen, dataene er spredt, og ingen har bestemt hva produktet egentlig er. Innsikt, UX, frontend, backend, integrasjoner, deploy: jeg har levert gjennom alle stasjonene, og jeg vil heller få et system til å virke enn å lage en slide om det.'
						)
					)}
				</p>
				<p class="rv" use:reveal={{ delay: 300 }}>
					{t(
						l(
							'Before this: a bachelor’s degree in IT from OsloMet, and two years there as a teaching assistant and mentor — lecturing and supporting 500+ students in HTML, CSS, JavaScript and Java. I learn technology by building with it. Right now that means locally hosted language models, and how much product quality hides in unglamorous places: data models, state communication, deployment pipelines.',
							'Før dette: en bachelorgrad i IT fra OsloMet, og to år der som læringsassistent og mentor — med forelesninger og oppfølging av over 500 studenter i HTML, CSS, JavaScript og Java. Jeg lærer teknologi ved å bygge med den. Akkurat nå betyr det lokalt hostede språkmodeller, og hvor mye produktkvalitet som gjemmer seg på uglamorøse steder: datamodeller, tilstandskommunikasjon, deploy-pipelines.'
						)
					)}
				</p>
			</div>
		</div>

		<figure class="pf__portrait rv" use:reveal={{ delay: 150 }}>
			<div class="pf__frame">
				<Pic
					key="me"
					alt={t(
						l(
							'Portrait of Krystian Mazurkiewicz, smiling, wearing glasses and a blue sweater',
							'Portrett av Krystian Mazurkiewicz, smilende, med briller og blå genser'
						)
					)}
					frame="bare"
					sizes="(min-width: 64rem) 24rem, 70vw"
					loading="eager"
				/>
				<span class="pf__mark pf__mark--tl" aria-hidden="true"></span>
				<span class="pf__mark pf__mark--br" aria-hidden="true"></span>
			</div>
			<figcaption class="note">
				{t(l('Fig. 01 — operator, Drammen (NO)', 'Fig. 01 — operatør, Drammen (NO)'))}
			</figcaption>
		</figure>
	</section>

	<!-- ── two desks ── -->
	<section class="desks" aria-labelledby="desks-title">
		<SectionHead
			note={l('Engagements · parallel circuits', 'Engasjementer · parallelle kretser')}
			title={l('Two desks, one discipline', 'To pulter, én disiplin')}
			id="desks-title"
		/>
		<div class="desks__grid">
			<article class="rv" use:reveal>
				<p class="note note--signal">{t(l('Desk 1 · employed', 'Pult 1 · ansatt'))}</p>
				<h3>Statens vegvesen</h3>
				<p>
					{t(
						l(
							'Full-stack developer on Vegvesen trafikk — real-time roads, conditions and incidents for everyone travelling in Norway. I also help build our JavaZone conference projects, shown at Arendalsuka and other IT events.',
							'Fullstackutvikler på Vegvesen trafikk — veier, kjøreforhold og hendelser i sanntid for alle som ferdes i Norge. Jeg er også med på JavaZone-prosjektene våre, vist på Arendalsuka og andre IT-arrangementer.'
						)
					)}
				</p>
				<a href="/work/vegvesen-trafikk">{t(l('Case study', 'Casestudie'))} →</a>
			</article>
			<article class="rv" use:reveal={{ delay: 100 }}>
				<p class="note note--signal">{t(l('Desk 2 · founder', 'Pult 2 · gründer'))}</p>
				<h3>Talent AutoPilot</h3>
				<p>
					{t(
						l(
							'Co-founder and co-CEO. Product direction, architecture and implementation of an explainable-AI screening platform — plus everything founding a company actually involves that no job description mentions.',
							'Medgründer og co-CEO. Produktretning, arkitektur og implementasjon av en forklarbar AI-screeningplattform — pluss alt det å starte et selskap faktisk innebærer som ingen stillingsbeskrivelse nevner.'
						)
					)}
				</p>
				<a href="/work/talent-autopilot">{t(l('Case study', 'Casestudie'))} →</a>
			</article>
		</div>
		<p class="desks__aside rv" use:reveal={{ delay: 160 }}>
			{t(
				l(
					'Between the two there is room for selected consulting and collaboration — see',
					'Mellom de to er det rom for utvalgt konsulentarbeid og samarbeid — se'
				)
			)}
			<a href="/contact">{t(l('contact', 'kontakt'))}</a>.
		</p>
	</section>

	<!-- ── capabilities matrix ── -->
	<section class="capm" aria-labelledby="capabilities">
		<SectionHead
			note={l('Capabilities · stations A–F', 'Kompetanse · stasjon A–F')}
			title={l('What I do', 'Hva jeg gjør')}
			id="capabilities"
		/>
		<p class="capm__intro rv" use:reveal>
			{t(
				l(
					'I think of a project as a route through six stations, from unclear idea to running system. Each station below lists the tools I use there — and links to the projects where I actually did the work, so every claim has a receipt.',
					'Jeg tenker på et prosjekt som en rute gjennom seks stasjoner, fra uklar idé til kjørende system. Hver stasjon under viser verktøyene jeg bruker der — og lenker til prosjektene der jeg faktisk gjorde jobben, så hver påstand har en kvittering.'
				)
			)}
		</p>
		<p class="capm__legend rv" use:reveal>
			<span
				><span class="chip chip--core">{t(l('core', 'kjerne'))}</span>
				{t(l('sustained working experience', 'solid arbeidserfaring'))}</span
			>
			<span
				><span class="chip chip--exp">{t(l('exploratory', 'utforskende'))}</span>
				{t(l('real hands-on exposure, not claimed expertise', 'reell praktisk erfaring, ikke påstått ekspertise'))}</span
			>
		</p>

		<ol class="capm__list">
			{#each capabilities as cap, i (cap.id)}
				<li class="capm__item rv" use:reveal={{ delay: Math.min(i * 60, 180) }}>
					<div class="capm__head">
						<span class="capm__stage note note--signal">{cap.stage}</span>
						<h3>{t(cap.name)}</h3>
					</div>
					<p class="capm__blurb">{t(cap.blurb)}</p>
					<ul class="capm__tools" aria-label={t(l('Tools', 'Verktøy'))}>
						{#each cap.tools as tool (t(tool.name))}
							<li class="chip" class:chip--core={tool.level === 'core'} class:chip--exp={tool.level === 'exploratory'}>
								{t(tool.name)}
							</li>
						{/each}
					</ul>
					<p class="capm__proof note">
						{t(l('Proof:', 'Bevis:'))}
						{#each cap.proof as slug, j (slug)}
							<a href="/work/{slug}">{projectTitle(slug)}</a>{j < cap.proof.length - 1 ? ' · ' : ''}
						{/each}
					</p>
				</li>
			{/each}
		</ol>
	</section>

	<!-- ── contact line ── -->
	<section class="avail rv" use:reveal>
		<p class="note">{t(l('Contact', 'Kontakt'))}</p>
		<p>
			{t(l('The reliable channel either way:', 'Den pålitelige kanalen uansett:'))}
			<a href="mailto:{site.email}">{site.email}</a>
		</p>
	</section>
</div>

<style>
	/* operator card */
	.pf {
		display: grid;
		grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
		gap: var(--s7);
		padding-block: var(--s7);
		align-items: start;
	}

	h1 {
		font-size: var(--text-2xl);
		font-stretch: 90%;
		max-width: 22ch;
		margin-block: var(--s4) var(--s5);
	}

	.pf__bio {
		display: grid;
		gap: var(--s4);
		line-height: 1.65;
	}

	.pf__portrait {
		margin: 0;
		display: grid;
		gap: var(--s3);
		max-width: 24rem;
		justify-self: end;
	}

	.pf__frame {
		position: relative;
		padding: var(--s5);
		background:
			radial-gradient(circle at 1px 1px, var(--line) 1px, transparent 0) 0 0 / 20px 20px,
			var(--paper-raised);
		border: 1px solid var(--line);
		border-radius: var(--radius-s);
	}

	/* registration marks: this is a figure in a technical document, not an avatar */
	.pf__mark {
		position: absolute;
		width: 14px;
		height: 14px;
		border-color: var(--signal);
		border-style: solid;
		border-width: 0;
	}

	.pf__mark--tl {
		top: 6px;
		left: 6px;
		border-top-width: 2px;
		border-left-width: 2px;
	}

	.pf__mark--br {
		bottom: 6px;
		right: 6px;
		border-bottom-width: 2px;
		border-right-width: 2px;
	}

	/* two desks */
	.desks {
		padding-block: var(--s7);
	}

	.desks__grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr));
		gap: 1px;
		background: var(--line);
		border: 1px solid var(--line);
	}

	.desks__grid article {
		background: var(--paper);
		padding: var(--s5);
		display: grid;
		gap: var(--s3);
		align-content: start;
	}

	.desks__grid h3 {
		font-size: var(--text-xl);
		font-stretch: 92%;
	}

	.desks__grid p {
		color: var(--ink-soft);
		line-height: 1.6;
	}

	.desks__grid a {
		font-family: var(--font-mono);
		font-size: var(--text-s);
		color: var(--signal-text);
		text-decoration: none;
	}

	.desks__grid a:hover {
		text-decoration: underline;
	}

	.desks__aside {
		margin-top: var(--s4);
		color: var(--ink-soft);
		font-size: var(--text-s);
	}

	/* capabilities */
	.capm {
		padding-block: var(--s7);
	}

	.capm__intro {
		color: var(--ink-soft);
		margin-bottom: var(--s5);
		max-width: var(--measure);
	}

	.capm__legend {
		display: flex;
		flex-wrap: wrap;
		gap: var(--s3) var(--s6);
		font-size: var(--text-s);
		color: var(--ink-soft);
		margin-bottom: var(--s6);
		max-width: none;
	}

	.capm__legend > span {
		display: inline-flex;
		align-items: center;
		gap: var(--s2);
	}

	.chip {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		letter-spacing: 0.04em;
		padding: 0.2rem 0.55rem;
		border-radius: 999px;
		border: 1px solid var(--line-strong);
	}

	.chip--core {
		background: var(--paper-raised);
		color: var(--ink);
	}

	.chip--exp {
		border-style: dashed;
		color: var(--steel);
	}

	.capm__list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(20rem, 1fr));
		gap: 1px;
		background: var(--line);
		border: 1px solid var(--line);
	}

	.capm__item {
		background: var(--paper);
		padding: var(--s5);
		display: grid;
		gap: var(--s3);
		align-content: start;
	}

	.capm__head {
		display: flex;
		align-items: baseline;
		gap: var(--s3);
	}

	.capm__head h3 {
		font-size: var(--text-l);
		font-stretch: 94%;
	}

	.capm__blurb {
		color: var(--ink-soft);
		font-size: var(--text-s);
		line-height: 1.6;
	}

	.capm__tools {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-wrap: wrap;
		gap: var(--s2);
	}

	.capm__proof {
		text-transform: none;
		letter-spacing: 0.04em;
	}

	.capm__proof a {
		color: var(--signal-text);
		text-decoration: none;
	}

	.capm__proof a:hover {
		text-decoration: underline;
	}

	/* contact line */
	.avail {
		border: 1px solid var(--line-strong);
		border-radius: var(--radius-m);
		padding: var(--s5);
		margin-block: var(--s5) var(--s7);
		display: grid;
		gap: var(--s3);
	}

	.avail a {
		color: var(--signal-text);
	}

	@media (max-width: 64rem) {
		.pf {
			grid-template-columns: 1fr;
			gap: var(--s6);
		}

		.pf__portrait {
			justify-self: start;
		}
	}
</style>
