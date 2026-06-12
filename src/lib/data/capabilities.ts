/**
 * Capabilities as a system map: six stages an idea passes through,
 * each backed by the projects that prove it. Tools are listed honestly —
 * `core` = professional / sustained working experience,
 * `exploratory` = real hands-on exposure, not claimed expertise.
 */

export interface Capability {
	id: string;
	stage: string;
	name: string;
	blurb: string;
	tools: { name: string; level: 'core' | 'exploratory' }[];
	proof: string[]; // project slugs
}

export const capabilities: Capability[] = [
	{
		id: 'discovery',
		stage: 'A',
		name: 'Product & discovery',
		blurb:
			'Sitting with an unclear problem until it has edges: whose problem it is, what the workflow really looks like, what is worth building first.',
		tools: [
			{ name: 'Problem framing', level: 'core' },
			{ name: 'Workflow research', level: 'core' },
			{ name: 'Scope decisions', level: 'core' }
		],
		proof: ['studcan', 'talent-autopilot']
	},
	{
		id: 'interface',
		stage: 'B',
		name: 'Interface & interaction',
		blurb:
			'UX and UI design from information architecture to the pixel layer — interfaces that communicate state honestly and read fast.',
		tools: [
			{ name: 'UX/UI design', level: 'core' },
			{ name: 'Figma', level: 'core' },
			{ name: 'Prototyping', level: 'core' },
			{ name: 'Photoshop', level: 'core' }
		],
		proof: ['trashtracker', 'printerspace', 'studcan']
	},
	{
		id: 'frontend',
		stage: 'C',
		name: 'Frontend engineering',
		blurb:
			'Building the surface for real users: fast, accessible, maintainable — in whichever framework fits the job.',
		tools: [
			{ name: 'TypeScript', level: 'core' },
			{ name: 'JavaScript', level: 'core' },
			{ name: 'Svelte', level: 'core' },
			{ name: 'React', level: 'core' },
			{ name: 'Next.js', level: 'core' },
			{ name: 'HTML/CSS', level: 'core' },
			{ name: 'Cypress', level: 'core' }
		],
		proof: ['vegvesen-trafikk', 'talent-autopilot', 'local-ai']
	},
	{
		id: 'backend',
		stage: 'D',
		name: 'Backend & data',
		blurb:
			'The part under the waterline: APIs, data models, integrations between systems that were never introduced to each other.',
		tools: [
			{ name: 'Java', level: 'core' },
			{ name: 'Python', level: 'core' },
			{ name: 'MySQL', level: 'core' },
			{ name: 'Prisma', level: 'core' },
			{ name: 'Kotlin', level: 'exploratory' },
			{ name: 'C#', level: 'exploratory' },
			{ name: 'PHP', level: 'exploratory' },
			{ name: 'Go', level: 'exploratory' }
		],
		proof: ['vegvesen-trafikk', 'studcan', 'python-chatroom']
	},
	{
		id: 'delivery',
		stage: 'E',
		name: 'Infrastructure & delivery',
		blurb:
			'Code that ships itself: pipelines, containers, automation — so deployment is an event nobody has to be brave about.',
		tools: [
			{ name: 'GitHub Actions', level: 'core' },
			{ name: 'CI/CD', level: 'core' },
			{ name: 'Docker', level: 'core' },
			{ name: 'Shell scripting', level: 'core' },
			{ name: 'Kubernetes', level: 'exploratory' }
		],
		proof: ['vegvesen-trafikk', 'talent-autopilot']
	},
	{
		id: 'ai',
		stage: 'F',
		name: 'AI & automation',
		blurb:
			'Practical machine intelligence: locally hosted models, LLM pipelines, and automation that removes work instead of adding dashboards.',
		tools: [
			{ name: 'Ollama', level: 'core' },
			{ name: 'Local LLMs', level: 'core' },
			{ name: 'LLM pipeline design', level: 'core' },
			{ name: 'Automation', level: 'core' }
		],
		proof: ['talent-autopilot', 'local-ai']
	}
];
