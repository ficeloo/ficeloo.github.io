// Système Game : astre rocheux, en teintes à plat. Un monde à ceinture d'astéroïdes est criblé de cratères et
// taché de mers sombres ; les autres ont des strates, comme des dunes ou une falaise, et peu de cratères.
// In progress : protoplanète, la croûte n'a pas fini de refroidir ; le drone trace au laser
// des fissures de lave qui pulsent.

import { C, SUN, TAU, WHITE, fromLatLon, mix, pickFront, reduce, rgba, scale, spinOf, surfLine, type LatLon, type PlanetSystem, type Scene } from './kit';
import { ground, night } from './atmosphere';

function randomPath(r: () => number, lat: number, lon: number, n: number, dLat: number, dLon: number, turn: number): LatLon[] {
	let h = r() * TAU;
	return Array.from({ length: n }, () => {
		const pt: LatLon = [lat, lon];
		h += (r() - 0.5) * turn; lat += Math.sin(h) * dLat; lon += Math.cos(h) * dLon;
		return pt;
	});
}

function drawLava(s: Scene, time: number, spin: number) {
	const c = s.ctx, { cx, cy, R } = s;
	const glow = c.createRadialGradient(cx + R * 0.4, cy + R * 0.45, R * 0.2, cx, cy, R * 1.1);
	glow.addColorStop(0, rgba(C.accent, 0.16)); glow.addColorStop(1, rgba(C.accent, 0));
	c.fillStyle = glow; c.fillRect(cx - R, cy - R, 2 * R, 2 * R);
	c.lineCap = 'round';
	const line = (pts: LatLon[], width: number, color: string) => { c.strokeStyle = color; c.lineWidth = width; surfLine(s, pts, spin); };
	s.cracks!.forEach((cr, i) => {
		const pulse = reduce ? 0.8 : 0.55 + 0.45 * Math.sin(time * 1.6 + i * 1.3);
		const fresh = Math.max(0, 1 - (time - cr.t) / 2.5); // fissure neuve : plus vive et plus large
		line(cr.pts, 3.2 + fresh * 2, rgba(C.accent, 0.18 * pulse + 0.3 * fresh));
		line(cr.pts, 1.2 + fresh, rgba(mix(C.accentLight, WHITE, fresh * 0.6), Math.min(1, 0.9 * pulse + fresh)));
	});
	const d = s.drone; // fissure en train d'être tracée
	if (d?.phase === 'fire' && d.path) {
		const part = d.path.slice(0, Math.max(2, Math.ceil(d.path.length * (1 - d.fire / d.dur))));
		line(part, 5, rgba(C.accent, 0.45)); line(part, 1.8, rgba(mix(C.accentLight, WHITE, 0.6)));
	}
	c.lineCap = 'butt';
}

export const rocky: PlanetSystem = {
	spin: 0.06,
	disc: true,
	fireDur: 0.75,
	init(s, data) {
		const r = s.rnd, rugged = 'belt' in data;
		s.craters = Array.from({ length: rugged ? 34 : 12 }, () => ({ lat: (r() - 0.5) * 2.6, lon: r() * TAU, size: 0.045 + r() ** 2 * (rugged ? 0.17 : 0.1) }));
		if (rugged) { // une mer = quelques taches rondes qui se touchent
			s.maria = Array.from({ length: 6 }, () => ({ lat: (r() - 0.5) * 2, lon: r() * TAU })).flatMap((m) =>
				Array.from({ length: 5 }, () => ({ lat: m.lat + (r() - 0.5) * 0.5, lon: m.lon + (r() - 0.5) * 0.8, size: 0.12 + r() * 0.2 })));
		} else {
			const tones = [scale(s.color, 0.62), scale(s.color, 0.8), s.color, mix(s.color, WHITE, 0.24), mix(s.color, WHITE, 0.42)];
			s.bands = [];
			for (let h = -0.93, k = 0; h < 1; h += 0.05 + r() * 0.17) {
				k = (k + 1 + Math.floor(r() * (tones.length - 1))) % tones.length; // jamais deux fois la même de suite
				s.bands.push({ to: h, color: tones[k] });
			}
			s.bands.push({ to: 9, color: tones[0] });
		}
		if (s.wip) s.cracks = Array.from({ length: 6 }, () => ({ t: -1e9, pts: randomPath(r, (r() - 0.5) * 2.4, r() * TAU, 9, 0.13, 0.17, 1.2) }));
	},
	draw(s, time) {
		const c = s.ctx, { cx, cy, R } = s, spin = spinOf(s, time);
		ground(s);
		const spot = (f: { lat: number; lon: number; size: number }, k = 1, shift = 0) => {
			const [x, y, z] = fromLatLon(f.lat, f.lon, spin);
			if (z < 0.08) return;
			const rr = f.size * R, a = Math.atan2(y, x), px = cx + x * R + SUN[0] * rr * shift * z, py = cy + y * R + SUN[1] * rr * shift * z;
			c.moveTo(px + Math.cos(a) * rr * k * z, py + Math.sin(a) * rr * k * z);
			c.ellipse(px, py, rr * k * z, rr * k, a, 0, TAU);
		};
		if (s.maria) { c.beginPath(); s.maria.forEach((m) => spot(m)); c.fillStyle = rgba(scale(s.color, 0.8)); c.fill(); }
		// Cratère : la paroi en face du soleil est claire, le fond et l'autre paroi sont dans l'ombre
		c.beginPath(); s.craters!.forEach((k) => spot(k)); c.fillStyle = rgba(mix(s.color, WHITE, 0.4)); c.fill();
		c.beginPath(); s.craters!.forEach((k) => spot(k, 0.86, 0.16)); c.fillStyle = rgba(scale(s.color, 0.58)); c.fill();
		night(s);
		if (s.cracks) drawLava(s, time, spin);
	},
	// Le drone part d'un point visible et balaie un tracé courbe…
	aim(s, time) {
		const d = s.drone!;
		d.target = pickFront(s, time);
		d.path = randomPath(s.rnd, d.target[0], d.target[1], 12, 0.07, 0.09, 0.9);
	},
	// … qui devient une fissure ; les plus anciennes se referment
	weld(s, time) {
		const d = s.drone!;
		if (!d.path) return;
		s.cracks!.push({ t: time, pts: d.path });
		s.cracks = s.cracks!.slice(-12);
	},
};
