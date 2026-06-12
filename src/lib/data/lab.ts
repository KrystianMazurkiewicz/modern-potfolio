/**
 * Workbench (Lab) entries. `live` entries render their component on /lab;
 * `planned` entries are honest about not existing yet.
 */
export interface LabEntry {
	id: string;
	title: string;
	status: 'live' | 'planned';
	kind: string;
	description: string;
}

export const labEntries: LabEntry[] = [
	{
		id: 'pulse-grid',
		title: 'Pulse Grid',
		status: 'live',
		kind: 'Interactive sequencer',
		description:
			'A 12-step signal sequencer. Route pulses through the grid, then let the playhead read them back — silently, or with sound once you switch it on. Built with Web Audio and zero dependencies.'
	},
	{
		id: 'tetris',
		title: 'Tetris',
		status: 'planned',
		kind: 'Playable game',
		description:
			'A proper, fully playable Tetris — keyboard and touch, scoring, pause. Reserved bench space; not started, and it will not ship half-built.'
	},
	{
		id: 'local-ai-bench',
		title: 'Local model bench',
		status: 'planned',
		kind: 'AI experiment',
		description:
			'Notes and timings from running Gemma and friends through Ollama on consumer hardware. The current state of this experiment lives in the work index as “Local AI”.'
	}
];
