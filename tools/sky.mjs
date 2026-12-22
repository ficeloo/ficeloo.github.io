// Peint le ciel du site : une Voie lactée dans la palette, avec ses nuages de poussière. Trois fichiers, le même
// ciel : src/assets/sky.webp (écrans courants), sky-large.webp (grands écrans, écrans verticaux ou très fins)
// et sky-phone.webp (la partie droite, seule visible sur un téléphone).
// À relancer seulement pour changer le ciel : node tools/sky.mjs, puis node tools/sky.mjs large. Les étoiles, elles, sont dessinées par Sky.astro.
import sharp from 'sharp';

const [W, H, DUST] = process.argv[2] === 'large' ? [3840, 2600, 900000] : [1920, 1300, 260000];
// Bruit de valeur lissé, puis plusieurs octaves (fbm)
const hash = (x, y, s) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(s, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
const ease = (t) => t * t * t * (t * (t * 6 - 15) + 10);
const noise = (x, y, s) => { const i = Math.floor(x), j = Math.floor(y), u = ease(x - i), v = ease(y - j), a = hash(i, j, s), b = hash(i + 1, j, s), c = hash(i, j + 1, s), d = hash(i + 1, j + 1, s); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
const fbm = (x, y, s, n = 6) => { let v = 0, k = .5; for (let i = 0; i < n; i++) { v += k * noise(x, y, s + i); x = x * 2.03 + 17.1; y = y * 2.03 + 9.7; k *= .5; } return v / (1 - .5 ** n); };
const step = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

// Couleurs : le fond du site, la lueur de la bande (indigo clair) et celle de son cœur (crème, très peu)
const out = Buffer.alloc(W * H * 3);
const TOP = [22, 20, 100], LOW = [12, 11, 56], BAND = [92, 98, 196], CORE = [214, 190, 190], DARK = [10, 9, 48];
const asp = W / H, wide = .165, ang = 2.18, cos = Math.cos(ang), sin = Math.sin(ang);
/** Repère de la bande : t le long, d en travers ; elle descend du haut à droite vers le bas, au centre. */
const band = (x, y) => {
	const u = x / H, v = y / H, px = u - asp * .82, py = v - .34, w1 = fbm(u * 1.7, v * 1.7, 40, 4) - .5, w2 = fbm(u * 4.3, v * 4.3, 50, 4) - .5;
	const t = px * cos + py * sin, d = -px * sin + py * cos + w1 * .13 + w2 * .05;
	const glow = Math.exp(-((d / wide) ** 2)) * (.62 + .38 * Math.exp(-((t / .6) ** 2))), bulge = Math.exp(-((d / (wide * .55)) ** 2) - ((t + .02) / .30) ** 2);
	// Poussière : un bruit très déformé, étiré le long de la bande, serré vers son milieu : des filaments, pas un trait
	const a1 = fbm(t * 5 + 7, d * 9, 161, 5) - .5, a2 = fbm(t * 5 + 1.3, d * 9 + 5, 171, 5) - .5, n = fbm(t * 4.2 + a1 * 3.2, d * 13 + a2 * 4.6, 184, 6);
	const mid = Math.exp(-(((d - w2 * .12) / (wide * .52)) ** 2)), dust = Math.min(1, step(.47, .66, n + mid * .17 - .10) * mid * 1.15), fade = 1 - step(.60, .97, v), clumps = .50 + 1.0 * fbm(u * 7, v * 7, 11, 5);
	return { glow: glow * clumps * (1 - dust * .86) * fade, bulge: bulge * clumps * (1 - dust) * fade, dust: dust * glow * fade, v };
};
const sky = new Float32Array(W * H * 3);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
	const b = band(x, y); let c = mix(TOP, LOW, step(-.05, .97, b.v));
	c = mix(c, BAND, b.glow * .40); c = mix(c, CORE, b.bulge * .20); c = mix(c, DARK, b.dust * .50);
	const o = (y * W + x) * 3; for (let k = 0; k < 3; k++) sky[o + k] = c[k];
}
// La poussière d'étoiles : des dizaines de milliers de points à peine visibles, serrés dans la bande
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
for (let i = 0; i < DUST; i++) {
	const x = rnd() * (W - 2) | 0, y = rnd() * (H - 2) | 0, b = band(x, y); if (rnd() > .010 * (1 - step(.55, .9, b.v)) + b.glow * .80) continue;
	const l = 10 + 120 * rnd() ** 9, warm = rnd(), tone = warm < .2 ? [1, .86, .78] : warm < .6 ? [.80, .86, 1] : [1, 1, 1], o = (y * W + x) * 3, near = l > 60 ? .30 : .12;
	for (const [dx, dy, k] of [[0, 0, 1], [1, 0, near], [0, 1, near], [1, 1, near * .5]]) for (let j = 0; j < 3; j++) sky[o + (dy * W + dx) * 3 + j] += l * k * tone[j];
}
for (let i = 0; i < sky.length; i++) out[i] = Math.max(0, Math.min(255, Math.round(sky[i] + (hash(i, 3, 99) - .5) * 1.4)));
const image = () => sharp(out, { raw: { width: W, height: H, channels: 3 } });
const save = async (img, file, quality) => { const i = await img.webp({ quality, smartSubsample: true }).toFile(`src/assets/${file}`); console.log(file, i.width, i.height, Math.round(i.size / 1024) + ' Ko'); };
if (W === 1920) await save(image(), 'sky.webp', 88);
else {
	await save(image(), 'sky-large.webp', 80);
	await save(image().extract({ left: W - H / 2, top: 0, width: H / 2, height: H }), 'sky-phone.webp', 72);
}
