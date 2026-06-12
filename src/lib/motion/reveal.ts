/**
 * Scroll-reveal action. Elements start hidden via the `.rv` class and get
 * `.is-in` when they enter the viewport; CSS owns the actual motion, so
 * prefers-reduced-motion is handled entirely in the stylesheet.
 *
 *   <h2 class="rv" use:reveal>…</h2>
 *   <li class="rv" use:reveal={{ delay: 120 }}>…</li>
 */
interface RevealOptions {
	delay?: number;
	/** Fraction of the element that must be visible before it reveals. */
	threshold?: number;
}

let observer: IntersectionObserver | undefined;
const pending = new WeakMap<Element, () => void>();

function ensureObserver() {
	observer ??= new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					pending.get(entry.target)?.();
					pending.delete(entry.target);
					observer?.unobserve(entry.target);
				}
			}
		},
		{ rootMargin: '0px 0px -8% 0px' }
	);
	return observer;
}

export function reveal(node: HTMLElement, options: RevealOptions = {}) {
	if (options.delay) node.style.setProperty('--rv-delay', `${options.delay}ms`);
	pending.set(node, () => node.classList.add('is-in'));
	ensureObserver().observe(node);

	return {
		destroy() {
			pending.delete(node);
			observer?.unobserve(node);
		}
	};
}
