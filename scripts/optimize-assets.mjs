/**
 * Generates optimized responsive images from assets-src/ into static/images/
 * and writes src/lib/data/image-manifest.json with exact dimensions so the
 * site can reserve space and avoid layout shift.
 *
 * Usage: npm run assets
 */
import { readdir, mkdir, writeFile, copyFile } from 'node:fs/promises';
import { join, relative, dirname, extname, basename } from 'node:path';
import sharp from 'sharp';

const SRC = new URL('../assets-src', import.meta.url).pathname;
const OUT = new URL('../static/images', import.meta.url).pathname;
const MANIFEST = new URL('../src/lib/data/image-manifest.json', import.meta.url).pathname;
const VIDEO_OUT = new URL('../static/videos', import.meta.url).pathname;

const WIDTHS = [400, 800, 1280, 1680];
const QUALITY = 82;

async function* walk(dir) {
	for (const entry of await readdir(dir, { withFileTypes: true })) {
		const path = join(dir, entry.name);
		if (entry.isDirectory()) yield* walk(path);
		else yield path;
	}
}

const manifest = {};

for await (const file of walk(SRC)) {
	const rel = relative(SRC, file);
	const ext = extname(file).toLowerCase();

	if (ext === '.mp4') {
		const dest = join(VIDEO_OUT, basename(file));
		await mkdir(dirname(dest), { recursive: true });
		await copyFile(file, dest);
		console.log(`video  ${rel} -> /videos/${basename(file)}`);
		continue;
	}
	if (!['.png', '.jpg', '.jpeg', '.webp'].includes(ext)) continue;

	const key = rel.replace(ext, '').replace(/\\/g, '/');
	const image = sharp(file);
	const meta = await image.metadata();
	const widths = WIDTHS.filter((w) => w < meta.width);
	// always include the native width (capped) as the largest variant
	widths.push(Math.min(meta.width, 1920));

	const outBase = join(OUT, key);
	await mkdir(dirname(outBase), { recursive: true });

	for (const w of widths) {
		await sharp(file)
			.resize(w)
			.webp({ quality: QUALITY })
			.toFile(`${outBase}-${w}.webp`);
	}

	manifest[key] = {
		base: `/images/${key}`,
		widths,
		width: meta.width,
		height: meta.height
	};
	console.log(`image  ${rel} -> ${widths.length} variants (${meta.width}x${meta.height})`);
}

await mkdir(dirname(MANIFEST), { recursive: true });
await writeFile(MANIFEST, JSON.stringify(manifest, null, '\t'));
console.log(`\nmanifest written: ${Object.keys(manifest).length} images`);
