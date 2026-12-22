// Dessine la planète de la section À propos (src/assets/planet.webp) : node tools/planet.mjs
// Une illustration à plat : peu de teintes, des bandes nettes, un anneau en quelques bandes. Mais la
// lumière est juste : soleil derrière à droite (croissant), ombre de l'anneau sur la planète et de la
// planète sur l'anneau. Couleurs reprises de tokens.css.
import { readFileSync } from 'node:fs';
import sharp from 'sharp';

const css = readFileSync(new URL('../src/frameworks/styles/tokens.css', import.meta.url), 'utf8');
const token = (n) => { const h = css.match(new RegExp(`${n}:\\s*#([0-9a-fA-F]{6})`))[1]; return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const NIGHT = token('--color-bg-deep'), TEXT = token('--color-text'), GREEN = token('--color-secondary');

// Mêmes valeurs que home-planet.ts et HomePlanet.astro : inclinaison, aplatissement, demi-largeur (en rayons), anneau
const TILT = (13 * Math.PI) / 180, FLAT = 0.27, HW = 2.4, HH = 1.2, W = 1900, H = Math.round((W * HH) / HW), SS = 3;
const CE = Math.sqrt(1 - FLAT * FLAT), px = HW / (W / 2);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), rot = (x, y, a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
const sun = (() => { const v = [0.76, 0.42, -0.2], l = Math.hypot(...v), [x, y] = rot(v[0] / l, v[1] / l, -TILT); return [x, y, v[2] / l]; })();
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

// Bandes de la planète, du pôle sud au pôle nord : [jusqu'à cette latitude (degrés), teinte]
const DARK = [27, 25, 112], MID = [42, 39, 144], BLUE = [64, 60, 182], PALE = [120, 114, 208], HAZE = [150, 143, 216];
const BANDS = [[-58, DARK], [-47, MID], [-41, BLUE], [-27, MID], [-23, GREEN], [-9, BLUE], [-3, PALE], [6, HAZE], [10, PALE], [22, MID], [25, GREEN], [36, BLUE], [41, PALE], [54, MID], [68, BLUE], [90, DARK]];
// Bandes de l'anneau : [début, fin (en rayons de planète), teinte, opacité]
const RING = [[1.3, 1.34, GREEN, 0.5], [1.38, 1.48, GREEN, 0.62], [1.5, 1.68, GREEN, 0.85], [1.68, 1.72, TEXT, 0.4], [1.75, 1.93, GREEN, 0.7], [1.95, 1.99, TEXT, 0.34], [2.03, 2.12, GREEN, 0.5], [2.17, 2.19, TEXT, 0.26]];
const ringAt = (r) => RING.find(([a, b]) => r >= a && r < b);
// Lumière en paliers nets : pénombre, puis plein jour
const LIGHT = [[-0.06, 0], [0.04, 0.2], [0.18, 0.46], [0.36, 0.74], [2, 1]];

function shade(sx, sy) { // → [r, g, b, a], couleur prémultipliée
	const [x, y] = rot(sx, sy, -TILT), d = Math.hypot(x, y);
	let c = [0, 0, 0], a = 0;
	if (d < 1) {
		const z = Math.sqrt(1 - d * d), p = [x, y, z], lat = (Math.asin(y * CE + z * FLAT) * 180) / Math.PI;
		const base = BANDS.find(([to]) => lat <= to)[1];
		let day = LIGHT.find(([to]) => dot(p, sun) <= to)[1];
		const t = -(y * CE + z * FLAT) / (sun[1] * CE + sun[2] * FLAT);
		const q = Math.hypot(...p.map((v, i) => v + t * sun[i]));
		if (t > 0 && q > 1.38 && q < 2.12) day *= 0.5; // ombre de l'anneau, d'un seul tenant
		c = mix(mix(NIGHT, base, 0.24), base, day); a = 1;
		const rim = 0.024 * Math.min(1, Math.max(0, (x * sun[0] + y * sun[1]) / Math.hypot(sun[0], sun[1]) / d + 0.15) / 0.75); // s'affine jusqu'à disparaître
		if (d > 1 - rim) c = mix(c, HAZE, 0.8); // liseré d'air, côté soleil
	}
	const z = (-y * CE) / FLAT, r = Math.hypot(x, y, z), g = ringAt(r);
	if (g && (z > 0 || d >= 1)) {
		const along = dot([x, y, z], sun), dark = along < 0 && r * r - along * along < 1; // dans l'ombre de la planète
		const al = g[3] * (dark ? 0.35 : 1), col = dark ? mix(NIGHT, g[2], 0.5) : g[2];
		c = c.map((v, i) => v * (1 - al) + col[i] * al); a = a * (1 - al) + al;
	}
	return [...c, a];
}
const out = Buffer.alloc(W * H * 4);
for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
	const s = [0, 0, 0, 0], o = (j * W + i) * 4;
	for (let k = 0; k < SS * SS; k++) shade((i + ((k % SS) + 0.5) / SS - W / 2) * px, (H / 2 - j - (Math.floor(k / SS) + 0.5) / SS) * px).forEach((v, c) => (s[c] += v / (SS * SS)));
	for (let c = 0; c < 3; c++) out[o + c] = s[3] > 0.002 ? Math.min(255, Math.round(s[c] / s[3])) : 0;
	out[o + 3] = Math.round(255 * s[3]);
}
const info = await sharp(out, { raw: { width: W, height: H, channels: 4 } }).webp({ quality: 90, effort: 5 }).toFile(new URL('../src/assets/planet.webp', import.meta.url).pathname);
console.log(W, H, Math.round(info.size / 1024) + ' Ko');
