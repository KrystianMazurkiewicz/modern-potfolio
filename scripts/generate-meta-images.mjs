/**
 * Generates the social-preview placeholder (og-default.png) and the
 * apple-touch-icon from inline SVG. The OG image is a deliberate placeholder —
 * replace it with a designed card when final branding assets exist (README).
 */
import sharp from 'sharp';

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
	<rect width="1200" height="630" fill="#ece7de"/>
	<g stroke="#1b1813" stroke-width="3" fill="none">
		<path d="M80 315 H 980"/>
		<circle cx="300" cy="315" r="12" fill="#ece7de"/>
		<circle cx="520" cy="315" r="12" fill="#ece7de"/>
		<circle cx="740" cy="315" r="12" fill="#ece7de"/>
	</g>
	<rect x="980" y="291" width="48" height="48" fill="#d9481f"/>
	<text x="80" y="200" font-family="DejaVu Sans, Arial" font-size="64" font-weight="bold" fill="#1b1813">Krystian Mazurkiewicz</text>
	<text x="80" y="260" font-family="DejaVu Sans Mono, monospace" font-size="28" fill="#5f594d">FULL-STACK DEVELOPER · PRODUCT BUILDER · DRAMMEN, NORWAY</text>
	<text x="80" y="430" font-family="DejaVu Sans, Arial" font-size="40" fill="#1b1813">Unclear ideas in. Working systems out.</text>
</svg>`;

const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180">
	<rect width="180" height="180" rx="34" fill="#1b1813"/>
	<path d="M45 140 V40 h45 M90 40 v50 h45 M135 90 v50" fill="none" stroke="#d9481f" stroke-width="17" stroke-linecap="square"/>
</svg>`;

await sharp(Buffer.from(og)).png().toFile(new URL('../static/og-default.png', import.meta.url).pathname);
await sharp(Buffer.from(icon)).png().toFile(new URL('../static/apple-touch-icon.png', import.meta.url).pathname);
console.log('meta images written');
