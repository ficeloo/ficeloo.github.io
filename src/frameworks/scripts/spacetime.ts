// Quadrillage d'espace-temps derrière les points forts (Highlights.astro) : une toile en vue
// isométrique (des losanges, lignes à 30°), que chaque étoile creuse selon sa taille. Dessiné une fois, puis seulement quand la case change de taille :
// il lit la place réelle des étoiles, donc il les suit sur toutes les largeurs d'écran.

const CELL = 26; // hauteur d'un losange, en px (sa largeur : 1,73 fois plus)
const SLOPE = Math.tan(Math.PI / 6); // vue isométrique : les deux familles de lignes montent et descendent à 30°
const SQUASH = SLOPE; // un rond posé sur la toile se voit aplati d'autant : même chose pour les creux
const SEG = 4.5; // largeur d'un morceau de ligne
const LEVELS = 6; // paliers d'opacité : un seul tracé par palier

interface Well { x: number; y: number; depth: number; width: number }

function draw(plate: HTMLElement, cv: HTMLCanvasElement) {
	const box = plate.getBoundingClientRect(), W = plate.clientWidth, H = plate.clientHeight, dpr = Math.min(devicePixelRatio || 1, 2);
	if (!W || (cv.width === Math.round(W * dpr) && cv.height === Math.round(H * dpr))) return;
	cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
	const c = cv.getContext('2d')!;
	c.setTransform(dpr, 0, 0, dpr, 0, 0);
	c.lineWidth = 1;
	c.strokeStyle = getComputedStyle(cv).color;

	// Chaque étoile est au fond de son creux : la toile y descend de « depth »
	const wells = [...plate.querySelectorAll<HTMLElement>('[data-mass]')].map((el): Well => {
		const r = el.getBoundingClientRect(), depth = r.width * 3.2;
		return { x: r.left + r.width / 2 - box.left - plate.clientLeft, y: r.top + r.height / 2 - box.top - plate.clientTop - depth, depth, width: 14 + r.width * 2.2 };
	});
	const bend = (x: number, y: number): [number, number, number] => {
		let dx = 0, dy = 0;
		for (const w of wells) {
			const u = (x - w.x) / w.width, v = (y - w.y) / (w.width * SQUASH), k = 1 / (1 + u * u + v * v);
			dy += w.depth * k; dx -= (x - w.x) * k * 0.35; // la toile descend, et ses mailles se resserrent vers la masse
		}
		return [x + dx, y + dy, dy];
	};

	const paths = Array.from({ length: LEVELS }, () => new Path2D());
	const line = (n: number, at: (i: number) => [number, number]) => {
		let prev = bend(...at(0));
		for (let i = 1; i <= n; i++) {
			const p = bend(...at(i)), level = Math.min(LEVELS - 1, Math.floor(((p[2] + prev[2]) / 2 / 30) * LEVELS));
			paths[level].moveTo(prev[0], prev[1]); paths[level].lineTo(p[0], p[1]);
			prev = p;
		}
	};
	// Un peu plus haut que la case : le bord de la toile ne se voit pas quand elle descend
	const top = -4 * CELL, rise = W * SLOPE;
	for (let y0 = top - Math.ceil(rise / CELL) * CELL; y0 < H + rise; y0 += CELL) for (const dir of [1, -1]) {
		// La ligne part de y0 au bord gauche ; on ne trace que sa partie visible
		const a = (top - y0) / (dir * SLOPE), b = (H - y0) / (dir * SLOPE), from = Math.max(-SEG, Math.min(a, b)), to = Math.min(W + SEG, Math.max(a, b));
		if (to > from) line(Math.ceil((to - from) / SEG), (i) => [from + i * SEG, y0 + dir * SLOPE * (from + i * SEG)]);
	}
	// À peine visible au loin (et derrière les textes), plus net au bord des creux
	paths.forEach((p, i) => { c.globalAlpha = 0.1 + 0.42 * (i / (LEVELS - 1)); c.stroke(p); });
}

export function mountSpacetime() {
	document.querySelectorAll<HTMLCanvasElement>('canvas[data-spacetime]').forEach((cv) => {
		const plate = cv.parentElement!;
		new ResizeObserver(() => draw(plate, cv)).observe(plate);
	});
}
