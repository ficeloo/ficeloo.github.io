// La planète d'un projet en petit : même graine, même technique et même couleur que sur sa page, sans
// satellites ni étiquettes. Sert de signe au projet partout sur le site : cartes de l'accueil, lunes de
// la section À propos (home-planet.ts), mini-carte des pages projet, nœuds et liste de la star map.
//
// Dessinée au moins à MIN_R pixels de rayon puis réduite : ses détails se fondent au lieu de fourmiller.

import { newScene } from './index';
import { atmoEdge, rim } from './atmosphere';
import { drawBelt } from './orbit';
import { drawRings } from './plated';
import { TAU, reduce, type Scene } from './kit';
import { frameGap } from '../frame-pace';

/** Demi-côté de l'image, en rayons de planète : la place des anneaux et de la ceinture. */
export const MINI_EXT = 1.45;
const MIN_R = 34;

export interface Mini { cv: HTMLCanvasElement; draw(ms: number): void }

/** Une miniature de rayon r (px réels) sur son canvas ; dna = les data-* du projet (planet-dna.ts). */
export function createMini(dna: DOMStringMap, r: number, cv = document.createElement('canvas')): Mini {
	const s: Scene = newScene(dna, cv);
	s.R = Math.max(MIN_R, r);
	cv.width = cv.height = Math.ceil(s.R * MINI_EXT * 2);
	s.cx = s.cy = cv.width / 2;
	return {
		cv,
		draw(ms) {
			const c = s.ctx, time = reduce ? 0 : ms / 1000;
			c.clearRect(0, 0, cv.width, cv.height);
			if (s.rings) drawRings(s, time, false);
			if (s.belt) drawBelt(s, time, false);
			c.save();
			if (s.sys.disc) { c.beginPath(); c.arc(s.cx, s.cy, s.R, 0, TAU); c.clip(); }
			s.sys.draw(s, time);
			c.restore();
			if (s.sys.disc) { if (!s.wip) atmoEdge(s); rim(s); }
			if (s.rings) drawRings(s, time, true);
			if (s.belt) drawBelt(s, time, true);
		},
	};
}

/** Redessine des miniatures à tour de rôle, une par image : elles tournent lentement, sans peser. */
export function turnMinis(minis: () => Mini[]) {
	let i = 0;
	return (ms: number) => {
		const list = minis();
		if (list.length) list[i++ % list.length].draw(ms);
	};
}

/** Monte les miniatures posées dans la page (MiniPlanet.astro) et fait tourner celles qui sont visibles. */
export function mountMinis(root: ParentNode = document) {
	const boxes = [...root.querySelectorAll<HTMLCanvasElement>('canvas[data-mini-planet]')];
	if (!boxes.length) return;
	const minis = new Map<Element, Mini>();
	const visible = new Set<Mini>();
	const io = new IntersectionObserver((entries) => entries.forEach((e) => {
		let mini = minis.get(e.target);
		if (!e.isIntersecting) { if (mini) visible.delete(mini); return; }
		if (!mini) { // montée à sa première apparition, à la taille affichée
			const cv = e.target as HTMLCanvasElement;
			mini = createMini(cv.dataset, (cv.clientWidth / 2 / MINI_EXT) * Math.min(devicePixelRatio || 1, 2), cv);
			minis.set(cv, mini);
			mini.draw(performance.now());
			cv.toggleAttribute('data-on', true);
		}
		visible.add(mini);
	}), { rootMargin: '100px' });
	boxes.forEach((b) => io.observe(b));
	if (reduce) return;
	const turn = turnMinis(() => [...visible]);
	let last = 0;
	const loop = (ms: number) => {
		if (ms - last > frameGap()) { last = ms; turn(ms); }
		requestAnimationFrame(loop);
	};
	requestAnimationFrame(loop);
}
