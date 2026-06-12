<script lang="ts">
	import { featured, projects } from '$lib/data/projects';
	import { capabilities } from '$lib/data/capabilities';
	import { site } from '$lib/data/site';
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
		Krystian Mazurkiewicz · Full-stack developer &amp; product builder · Drammen, Norway
	</p>
	<h1 class="hero__title" aria-label="Unclear ideas in. Working systems out.">
		<span class="hero__line"><span>Unclear ideas in.</span></span>
		<span class="hero__line hero__line--2"><span>Working systems <em>out.</em></span></span>
	</h1>

	<HeroSchematic />

	<div class="hero__feet">
		<p class="hero__now">
			Currently: building real-time traffic services at <strong>Statens vegvesen</strong> and
			co-running <strong>Talent AutoPilot</strong>, an explainable-AI recruitment startup.
		</p>
		<p class="note" aria-hidden="true">↓ four systems below</p>
	</div>
</section>

<!-- ──────────────────────────── selected work ────────────────────────── -->
<section class="work page" aria-labelledby="work-title">
	<SectionHead note="Selected work · modules 01–04" title="Systems currently in motion" id="work-title" />

	{#each featured as project, i (project.slug)}
		<ProjectModule {project} flip={i % 2 === 1} />
	{/each}

	<p class="work__more rv" use:reveal>
		<a href="/work">Full work index — {String(projects.length).padStart(2, '0')} entries <span aria-hidden="true">→</span></a>
	</p>
</section>

<!-- ─────────────────────────── capabilities strip ────────────────────── -->
<section class="caps page" aria-labelledby="caps-title">
	<SectionHead note="Capabilities · stations A–F" title="One person, the whole route" id="caps-title" />
	<p class="caps__intro rv" use:reveal>
		Every project above passed through the same six stations — sometimes with a team,
		sometimes with Krystian operating all of them. The full map, with proof, is on the profile.
	</p>
	<ol class="caps__row">
		{#each capabilities as cap, i (cap.id)}
			<li class="rv" use:reveal={{ delay: i * 70 }}>
				<a href="/profile#capabilities">
					<span class="note note--signal">{cap.stage}</span>
					<span class="caps__name">{cap.name}</span>
				</a>
			</li>
		{/each}
	</ol>
</section>

<!-- ─────────────────────────────── contact ───────────────────────────── -->
<section class="cta page" aria-labelledby="cta-title">
	<div class="cta__box rv" use:reveal>
		<p class="note">Open input</p>
		<h2 id="cta-title">Have an unclear idea?<br />That’s the accepted format.</h2>
		<div class="cta__actions">
			<a class="cta__mail" href="mailto:{site.email}">{site.email}</a>
			<a class="cta__alt" href="/contact">Contact details →</a>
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
		padding-block: var(--s7);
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
