import { l, type L } from '$lib/i18n.svelte';

/**
 * Site-wide facts. Anything marked [Add …] is a deliberate placeholder —
 * the full list lives in the README content checklist.
 */
export const site = {
	name: 'Krystian Mazurkiewicz',
	role: l('Full-stack developer & product builder', 'Fullstackutvikler og produktbygger'),
	tagline: l('Unclear ideas in. Working systems out.', 'Uklare idéer inn. Fungerende systemer ut.'),
	description: l(
		'I’m Krystian Mazurkiewicz, a full-stack developer in Drammen, Norway. I build the Vegvesen trafikk app at Statens vegvesen and co-run Talent AutoPilot, an AI recruitment startup.',
		'Jeg er Krystian Mazurkiewicz, fullstackutvikler i Drammen. Jeg bygger Vegvesen trafikk-appen hos Statens vegvesen og driver Talent AutoPilot, en AI-rekrutteringsstartup.'
	),
	location: l('Drammen, Norway', 'Drammen, Norge'),
	email: 'krystian.m.mazurkiewicz@gmail.com',
	/** Replace with the real production URL before deploying (see README checklist). */
	url: 'https://ADD-FINAL-DOMAIN.example',
	links: {
		linkedin: 'https://www.linkedin.com/in/krystian-mazurkiewicz/' as string | null,
		github: 'https://github.com/KrystianMazurkiewicz/' as string | null
	}
};

export const nav: { label: L; href: string }[] = [
	{ label: l('Index', 'Indeks'), href: '/' },
	{ label: l('Work', 'Arbeid'), href: '/work' },
	{ label: l('Profile', 'Profil'), href: '/profile' },
	{ label: l('Lab', 'Lab'), href: '/lab' },
	{ label: l('Contact', 'Kontakt'), href: '/contact' }
];
