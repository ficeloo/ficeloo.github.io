// Objets emblématiques des projets, en orbite autour de leur planète (champ planet.signature de projects.ts).
// Chaque objet est dessiné centré, sz ≈ sa demi-taille en px ; color = couleur de la planète du projet.

import { C, TAU, WHITE, mix, reduce, rgba, tokenOr, type RGB } from './kit';

// Couleurs du bonhomme de HumanGL (celles de woman), lues dans tokens.css
const FIGURE = { torso: tokenOr('--figure-torso', C.text), arms: tokenOr('--figure-arms', C.text), legs: tokenOr('--figure-legs', C.muted) };

export const SIGNATURES: Record<string, (c: CanvasRenderingContext2D, sz: number, t: number, color: RGB) => void> = {
	ship(c, sz, t) { // vaisseau vectoriel façon Asteroids
		c.beginPath(); c.moveTo(sz, 0); c.lineTo(-0.7 * sz, 0.6 * sz); c.lineTo(-0.35 * sz, 0); c.lineTo(-0.7 * sz, -0.6 * sz); c.closePath();
		c.fillStyle = rgba(C.deep, 0.9); c.fill();
		c.strokeStyle = rgba(C.text); c.lineWidth = 1.3; c.stroke();
		const f = 0.5 + 0.5 * Math.sin(t * 30);
		c.beginPath(); c.moveTo(-0.45 * sz, 0.22 * sz); c.lineTo(-(0.8 + 0.4 * f) * sz, 0); c.lineTo(-0.45 * sz, -0.22 * sz);
		c.strokeStyle = rgba(C.accent); c.stroke();
	},
	teapot(c, sz, t) { // théière de l'Utah en low-poly, qui culbute
		c.rotate(t * 0.6);
		const a = rgba(C.text, 0.85), b = rgba(C.muted);
		c.beginPath(); c.moveTo(-0.7 * sz, 0.1 * sz); c.lineTo(-0.5 * sz, -0.4 * sz); c.lineTo(0.5 * sz, -0.4 * sz); c.lineTo(0.7 * sz, 0.1 * sz); c.lineTo(0.45 * sz, 0.5 * sz); c.lineTo(-0.45 * sz, 0.5 * sz); c.closePath();
		c.fillStyle = a; c.fill();
		c.beginPath(); c.moveTo(0, 0.1 * sz); c.lineTo(0.7 * sz, 0.1 * sz); c.lineTo(0.45 * sz, 0.5 * sz); c.lineTo(-0.45 * sz, 0.5 * sz); c.lineTo(-0.7 * sz, 0.1 * sz); c.closePath();
		c.fillStyle = b; c.fill();
		c.beginPath(); c.moveTo(0.6 * sz, -0.05 * sz); c.lineTo(1.15 * sz, -0.5 * sz); c.lineTo(1.05 * sz, -0.3 * sz); c.lineTo(0.68 * sz, 0.2 * sz); c.closePath(); c.fillStyle = a; c.fill();
		c.beginPath(); c.moveTo(-0.62 * sz, -0.2 * sz); c.lineTo(-1.05 * sz, -0.1 * sz); c.lineTo(-0.95 * sz, 0.3 * sz); c.lineTo(-0.6 * sz, 0.3 * sz);
		c.strokeStyle = b; c.lineWidth = Math.max(1.5, sz * 0.18); c.stroke();
		c.beginPath(); c.moveTo(-0.25 * sz, -0.4 * sz); c.lineTo(0, -0.62 * sz); c.lineTo(0.25 * sz, -0.4 * sz); c.closePath(); c.fillStyle = b; c.fill();
	},
	station(c, sz, t) { // station orbitale : module central + panneaux solaires
		c.rotate(t * 0.4);
		c.fillStyle = rgba(C.secondary); c.fillRect(-1.15 * sz, -0.28 * sz, 0.75 * sz, 0.56 * sz); c.fillRect(0.4 * sz, -0.28 * sz, 0.75 * sz, 0.56 * sz);
		c.strokeStyle = rgba(C.text, 0.6); c.lineWidth = 0.8; c.beginPath(); c.moveTo(-0.4 * sz, 0); c.lineTo(0.4 * sz, 0); c.stroke();
		c.fillStyle = rgba(C.text); c.fillRect(-0.3 * sz, -0.3 * sz, 0.6 * sz, 0.6 * sz);
		c.fillStyle = rgba(C.accent); c.fillRect(-0.1 * sz, -0.1 * sz, 0.2 * sz, 0.2 * sz);
	},
	beacon(c, sz, t) { // balise : feu orange qui clignote
		c.fillStyle = rgba(C.text); c.beginPath(); c.arc(0, 0, 0.4 * sz, 0, TAU); c.fill();
		c.strokeStyle = rgba(C.text); c.lineWidth = 1; c.beginPath(); c.moveTo(0, -0.4 * sz); c.lineTo(0, -sz); c.stroke();
		const on = reduce || Math.sin(t * 4) > 0;
		c.beginPath(); c.arc(0, -sz, 0.22 * sz, 0, TAU); c.fillStyle = rgba(C.accent, on ? 1 : 0.25); c.fill();
		if (on) { c.beginPath(); c.arc(0, -sz, 0.6 * sz, 0, TAU); c.fillStyle = rgba(C.accent, 0.18); c.fill(); }
	},
	moon(c, sz) { // petite lune
		const g = c.createRadialGradient(-0.25 * sz, -0.25 * sz, 0, 0, 0, 0.6 * sz);
		g.addColorStop(0, rgba(mix(C.muted, WHITE, 0.4))); g.addColorStop(1, rgba(mix(C.muted, C.deep, 0.6)));
		c.beginPath(); c.arc(0, 0, 0.6 * sz, 0, TAU); c.fillStyle = g; c.fill();
	},
	mic(c, sz, t) { // micro de radio qui se balance, voyant rouge « en direct »
		c.rotate(Math.sin(t * 0.8) * 0.25);
		c.strokeStyle = rgba(C.muted); c.lineWidth = Math.max(1.2, sz * 0.12);
		c.beginPath(); c.arc(0, -0.1 * sz, 0.55 * sz, 0.15, Math.PI - 0.15); c.stroke();
		c.beginPath(); c.moveTo(0, 0.45 * sz); c.lineTo(0, 0.95 * sz); c.stroke();
		c.fillStyle = rgba(C.text); c.beginPath(); c.roundRect(-0.36 * sz, -1 * sz, 0.72 * sz, 1.15 * sz, 0.36 * sz); c.fill();
		c.strokeStyle = rgba(C.deep, 0.55); c.lineWidth = 0.8;
		for (let k = 0; k < 4; k++) { const y = -0.78 * sz + k * 0.17 * sz; c.beginPath(); c.moveTo(-0.3 * sz, y); c.lineTo(0.3 * sz, y); c.stroke(); }
		c.fillStyle = rgba(C.accent, reduce || Math.sin(t * 3) > -0.3 ? 1 : 0.3); c.beginPath(); c.arc(0, -0.05 * sz, 0.09 * sz, 0, TAU); c.fill();
	},
	figure(c, sz, t, color) { // woman de HumanGL qui marche, de profil, face à droite : chaque membre = 2 os, l'enfant suit son parent (pile de matrices)
		c.scale(1.3, 1.3); // silhouette fine : un peu plus grande pour peser autant que les autres objets
		const p = reduce ? 0.6 : t * 4; // phase du pas
		// Un cube = un rectangle cerné de sombre, comme les rendus du README : il se détache même sur la planète verte
		c.strokeStyle = rgba(C.deep, 0.9); c.lineWidth = Math.max(1, sz * 0.06); c.lineJoin = 'round';
		const box = (x: number, y: number, w: number, h: number, fill: RGB) => { c.fillStyle = rgba(fill); c.strokeRect(x, y, w, h); c.fillRect(x, y, w, h); };
		const limb = (y: number, a1: number, a2: number, len: number, w: number, fill: RGB) => {
			c.save(); c.translate(0, y); c.rotate(a1); box(-w / 2, 0, w, len, fill); // os parent
			c.translate(0, len); c.rotate(a2); box(-w / 2, 0, w, len, fill); c.restore(); // os enfant, au bout du parent
		};
		const shade = (col: RGB, back: boolean) => (back ? mix(col, C.deep, 0.45) : col); // membre du fond, plus sombre
		// s = ±1 : les deux côtés en opposition
		const leg = (s: number, back: boolean) => limb(0.1 * sz, -Math.sin(p) * 0.5 * s, Math.max(0, Math.sin(p + 1.2) * s) * 0.8, 0.44 * sz, 0.22 * sz, shade(FIGURE.legs, back));
		const arm = (s: number, back: boolean) => limb(-0.55 * sz, Math.sin(p) * 0.45 * s, -0.35, 0.34 * sz, 0.16 * sz, shade(FIGURE.arms, back));
		c.translate(0, -Math.abs(Math.cos(p)) * 0.06 * sz); // petit rebond à chaque pas
		arm(-1, true); leg(-1, true); // côté du fond
		box(-0.2 * sz, -0.62 * sz, 0.4 * sz, 0.74 * sz, FIGURE.torso); // torse : la racine
		box(-0.17 * sz, -1 * sz, 0.34 * sz, 0.34 * sz, color); // tête, du vert de la planète
		leg(1, false); arm(1, false);
	},
	clock(c, sz, t, color) { // réveil d'Endgame (le thème « Count Down ») : la grande aiguille tourne à l'envers
		c.fillStyle = rgba(C.muted); // les deux cloches et les pieds
		for (const s of [-1, 1]) {
			c.beginPath(); c.arc(s * 0.48 * sz, -0.62 * sz, 0.24 * sz, Math.PI, TAU); c.fill();
			c.fillRect(s * 0.42 * sz - 0.06 * sz, 0.5 * sz, 0.12 * sz, 0.28 * sz);
		}
		c.beginPath(); c.arc(0, 0, 0.66 * sz, 0, TAU); c.fillStyle = rgba(color); c.fill(); // boîtier, de la couleur de la planète
		c.beginPath(); c.arc(0, 0, 0.52 * sz, 0, TAU); c.fillStyle = rgba(C.text); c.fill(); // cadran
		c.strokeStyle = rgba(C.deep, 0.9); c.lineCap = 'round';
		const hand = (a: number, len: number, w: number) => { c.lineWidth = Math.max(1, sz * w); c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(a) * len, -Math.cos(a) * len); c.stroke(); };
		const a = reduce ? -0.9 : -t * 1.6; // à rebours
		hand(a / 12 + 2.2, 0.28 * sz, 0.1); // petite aiguille
		hand(a, 0.42 * sz, 0.07); // grande aiguille
	},
	joystick(c, sz, t, color) { // joystick d'arcade (logo GetNextLan) : socle blanc, boule et bouton de la couleur du projet
		c.fillStyle = rgba(C.text); c.beginPath(); c.roundRect(-0.85 * sz, 0.25 * sz, 1.7 * sz, 0.55 * sz, 0.12 * sz); c.fill();
		c.fillStyle = rgba(mix(C.text, C.deep, 0.35)); c.fillRect(-0.8 * sz, 0.62 * sz, 1.6 * sz, 0.14 * sz); // flanc du socle
		c.fillStyle = rgba(color); c.beginPath(); c.ellipse(-0.45 * sz, 0.4 * sz, 0.18 * sz, 0.09 * sz, 0, 0, TAU); c.fill();
		c.save();
		c.translate(0.2 * sz, 0.38 * sz);
		c.rotate(reduce ? 0.2 : Math.sin(t * 2.2) * 0.35); // le manche bouge comme en pleine partie
		c.strokeStyle = rgba(C.muted); c.lineWidth = Math.max(1.5, sz * 0.14);
		c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -0.7 * sz); c.stroke();
		c.fillStyle = rgba(color); c.beginPath(); c.arc(0, -0.92 * sz, 0.32 * sz, 0, TAU); c.fill();
		c.fillStyle = rgba(mix(color, WHITE, 0.6)); c.beginPath(); c.arc(-0.1 * sz, -1.02 * sz, 0.09 * sz, 0, TAU); c.fill(); // reflet
		c.restore();
	},
};
