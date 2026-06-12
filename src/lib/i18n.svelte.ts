/**
 * Tiny locale system. All translatable content is stored as `L` pairs
 * ({ en, no }) next to each other in the data files; `t()` picks the
 * active language reactively.
 *
 * Language resolution, in order:
 *   1. explicit choice (header toggle), persisted in localStorage
 *   2. IP country lookup (api.country.is — IP only, no cookies/consent):
 *      Norway → Norwegian, everywhere else → English
 *   3. English
 */
export type Locale = 'en' | 'no';

export interface L {
	en: string;
	no: string;
}

/** Shorthand for writing bilingual strings in data files. */
export const l = (en: string, no: string): L => ({ en, no });

const store = $state({ locale: 'en' as Locale });

export const i18n = {
	get locale() {
		return store.locale;
	},
	/** Set by the user (persists) or by detection (does not). */
	set(locale: Locale, persist = false) {
		store.locale = locale;
		document.documentElement.lang = locale === 'no' ? 'nb' : 'en';
		if (persist) localStorage.setItem('lang', locale);
	}
};

/** Resolve a bilingual string; plain strings pass through untranslated. */
export function t(text: L | string): string {
	return typeof text === 'string' ? text : text[store.locale];
}

/** Run once on startup, in the browser. */
export function detectLocale() {
	const saved = localStorage.getItem('lang');
	if (saved === 'en' || saved === 'no') {
		i18n.set(saved);
		return;
	}
	fetch('https://api.country.is')
		.then((r) => (r.ok ? r.json() : null))
		.then((d) => {
			// Don't fight a choice the user made while the request was in flight.
			if (d?.country === 'NO' && !localStorage.getItem('lang')) i18n.set('no');
		})
		.catch(() => {});
}
