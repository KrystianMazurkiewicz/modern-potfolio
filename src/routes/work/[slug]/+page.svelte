<script lang="ts">
	import { isPending, isPlaceholderMedia } from '$lib/data/projects';
	import { pic } from '$lib/images';
	import { reveal } from '$lib/motion/reveal';
	import Seo from '$lib/components/Seo.svelte';
	import Media from '$lib/components/Media.svelte';
	import IoLine from '$lib/components/IoLine.svelte';

	let { data } = $props();

	const p = $derived(data.project);
	const nb = $derived(data.neighbours);
	const heroIsWide = $derived(
		!p.hero || isPlaceholderMedia(p.hero) || p.hero.frame !== 'phone'
	);

	function isWideShot(item: (typeof p.gallery)[number]) {
		if (isPlaceholderMedia(item)) {
			const [w, h] = item.ratio.split('/').map(Number);
			return w / h >= 1.3;
		}
		return item.frame !== 'phone';
	}
</script>

<Seo title={p.title} description={p.proposition} path="/work/{p.slug}" />

{#snippet paras(items: string[])}
	{#each items as t (t)}
		{#if isPending(t)}
			<p><span class="todo-note">{t}</span></p>
		{:else}
			<p>{t}</p>
		{/if}
	{/each}
{/snippet}

{#snippet section(title: string, items: string[] | undefined, kind: 'text' | 'list' = 'text')}
	{#if items?.length}
		<section class="cs__section rv" use:reveal>
			<h2 class="note note--signal">{title}</h2>
			<div class="cs__body">
				{#if kind === 'list'}
					<ul>
						{#each items as t (t)}
							<li>{#if isPending(t)}<span class="todo-note">{t}</span>{:else}{t}{/if}</li>
						{/each}
					</ul>
				{:else}
					{@render paras(items)}
				{/if}
			</div>
		</section>
	{/if}
{/snippet}

<article class="cs page">
	<header class="cs__head">
		<p class="note rv" use:reveal>
			<a href="/work">Work index</a> / Module {p.index} · {p.status}
		</p>
		<h1 class="rv" use:reveal={{ delay: 60 }} style:view-transition-name="vt-title-{p.slug}">
			{p.title}
		</h1>
		<p class="cs__prop rv" use:reveal={{ delay: 120 }}>{p.proposition}</p>
		<div class="rv" use:reveal={{ delay: 180 }}>
			<IoLine input={p.io.input} output={p.io.output} />
		</div>

		<dl class="cs__meta rv" use:reveal={{ delay: 240 }}>
			<div>
				<dt class="note">Role</dt>
				<dd>{p.roles.join(' · ')}</dd>
			</div>
			<div>
				<dt class="note">Type</dt>
				<dd>{p.type}</dd>
			</div>
			<div>
				<dt class="note">Period</dt>
				<dd>{#if isPending(p.year)}<span class="todo-note">{p.year}</span>{:else}{p.year}{/if}</dd>
			</div>
			<div>
				<dt class="note">Toolset</dt>
				<dd>{p.stack.join(' · ')}</dd>
			</div>
		</dl>
	</header>

	{#if p.hero}
		<div class="cs__hero" class:cs__hero--narrow={!heroIsWide}>
			<Media
				media={p.hero}
				loading="eager"
				fetchpriority="high"
				sizes={heroIsWide ? '(min-width: 80rem) 72rem, 92vw' : '(min-width: 64rem) 24rem, 70vw'}
			/>
		</div>
	{/if}

	<div class="cs__grid">
		{@render section('Overview', p.overview)}
		{@render section('Context', p.context)}
		{@render section('Challenge', p.challenge)}
		{@render section('Responsibilities', p.responsibilities, 'list')}
		{@render section('Approach', p.approach)}
	</div>

	{#if p.gallery.length}
		<section class="cs__gallery" aria-label="Selected interface imagery">
			{#each p.gallery as item (isPlaceholderMedia(item) ? item.placeholder : item.key)}
				<figure class="cs__shot rv" class:cs__shot--wide={isWideShot(item)} use:reveal>
					<Media media={item} sizes="(min-width: 64rem) 30vw, 92vw" />
					{#if item.caption}
						<figcaption>{item.caption}</figcaption>
					{/if}
				</figure>
			{/each}
		</section>
	{/if}

	{#if p.video}
		<section class="cs__video rv" use:reveal aria-label="Video walkthrough">
			<!-- svelte-ignore a11y_media_has_caption -->
			<video
				controls
				preload="none"
				poster={pic(p.video.posterKey).src}
				src={p.video.src}
				width="1680"
				height="1050"
			></video>
			<p class="note">{p.video.caption}</p>
		</section>
	{/if}

	<div class="cs__grid">
		{@render section('Technical notes', p.technical, 'list')}
		{@render section('Outcome', p.outcome)}
		{@render section('Reflections', p.reflections)}

		{#if p.links?.length}
			<section class="cs__section rv" use:reveal>
				<h2 class="note note--signal">Links</h2>
				<div class="cs__body">
					<ul>
						{#each p.links as link (link.href)}
							<li><a href={link.href} rel="external noopener">{link.label}</a></li>
						{/each}
					</ul>
				</div>
			</section>
		{/if}
	</div>

	<nav class="cs__nav" aria-label="Project navigation">
		<a href="/work/{nb.prev.slug}">
			<span class="note">← Previous module</span>
			<span class="cs__nav-title">{nb.prev.title}</span>
		</a>
		<a class="cs__nav-next" href="/work/{nb.next.slug}">
			<span class="note">Next module →</span>
			<span class="cs__nav-title">{nb.next.title}</span>
		</a>
	</nav>
</article>

<style>
	.cs__head {
		padding-block: var(--s7) var(--s6);
		display: grid;
		gap: var(--s4);
	}

	.cs__head .note a {
		color: inherit;
	}

	h1 {
		font-size: clamp(2.25rem, 1.2rem + 5vw, 5rem);
		font-stretch: 89%;
		letter-spacing: -0.02em;
	}

	.cs__prop {
		font-size: var(--text-l);
		color: var(--ink-soft);
		max-width: 56ch;
		text-wrap: pretty;
	}

	.cs__meta {
		margin: var(--s3) 0 0;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr));
		gap: var(--s4) var(--s5);
		border-block: 1px solid var(--line);
		padding-block: var(--s4);
	}

	.cs__meta dt {
		margin-bottom: var(--s1);
	}

	.cs__meta dd {
		margin: 0;
		font-size: var(--text-s);
	}

	.cs__hero {
		margin-bottom: var(--s7);
	}

	.cs__hero--narrow {
		max-width: 24rem;
		margin-inline: auto;
	}

	.cs__grid {
		display: grid;
		gap: var(--s6);
		padding-block: var(--s5);
	}

	.cs__section {
		display: grid;
		grid-template-columns: 12rem minmax(0, var(--measure));
		gap: var(--s3) var(--s6);
		align-items: start;
	}

	.cs__section h2 {
		padding-top: 0.35em;
	}

	.cs__body {
		display: grid;
		gap: var(--s4);
		font-size: var(--text-m);
		line-height: 1.65;
	}

	.cs__body ul {
		margin: 0;
		padding: 0;
		list-style: none;
		display: grid;
		gap: var(--s3);
	}

	.cs__body li {
		padding-left: var(--s5);
		position: relative;
		max-width: var(--measure);
	}

	.cs__body li::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0.62em;
		width: 0.7rem;
		height: 1px;
		background: var(--signal);
	}

	.cs__body a {
		color: var(--signal-text);
	}

	.cs__gallery {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: var(--s5);
		align-items: start;
		padding-block: var(--s6);
	}

	.cs__shot--wide {
		grid-column: 1 / -1;
	}

	.cs__shot figcaption {
		margin-top: var(--s3);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		line-height: 1.6;
		color: var(--ink-soft);
		max-width: 44ch;
	}

	.cs__video {
		padding-block: var(--s5) var(--s6);
		display: grid;
		gap: var(--s3);
	}

	.cs__video video {
		width: 100%;
		border: 1px solid var(--line);
		border-radius: var(--radius-s);
		background: var(--paper-recessed);
	}

	.cs__nav {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: var(--s5);
		border-top: 1px solid var(--line);
		margin-top: var(--s6);
		padding-block: var(--s6) var(--s7);
	}

	.cs__nav a {
		display: grid;
		gap: var(--s2);
		text-decoration: none;
	}

	.cs__nav-next {
		text-align: right;
		justify-items: end;
	}

	.cs__nav-title {
		font-size: var(--text-xl);
		font-weight: 660;
		font-stretch: 92%;
		letter-spacing: -0.015em;
	}

	.cs__nav a:hover .cs__nav-title {
		color: var(--signal-text);
	}

	@media (max-width: 56rem) {
		.cs__section {
			grid-template-columns: 1fr;
		}

		.cs__gallery {
			grid-template-columns: 1fr;
			max-width: 26rem;
		}

		.cs__shot--wide {
			grid-column: auto;
		}
	}
</style>
