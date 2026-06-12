<script lang="ts">
	/**
	 * Intentional stand-in for a missing asset: a schematic frame that states
	 * what belongs here. Swap it by giving the project a real CaseImage.
	 */
	interface Props {
		label: string;
		ratio?: string;
	}

	let { label, ratio = '16 / 10' }: Props = $props();
</script>

<figure class="ph" style:aspect-ratio={ratio}>
	<svg class="ph__grid" aria-hidden="true">
		<defs>
			<pattern id="ph-dots" width="24" height="24" patternUnits="userSpaceOnUse">
				<circle cx="1.5" cy="1.5" r="1" fill="currentColor" />
			</pattern>
		</defs>
		<rect width="100%" height="100%" fill="url(#ph-dots)" />
		<line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" stroke-width="1" />
		<line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" stroke-width="1" />
	</svg>
	<figcaption>
		<span class="note note--signal">Asset pending</span>
		<p>{label}</p>
	</figcaption>
</figure>

<style>
	.ph {
		margin: 0;
		position: relative;
		border: 1px dashed var(--line-strong);
		border-radius: var(--radius-s);
		background: var(--paper-raised);
		overflow: hidden;
		display: grid;
		place-items: center;
	}

	.ph__grid {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		color: var(--line);
	}

	figcaption {
		position: relative;
		display: grid;
		gap: var(--s2);
		justify-items: center;
		text-align: center;
		padding: var(--s5);
		max-width: 34ch;
		background: var(--paper-raised);
		border: 1px solid var(--line);
		border-radius: var(--radius-s);
		margin: var(--s4);
	}

	figcaption p {
		font-family: var(--font-mono);
		font-size: var(--text-s);
		line-height: 1.5;
		color: var(--ink-soft);
	}
</style>
