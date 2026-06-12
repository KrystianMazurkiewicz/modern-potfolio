<script lang="ts">
	/**
	 * Pulse Grid — a 6×12 step sequencer. Toggle cells to route pulses, press
	 * run and the playhead reads the grid back. Entirely local: no samples,
	 * no dependencies, sound synthesized with Web Audio only after the user
	 * switches it on.
	 */
	const ROWS = 6;
	const STEPS = 12;

	// A-minor pentatonic, high to low — pleasant in any combination.
	const FREQS = [880, 783.99, 659.25, 587.33, 523.25, 440];

	const SEED: [number, number][] = [
		[0, 0], [0, 6], [1, 3], [1, 9], [2, 4], [2, 10], [3, 1], [3, 7], [4, 5], [5, 0], [5, 8]
	];

	let grid = $state(makeGrid(SEED));
	let running = $state(false);
	let step = $state(-1);
	let bpm = $state(112);
	let sound = $state(false);

	let timer: ReturnType<typeof setTimeout> | undefined;
	let audio: AudioContext | undefined;

	function makeGrid(seed: [number, number][] = []) {
		const g = Array.from({ length: ROWS }, () => Array.from({ length: STEPS }, () => false));
		for (const [r, c] of seed) g[r][c] = true;
		return g;
	}

	function toggle(r: number, c: number) {
		grid[r][c] = !grid[r][c];
		if (sound && grid[r][c]) blip(r, 0.04);
	}

	function blip(row: number, volume = 0.08) {
		if (!audio) return;
		const t = audio.currentTime;
		const osc = audio.createOscillator();
		const gain = audio.createGain();
		osc.type = 'triangle';
		osc.frequency.value = FREQS[row];
		gain.gain.setValueAtTime(volume, t);
		gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
		osc.connect(gain).connect(audio.destination);
		osc.start(t);
		osc.stop(t + 0.25);
	}

	function tick() {
		step = (step + 1) % STEPS;
		if (sound && audio) {
			for (let r = 0; r < ROWS; r++) if (grid[r][step]) blip(r);
		}
		timer = setTimeout(tick, 30000 / bpm); // eighth notes
	}

	function toggleRun() {
		running = !running;
		if (running) {
			tick();
		} else {
			clearTimeout(timer);
			step = -1;
		}
	}

	async function toggleSound() {
		sound = !sound;
		if (sound) {
			audio ??= new AudioContext();
			if (audio.state === 'suspended') await audio.resume();
		}
	}

	function clear() {
		grid = makeGrid();
	}

	function reseed() {
		grid = makeGrid(SEED);
	}

	$effect(() => () => {
		clearTimeout(timer);
		audio?.close();
	});
</script>

<section class="pg" aria-label="Pulse Grid — interactive step sequencer">
	<div class="pg__controls">
		<button class="pg__btn pg__btn--run" onclick={toggleRun} aria-pressed={running}>
			{running ? '■ Halt' : '▶ Run'}
		</button>
		<button class="pg__btn" onclick={toggleSound} aria-pressed={sound}>
			Sound: {sound ? 'on' : 'off'}
		</button>
		<label class="pg__tempo">
			<span class="note">Rate {bpm}</span>
			<input type="range" min="60" max="180" step="4" bind:value={bpm} aria-label="Tempo in beats per minute" />
		</label>
		<button class="pg__btn pg__btn--quiet" onclick={reseed}>Seed</button>
		<button class="pg__btn pg__btn--quiet" onclick={clear}>Clear</button>
	</div>

	<div class="pg__grid" role="group" aria-label="Sequencer cells: 6 signal tracks by 12 steps">
		{#each grid as row, r (r)}
			{#each row as on, c (c)}
				<button
					class="pg__cell"
					class:pg__cell--on={on}
					class:pg__cell--hit={on && c === step}
					class:pg__cell--head={c === step}
					aria-pressed={on}
					aria-label="Track {r + 1}, step {c + 1}"
					onclick={() => toggle(r, c)}
				></button>
			{/each}
		{/each}
	</div>

	<p class="pg__hint note">
		Cells route pulses · run reads them left to right · sound stays off until you ask
	</p>
</section>

<style>
	.pg {
		display: grid;
		gap: var(--s4);
		border: 1px solid var(--line-strong);
		border-radius: var(--radius-m);
		padding: var(--s5);
		background: var(--paper-raised);
	}

	.pg__controls {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--s3);
	}

	.pg__btn {
		font-family: var(--font-mono);
		font-size: var(--text-s);
		border: 1px solid var(--line-strong);
		border-radius: 999px;
		padding: 0.4rem 1rem;
		transition: border-color var(--dur-1) var(--ease-swift), background var(--dur-1) var(--ease-swift);
	}

	.pg__btn:hover {
		border-color: var(--signal);
	}

	.pg__btn--run {
		background: var(--signal);
		border-color: var(--signal);
		color: var(--paper-recessed);
		min-width: 6.5rem;
	}

	.pg__btn--quiet {
		color: var(--ink-soft);
	}

	.pg__tempo {
		display: inline-flex;
		align-items: center;
		gap: var(--s3);
		margin-inline: var(--s3);
	}

	.pg__tempo input {
		accent-color: var(--signal);
		width: 8rem;
	}

	.pg__grid {
		display: grid;
		grid-template-columns: repeat(12, 1fr);
		gap: 6px;
	}

	.pg__cell {
		aspect-ratio: 1;
		border: 1px solid var(--line);
		border-radius: 3px;
		background: var(--paper);
		transition: background var(--dur-1) var(--ease-swift), border-color var(--dur-1) var(--ease-swift), transform var(--dur-1) var(--ease-swift);
		min-width: 0;
	}

	.pg__cell:hover {
		border-color: var(--line-strong);
	}

	.pg__cell--head {
		background: var(--paper-recessed);
	}

	.pg__cell--on {
		background: var(--signal);
		border-color: var(--signal);
	}

	.pg__cell--hit {
		transform: scale(1.18);
		box-shadow: 0 0 12px var(--signal-soft);
	}

	.pg__hint {
		color: var(--ink-faint);
	}

	@media (prefers-reduced-motion: reduce) {
		.pg__cell--hit {
			transform: none;
		}
	}
</style>
