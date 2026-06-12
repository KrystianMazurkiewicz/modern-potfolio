/**
 * Dev-time visual QA: screenshots key routes at desktop and mobile widths.
 * Usage: node scripts/screenshot.mjs [outDir]
 */
import { chromium } from 'playwright-core';
import { homedir } from 'node:os';

const executablePath = `${homedir()}/.cache/ms-playwright/chromium_headless_shell-1223/chrome-headless-shell-linux64/chrome-headless-shell`;
const out = process.argv[2] ?? '/tmp/shots';
const base = 'http://localhost:4173';

const routes = ['/', '/work', '/work/vegvesen-trafikk', '/work/talent-autopilot', '/profile', '/contact', '/lab', '/nonexistent'];
const sizes = [
	{ name: 'desktop', width: 1440, height: 900 },
	{ name: 'mobile', width: 390, height: 844 }
];

const browser = await chromium.launch({ executablePath });
for (const size of sizes) {
	const ctx = await browser.newContext({ viewport: { width: size.width, height: size.height } });
	const page = await ctx.newPage();
	const errors = [];
	page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
	page.on('pageerror', (e) => errors.push(String(e)));
	for (const route of routes) {
		await page.goto(base + route, { waitUntil: 'networkidle' });
		// walk down the page so scroll-reveals fire before the full-page shot
		await page.evaluate(async () => {
			const step = window.innerHeight * 0.8;
			for (let y = 0; y < document.body.scrollHeight; y += step) {
				window.scrollTo({ top: y, behavior: 'instant' });
				await new Promise((r) => setTimeout(r, 150));
			}
			window.scrollTo({ top: 0, behavior: 'instant' });
		});
		await page.waitForTimeout(1500);
		const slug = route === '/' ? 'home' : route.replaceAll('/', '_').slice(1);
		await page.screenshot({ path: `${out}/${size.name}-${slug}.png`, fullPage: true });
	}
	if (errors.length) console.log(`console errors (${size.name}):`, errors);
	await ctx.close();
}
await browser.close();
console.log('done ->', out);
