// Intégration Astro : annonce dans chaque page tous ses scripts d'un coup. Sans elle, le navigateur découvre
// les modules un par un (la page, puis Sky.js, puis render-mode.js…), avec un aller-retour à chaque étage.
// Priorité basse : le texte, les polices et les images passent avant, ces scripts ne font que le décor.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const IMPORT = /(?:\bfrom|\bimport)\s*["'`](\.[^"'`]+\.js)["'`]/g; // imports fixes seulement, pas les import()
const SCRIPT = /<script type="module" src="([^"]+)"/g;

export default function flatScripts() {
	return {
		name: 'flat-scripts',
		hooks: {
			'astro:build:done': async ({ dir }) => {
				const root = fileURLToPath(dir), cache = new Map();
				/** Modules importés par un script, à tous les étages. */
				const deps = async (url) => {
					if (!cache.has(url)) {
						const code = await readFile(join(root, url), 'utf8');
						cache.set(url, [...code.matchAll(IMPORT)].map((m) => posix.join(dirname(url), m[1])));
					}
					const direct = cache.get(url);
					return [...direct, ...(await Promise.all(direct.map(deps))).flat()];
				};
				const pages = (await readdir(root, { recursive: true })).filter((f) => f.endsWith('.html'));
				await Promise.all(pages.map(async (f) => {
					const html = await readFile(join(root, f), 'utf8');
					const scripts = [...html.matchAll(SCRIPT)].map((m) => m[1]);
					if (!scripts.length) return;
					const more = [...new Set((await Promise.all(scripts.map(deps))).flat())];
					const links = more.map((u) => `<link rel="modulepreload" href="${u}" fetchpriority="low">`).join('');
					await writeFile(join(root, f), html.replace('</head>', `${links}</head>`).replace(SCRIPT, '<script type="module" fetchpriority="low" src="$1"'));
				}));
			},
		},
	};
}
