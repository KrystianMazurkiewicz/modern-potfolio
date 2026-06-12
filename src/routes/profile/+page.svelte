<script lang="ts">
	import { capabilities } from '$lib/data/capabilities';
	import { projects } from '$lib/data/projects';
	import { site } from '$lib/data/site';
	import { reveal } from '$lib/motion/reveal';
	import Seo from '$lib/components/Seo.svelte';
	import SectionHead from '$lib/components/SectionHead.svelte';
	import Pic from '$lib/components/Pic.svelte';

	function projectTitle(slug: string) {
		return projects.find((p) => p.slug === slug)?.title ?? slug;
	}
</script>

<Seo
	title="Profile"
	description="Krystian Mazurkiewicz — full-stack developer at Statens vegvesen and co-founder of Talent AutoPilot, based in Drammen, Norway. Capabilities across product, UX, frontend, backend, delivery and AI."
	path="/profile"
/>

<div class="page">
	<!-- ── operator card ── -->
	<section class="pf">
		<div class="pf__text">
			<p class="note rv" use:reveal>Profile · the operator</p>
			<h1 class="rv" use:reveal={{ delay: 60 }}>
				The interesting part of software starts before the first line of code.
			</h1>
			<div class="pf__bio">
				<p class="rv" use:reveal={{ delay: 120 }}>
					Krystian Mazurkiewicz is a full-stack developer in Drammen, Norway. By day he works
					at <strong>Statens vegvesen</strong>, building the digital services that turn raw
					road data into information people trust on the move. Alongside that he is
					co-founder and co-CEO of <strong>Talent AutoPilot</strong>, an AI recruitment
					platform built on the conviction that screening software must be able to explain
					its own decisions.
				</p>
				<p class="rv" use:reveal={{ delay: 180 }}>
					The common thread is the full route: he is most useful when a problem is still
					foggy — when the workflow lives in someone's head, the data is scattered, and
					nobody has decided what the product actually is. Discovery, UX, frontend, backend,
					integrations, automation, deployment: he has shipped through every station, and
					he would rather make a system work than make a slide about it.
				</p>
				<p class="rv" use:reveal={{ delay: 240 }}>
					New technologies get learned on contact — the stack below was accumulated by
					building, not by collecting certificates. Currently fascinated by locally hosted
					language models, and by how much product quality hides in unglamorous places:
					data models, state communication, deployment pipelines.
				</p>
			</div>
		</div>

		<figure class="pf__portrait rv" use:reveal={{ delay: 150 }}>
			<div class="pf__frame">
				<Pic
					key="me"
					alt="Portrait of Krystian Mazurkiewicz, smiling, wearing glasses and a blue sweater"
					frame="bare"
					sizes="(min-width: 64rem) 24rem, 70vw"
					loading="eager"
				/>
				<span class="pf__mark pf__mark--tl" aria-hidden="true"></span>
				<span class="pf__mark pf__mark--br" aria-hidden="true"></span>
			</div>
			<figcaption class="note">Fig. 01 — operator, Drammen (NO) · b. unit: human</figcaption>
		</figure>
	</section>

	<!-- ── two desks ── -->
	<section class="desks" aria-labelledby="desks-title">
		<SectionHead note="Engagements · parallel circuits" title="Two desks, one discipline" id="desks-title" />
		<div class="desks__grid">
			<article class="rv" use:reveal>
				<p class="note note--signal">Desk 1 · employed</p>
				<h3>Statens vegvesen</h3>
				<p>
					Full-stack developer on nationwide traffic services — real-time roads, conditions
					and incidents for everyone travelling in Norway. Public infrastructure, public
					responsibility, engineering standards measured in years.
				</p>
				<a href="/work/vegvesen-trafikk">Case study →</a>
			</article>
			<article class="rv" use:reveal={{ delay: 100 }}>
				<p class="note note--signal">Desk 2 · founder</p>
				<h3>Talent AutoPilot</h3>
				<p>
					Co-founder and co-CEO. Product direction, architecture and implementation of an
					explainable-AI screening platform — plus everything founding a company actually
					involves that no job description mentions.
				</p>
				<a href="/work/talent-autopilot">Case study →</a>
			</article>
		</div>
		<p class="desks__aside rv" use:reveal={{ delay: 160 }}>
			Between the two there is room for selected consulting and collaboration —
			see <a href="/contact">contact</a>.
		</p>
	</section>

	<!-- ── capabilities matrix ── -->
	<section class="capm" aria-labelledby="capabilities">
		<SectionHead note="Capabilities · system map" title="Six stations, with proof" id="capabilities" />
		<p class="capm__legend rv" use:reveal>
			<span><span class="chip chip--core">core</span> sustained working experience</span>
			<span><span class="chip chip--exp">exploratory</span> real hands-on exposure, not claimed expertise</span>
		</p>

		<ol class="capm__list">
			{#each capabilities as cap, i (cap.id)}
				<li class="capm__item rv" use:reveal={{ delay: Math.min(i * 60, 180) }}>
					<div class="capm__head">
						<span class="capm__stage note note--signal">{cap.stage}</span>
						<h3>{cap.name}</h3>
					</div>
					<p class="capm__blurb">{cap.blurb}</p>
					<ul class="capm__tools" aria-label="Tools">
						{#each cap.tools as tool (tool.name)}
							<li class="chip" class:chip--core={tool.level === 'core'} class:chip--exp={tool.level === 'exploratory'}>
								{tool.name}
							</li>
						{/each}
					</ul>
					<p class="capm__proof note">
						Proof:
						{#each cap.proof as slug, j (slug)}
							<a href="/work/{slug}">{projectTitle(slug)}</a>{j < cap.proof.length - 1 ? ' · ' : ''}
						{/each}
					</p>
				</li>
			{/each}
		</ol>
	</section>

	<!-- ── availability ── -->
	<section class="avail rv" use:reveal>
		<p class="note">Availability</p>
		<p><span class="todo-note">{site.availability}</span></p>
		<p>
			The reliable channel either way:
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

	.pf__bio strong {
		font-weight: 660;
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

	/* availability */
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
