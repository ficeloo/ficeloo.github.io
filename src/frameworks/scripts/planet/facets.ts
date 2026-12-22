// Système Graphics : astre low-poly, une sphère de triangles aux continents en relief. Chaque facette a une
// seule teinte, éclairée par paliers comme les autres planètes.
// In progress : le drone bâtisseur pose toutes les facettes dans l'ordre (pôle nord → sud), pause,
// effacement progressif dans le même ordre, retour au pôle, et on recommence.

import { C, TAU, WHITE, dayAt, fromLatLon, mix, poly, reduce, rgba, scale, sphere, spinOf, sunOn, view, type Face, type LatLon, type PlanetSystem, type RGB, type Scene, type Vec3 } from './kit';

const DETAIL = 3; // chaque triangle de l'icosaèdre est coupé en DETAIL² (180 facettes)
const unit = (v: Vec3): Vec3 => { const l = Math.hypot(...v); return v.map((x) => x / l) as Vec3; };
const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/** Les triangles d'une sphère régulière, sans pôle pincé. */
function triangles(): Vec3[][] {
	const top = Math.atan(0.5), ring = (lat: number, off: number) => Array.from({ length: 5 }, (_, i) => sphere(lat, ((i + off) * TAU) / 5));
	const N: Vec3 = [0, 1, 0], S: Vec3 = [0, -1, 0], a = ring(top, 0), b = ring(-top, 0.5);
	const ico = [0, 1, 2, 3, 4].flatMap((i) => { const n = (i + 1) % 5; return [[N, a[i], a[n]], [a[i], b[i], a[n]], [a[n], b[i], b[n]], [b[i], S, b[n]]]; });
	return ico.flatMap(([p, q, r]) => {
		const at = (i: number, j: number) => unit([0, 1, 2].map((k) => p[k] + ((q[k] - p[k]) * i + (r[k] - p[k]) * j) / DETAIL) as Vec3);
		const out: Vec3[][] = [];
		for (let i = 0; i < DETAIL; i++) for (let j = 0; i + j < DETAIL; j++) {
			out.push([at(i, j), at(i + 1, j), at(i, j + 1)]);
			if (i + j < DETAIL - 1) out.push([at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)]);
		}
		return out;
	});
}

/** Continents : quelques points de la sphère, la terre autour. Elle est plus claire et un peu plus haute que la mer. */
function buildFaces(s: Scene): Face[] {
	const r = s.rnd, lands = Array.from({ length: 6 }, () => ({ at: sphere(Math.asin(r() * 1.7 - 0.85), r() * TAU), near: 0.8 + r() * 0.12 }));
	const land = (p: Vec3) => lands.some((l) => dot(l.at, p) > l.near);
	const sea = scale(s.color, 0.86), ground = mix(s.color, WHITE, 0.34), cap = mix(s.color, WHITE, 0.72);
	const faces = triangles().map((tri): Face => {
		const c = unit([0, 1, 2].map((k) => tri[0][k] + tri[1][k] + tri[2][k]) as Vec3);
		const tone: RGB = Math.abs(c[1]) > 0.93 ? cap : land(c) ? ground : sea;
		return {
			pts: tri.map((p) => p.map((v) => v * (land(p) ? 1.045 : 0.985)) as Vec3),
			at: [Math.asin(c[1]), Math.atan2(c[0], c[2])],
			color: scale(tone, 0.95 + r() * 0.1),
		};
	});
	const row = (f: Face) => Math.round(f.at[0] * 4);
	return faces.sort((a, b) => row(b) - row(a) || a.at[1] - b.at[1]); // ordre de pose du drone : du nord au sud
}

const B_STEP = 0.12, B_HOLD = 1.6, B_GAP = 0.03, B_FADE = 0.5, B_RETURN = 1.4;
function builderStep(s: Scene, time: number, spin: number) {
	const b = s.builder!, total = s.faces!.length, build = total * B_STEP, erase = total * B_GAP + B_FADE;
	const tt = reduce ? build * 0.6 : time % (build + B_HOLD + erase + B_RETURN);
	const center = (k: number): LatLon => s.faces![k].at;
	const above = (k: number) => view(...(sphere(...center(Math.max(0, Math.min(total - 1, k)))).map((v) => v * 1.35) as Vec3), spin);
	const park: Vec3 = [0.95 + 0.06 * Math.sin(time * 2), -1.05 + 0.06 * Math.cos(time * 1.6), 0.5];
	const lerp = (p: Vec3, q: Vec3, m: number) => p.map((v, i) => v + (q[i] - v) * m) as Vec3;
	const ease = (m: number) => m * m * (3 - 2 * m);
	b.firing = false;
	if (tt < build) {
		const idx = Math.floor(tt / B_STEP), frac = (tt / B_STEP) % 1, placed = idx + (frac > 0.8 ? 1 : 0);
		b.pos = lerp(above(idx - 1), above(idx), Math.min(1, frac * 2));
		b.firing = !reduce && frac > 0.55;
		b.target = fromLatLon(...center(idx), spin);
		b.alpha = (k) => (k < placed ? 1 : 0);
	} else if (tt < build + B_HOLD) {
		b.pos = lerp(above(total - 1), park, ease(Math.min(1, (tt - build) / 0.8)));
		b.alpha = () => 1;
	} else if (tt < build + B_HOLD + erase) {
		const te = tt - build - B_HOLD;
		b.pos = park;
		b.alpha = (k) => 1 - Math.max(0, Math.min(1, (te - k * B_GAP) / B_FADE));
	} else {
		b.pos = lerp(park, above(0), ease((tt - build - B_HOLD - erase) / B_RETURN));
		b.alpha = () => 0;
	}
}

export const facets: PlanetSystem = {
	spin: 0.05,
	disc: false,
	builder: true,
	init(s) {
		s.faces = buildFaces(s);
	},
	draw(s, time) {
		const c = s.ctx, spin = spinOf(s, time);
		if (s.builder) builderStep(s, time, spin);
		const alpha = s.builder ? s.builder.alpha : () => 1;
		const seen = s.faces!.map((f) => {
			const pts = f.pts.map((p) => view(...p, spin)), [a, b, d] = pts;
			const u = b.map((v, k) => v - a[k]), w = d.map((v, k) => v - a[k]);
			let n = unit([u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]);
			if (dot(n, a) < 0) n = n.map((v) => -v) as Vec3; // vers l'extérieur
			return { pts, n };
		});
		c.lineJoin = 'round';
		if (s.builder) seen.forEach(({ pts, n }) => { // filaire arrière, vu à travers
			if (n[2] > 0) return;
			poly(s, pts); c.strokeStyle = rgba(C.secondary, 0.16); c.lineWidth = 0.7; c.stroke();
		});
		seen.forEach(({ pts, n }, k) => {
			if (n[2] <= 0) return;
			const a = alpha(k), sun = sunOn(n), base = s.faces![k].color;
			poly(s, pts);
			if (a > 0) {
				const day = mix(mix(C.deep, base, 0.2), sun > 0.93 ? mix(base, WHITE, 0.18) : base, dayAt(sun));
				c.fillStyle = c.strokeStyle = rgba(day, a); c.fill();
			}
			if (a < 1) c.strokeStyle = rgba(C.secondary, 0.75);
			c.lineWidth = 0.8; c.stroke(); // de la même teinte : ferme le joint entre deux facettes
		});
		c.lineJoin = 'miter';
	},
};
