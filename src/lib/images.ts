import manifest from '$lib/data/image-manifest.json';

interface ManifestEntry {
	base: string;
	widths: number[];
	width: number;
	height: number;
}

const images = manifest as Record<string, ManifestEntry>;

/** Resolve an optimized image by manifest key (path under assets-src, no ext). */
export function pic(key: string) {
	const entry = images[key];
	if (!entry) throw new Error(`Unknown image key: ${key}`);
	const largest = entry.widths[entry.widths.length - 1];
	return {
		src: `${entry.base}-${largest}.webp`,
		srcset: entry.widths.map((w) => `${entry.base}-${w}.webp ${w}w`).join(', '),
		width: entry.width,
		height: entry.height,
		aspect: entry.width / entry.height
	};
}
