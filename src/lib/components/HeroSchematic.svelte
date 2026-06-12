<script lang="ts">
	/**
	 * The signature graphic: three frayed input strands (the unclear idea)
	 * are routed through four stations into one solid output. Lines draw in
	 * on load; SMIL pulses then travel the system continuously. Reduced
	 * motion pauses the SVG clock and shows the finished diagram.
	 */
	import { prefersReducedMotion } from '$lib/motion/preferences';
	import { l, t } from '$lib/i18n.svelte';

	let svgEl: SVGSVGElement;

	$effect(() => {
		if (prefersReducedMotion()) svgEl.pauseAnimations();
	});
</script>

<div class="scheme">
	<svg
		bind:this={svgEl}
		viewBox="0 0 960 200"
		role="img"
		aria-label={t(
			l(
				'Diagram: an unclear idea, drawn as three loose strands, is routed through four stations — discover, design, build, ship — and leaves as one working system.',
				'Diagram: en uklar idé, tegnet som tre løse tråder, rutes gjennom fire stasjoner — forstå, design, bygg, lever — og kommer ut som ett fungerende system.'
			)
		)}
	>
		<!-- input strands: dashed = not yet understood -->
		<g class="strands">
			<path class="strand" d="M12 36 C 90 36, 140 78, 196 95" />
			<path class="strand" d="M4 100 C 80 100, 130 100, 196 100" />
			<path class="strand" d="M12 164 C 90 164, 140 122, 196 105" />
		</g>

		<!-- the routed line -->
		<path class="main draw" pathLength="1" d="M204 100 H 892" />

		<!-- stations -->
		<g class="nodes">
			<circle class="node node--first" cx="204" cy="100" r="9" />
			<circle class="node" cx="420" cy="100" r="7" />
			<circle class="node" cx="620" cy="100" r="7" />
			<circle class="node" cx="800" cy="100" r="7" />
			<rect class="out" x="892" y="88" width="24" height="24" />
		</g>

		<!-- station labels (hidden on narrow screens; HTML row takes over) -->
		<g class="labels" aria-hidden="true">
			<text x="204" y="138">{t(l('discover', 'forstå'))}</text>
			<text x="420" y="138">{t(l('design', 'design'))}</text>
			<text x="620" y="138">{t(l('build', 'bygg'))}</text>
			<text x="800" y="138">{t(l('ship', 'lever'))}</text>
		</g>

		<!-- pulses -->
		<g class="pulses" aria-hidden="true">
			<circle r="4">
				<animateMotion dur="3.2s" begin="1.4s" repeatCount="indefinite" path="M12 36 C 90 36, 140 78, 196 95" />
			</circle>
			<circle r="4">
				<animateMotion dur="3.8s" begin="2.3s" repeatCount="indefinite" path="M4 100 C 80 100, 130 100, 196 100" />
			</circle>
			<circle r="4">
				<animateMotion dur="3.5s" begin="0.6s" repeatCount="indefinite" path="M12 164 C 90 164, 140 122, 196 105" />
			</circle>
			<circle r="4.5">
				<animateMotion dur="4.6s" begin="1.6s" repeatCount="indefinite" path="M204 100 H 892" />
			</circle>
		</g>
	</svg>

	<div class="scheme__captions" aria-hidden="true">
		<span class="note">{t(l('In — unclear idea', 'Inn — uklar idé'))}</span>
		<span class="scheme__stages note">{t(l('discover · design · build · ship', 'forstå · design · bygg · lever'))}</span>
		<span class="note note--signal">{t(l('Out — working system', 'Ut — fungerende system'))}</span>
	</div>
</div>

<style>
	.scheme {
		width: 100%;
	}

	svg {
		width: 100%;
		height: auto;
		display: block;
		overflow: visible;
	}

	.strand {
		fill: none;
		stroke: var(--ink-soft);
		stroke-width: 1.5;
		stroke-dasharray: 6 5;
		opacity: 0;
		animation: strand-in var(--dur-3) var(--ease-out) forwards;
	}

	.strand:nth-child(2) {
		animation-delay: 120ms;
	}

	.strand:nth-child(3) {
		animation-delay: 240ms;
	}

	@keyframes strand-in {
		from {
			opacity: 0;
			transform: translateX(-14px);
		}
		to {
			opacity: 1;
			transform: none;
		}
	}

	.main {
		fill: none;
		stroke: var(--ink);
		stroke-width: 2;
	}

	.draw {
		stroke-dasharray: 1;
		stroke-dashoffset: 1;
		animation: draw var(--dur-4) var(--ease-swift) 400ms forwards;
	}

	@keyframes draw {
		to {
			stroke-dashoffset: 0;
		}
	}

	.node {
		fill: var(--paper);
		stroke: var(--ink);
		stroke-width: 2;
		opacity: 0;
		animation: pop var(--dur-2) var(--ease-out) forwards;
	}

	.node--first {
		stroke-dasharray: 4 3;
		animation-delay: 500ms;
	}

	.node:nth-child(2) {
		animation-delay: 750ms;
	}

	.node:nth-child(3) {
		animation-delay: 950ms;
	}

	.node:nth-child(4) {
		animation-delay: 1150ms;
	}

	.out {
		fill: var(--signal);
		opacity: 0;
		animation: pop var(--dur-2) var(--ease-out) 1350ms forwards;
	}

	@keyframes pop {
		from {
			opacity: 0;
		}
		to {
			opacity: 1;
		}
	}

	.labels text {
		font-family: var(--font-mono);
		font-size: 13px;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		text-anchor: middle;
		fill: var(--ink-faint);
		opacity: 0;
		animation: pop var(--dur-3) var(--ease-out) 1.1s forwards;
	}

	.pulses circle {
		fill: var(--signal);
	}

	.scheme__captions {
		display: flex;
		justify-content: space-between;
		gap: var(--s4);
		margin-top: var(--s3);
	}

	.scheme__stages {
		display: none;
	}

	@media (max-width: 48rem) {
		.labels {
			display: none;
		}

		.scheme__stages {
			display: inline;
		}
	}

	@media (max-width: 34rem) {
		.scheme__stages {
			display: none;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.strand,
		.node,
		.out,
		.labels text {
			animation: none;
			opacity: 1;
		}

		.draw {
			animation: none;
			stroke-dashoffset: 0;
		}

		.pulses {
			display: none;
		}
	}
</style>
