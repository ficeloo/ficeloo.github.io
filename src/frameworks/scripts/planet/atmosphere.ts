// Lumière de la planète, comme sur celle d'À propos : soleil derrière à droite, nuit en paliers nets et
// fin liseré d'air côté soleil, à la couleur du système. Rien ne tourne ici : la couche est calculée une
// fois par taille, puis recopiée à chaque image par-dessus la surface (avant ce qui brille la nuit).

import { C, SUN, WHITE, cP, cT, dayAt, mix, sP, sT, type RGB, type Scene } from './kit';
import { clamp, smoothstep } from '../../../domain/math';

const NIGHT = 0.8; // opacité de la nuit pleine : la surface s'y devine encore

/** Une image du disque (côté 2 R + 2 px), point par point : x, y, z de la sphère → couleur et opacité. */
function layer(s: Scene, dpr: number, at: (x: number, y: number, z: number, d: number) => [RGB, number]) {
	const r = s.R * dpr, half = Math.ceil(r) + 1, n = half * 2;
	const cv = document.createElement('canvas');
	cv.width = cv.height = n;
	const c = cv.getContext('2d')!, img = c.createImageData(n, n);
	for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
		let x = (i + 0.5 - half) / r, y = (j + 0.5 - half) / r;
		const d = Math.hypot(x, y);
		if (d > 1 + 2 / r) continue;
		if (d > 1) { x /= d; y /= d; } // juste au-delà du bord : même valeur que le bord (le disque est découpé ensuite)
		const [col, a] = at(x, y, Math.sqrt(Math.max(0, 1 - d * d)), Math.min(1, d)), o = (j * n + i) * 4;
		img.data[o] = col[0]; img.data[o + 1] = col[1]; img.data[o + 2] = col[2]; img.data[o + 3] = a * 255;
	}
	c.putImageData(img, 0, 0);
	return { cv, half: half / dpr };
}

/** Prépare les couches d'une planète à sa taille : la nuit, et les bandes de couleur si le système en a. */
export function buildLayers(s: Scene, dpr: number) {
	const size = s.R * dpr;
	if (!s.sys.disc || !size || s.layers?.size === size) return;
	const px = 1 / size, flat = Math.hypot(SUN[0], SUN[1]), air = mix(s.atmo, WHITE, 0.55);
	const night = layer(s, dpr, (x, y, z, d) => {
		const dark = (1 - dayAt(x * SUN[0] + y * SUN[1] + z * SUN[2], px)) * NIGHT;
		// Liseré : le plus épais face au soleil, il s'affine jusqu'à disparaître
		const w = 0.018 * clamp(((x * SUN[0] + y * SUN[1]) / flat / (d || 1) + 0.1) / 0.8, 0, 1);
		const rim = w > 0 ? smoothstep(1 - w - px, 1 - w + px, d) * clamp(w / px, 0, 1) * 0.75 : 0;
		const a = rim + dark * (1 - rim);
		return [a ? mix(C.deep, air, rim / a) : air, a];
	});
	const bands = s.bands && layer(s, dpr, (x, y, z) => {
		const h = (x * sT - y * cT) * cP + z * sP; // hauteur sur l'axe des pôles (sinus de la latitude)
		const i = s.bands!.findIndex((b) => h <= b.to), b = s.bands![i], up = s.bands![i + 1];
		return [up ? mix(b.color, up.color, smoothstep(b.to - px, b.to + px, h)) : b.color, 1];
	});
	s.layers = { size, night, bands };
}

const put = (s: Scene, l?: { cv: HTMLCanvasElement; half: number }) => l && s.ctx.drawImage(l.cv, s.cx - l.half, s.cy - l.half, l.half * 2, l.half * 2);

/** Sol de la planète : ses bandes, sinon une teinte à plat. */
export function ground(s: Scene, color = s.color) {
	if (s.layers?.bands) { put(s, s.layers.bands); return; }
	s.ctx.fillStyle = `rgb(${color.map(Math.round).join(',')})`;
	s.ctx.fillRect(s.cx - s.R - 1, s.cy - s.R - 1, 2 * s.R + 2, 2 * s.R + 2);
}
/** La nuit et le liseré, par-dessus la surface. */
export const night = (s: Scene) => put(s, s.layers?.night);
