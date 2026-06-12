<script lang="ts">
	import { site } from '$lib/data/site';
	import { reveal } from '$lib/motion/reveal';
	import Seo from '$lib/components/Seo.svelte';

	let copied = $state(false);

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(site.email);
			copied = true;
			setTimeout(() => (copied = false), 2000);
		} catch {
			// clipboard unavailable — the mailto link still works
		}
	}
</script>

<Seo
	title="Contact"
	description="Contact Krystian Mazurkiewicz — full-stack developer and product builder in Drammen, Norway. Open to consulting, collaboration and good unclear ideas."
	path="/contact"
/>

<div class="page">
	<section class="ct">
		<p class="note rv" use:reveal>Contact · open input port</p>
		<h1 class="rv" use:reveal={{ delay: 60 }}>
			Bring the idea before it’s ready.
		</h1>
		<p class="ct__intro rv" use:reveal={{ delay: 120 }}>
			Consulting, collaboration, a role worth discussing, or a product that exists only as a
			frustrated description — all valid inputs. Plain email beats a contact form: it goes
			straight to a human and you keep a copy.
		</p>

		<div class="ct__action rv" use:reveal={{ delay: 180 }}>
			<a class="ct__mail" href="mailto:{site.email}">{site.email}</a>
			<button class="ct__copy" onclick={copyEmail} aria-live="polite">
				{copied ? 'Copied ✓' : 'Copy address'}
			</button>
		</div>

		<dl class="ct__grid">
			<div class="rv" use:reveal>
				<dt class="note">Location</dt>
				<dd>{site.location} — CET, an hour from Oslo</dd>
			</div>
			<div class="rv" use:reveal={{ delay: 60 }}>
				<dt class="note">Availability</dt>
				<dd><span class="todo-note">{site.availability}</span></dd>
			</div>
			<div class="rv" use:reveal={{ delay: 120 }}>
				<dt class="note">GitHub</dt>
				<dd>
					{#if site.links.github}
						<a href={site.links.github}>{site.links.github}</a>
					{:else}
						<span class="todo-note">[Add GitHub profile URL]</span>
					{/if}
				</dd>
			</div>
			<div class="rv" use:reveal={{ delay: 180 }}>
				<dt class="note">LinkedIn</dt>
				<dd>
					{#if site.links.linkedin}
						<a href={site.links.linkedin}>{site.links.linkedin}</a>
					{:else}
						<span class="todo-note">[Add LinkedIn profile URL]</span>
					{/if}
				</dd>
			</div>
		</dl>

		<p class="ct__ps rv" use:reveal>
			Response signal travels fastest when the subject line says what the system should do.
		</p>
	</section>
</div>

<style>
	.ct {
		padding-block: var(--s8);
		display: grid;
		gap: var(--s5);
		max-width: 56rem;
	}

	h1 {
		font-size: var(--text-hero);
		font-stretch: 88%;
		letter-spacing: -0.025em;
	}

	.ct__intro {
		color: var(--ink-soft);
		font-size: var(--text-l);
		line-height: 1.5;
		text-wrap: pretty;
	}

	.ct__action {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--s4);
		padding-block: var(--s4);
	}

	.ct__mail {
		font-size: var(--text-xl);
		font-weight: 660;
		font-stretch: 94%;
		text-decoration: none;
		border-bottom: 3px solid var(--signal);
		padding-bottom: 3px;
		word-break: break-all;
	}

	.ct__mail:hover {
		color: var(--signal-text);
	}

	.ct__copy {
		font-family: var(--font-mono);
		font-size: var(--text-s);
		color: var(--ink-soft);
		border: 1px solid var(--line-strong);
		border-radius: 999px;
		padding: 0.45rem 1rem;
		transition: border-color var(--dur-1) var(--ease-swift), background var(--dur-1) var(--ease-swift);
	}

	.ct__copy:hover {
		border-color: var(--signal);
		background: var(--signal-soft);
	}

	.ct__grid {
		margin: 0;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
		gap: var(--s5);
		border-block: 1px solid var(--line);
		padding-block: var(--s5);
	}

	.ct__grid dt {
		margin-bottom: var(--s2);
	}

	.ct__grid dd {
		margin: 0;
		font-size: var(--text-s);
		line-height: 1.6;
	}

	.ct__grid a {
		color: var(--signal-text);
	}

	.ct__ps {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--ink-faint);
		letter-spacing: 0.04em;
	}
</style>
