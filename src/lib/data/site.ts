/**
 * Site-wide facts. Anything marked [Add …] is a deliberate placeholder —
 * the full list lives in the README content checklist.
 */
export const site = {
	name: 'Krystian Mazurkiewicz',
	role: 'Full-stack developer & product builder',
	tagline: 'Unclear ideas in. Working systems out.',
	description:
		'Full-stack developer and product builder in Drammen, Norway. Developer at Statens vegvesen, co-founder of Talent AutoPilot. Takes products from unclear idea to working system: discovery, UX, frontend, backend, integrations, automation and deployment.',
	location: 'Drammen, Norway',
	email: 'krystian.m.mazurkiewicz@gmail.com',
	/** Replace with the real production URL before deploying (see README checklist). */
	url: 'https://ADD-FINAL-DOMAIN.example',
	links: {
		// Real profile URLs pending — see README checklist. Rendered as
		// labelled pending items, never as broken links.
		linkedin: "https://www.linkedin.com/in/krystian-mazurkiewicz/" as string | null,
		github: "https://github.com/KrystianMazurkiewicz/" as string | null
	},
	/** Shown as an availability line; update freely. */
	availability: '[Add availability status — e.g. open for consulting from Q3 2026]'
};

export const nav = [
	{ label: 'Index', href: '/' },
	{ label: 'Work', href: '/work' },
	{ label: 'Profile', href: '/profile' },
	{ label: 'Lab', href: '/lab' },
	{ label: 'Contact', href: '/contact' }
];
