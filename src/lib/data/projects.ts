/**
 * All portfolio content is data, not markup. Add a project here and it
 * appears in the work index, gets its own case-study route, and joins
 * prev/next navigation automatically.
 *
 * Copy convention: any string that starts with "[Add" is an editorial
 * placeholder. It renders in the deliberate "pending note" style and is
 * listed in the README content checklist. Never replace these with
 * invented facts.
 */

export interface CaseImage {
	/** Key into image-manifest.json (path under assets-src, no extension). */
	key: string;
	alt: string;
	frame?: 'phone' | 'browser' | 'plain';
	caption?: string;
}

export interface CasePlaceholderImage {
	/** Rendered as an intentional schematic frame, easy to swap for a real asset. */
	placeholder: string;
	ratio: string; // CSS aspect-ratio value, e.g. '16 / 10'
	caption?: string;
}

export type CaseMedia = CaseImage | CasePlaceholderImage;

export interface Project {
	slug: string;
	index: string;
	title: string;
	/** One-line proposition shown on modules and case headers. */
	proposition: string;
	/** The systems-in-motion summary: what goes in, what comes out. */
	io: { input: string; output: string };
	year: string;
	status: string;
	type: string;
	roles: string[];
	stack: string[];
	featured?: boolean;
	hero?: CaseMedia;
	gallery: CaseMedia[];
	video?: { src: string; posterKey: string; caption: string };
	overview: string[];
	context?: string[];
	challenge?: string[];
	responsibilities?: string[];
	approach?: string[];
	technical?: string[];
	outcome?: string[];
	reflections?: string[];
	links?: { label: string; href: string }[];
}

