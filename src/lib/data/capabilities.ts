import { l } from '$lib/i18n.svelte';
import type { Txt } from './projects';

/**
 * Capabilities as a system map: six stages an idea passes through,
 * each backed by the projects that prove it. Tools are listed honestly —
 * `core` = professional / sustained working experience,
 * `exploratory` = real hands-on exposure, not claimed expertise.
 */

export interface Capability {
	id: string;
	stage: string;
	name: Txt;
	blurb: Txt;
	tools: { name: Txt; level: 'core' | 'exploratory' }[];
	proof: string[]; // project slugs
}

export const capabilities: Capability[] = [
	{
		id: 'discovery',
		stage: 'A',
		name: l('Product & discovery', 'Produkt og innsikt'),
		blurb: l(
			'Sitting with an unclear problem until it has edges: whose problem it is, what the workflow really looks like, what is worth building first.',
			'Å sitte med et uklart problem til det får kanter: hvem sitt problem det er, hvordan arbeidsflyten faktisk ser ut, hva som er verdt å bygge først.'
		),
		tools: [
			{ name: l('Problem framing', 'Probleminnramming'), level: 'core' },
			{ name: l('Workflow research', 'Kartlegging av arbeidsflyt'), level: 'core' },
			{ name: l('Scope decisions', 'Avgrensning'), level: 'core' }
		],
		proof: ['studcan', 'talent-autopilot']
	},
	{
		id: 'interface',
		stage: 'B',
		name: l('Interface & interaction', 'Grensesnitt og interaksjon'),
		blurb: l(
			'UX and UI design from information architecture to the pixel layer — interfaces that communicate state honestly and read fast.',
			'UX- og UI-design fra informasjonsarkitektur til pikselnivå — grensesnitt som kommuniserer tilstand ærlig og leses raskt.'
		),
		tools: [
			{ name: l('UX/UI design', 'UX/UI-design'), level: 'core' },
			{ name: 'Figma', level: 'core' },
			{ name: l('Prototyping', 'Prototyping'), level: 'core' },
			{ name: 'Photoshop', level: 'core' }
		],
		proof: ['trashtracker', 'printerspace', 'studcan']
	},
	{
		id: 'frontend',
		stage: 'C',
		name: l('Frontend engineering', 'Frontend-utvikling'),
		blurb: l(
			'Building the surface for real users: fast, accessible, maintainable — in whichever framework fits the job.',
			'Å bygge overflaten for ekte brukere: raskt, tilgjengelig, vedlikeholdbart — i det rammeverket som passer jobben.'
		),
		tools: [
			{ name: 'TypeScript', level: 'core' },
			{ name: 'React', level: 'core' },
			{ name: 'React Native', level: 'core' },
			{ name: 'Next.js', level: 'core' },
			{ name: 'Svelte', level: 'core' },
			{ name: 'HTML/CSS', level: 'core' },
			{ name: 'Cypress', level: 'core' },
			{ name: 'Playwright', level: 'core' }
		],
		proof: ['vegvesen-trafikk', 'talent-autopilot', 'local-ai']
	},
	{
		id: 'backend',
		stage: 'D',
		name: l('Backend & data', 'Backend og data'),
		blurb: l(
			'The part under the waterline: APIs, data models, integrations between systems that were never introduced to each other.',
			'Delen under vannlinjen: API-er, datamodeller, integrasjoner mellom systemer som aldri ble introdusert for hverandre.'
		),
		tools: [
			{ name: 'Kotlin', level: 'core' },
			{ name: 'Spring Boot', level: 'core' },
			{ name: 'Java', level: 'core' },
			{ name: 'Python', level: 'core' },
			{ name: 'MySQL', level: 'core' },
			{ name: 'Prisma', level: 'core' },
			{ name: 'C#', level: 'exploratory' },
			{ name: 'PHP', level: 'exploratory' },
			{ name: 'Go', level: 'exploratory' }
		],
		proof: ['vegvesen-trafikk', 'studcan', 'python-chatroom']
	},
	{
		id: 'delivery',
		stage: 'E',
		name: l('Infrastructure & delivery', 'Infrastruktur og leveranse'),
		blurb: l(
			'Code that ships itself: pipelines, containers, automation — so deployment is an event nobody has to be brave about.',
			'Kode som leverer seg selv: pipelines, containere, automatisering — så deploy er en hendelse ingen trenger å være modig for.'
		),
		tools: [
			{ name: 'GitHub Actions', level: 'core' },
			{ name: 'CI/CD', level: 'core' },
			{ name: 'Docker', level: 'core' },
			{ name: l('Shell scripting', 'Shell-skripting'), level: 'core' },
			{ name: 'Kubernetes', level: 'exploratory' }
		],
		proof: ['vegvesen-trafikk', 'talent-autopilot']
	},
	{
		id: 'ai',
		stage: 'F',
		name: l('AI, data & automation', 'AI, data og automatisering'),
		blurb: l(
			'Practical machine intelligence and the numbers behind a product: locally hosted models, LLM pipelines, and dashboards that turn millions of events into decisions.',
			'Praktisk maskinintelligens og tallene bak et produkt: lokalt hostede modeller, LLM-pipelines og dashbord som gjør millioner av hendelser om til beslutninger.'
		),
		tools: [
			{ name: 'Ollama', level: 'core' },
			{ name: l('Local LLMs', 'Lokale LLM-er'), level: 'core' },
			{ name: l('LLM pipeline design', 'LLM-pipelinedesign'), level: 'core' },
			{ name: 'Grafana', level: 'core' },
			{ name: 'Power BI', level: 'core' }
		],
		proof: ['talent-autopilot', 'local-ai', 'vegvesen-trafikk']
	}
];
