// Planète d'un projet : un astre par projet, sa stack en satellites, sa signature en orbite.
// Utilisée par les pages projet (PlanetScene.astro) et la vue rapprochée de la star map (star-map/zoom.ts).
//
// - Le système (catégorie) donne la technique de rendu, un fichier par système :
//   Game = rocky.ts (cratères), Graphics = facets.ts (low-poly), Web = plated.ts (plaques + anneaux),
//   IRL = neon.ts (ville de nuit couverte d'enseignes au néon).
// - Le projet donne son « ADN » (data-* posés par PlanetScene.astro) : couleur (token
//   --planet-<slug>), graine, signature (signatures.ts), ceinture, nombre d'anneaux, enseignes.
// - Un projet In progress a un drone de chantier au travail (drone.ts), avec un geste propre au système.
//
// Ce fichier monte la scène et dessine chaque image dans l'ordre : derrière la planète, la planète, devant.

import { frameGap } from '../frame-pace';
import { C, TAU, proj, reduce, rgba, seeded, tokenOr, type PlanetSystem, type Scene } from './kit';
import { systemKey } from '../../../adapters/system-colors';
import { buildLayers } from './atmosphere';
import { drawBelt, drawSignature, orbitEllipse } from './orbit';
import { drawBuilder, drawFreeDrone, droneUpdate, newDrone } from './drone';
import { rocky } from './rocky';
import { facets } from './facets';
import { plated, drawRings } from './plated';
import { neon } from './neon';

/** Système de la star map (category de projects.ts) → rendu de sa planète. */
const SYSTEMS: Record<string, PlanetSystem> = { Game: rocky, Graphics: facets, Web: plated, IRL: neon };

/** L'astre d'un projet d'après ses data-* : couleurs, relief, anneaux, ceinture (sans satellites ni drone). */
export function newScene(ds: DOMStringMap, cv: HTMLCanvasElement): Scene {
	const s: Scene = {
		cv, ctx: cv.getContext('2d')!,
		sys: SYSTEMS[ds.system ?? ''] ?? rocky,
		color: tokenOr(`--planet-${ds.slug}`, C.secondary), // projet sans token : vert-gris du site
		ringColor: tokenOr(`--planet-${ds.slug}-ring`, C.accent), // anneaux Web : orange par défaut
		atmo: tokenOr(`--system-${systemKey(ds.system ?? '')}`, C.secondary), // système sans token : vert-gris du site
		wip: 'wip' in ds,
		rnd: seeded(Number(ds.seed) || 11),
		W: 0, H: 0, R: 0, cx: 0, cy: 0,
		orbitStart: 'belt' in ds ? 0.78 : 0.72,
		sats: [],
		signature: ds.signature ?? 'moon',
		sigDir: 'retrograde' in ds ? -1 : 1,
		sigR: 'belt' in ds ? 0.63 : 0.55,
	};
	s.sys.init?.(s, ds);
	if ('belt' in ds) s.belt = Array.from({ length: 170 }, () => ({ r: 0.57 + s.rnd() * 0.12, a0: s.rnd() * TAU, size: 0.6 + s.rnd() ** 3 * 1.8 }));
	return s;
}

/** La scène complète d'une page projet : l'astre, sa stack en satellites, son drone de chantier. */
function setup(box: HTMLElement): Scene {
	const s = newScene(box.dataset, box.querySelector('canvas')!);
	s.sats = [...box.querySelectorAll<HTMLElement>('[data-sat]')].map((el, i) => ({ el, r: s.orbitStart + i * 0.12, a0: i * 2.1 + 0.6 }));
	if (s.wip && s.sys.builder) s.builder = { pos: [0, -1.4, 0], target: [0, 0, 1], firing: false, alpha: () => 1 };
	else if (s.wip) s.drone = newDrone();
	box.toggleAttribute('data-live', true);
	return s;
}

function resize(s: Scene, box: HTMLElement) {
	const dpr = devicePixelRatio || 1;
	s.W = box.clientWidth; s.H = box.clientHeight;
	s.cv.width = Math.round(s.W * dpr); s.cv.height = Math.round(s.H * dpr);
	s.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
	s.R = Math.min(s.W, s.H) * 0.3;
	s.cx = s.W * 0.5; s.cy = s.H * 0.44;
	buildLayers(s, dpr);
}

const TRAIL = 16; // morceaux de la traînée d'un satellite

