<script lang="ts">
	/**
	 * A featured project rendered as a module on the routing line.
	 * Composition varies with the media it carries: tall phone shots run as
	 * a staggered duo, wide shots run full, placeholders stay compact.
	 */
	import type { Project } from '$lib/data/projects';
	import { isPending, isPlaceholderMedia } from '$lib/data/projects';
	import { l, t } from '$lib/i18n.svelte';
	import { reveal } from '$lib/motion/reveal';
	import Media from './Media.svelte';
	import IoLine from './IoLine.svelte';

	interface Props {
		project: Project;
		flip?: boolean;
	}

	let { project, flip = false }: Props = $props();

	const duo = $derived(
		project.hero &&
			!isPlaceholderMedia(project.hero) &&
			project.hero.frame === 'phone' &&
			project.gallery.length > 0
	);
</script>

<article class="mod" class:mod--flip={flip}>
	<div class="mod__connector" aria-hidden="true">
		<span class="mod__port rv" use:reveal></span>
		<span class="mod__wire rv" use:reveal></span>
	</div>

	<div class="mod__meta">
		<p class="note rv" use:reveal>
			{t(l('Module', 'Modul'))}
			{project.index} · {t(project.status)}{isPending(project.year) ? '' : ` · ${t(project.year)}`}
		</p>
		<h3 class="rv" use:reveal={{ delay: 60 }} style:view-transition-name="vt-title-{project.slug}">
			<a href="/work/{project.slug}">{t(project.title)}</a>
		</h3>
		<p class="mod__prop rv" use:reveal={{ delay: 120 }}>{t(project.proposition)}</p>
		<div class="rv" use:reveal={{ delay: 180 }}>
			<IoLine input={project.io.input} output={project.io.output} />
		</div>
		<dl class="mod__facts rv" use:reveal={{ delay: 240 }}>
			<div>
				<dt class="note">{t(l('Role', 'Rolle'))}</dt>
				<dd>{project.roles.map(t).join(' · ')}</dd>
			</div>
			<div>
				<dt class="note">Type</dt>
				<dd>{t(project.type)}</dd>
			</div>
		</dl>
		<a class="mod__open rv" use:reveal={{ delay: 300 }} href="/work/{project.slug}">
			{t(l('Open case study', 'Åpne casestudie'))}
			<svg viewBox="0 0 16 10" aria-hidden="true"><path d="M0 5h13M13 5L9.5 1.5M13 5L9.5 8.5" fill="none" stroke="currentColor" stroke-width="1.5" /></svg>
		</a>
	</div>

	<div class="mod__media" class:mod__media--duo={duo}>
		{#if project.hero}
			<div class="mod__shot rv" use:reveal={{ delay: 120 }}>
				<a href="/work/{project.slug}" tabindex="-1" aria-hidden="true">
					<Media media={project.hero} sizes={duo ? '(min-width: 64rem) 22vw, 44vw' : '(min-width: 64rem) 46vw, 92vw'} />
				</a>
			</div>
		{/if}
		{#if duo}
			<div class="mod__shot mod__shot--echo rv" use:reveal={{ delay: 260 }}>
				<Media media={project.gallery[0]} sizes="(min-width: 64rem) 22vw, 44vw" />
			</div>
		{/if}
	</div>
</article>

<style>
	.mod {
		display: grid;
		grid-template-columns: 2.5rem minmax(0, 5fr) minmax(0, 6fr);
		gap: var(--s5) var(--s6);
		padding-block: var(--s7);
		border-top: 1px solid var(--line);
	}

	.mod--flip {
		grid-template-columns: 2.5rem minmax(0, 6fr) minmax(0, 5fr);
	}

	.mod--flip .mod__meta {
		order: 3;
	}

	.mod--flip .mod__media {
		order: 2;
	}

	/* connector: the module's tap into the line */
	.mod__connector {
		display: grid;
		grid-template-rows: auto 1fr;
		justify-items: center;
		gap: var(--s3);
		padding-top: 0.4rem;
	}

	.mod__port {
		width: 11px;
		height: 11px;
		border-radius: 50%;
		border: 2px solid var(--ink);
		background: var(--paper);
		transition: background var(--dur-2) var(--ease-out), border-color var(--dur-2) var(--ease-out);
	}

	.mod__port:global(.is-in) {
		background: var(--signal);
		border-color: var(--signal);
	}

	.mod__wire {
		width: 1px;
		background: var(--line-strong);
		height: 100%;
		transform-origin: top;
		transition: transform var(--dur-4) var(--ease-swift) 150ms;
	}

	:global(html.js) .mod__wire {
		transform: scaleY(0);
	}

	.mod__wire:global(.is-in) {
		transform: none;
	}

	.mod__meta {
		display: grid;
		gap: var(--s4);
		align-content: start;
	}

	h3 {
		font-size: var(--text-xl);
		font-stretch: 94%;
	}

	h3 a {
		text-decoration: none;
	}

	h3 a:hover {
		color: var(--signal-text);
	}

	.mod__prop {
		font-size: var(--text-l);
		line-height: 1.4;
		color: var(--ink-soft);
		text-wrap: pretty;
	}

	.mod__facts {
		margin: 0;
		display: flex;
		flex-wrap: wrap;
		gap: var(--s3) var(--s6);
	}

	.mod__facts dt {
		margin-bottom: var(--s1);
	}

	.mod__facts dd {
		margin: 0;
		font-size: var(--text-s);
	}

	.mod__open {
		display: inline-flex;
		align-items: center;
		gap: var(--s2);
		justify-self: start;
		font-family: var(--font-mono);
		font-size: var(--text-s);
		text-transform: uppercase;
		letter-spacing: 0.1em;
		text-decoration: none;
		color: var(--signal-text);
		border: 1px solid var(--line-strong);
		border-radius: 999px;
		padding: 0.5rem 1rem;
		transition: border-color var(--dur-1) var(--ease-swift), background var(--dur-1) var(--ease-swift);
	}

	.mod__open svg {
		width: 1rem;
		transition: transform var(--dur-2) var(--ease-out);
	}

	.mod__open:hover {
		border-color: var(--signal);
		background: var(--signal-soft);
	}

	.mod__open:hover svg {
		transform: translateX(4px);
	}

	.mod__media {
		min-width: 0;
		align-self: center;
	}

	.mod__media--duo {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: var(--s4);
		align-items: start;
	}

	.mod__shot a {
		display: block;
	}

	.mod__shot {
		transition-property: opacity, transform;
	}

	.mod__shot--echo {
		margin-top: var(--s7);
	}

	@media (max-width: 64rem) {
		.mod,
		.mod--flip {
			grid-template-columns: 1fr;
			gap: var(--s5);
		}

		.mod__connector {
			display: none;
		}

		.mod--flip .mod__meta {
			order: 0;
		}

		.mod__media--duo {
			max-width: 34rem;
		}

		.mod__shot--echo {
			margin-top: var(--s6);
		}
	}
</style>
