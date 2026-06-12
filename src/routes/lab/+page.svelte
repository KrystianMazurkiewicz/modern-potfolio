<script lang="ts">
	import { labEntries } from '$lib/data/lab';
	import { reveal } from '$lib/motion/reveal';
	import Seo from '$lib/components/Seo.svelte';
	import PulseGrid from '$lib/components/PulseGrid.svelte';
</script>

<Seo
	title="Lab"
	description="The workbench: experiments, prototypes and unfinished ideas — including the Pulse Grid sequencer and notes on locally hosted AI."
	path="/lab"
/>

<div class="page lab">
	<header class="lab__head">
		<p class="note rv" use:reveal>Workbench · lights off, machines on</p>
		<h1 class="rv" use:reveal={{ delay: 60 }}>The Lab</h1>
		<p class="lab__intro rv" use:reveal={{ delay: 120 }}>
			Everything on the main floor was built to be depended on. This bench is the opposite
			deal: experiments, sketches and half-ideas, kept because making small strange things
			is how the big sensible things stay sharp. Nothing here is a product. Some of it is fun.
		</p>
	</header>

	{#each labEntries as entry, i (entry.id)}
		<article class="lab__entry rv" use:reveal id={entry.id}>
			<header class="lab__entry-head">
				<p class="note">
					Bench {String(i + 1).padStart(2, '0')} · {entry.kind} ·
					<span class:lab__live={entry.status === 'live'} class:lab__planned={entry.status === 'planned'}>
						{entry.status === 'live' ? '● live' : '○ reserved'}
					</span>
				</p>
				<h2>{entry.title}</h2>
				<p class="lab__desc">{entry.description}</p>
			</header>

			{#if entry.id === 'pulse-grid'}
				<PulseGrid />
			{:else if entry.id === 'local-ai-bench'}
				<p class="lab__link"><a href="/work/local-ai">Current state → Local AI case file</a></p>
			{/if}
		</article>
	{/each}

	<footer class="lab__foot rv" use:reveal>
		<p class="note">Exit</p>
		<a href="/">← Back to the main floor</a>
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
