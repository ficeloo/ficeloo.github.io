// Peint la planète de la section À propos (src/assets/planet-*.webp), une fois, à la main :
//   node tools/planet.mjs geante | crepuscule | proche
// Chaque pixel est calculé : bandes de gaz déformées par la turbulence, lumière du soleil, atmosphère,
// anneau en fins sillons, son ombre sur la planète et celle de la planète sur lui.
import sharp from 'sharp';

const LOOKS = {
	// hw, hh : demi-largeur et demi-hauteur de l'image, en rayons de planète ; sun : direction du soleil (x droite, y haut, z vers nous)
	geante: { w: 1300, hw: 2.4, hh: 1.25, sun: [-0.62, 0.5, 0.6], ring: true},
	crepuscule: { w: 1900, hw: 2.4, hh: 1.25, sun: [0.72, 0.42, -0.36], ring: true},
	proche: { w: 1500, hw: 1.12, hh: 1.12, sun: [0.55, 0.62, 0.38], ring: false},
};
const name = process.argv[2] ?? 'geante', L0 = LOOKS[name];
const TILT = (13 * Math.PI) / 180, SE = 0.27, CE = Math.sqrt(1 - SE * SE); // même plan que les lunes (home-planet.ts)

// Bruit 3D lissé
const P = new Uint8Array(512); { let s = 77; const p = [...Array(256).keys()]; for (let i = 255; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); [p[i], p[j]] = [p[j], p[i]]; } for (let i = 0; i < 512; i++) P[i] = p[i & 255]; }
const G = [[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]];
const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10), mix = (a, b, t) => a + (b - a) * t, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
function noise(x, y, z) {
	const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z); x -= X; y -= Y; z -= Z;
	const u = fade(x), v = fade(y), w = fade(z), xi = X & 255, yi = Y & 255, zi = Z & 255;
	const g = (i, j, k) => { const q = G[P[P[P[(xi + i) & 255] + ((yi + j) & 255)] + ((zi + k) & 255)] % 12]; return q[0] * (x - i) + q[1] * (y - j) + q[2] * (z - k); };
	return mix(mix(mix(g(0,0,0), g(1,0,0), u), mix(g(0,1,0), g(1,1,0), u), v), mix(mix(g(0,0,1), g(1,0,1), u), mix(g(0,1,1), g(1,1,1), u), v), w);
}
const fbm = (x, y, z, n) => { let s = 0, a = 0.5; for (let i = 0; i < n; i++) { s += a * noise(x, y, z); x = x * 2.03 + 7.1; y = y * 2.03 + 3.7; z = z * 2.03 + 1.3; a *= 0.5; } return s; };

const hex = (h) => [1, 3, 5].map((i) => (parseInt(h.slice(i, i + 2), 16) / 255) ** 2.2);
// Gaz : la nuit du site, ses indigos, la lavande de la Voie lactée, une pointe de pêche
const RAMP = [[0, '#17145e'], [0.22, '#2f2b9a'], [0.42, '#5a55bd'], [0.6, '#8f8bd0'], [0.78, '#c9c3e6'], [0.92, '#f0d3cf'], [1, '#ffe3d6']].map(([t, c]) => [t, hex(c)]);
const ramp = (t) => { t = clamp(t); let i = 1; while (RAMP[i][0] < t) i++; const [a, A] = RAMP[i - 1], [b, B] = RAMP[i], k = (t - a) / (b - a); return A.map((v, c) => mix(v, B[c], k)); };
const NIGHT = hex('#0b0a30'); // côté nuit : le bleu profond du site, jamais noir
const AIR = hex('#8fa0ff'), ICE = hex('#d9d6ee'), DUST = hex('#b79fb4');

function gas([x, y, z]) {
	// les jets : les bandes glissent les unes contre les autres, la turbulence se forme à leurs bords
	const w1 = fbm(x * 1.6, y * 5, z * 1.6, 4), w2 = fbm(x * 3.4 + w1 * 2.5 + 9, y * 11, z * 3.4 + w1 * 2.5, 5);
	const lat = Math.asin(clamp(y, -1, 1)) + w1 * 0.075 + w2 * 0.05;
	const band = 0.5 + 0.95 * noise(3.3, lat * 3.1 + 5, 0.5) + 0.55 * noise(8.1, lat * 8 + 2, 0.5) + 0.22 * noise(1.7, lat * 21, 4.5);
	const streak = fbm(x * 2.2 + w2 * 1.2, lat * 30, z * 2.2, 5);
	return clamp(band + streak * 0.42 + w2 * 0.2 - Math.abs(y) ** 3 * 0.35);
}
// Densité de l'anneau selon la distance au centre (en rayons)
const IN = 1.32, OUT = 2.2;
function ringAt(r) {
	if (r < IN || r > OUT) return 0;
	const t = (r - IN) / (OUT - IN), edge = smooth(0, 0.1, t) * smooth(1, 0.965, t);
	const gap = 1 - 0.93 * Math.exp(-(((t - 0.66) / 0.022) ** 2)) - 0.6 * Math.exp(-(((t - 0.885) / 0.008) ** 2));
	const body = mix(0.3, 0.85, smooth(0.12, 0.42, t)) * mix(1, 0.6, smooth(0.66, 0.72, t));
	return clamp(edge * gap * (body + 0.42 * noise(r * 26, 1.5, 0.5) + 0.3 * noise(r * 75, 4.5, 0.5)));
}
const rot = ([x, y, z], a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a), z];
const nrm = (v) => { const l = Math.hypot(...v); return v.map((c) => c / l); };
const S = rot(nrm(L0.sun), -TILT), N = [0, CE, SE], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const back = smooth(0.1, -0.4, S[2]); // contre-jour

