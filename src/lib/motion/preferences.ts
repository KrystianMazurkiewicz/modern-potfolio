import { browser } from '$app/environment';

/** True when the user prefers reduced motion. Safe to call during SSR. */
export function prefersReducedMotion(): boolean {
	return browser && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