function frame(s: Scene, ms: number) {
	if (!s.W) return;
	const c = s.ctx, time = reduce ? 0 : ms / 1000;
	c.clearRect(0, 0, s.W, s.H);
	const angles = s.sats.map((o) => o.a0 + time * 0.55 * Math.pow(o.r / 0.52, -1.5));
	const sats = s.sats.map((o, i) => proj(s, o.r, angles[i]));
	// Un satellite et sa traînée, comme les lunes d'À propos ; chaque morceau passe devant ou derrière la planète
	const satellites = (front: boolean) => s.sats.forEach((o, i) => {
		c.lineCap = 'round';
		for (let k = TRAIL; k > 0; k--) {
			const a = proj(s, o.r, angles[i] - k * 0.03), b = proj(s, o.r, angles[i] - (k - 1) * 0.03);
			if (b[2] > 0 !== front) continue;
			const f = 1 - k / TRAIL;
			c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]);
			c.strokeStyle = rgba(C.accent, f * (front ? 0.75 : 0.35)); c.lineWidth = 0.6 + 2.4 * f; c.stroke();
		}
		c.lineCap = 'butt';
		const [x, y, d] = sats[i];
		if (d > 0 !== front) return;
		c.beginPath(); c.arc(x, y, front ? 3.6 : 2.8, 0, TAU); c.fillStyle = rgba(C.accent, front ? 1 : 0.5); c.fill();
	});
	if (s.drone) droneUpdate(s, time);

	// Arrière-plan : moitiés arrière des orbites, de la ceinture, des anneaux ; ce qui est derrière la planète
	c.lineWidth = 1; c.setLineDash([3, 5]); c.strokeStyle = rgba(C.secondary, 0.45);
	s.sats.forEach((o) => orbitEllipse(s, o.r, false));
	c.setLineDash([]);
	if (s.rings) drawRings(s, time, false);
	if (s.belt) drawBelt(s, time, false);
	drawSignature(s, time, false);
	if (s.drone) drawFreeDrone(s, time, false);
	if (s.builder) drawBuilder(s, time, false);
	satellites(false);

	// Planète
	c.save();
	if (s.sys.disc) { c.beginPath(); c.arc(s.cx, s.cy, s.R, 0, TAU); c.clip(); }
	s.sys.draw(s, time);
	c.restore();

	// Premier plan
	if (s.rings) drawRings(s, time, true);
	if (s.belt) drawBelt(s, time, true);
	drawSignature(s, time, true);
	if (s.drone) drawFreeDrone(s, time, true);
	if (s.builder) drawBuilder(s, time, true);
	c.setLineDash([3, 5]); c.strokeStyle = rgba(C.secondary, 0.7); c.lineWidth = 1;
	s.sats.forEach((o) => orbitEllipse(s, o.r, true));
	c.setLineDash([]);
	satellites(true);

	// Étiquettes des satellites (HTML) : estompées derrière, masquées derrière le disque
	s.sats.forEach((o, i) => {
		const [x, y, d] = sats[i];
		const hidden = d <= 0 && Math.hypot(x - s.cx, y - s.cy) < s.R * 1.05;
		o.el.style.transform = `translate(${x}px, ${y - 16}px) translate(-50%, -50%)`;
		o.el.style.opacity = d > 0 ? '1' : hidden ? '0' : '0.45';
		o.el.style.zIndex = d > 0 ? '2' : '0';
	});
}

// ---------- Montage ----------

/** Une planète montée sur un élément [data-planet-scene] (ADN lu dans ses data-*). */
export interface Planet {
	box: HTMLElement;
	resize(): void;
	frame(ms: number): void;
}

export function createPlanet(box: HTMLElement): Planet {
	const s = setup(box);
	resize(s, box);
	return { box, resize: () => resize(s, box), frame: (ms) => frame(s, ms) };
}

/** Pages projet : anime les planètes visibles (pause hors écran, 30 images/s en tactile ou fenêtre inactive, figées en mouvement réduit). */
export function animatePlanets(boxes: Iterable<HTMLElement>) {
	const planets = [...boxes].map(createPlanet);
	if (!planets.length) return;
	const visible = new Set<Planet>();
	const io = new IntersectionObserver((entries) => entries.forEach((e) => {
		const p = planets.find((pl) => pl.box === e.target);
		if (p) e.isIntersecting ? visible.add(p) : visible.delete(p);
	}));
	planets.forEach((p) => { io.observe(p.box); p.frame(performance.now()); });
	new ResizeObserver(() => planets.forEach((p) => { p.resize(); p.frame(performance.now()); })).observe(document.body);
	if (reduce) return;
	let last = 0;
	const loop = (ms: number) => {
		if (ms - last > frameGap()) { last = ms; visible.forEach((p) => p.frame(ms)); }
		requestAnimationFrame(loop);
	};
	requestAnimationFrame(loop);
}