export const projects: Project[] = [
	{
		slug: 'vegvesen-trafikk',
		index: '01',
		title: 'Vegvesen trafikk',
		proposition:
			'Real-time traffic, road conditions and incidents for the whole Norwegian road network — readable at a glance, trusted at scale.',
		io: {
			input: 'live data from roads across Norway',
			output: 'one clear picture for every traveller'
		},
		year: 'Current',
		status: 'In production',
		type: 'Nationwide public service · Statens vegvesen',
		roles: ['Full-Stack Developer'],
		stack: ['TypeScript', 'React', 'Kotlin', 'CI/CD'],
		featured: true,
		hero: {
			key: 'vegvesen-trafikk/vegvesen-hero-screen',
			alt: 'Vegvesen trafikk app showing a map of Norway with live incident markers and shortcuts for route planning and alerts',
			frame: 'phone'
		},
		gallery: [
			{
				key: 'vegvesen-trafikk/vegvesen-road-status-mobile',
				alt: 'Lock-screen notifications warning about closed mountain passes and column driving',
				frame: 'phone',
				caption: 'Push alerts for closures and column driving — information that reaches people before they reach the mountain.'
			},
			{
				key: 'vegvesen-trafikk/vegvesen-live-incidents-mobile',
				alt: 'Route planning screen with vehicle type selection, including heavy and modular vehicle categories',
				frame: 'phone',
				caption: 'Route planning that understands vehicle types — a legal route for a modular road train is not the same as a route for a car.'
			},
			{
				key: 'vegvesen-trafikk/vegvesen-weather-forecast-mobile',
				alt: 'Status page for the Hardangervidda mountain pass with a live timeline of closures and column driving updates',
				frame: 'phone',
				caption: 'Mountain pass status as a live timeline: open, column driving, closed — with history, so the situation has context.'
			}
		],
		overview: [
			'Statens vegvesen — the Norwegian Public Roads Administration — runs the digital services road users rely on to answer one question: what is happening on my route, right now?',
			'The traffic services cover live incidents, road conditions, weather, roadworks, closures, column driving and detours for the entire national road network. People check them before crossing a mountain pass in February; haulage companies plan legal routes for vehicles that cannot take every road.',
			'Krystian works on these services as a full-stack developer — on the product surface people see, and the code behind it.'
		],
		context: [
			'Norway’s geography makes road information unusually consequential. Mountain passes close on short notice, weather changes a route’s safety within hours, and a detour in a fjord landscape can mean a multi-hour difference.',
			'The audience is everyone: commuters, tourists, professional drivers, transport operators. The same data has to be readable on a phone at a rest stop and precise enough for professionals to act on.'
		],
		challenge: [
			'Real-time information is only useful if people can absorb it quickly. The hard part is not collecting data — it is deciding what a person in a specific situation needs to see first, and how much certainty to communicate when the situation is changing.',
			'A nationwide public service also carries obligations a startup does not: accessibility for all users, Norwegian and minority language considerations, and reliability expectations measured in years, not sprint demos.'
		],
		responsibilities: [
			'Full-stack development on user-facing traffic services',
			'Implementing UI for presenting live traffic situations clearly',
			'Working with real-time data feeds and the services behind them',
			'Collaborating in a cross-disciplinary product team'
		],
		technical: [
			'Public-sector engineering practice: code review culture, CI/CD pipelines, accessibility requirements as hard requirements rather than nice-to-haves.',
			'The interesting engineering problem is translation: from raw operational road data to a statement a driver trusts — “open”, “column driving”, “closed, detour via …” — without overclaiming precision.'
		],
		outcome: [
			'The service is live and in nationwide use.',
			'[Add approved usage figures or public metrics, if Statens vegvesen can share them]',
			'[Add 1–2 specific (non-confidential) features Krystian contributed to, once cleared]'
		],
		reflections: [
			'Working on infrastructure software resets your sense of what “done” means. A feature is not done when it demos well — it is done when it behaves correctly for a truck driver on Hardangervidda at 02:00 in a snowstorm.',
			'Internal architecture, metrics and unreleased work are deliberately not described here.'
		],
		links: [
			{
				label: 'Statens vegvesen — traffic information',
				href: 'https://www.vegvesen.no/trafikkinformasjon/'
			}
		]
	},
	{
		slug: 'talent-autopilot',
		index: '02',
		title: 'Talent AutoPilot',
		proposition:
			'An AI screening platform built on a simple position: if software helps decide who gets a job interview, it must be able to explain itself.',
		io: {
			input: 'hundreds of unread applications',
			output: 'an explainable, masked shortlist'
		},
		year: 'Current',
		status: 'In development',
		type: 'Startup · co-founded company',
		roles: ['Co-Founder', 'Co-CEO', 'Product Builder'],
		stack: ['TypeScript', 'Next.js', 'Python', 'LLM pipelines'],
		featured: true,
		hero: {
			placeholder:
				'Product UI — candidate evaluation view with masked identity and per-criterion reasoning. Replace with a real screenshot once the interface is ready to show.',
			ratio: '16 / 10'
		},
		gallery: [
			{
				placeholder:
					'Screening pipeline view — applications moving through structured evaluation stages. Replace with product screenshot.',
				ratio: '16 / 10',
				caption: 'Planned: the recruiter’s pipeline view.'
			},
			{
				placeholder:
					'Explainability detail — why a candidate scored as they did, criterion by criterion. Replace with product screenshot.',
				ratio: '4 / 5',
				caption: 'Planned: per-criterion reasoning, written for humans.'
			}
		],
		overview: [
			'Talent AutoPilot is an AI-powered recruitment platform Krystian co-founded and co-leads. It explores how candidate screening can become faster and more consistent without becoming a black box.',
			'Recruiters routinely face far more applications than they can read carefully. The usual fixes — keyword filters, gut feel under time pressure — are fast but arbitrary. The bet behind Talent AutoPilot is that structured, explainable AI evaluation can be both faster and fairer than a tired human skimming PDFs.'
		],
		context: [
			'Two ideas anchor the product direction. Masked candidate identities: evaluation happens before names, photos and other bias-prone signals are revealed. Explainable scoring: every assessment must be traceable to evidence in the application — no oracle verdicts.',
			'AI in hiring is a domain where careless engineering causes real harm, which is exactly why it rewards careful product thinking. Treating fairness as an engineering constraint, not a marketing line, is the founding position.'
		],
		challenge: [
			'The product question: can a recruiter trust — and defend to a candidate — a decision a model helped make? Everything follows from that: the masking model, the structure of evaluations, how confidence and uncertainty are surfaced in the interface.',
			'The founder question: building the product is half the work. Validating the market, talking to recruiters, and deciding what not to build is the other half — and it does not compile.'
		],
		responsibilities: [
			'Product direction and scope, shared as co-CEO',
			'Architecture and full-stack implementation of the platform',
			'Design of the structured evaluation and masking flows',
			'AI pipeline experimentation and prompt/evaluation design'
		],
		technical: [
			'Structured evaluation over free-form generation: the model fills a defined rubric with evidence references, rather than writing an open-ended opinion about a person.',
			'Identity masking happens before evaluation in the pipeline, so downstream components never see bias-prone fields.'
		],
		outcome: [
			'In active development.',
			'[Add current stage — pilot users, design partners, or launch status]',
			'[Add company URL and product screenshots when public]'
		],
		reflections: [
			'No customer, funding or accuracy claims appear here because none are ready to be claimed. What can be claimed: the platform exists, it is being built deliberately, and its founding constraint is that explainability is a feature, not an afterthought.'
		]
	},
	{
		slug: 'studcan',
		index: '03',
		title: 'StudCan',
		proposition:
			'A working demonstration that turned a paper-and-email internship course at OsloMet into one coherent system — designed and built solo, end to end.',
		io: {
			input: 'a workflow living in inboxes and attachments',
			output: 'one system the whole course can run on'
		},
		year: '[Add year]',
		status: 'High-fidelity demo',
		type: 'Workflow platform · built for OsloMet course staff',
		roles: ['Product Designer', 'Full-Stack Developer'],
		stack: ['JavaScript', 'Node.js', 'MySQL', 'HTML/CSS'],
		featured: true,
		hero: {
			key: 'studcan/studcan-hero-desktop',
			alt: 'StudCan internship listing page showing available internships with technology filters and application counts',
			frame: 'browser'
		},
		gallery: [
			{
				key: 'studcan/studcan-dashboard-mobile',
				alt: 'StudCan members view on mobile, listing students, organizations and admins with role filters',
				frame: 'phone',
				caption: 'Every actor in the course — students, organizations, admins — in one model with role-based views.'
			},
			{
				key: 'studcan/studcan-intake-form-mobile',
				alt: 'StudCan internship browser on mobile with technology area filters',
				frame: 'phone',
				caption: 'Internship intake with structured technology tags, so proposals become comparable instead of free-text.'
			},
			{
				key: 'studcan/studcan-contract-signing-mobile',
				alt: 'StudCan student view showing application status across internships, with an Applied stamp overlay',
				frame: 'phone',
				caption: 'Application state made visible: applied, invited, accepted — no more asking by email.'
			}
		],
		overview: [
			'The “Practical IT Project” course at OsloMet places students in internships. Behind it sat a workflow of emailed contracts, scattered coursework, and internship proposals evaluated by reading attachments — functional, but heavy for the professors running it.',
			'StudCan is a high-fidelity, working demonstration of what that workflow looks like as one product: internship intake and evaluation, contract signing, centralized coursework, and progress snapshots for instructors. Krystian designed and built all of it independently — research, product model, interface, backend, demo data.'
		],
		challenge: [
			'The hard part was not the code — it was understanding a workflow that existed mostly in people’s heads and inboxes, then translating it into a data model that fits how the course actually runs: students, organizations, proposals, applications, contracts, deliverables, status.',
			'A demo for skeptical domain experts also has a specific bar to clear: it has to feel real enough that professors evaluate the workflow, not the prototype.'
		],
		responsibilities: [
			'Workflow research and product definition',
			'Information architecture and UX/UI design',
			'Full-stack implementation: database, backend, frontend',
			'Demo content and the walkthrough used to present it'
		],
		technical: [
			'Role-based system from day one — student, organization and admin see different capabilities over the same data.',
			'Internship proposals carry structured technology tags, making filtering and evaluation systematic instead of attachment archaeology.'
		],
		outcome: [
			'A complete, working demonstration presented to the professors responsible for the course.',
			'Deliberately undeployed: built to prove the workflow, not to run unattended in production.',
			'[Add the professors’ response / what happened after the presentation]'
		],
		reflections: [
			'StudCan is the clearest single example of the full loop: ambiguous situation in, working system out, one person responsible for every layer in between.'
		]
	},
	{
		slug: 'trashtracker',
		index: '04',
		title: 'TrashTracker',
		proposition:
			'An interface concept against household food waste: make consumption visible enough that buying less becomes the easy decision.',
		io: {
			input: 'what a household buys and throws away',
			output: 'numbers that change the next shopping trip'
		},
		year: '[Add year]',
		status: 'Design concept · UN SDG 12',
		type: 'Sustainability concept · team project',
		roles: ['UX/UI Designer', 'Front-End Developer'],
		stack: ['HTML/CSS', 'JavaScript', 'Figma'],
		featured: true,
		hero: {
			key: 'trashtracker/trashtracker-shopping-list-mobile',
			alt: 'TrashTracker app screens on three phones, showing the dashboard with a waste gauge and sign-up flow',
			frame: 'plain'
		},
		gallery: [
			{
				key: 'trashtracker/trashtracker-hero-desktop',
				alt: 'TrashTracker marketing site with the WASTR wordmark and tagline “track your waste”',
				frame: 'browser',
				caption: 'The concept site: dark, typographic, deliberately unlike the usual leafy-green sustainability template.'
			},
			{
				key: 'trashtracker/trashtracker-dashboard-mobile',
				alt: 'TrashTracker site footer with navigation, sources and contact information',
				frame: 'phone',
				caption: 'Sources cited in the footer — the concept argues from data, so the data is referenced.'
			},
			{
				key: 'trashtracker/trashtracker-expiry-reminders-mobile',
				alt: 'TrashTracker mobile menu with high-contrast navigation',
				frame: 'phone',
				caption: 'Mobile navigation: large targets, high contrast, no decoration doing the content’s job.'
			}
		],
		overview: [
			'TrashTracker (working title WASTR) is a concept aimed at UN Sustainable Development Goal 12 — responsible consumption. The premise: households waste food not out of indifference but out of invisibility. Nobody weighs what they throw away.',
			'The concept gives a household a feedback loop: track what is bought and what is wasted, see it as plain numbers, and let the next shopping decision be informed by the last week’s waste.'
		],
		challenge: [
			'Behavioral products fail in two predictable ways: guilt (people stop opening the app) and noise (people stop reading the charts). The design challenge was an interface that informs without moralizing — closer to a utility meter than a lifestyle app.'
		],
		responsibilities: [
			'UX research framing and interface design',
			'Visual identity for the concept',
			'Front-end implementation of the concept site and app screens'
		],
		technical: [
			'The dashboard centers one number — waste this week — with everything else one level down. A gauge, a trend, a shopping list informed by what was wasted.',
			'Deliberately avoided generic sustainability imagery; the only photo of waste is the real, unglamorous one on the landing page.'
		],
		outcome: [
			'A complete design concept with an implemented front end.',
			'[Add course/team context and what the concept was evaluated against]'
		],
		reflections: [
			'The lesson that stuck: when a product wants to change behavior, restraint in the interface is a feature. The data has to feel like the household’s own information, not an app’s opinion of them.'
		]
	},
	{
		slug: 'printerspace',
		index: '05',
		title: 'Printerspace',
		proposition:
			'A front end for a university makerspace: send a print, see your machine’s state, and stop walking across campus to check on a spool of PLA.',
		io: {
			input: 'a 3D model and a question — “is my print done?”',
			output: 'machine state you can read from anywhere'
		},
		year: '[Add year]',
		status: 'Prototype',
		type: 'Operations tool · makerspace environment',
		roles: ['UX/UI Designer', 'Front-End Developer'],
		stack: ['JavaScript', 'HTML/CSS'],
		hero: {
			key: 'printerspace/printerspace-4',
			alt: 'Printerspace login screen with the OsloMet makerspace visible behind a yellow overlay',
			frame: 'browser'
		},
		gallery: [
			{
				key: 'printerspace/printerspace-3',
				alt: 'Printerspace mobile home screen with actions: start printing, my prints, FAQ, contact',
				frame: 'phone',
				caption: 'Four verbs on the home screen. Operations tools earn trust by being boring in the right places.'
			},
			{
				key: 'printerspace/printerspace-1',
				alt: 'Accounts screen listing admins and student users with an option to create a new admin',
				frame: 'phone',
				caption: 'Admin and student roles — the makerspace staff manage machines, students manage prints.'
			},
			{
				key: 'printerspace/printerspace-2',
				alt: 'Editable FAQ screen where staff can add and edit questions about printing and materials',
				frame: 'phone',
				caption: 'A staff-editable FAQ, because half of machine “monitoring” is answering the same eight questions.'
			}
		],
		video: {
			src: '/videos/printerspace-walkthrough.mp4',
			posterKey: 'printerspace/printerspace-walkthrough-poster',
			caption: '36-second walkthrough of the staff flow: registering printers by IP and API key, locking machines, and reading print history.'
		},
		overview: [
			'OsloMet’s makerspace runs a fleet of 3D printers used by students. Physical machines plus shared access produces a predictable workflow problem: queues, abandoned prints, and a steady stream of “is it done yet?”.',
			'Printerspace is a prototype platform for that environment: students start and track prints remotely, staff manage accounts and answer recurring questions once, and machine state becomes something you check on a phone instead of in person.'
		],
		challenge: [
			'Hardware-adjacent interfaces have a special obligation: the screen claims something about a physical machine, and the machine does not care what the screen says. Communicating state honestly — printing, queued, failed, unknown — matters more than visual flourish.'
		],
		responsibilities: [
			'UX/UI design for student and staff flows',
			'Front-end implementation',
			'Interface model for machine and print states'
		],
		technical: [
			'Separate mental models for the two audiences: students think in prints (“my prints”), staff think in machines and people (accounts, FAQ, status).',
			'Printers are registered by IP address and API key, and the interface reports machine status as “unknown” when it genuinely is — no invented certainty about physical hardware.'
		],
		outcome: [
			'A working prototype of the student and staff front ends, demonstrated in the walkthrough above.',
			'[Add backend/integration status — was it connected to real printers or simulated?]'
		],
		reflections: [
			'Printerspace was an early lesson in operational thinking: the interface is a window onto a process that keeps running when the tab is closed.'
		]
	},
	{
		slug: 'python-chatroom',
		index: '06',
		title: 'Python chatroom & bots',
		proposition:
			'A chatroom built in Python, populated by custom bots — a small, self-contained study in protocols, concurrency and giving software a voice.',
		io: {
			input: 'sockets, messages, restless curiosity',
			output: 'a room where humans and bots converse'
		},
		year: '[Add year]',
		status: 'Code study',
		type: 'Networking study · personal project',
		roles: ['Developer'],
		stack: ['Python'],
		hero: {
			placeholder:
				'Terminal or client view of the chatroom with bots responding. Replace with a real capture, or keep the schematic.',
			ratio: '16 / 10'
		},
		gallery: [],
		overview: [
			'A Python chatroom with custom bots as participants. Projects like this one are where the underlying mechanics get learned for real: what a protocol actually is, what happens when two clients write at once, how a bot decides it has been spoken to.'
		],
		technical: [
			'[Add networking model — sockets/threads/async, and how clients connect]',
			'[Add bot behavior — what the bots respond to and how they are structured]',
			'[Add the main technical lesson — what broke, and what fixed it]'
		],
		outcome: ['[Add current state of the code and whether it still runs]'],
		reflections: [
			'Kept in the portfolio deliberately: small systems built from scratch are where full-stack intuition comes from. Frameworks abstract the network; this project was the network.'
		]
	},
	{
		slug: 'local-ai',
		index: '07',
		title: 'Local AI — Gemma via Ollama',
		proposition:
			'An experimental chat interface for a language model running entirely on Krystian’s own machine. No API, no cloud, no data leaving the room.',
		io: {
			input: 'a prompt and a consumer GPU',
			output: 'streamed tokens, fully offline'
		},
		year: 'Ongoing',
		status: 'Ongoing experiment',
		type: 'AI experiment · Svelte + Ollama',
		roles: ['Developer', 'Experimenter'],
		stack: ['Svelte', 'TypeScript', 'Ollama', 'Gemma'],
		hero: {
			placeholder:
				'Chat interface streaming a local Gemma response, with model/latency readout. Replace with a real capture of the experiment.',
			ratio: '16 / 10'
		},
		gallery: [],
		overview: [
			'A Svelte interface for running Google’s Gemma models locally through Ollama. It exists to answer practical questions: how good is local inference on consumer hardware, what does streaming UX feel like without network latency, and what becomes possible when privacy is the default rather than a promise.',
			'This is an experiment, not a product — and that is the point. It connects two threads that run through Krystian’s work: Svelte as a tool for fast, light interfaces, and locally hosted models as a serious alternative for privacy-sensitive workloads.'
		],
		technical: [
			'Token streaming from Ollama’s local API into a reactive Svelte UI — the rendering has to keep up with the model, not the other way around.',
			'Resource awareness as a UX concern: model size, context length and memory pressure are user-visible facts on local hardware, not infrastructure trivia.',
			'[Add hardware details and which Gemma variants run acceptably]'
		],
		outcome: [
			'A working local chat interface used for ongoing experimentation.',
			'[Add a screenshot or short capture of the interface]'
		],
		reflections: [
			'Local models change the economics of experimenting: when inference is free and private, you try things an API bill would veto. The findings feed directly into how Talent AutoPilot thinks about AI pipelines.'
		]
	}
];

export const featured = projects.filter((p) => p.featured);

export function getProject(slug: string) {
	return projects.find((p) => p.slug === slug);
}

export function neighbours(slug: string) {
	const i = projects.findIndex((p) => p.slug === slug);
	return {
		prev: projects[(i - 1 + projects.length) % projects.length],
		next: projects[(i + 1) % projects.length]
	};
}

export function isPending(s: string) {
	return s.startsWith('[Add');
}

export function isPlaceholderMedia(m: CaseMedia): m is CasePlaceholderImage {
	return 'placeholder' in m;
}
