<script lang="ts">
	/**
	 * The persistent system indicator — and the understated door to the Lab.
	 * Clicking it opens a tiny diagnostics readout with a route to /lab.
	 * (The Lab is also plainly linked in the nav and footer; this is the
	 * playful entrance, not the only one.)
	 */
	import { page } from '$app/state';

	let open = $state(false);
	let booted = $state('');

	$effect(() => {
		const t = new Date();
		booted = t.toTimeString().slice(0, 5);
		const close = (e: MouseEvent) => {
			if (open && !(e.target as Element).closest('.sys')) open = false;
		};
		document.addEventListener('click', close);
		return () => document.removeEventListener('click', close);
	});

	const inLab = $derived(page.url.pathname.startsWith('/lab'));
</script>

<div class="sys">
	<button
		class="sys__chip"
		aria-expanded={open}
		aria-controls="sys-panel"
		onclick={() => (open = !open)}
	>
		<span class="sys__dot" class:sys__dot--lab={inLab} aria-hidden="true"></span>
		<span class="note">{inLab ? 'sys · bench' : 'sys · ok'}</span>
	</button>

	{#if open}
		<div class="sys__panel" id="sys-panel">
			<dl>
				<div><dt>status</dt><dd>{inLab ? 'workbench mode' : 'all routes nominal'}</dd></div>
				<div><dt>session</dt><dd>since {booted}</dd></div>
				<div><dt>diagnostics</dt><dd>tip — type “lab” anywhere</dd></div>
			</dl>
			{#if inLab}
				<a href="/" onclick={() => (open = false)}>← Back to daylight</a>
			{:else}
				<a href="/lab" onclick={() => (open = false)}>Open the workbench →</a>
			{/if}
		</div>
	{/if}
</div>

<style>
	.sys {
		position: relative;
	}

	.sys__chip {
		display: inline-flex;
		align-items: center;
		gap: var(--s2);
		border: 1px solid var(--line);
		border-radius: 999px;
		padding: 0.3rem 0.7rem;
		background: var(--paper-raised);
		transition: border-color var(--dur-1) var(--ease-swift);
	}

	.sys__chip:hover {
		border-color: var(--line-strong);
	}

	.sys__dot {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--signal);
		animation: sys-pulse 2.4s var(--ease-swift) infinite;
	}

	.sys__dot--lab {
		background: var(--steel);
	}

	@keyframes sys-pulse {
		0%,
		100% {
			box-shadow: 0 0 0 0 var(--signal-soft);
		}
		50% {
			box-shadow: 0 0 0 5px var(--signal-soft);
		}
	}

	.sys__panel {
		position: absolute;
		top: calc(100% + var(--s2));
		right: 0;
		z-index: 50;
		width: 16rem;
		background: var(--paper-raised);
		border: 1px solid var(--line-strong);
		border-radius: var(--radius-s);
		padding: var(--s4);
		box-shadow: 0 12px 32px #1b181322;
		font-family: var(--font-mono);
		font-size: var(--text-xs);
	}

	dl {
		margin: 0 0 var(--s3);
		display: grid;
		gap: var(--s1);
	}

	dl div {
		display: flex;
		justify-content: space-between;
		gap: var(--s3);
	}

	dt {
		color: var(--ink-faint);
		text-transform: uppercase;
		letter-spacing: 0.12em;
	}

	dd {
		margin: 0;
		color: var(--ink-soft);
		text-align: right;
	}

	.sys__panel a {
		color: var(--signal-text);
		text-decoration: none;
	}

	.sys__panel a:hover {
		text-decoration: underline;
	}
</style>
