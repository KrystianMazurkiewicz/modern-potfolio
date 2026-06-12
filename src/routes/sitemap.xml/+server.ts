import { projects } from '$lib/data/projects';
import { site } from '$lib/data/site';

export const prerender = true;

export function GET() {
	const staticPaths = ['', '/work', '/profile', '/contact', '/lab'];
	const paths = [...staticPaths, ...projects.map((p) => `/work/${p.slug}`)];

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `\t<url><loc>${site.url}${p}</loc></url>`).join('\n')}
</urlset>`;

	return new Response(xml, {
		headers: { 'Content-Type': 'application/xml' }
	});
}