const SS = process.argv[3] ? 1 : 2, // un 2e argument = essai rapide
	 W = L0.w, H = Math.round((W * L0.hh) / L0.hw), out = Buffer.alloc(W * H * 4), px = L0.hw / (W / 2);
function shade(sx, sy) { // → [r, g, b, a] prémultiplié, lumière linéaire
	const [x, y] = rot([sx, sy, 0], -TILT), d2 = x * x + y * y, d = Math.sqrt(d2);
	let c = [0, 0, 0], a = 0;
	if (d < 1) {
		const z = Math.sqrt(1 - d2), p = [x, y, z], w = [x, y * CE + z * SE, -y * SE + z * CE];
		const mu = dot(p, S), day = smooth(-0.1, 0.32, mu) * (0.3 + 0.7 * clamp(mu));
		let shadow = 1;
		if (L0.ring) { const h = dot(N, S), t = -dot(N, p) / h; if (t > 0) shadow = 1 - 0.78 * ringAt(Math.hypot(p[0] + t * S[0], p[1] + t * S[1], p[2] + t * S[2])); }
		const base = ramp(gas(w)), limb = mix(0.62, 1, z ** 0.55), fr = (1 - z) ** 3;
		c = base.map((b, i) => b * 1.12 * day * shadow * limb + NIGHT[i] * (0.55 + 0.9 * b) + AIR[i] * fr * (0.4 * smooth(-0.25, 0.5, mu) + back * 0.9 * smooth(-0.3, 0.25, mu)));
		a = smooth(1, 1 - 1.5 * px, d);
		c = c.map((v) => v * a);
	}
	if (d >= 1 - 1.5 * px && d < 1.25) { // halo de l'atmosphère
		const lit = smooth(-0.35, 0.7, (x * S[0] + y * S[1]) / d), g = Math.exp(-(d - 1) / 0.022) * (0.2 + back * 0.25) * lit + Math.exp(-(d - 1) / 0.09) * 0.03 * lit;
		const k = g * (1 - a); c = c.map((v, i) => v + AIR[i] * k); a += k * (1 - a);
	}
	if (L0.ring) {
		const z = -y * CE / SE, r = Math.hypot(x, y, z), q = ringAt(r);
		if (q > 0 && (z > 0 || d >= 1 - px)) {
			const pr = [x, y, z], along = dot(pr, S), off = Math.sqrt(Math.max(0, r * r - along * along));
			const sun = along < 0 ? mix(0.05, 1, smooth(0.965, 1.05, off)) : 1;
			const tone = smooth(IN, OUT, r) + 0.5 * noise(r * 9, 2.5, 0.5), col = DUST.map((v, i) => mix(v, ICE[i], clamp(tone + 0.25)));
			const scatter = mix(0.62, 0.42 + 0.9 * (clamp((x / r) * S[0] - (z / r) * S[2] * 0.6) ** 2), back), al = q * mix(0.86, 0.7, back);
			c = c.map((v, i) => v * (1 - al) + col[i] * scatter * sun * al); a = a * (1 - al) + al;
		}
	}
	return [...c, a];
}
for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
	const s = [0, 0, 0, 0];
	for (let k = 0; k < SS * SS; k++) { const v = shade((i + ((k % SS) + 0.5) / SS - W / 2) * px, (H / 2 - j - (Math.floor(k / SS) + 0.5) / SS) * px); for (let c = 0; c < 4; c++) s[c] += v[c] / (SS * SS); }
	const a = clamp(s[3]), o = (j * W + i) * 4;
	for (let c = 0; c < 3; c++) out[o + c] = Math.round(255 * clamp(a > 0.001 ? s[c] / a : 0) ** (1 / 2.2));
	out[o + 3] = Math.round(255 * a);
}
const info = await sharp(out, { raw: { width: W, height: H, channels: 4 } }).webp({ quality: 86, alphaQuality: 90, effort: 5 }).toFile(new URL(`../src/assets/planet-${name}.webp`, import.meta.url).pathname);
console.log(name, W, H, Math.round(info.size / 1024) + ' Ko');
