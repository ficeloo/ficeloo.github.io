// Lunes de la section À propos : une petite sphère de roche par projet, à peine teintée de la couleur de sa
// planète, éclairée par le même soleil que la planète centrale (elles ont donc la même phase qu'elle).

import { clamp, hash } from '../../domain/math';

type RGB = [number, number, number];
const SIZE = 72; // px de l'image, réduite à l'affichage

/** Bruit lissé sur la surface : grandes taches sombres (mers) et grain. */
function noise(x: number, y: number, seed: number) {
	const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v);
	const h = (a: number, b: number) => hash(a * 12.7 + b * 78.2 + seed * 3.1);
	return (h(i, j) * (1 - su) + h(i + 1, j) * su) * (1 - sv) + (h(i, j + 1) * (1 - su) + h(i + 1, j + 1) * su) * sv;
}

/** sun : direction du soleil (x droite, y haut, z vers nous) ; rock et night : couleurs du site. */
export function paintMoon(color: RGB, rock: RGB, night: RGB, sun: RGB, seed: number): HTMLCanvasElement {
	const cv = document.createElement('canvas');
	cv.width = cv.height = SIZE;
	const c = cv.getContext('2d')!, img = c.createImageData(SIZE, SIZE), R = SIZE / 2 - 1, l = Math.hypot(...sun);
	const craters = Array.from({ length: 9 }, (_, i) => ({ x: hash(seed * 9 + i) * 1.7 - 0.85, y: hash(seed * 5 + i * 2.3) * 1.7 - 0.85, r: 0.09 + 0.2 * hash(seed + i * 7.7) ** 2 }));
	for (let j = 0; j < SIZE; j++) for (let i = 0; i < SIZE; i++) {
		const x = (i + 0.5 - SIZE / 2) / R, y = -(j + 0.5 - SIZE / 2) / R, d = Math.hypot(x, y);
		if (d > 1 + 1 / R) continue;
		const z = Math.sqrt(Math.max(0, 1 - d * d));
		let nx = x, ny = y, tone = 0.72 + 0.4 * noise(x * 2.2 + 9, y * 2.2 + 9, seed) - 0.12 * noise(x * 9 + 40, y * 9 + 40, seed);
		for (const k of craters) { // bord relevé : la pente penche la normale
			const e = Math.hypot(x - k.x, y - k.y) / k.r;
			if (e < 1) { const s = 0.75 * Math.sin(e * Math.PI) * z; nx += (s * (k.x - x)) / k.r; ny += (s * (k.y - y)) / k.r; tone *= 0.9; }
		}
		const lit = clamp((nx * sun[0] + ny * sun[1] + z * sun[2]) / l, 0, 1) ** 0.8, o = (j * SIZE + i) * 4;
		for (let q = 0; q < 3; q++) img.data[o + q] = clamp(night[q] * 1.3 * (1 - lit) + (rock[q] * 0.35 + color[q] * 0.65) * tone * lit * 1.1, 0, 255);
		img.data[o + 3] = 255 * clamp((1 - d) * R + 0.5, 0, 1);
	}
	c.putImageData(img, 0, 0);
	return cv;
}
