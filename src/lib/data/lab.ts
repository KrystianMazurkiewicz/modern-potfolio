import { l } from '$lib/i18n.svelte';
import type { Txt } from './projects';

/**
 * Workbench (Lab) entries. `live` entries render their component on /lab;
 * `planned` entries are honest about not existing yet.
 */
export interface LabEntry {
	id: string;
	title: Txt;
	status: 'live' | 'planned';
	kind: Txt;
	description: Txt;
}

export const labEntries: LabEntry[] = [
	{
		id: 'pulse-grid',
		title: 'Pulse Grid',
		status: 'live',
		kind: l('Interactive sequencer', 'Interaktiv sequencer'),
		description: l(
			'A 12-step signal sequencer. Route pulses through the grid, then let the playhead read them back — silently, or with sound once you switch it on. Built with Web Audio and zero dependencies.',
			'En 12-stegs signalsequencer. Legg pulser i rutenettet og la spillehodet lese dem tilbake — stille, eller med lyd når du skrur den på. Bygget med Web Audio og null avhengigheter.'
		)
	},
	{
		id: 'tetris',
		title: 'Tetris',
		status: 'planned',
		kind: l('Playable game', 'Spillbart spill'),
		description: l(
			'A proper, fully playable Tetris — keyboard and touch, scoring, pause. Reserved bench space; not started, and it will not ship half-built.',
			'Et ordentlig, fullt spillbart Tetris — tastatur og touch, poeng, pause. Reservert benkeplass; ikke påbegynt, og det slippes ikke halvbygd.'
		)
	},
	{
		id: 'local-ai-bench',
		title: l('Local model bench', 'Lokal modellbenk'),
		status: 'planned',
		kind: l('AI experiment', 'AI-eksperiment'),
		description: l(
			'Notes and timings from running Gemma and friends through Ollama on consumer hardware. The current state of this experiment lives in the work index as “Local AI”.',
			'Notater og målinger fra å kjøre Gemma og venner gjennom Ollama på vanlig maskinvare. Eksperimentets nåværende tilstand ligger i arbeidsindeksen som «Lokal AI».'
		)
	}
];
