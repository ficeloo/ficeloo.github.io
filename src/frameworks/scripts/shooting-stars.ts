// Étoiles filantes du Hero, sur le modèle d'un vrai essaim de météores :
// - elles viennent toutes du même point du ciel, le radiant, loin hors de l'écran en haut à
//   gauche : leurs traits sont presque parallèles et s'écartent un peu ;
// - l'éclat monte, culmine vers la fin du trajet, puis s'éteint d'un coup ;
// - la traînée ne suit pas la tête : chaque point s'allume à son passage puis refroidit sur place,
//   du blanc à l'orange. Les plus grandes laissent un sillage pâle pendant une seconde environ ;
// - toutes les tailles, de l'étincelle à la grande traversée (les petites sont les plus nombreuses),
//   partout dans le ciel du Hero et à intervalles irréguliers ;
// - très rarement, un bolide : il traverse tout le ciel, son éclat palpite, des étincelles s'en
//   détachent et son sillage met plusieurs secondes à s'effacer ;
// - autour de la sortie d'un projet, une pluie aux teintes de sa planète : une salve et un bolide pour
//   commencer, puis un ciel qui ne s'arrête plus, avec des vagues et un bolide de temps en temps.

import { hexToRgb } from '../../domain/math';
import { frameGap } from './frame-pace';

type Meteor = {
	x: number; y: number; // départ (px du canvas)
	dx: number; dy: number; // direction
	path: number; // longueur du trajet (px)
	time: number; // durée du trajet (s)
	w: number; // demi-largeur de la tête (px)
	power: number; // éclat, 0 à 1
	wake: number; // sillage qui reste après elle, 0 à 1
	cool: number; // refroidissement de la traînée (s)
	fade: number; // refroidissement du sillage (s)
	samples: number; // points calculés le long de la traînée
	sparks: Spark[] | null; // bolide seulement
	tint: RGB; // couleur une fois refroidie
	age: number; // s
};

/** Étincelle détachée d'un bolide : moment du départ (part du trajet), écart de côté, élan, taille, durée (s). */
type Spark = { at: number; side: number; push: number; w: number; life: number };

/** Vitesse : part de la diagonale du Hero parcourue en une seconde. */
const SPEED = 0.55;
/** Freinage de l'air (1 = vitesse constante). */
const BRAKE = 1.18;
/** Moment du trajet où l'éclat culmine (0 à 1). */
const PEAK = 0.74;
/** Un passage sur FIREBALL_ODDS est un bolide : environ un toutes les cinq minutes. */
const FIREBALL_ODDS = 60;
/** Sous une pluie, bien plus dense : un toutes les 30 à 60 secondes. */
const RAIN_FIREBALL_ODDS = 220;
/** Pluie : un passage sur WAVE_ODDS en entraîne d'autres, presque en même temps. */
const WAVE_ODDS = 20;
/** Pluie : taille de la salve d'arrivée, et rang du bolide dedans. */
const OPENING = 26;
const OPENING_FIREBALL = 9;

type RGB = number[];

/** Teintes d'une pluie, de la couleur de la planète à une version pâle. Les couleurs sombres sont
 *  éclaircies d'abord : elles se perdraient dans le bleu du ciel. */
function shades(hex: string, white: RGB): RGB[] {
	const base = hexToRgb(hex);
	const lift = Math.max(1, 235 / Math.max(...base));
	return [0, 0.15, 0.4].map((t) => base.map((c, i) => c * lift + (white[i] - c * lift) * t));
}

/** Teinte de la pluie d'un projet, lisible en texte sur le ciel. */
export function rainColor(slug: string) {
	const css = getComputedStyle(document.documentElement);
	const [r, g, b] = shades(css.getPropertyValue(`--planet-${slug}`), css.getPropertyValue('--rgb-star').split(',').map(Number))[1].map(Math.round);
	return `rgb(${r}, ${g}, ${b})`;
}

const between = (a: number, b: number) => a + Math.random() * (b - a);

/** Éclat de la tête au moment t du trajet (0 à 1). */
const light = (t: number) => (t < PEAK ? t / PEAK : Math.max(0, (1 - t) / (1 - PEAK)) ** 0.6);

/** Éclat d'un bolide : vif presque tout du long, avec des sursauts, puis il s'éteint. */
const blaze = (t: number) =>
	Math.min(1, t / 0.22) * Math.min(1, Math.max(0, (1 - t) / 0.14)) ** 0.6 * (0.88 + 0.16 * Math.sin(t * 41) * Math.sin(t * 17 + 1));

/**
 * Lance les étoiles filantes dans le canvas, qui couvre `area` ; en pause quand `area` est hors de l'écran.
 * `showers` : les pluies du jour (usecases/showers.ts), aucune la plupart du temps.
 */
export function initShootingStars(area: HTMLElement, canvas: HTMLCanvasElement, showers: { slug: string; peak: boolean }[] = []) {
	const ctx = canvas.getContext('2d');
	if (!ctx) return;
	// Le canvas ne lit pas les variables CSS : on récupère les couleurs une fois.
	const css = getComputedStyle(document.documentElement);
	const rgb = (name: string) => css.getPropertyValue(name).split(',').map(Number);
	const hot = rgb('--rgb-star');
	const planets = showers.map((s) => css.getPropertyValue(`--planet-${s.slug}`).trim()).filter(Boolean);
	const tints = planets.length ? planets.flatMap((hex) => shades(hex, hot)) : [rgb('--rgb-accent')];
	// Attente moyenne entre deux étoiles (s) : une pluie culmine le jour même de la sortie
	const [least, mean] = !planets.length ? [1.4, 4] : showers.some((s) => s.peak) ? [0.04, 0.15] : [0.08, 0.35];
	const rain = planets.length > 0;
	let burst = rain ? OPENING : 0; // étoiles encore à lancer dans la vague en cours
	let opening = burst;
	const tone = (tint: RGB, heat: number, alpha: number) =>
		`rgba(${tint.map((c, i) => Math.round(c + (hot[i] - c) * heat)).join(', ')}, ${alpha.toFixed(3)})`;

	let W = 0, H = 0, dpr = 1;
	let meteors: Meteor[] = [];
	let wait = 0.9; // la première arrive vite
	let count = Math.floor(Math.random() * 1000); // rang dans la suite qui répartit les passages
	let first = true;
	let dirty = false; // quelque chose est dessiné sur le canvas
	const radiant = { x: between(-0.65, -0.45), y: between(-0.7, -0.5) }; // en largeurs et hauteurs du Hero

	new ResizeObserver(() => {
		dpr = Math.min(window.devicePixelRatio || 1, 2);
		const rect = area.getBoundingClientRect();
		W = canvas.width = Math.floor(rect.width * dpr);
		H = canvas.height = Math.floor(rect.height * dpr);
	}).observe(area);

	const anyTint = () => tints[Math.floor(Math.random() * tints.length)];

	/** Vrai si c'est un bolide. */
	function spawn() {
		if (opening > 0 ? OPENING - opening-- === OPENING_FIREBALL : Math.random() * (rain ? RAIN_FIREBALL_ODDS : FIREBALL_ODDS) < 1) {
			spawnFireball();
			return true;
		}
		// Taille de 0 (étincelle) à 1 (grande traversée) ; la première est grande, pour être vue
		const size = first ? between(0.75, 0.95) : rain ? 0.12 + 0.88 * Math.random() ** 1.2 : Math.random() ** 1.7;
		first = false;
		// Milieu du trajet : la suite R2 couvre le ciel sans se répéter ni laisser de trou, un tirage
		// au hasard ferait des paquets
		count++;
		const mx = W * (0.06 + 0.9 * ((count * 0.7549) % 1));
		const my = H * (0.08 + 0.7 * ((count * 0.5698) % 1));
		const rx = mx - W * radiant.x, ry = my - H * radiant.y;
		const far = Math.hypot(rx, ry);
		const dx = rx / far, dy = ry / far;
		const diagonal = Math.hypot(W, H);
		const path = diagonal * (0.09 + 0.45 * size) * between(0.9, 1.1);
		const scale = dpr * Math.min(1.5, Math.max(1, W / dpr / 1440)); // plus épaisse sur grand écran
		meteors.push({
			x: mx - (dx * path) / 2, y: my - (dy * path) / 2, dx, dy, path,
			time: path / (diagonal * SPEED * (rain ? 0.72 : 1) * between(0.88, 1.12)),
			w: (0.7 + 2.1 * size) * scale,
			power: rain ? 0.75 + 0.25 * size : 0.45 + 0.55 * Math.sqrt(size),
			// Sous une pluie, les traînées s'attardent : le ciel en garde plusieurs à la fois
			wake: (rain ? 0.42 : 0.24) * size,
			cool: rain ? 0.34 : 0.2, fade: rain ? 0.7 : 0.75, samples: Math.round(14 + 26 * size), sparks: null, tint: anyTint(), age: 0,
		});
		return false;
	}

	function spawnFireball() {
		// Par le milieu du ciel, d'un bord à l'autre
		const mx = W * between(0.45, 0.55), my = H * between(0.32, 0.46);
		const rx = mx - W * radiant.x, ry = my - H * radiant.y;
		const far = Math.hypot(rx, ry);
		const dx = rx / far, dy = ry / far;
		const path = Math.hypot(W, H) * 1.15;
		const w = 4.2 * dpr * Math.min(1.5, Math.max(0.8, W / dpr / 1440));
		meteors.push({
			x: mx - (dx * path) / 2, y: my - (dy * path) / 2, dx, dy, path,
			time: between(2.1, 2.5), w, power: 1, wake: 0.34, cool: 0.34, fade: 1.6, samples: 80, tint: anyTint(), age: 0,
			sparks: Array.from({ length: 34 }, () => ({
				at: between(0.2, 0.9), side: between(-1, 1) * w * 9, push: between(0.02, 0.07) * path,
				w: w * between(0.2, 0.48), life: between(0.6, 1.3),
			})),
		});
	}

	/** Dessine un météore à son âge actuel ; faux quand il n'en reste rien. */
	function draw({ x, y, dx, dy, path, time, w, power, wake, cool, fade, samples, sparks, tint, age }: Meteor) {
		const color = (heat: number, alpha: number) => tone(tint, heat, alpha);
		const shape = sparks ? blaze : light;
		const t = Math.min(1, age / time);
		const head = 1 - (1 - t) ** BRAKE; // part du trajet déjà parcourue
		const hx = x + dx * path * head, hy = y + dy * path * head;

		// Traînée : chaque point garde l'éclat qu'avait la tête à son passage, puis refroidit
		const [white, slim, thin] = sparks ? [0.75, 0.6, 0.12] : [0.3, 1.5, 0.25]; // un bolide reste blanc plus longtemps, et s'effile
		const at = (i: number) => 1 - (1 - i / samples) ** 1.7; // points plus serrés vers la tête, là où la couleur change vite
		const points: { lit: number; since: number; alpha: number; half: number }[] = [];
		let left = 0;
		for (let i = 0; i <= samples; i++) {
			const passed = 1 - (1 - head * at(i)) ** (1 / BRAKE);
			const since = age - passed * time;
			const lit = power * shape(passed);
			const alpha = Math.min(1, lit * Math.exp(-since / cool) + wake * lit * Math.exp(-since / fade));
			const half = w * (thin + (1 - thin) * Math.exp(-since / (cool * slim))) * Math.min(1, lit * 3);
			points.push({ lit, since, alpha, half });
			left = Math.max(left, alpha);
		}
		if (t === 1 && left < (rain ? 0.04 : 0.012)) return false; // sous une pluie, un sillage si pâle ne se voit plus

		const along = (i: number) => path * head * at(i);
		if (sparks) {
			// Bolide : en dégradé, avec un bout arrondi et sa lueur autour, en deux épaisseurs (le bord paraît flou)
			const trail = ctx!.createLinearGradient(x, y, hx, hy);
			const aura = ctx!.createLinearGradient(x, y, hx, hy);
			let glowing = false; // la lueur s'éteint bien avant la trace
			points.forEach(({ lit, since, alpha }, i) => {
				trail.addColorStop(at(i), color(Math.exp(-since / (cool * white)), alpha));
				const glow = 0.22 * lit * Math.exp(-since / (cool * 0.8));
				glowing ||= glow > 0.012;
				aura.addColorStop(at(i), color(0, glow));
			});
			const front = Math.atan2(dy, dx);
			for (const [fill, wide] of [[aura, 3.2], [aura, 1.9], [trail, 1]] as const) {
				if (fill === aura && !glowing) continue;
				ctx!.fillStyle = fill;
				ctx!.beginPath();
				for (const side of [wide, -wide]) {
					for (let k = 0; k <= samples; k++) {
						const i = side > 0 ? k : samples - k;
						ctx!.lineTo(x + dx * along(i) - dy * points[i].half * side, y + dy * along(i) + dx * points[i].half * side);
					}
					if (side > 0) ctx!.arc(hx, hy, points[samples].half * wide, front + Math.PI / 2, front - Math.PI / 2, true);
				}
				ctx!.fill();
			}
		} else {
			// Les autres : des segments de couleur unie, assez courts pour paraître fondus. Un dégradé par étoile
			// coûte trois fois plus à Firefox (1 ms chacun).
			for (let i = 1; i <= samples; i++) {
				const { since, alpha, half } = points[i];
				if (alpha < 0.012) continue;
				ctx!.strokeStyle = color(Math.exp(-since / (cool * white)), alpha);
				ctx!.lineWidth = half * 2;
				ctx!.beginPath();
				ctx!.moveTo(x + dx * along(i - 1), y + dy * along(i - 1));
				ctx!.lineTo(x + dx * along(i), y + dy * along(i));
				ctx!.stroke();
			}
		}

		// Étincelles : lancées avec le bolide, vite freinées, elles s'éteignent derrière lui
		for (const s of sparks ?? []) {
			const since = age - (1 - (1 - s.at) ** (1 / BRAKE)) * time;
			if (since <= 0 || since >= s.life) continue;
			const slow = 1 - Math.exp(-since * 4);
			const d = path * s.at + s.push * slow;
			ctx!.fillStyle = color(Math.exp(-since * 5), 1 - since / s.life);
			ctx!.beginPath();
			ctx!.arc(x + dx * d - dy * s.side * slow, y + dy * d + dx * s.side * slow, s.w, 0, Math.PI * 2);
			ctx!.fill();
		}

		// Tête : un point blanc et sa lueur, qui suivent l'éclat
		const shine = power * shape(t);
		if (t < 1 && shine > 0.02) {
			ctx!.fillStyle = color(1, Math.min(1, sparks ? shine * 2 : shine));
			ctx!.beginPath();
			ctx!.arc(hx, hy, w * Math.min(1, 0.4 + shine), 0, Math.PI * 2);
			ctx!.fill();
			const r = w * (4 + (sparks ? 12 : 5) * shine);
			const halo = ctx!.createRadialGradient(hx, hy, 0, hx, hy, r);
			halo.addColorStop(0, color(1, 0.6 * shine));
			if (sparks) halo.addColorStop(0.1, color(0.8, 0.5 * shine));
			halo.addColorStop(0.3, color(0, 0.25 * shine));
			halo.addColorStop(1, color(0, 0));
			ctx!.fillStyle = halo;
			ctx!.fillRect(hx - r, hy - r, r * 2, r * 2);
		}
		return true;
	}

	let visible = false;
	let running = false;
	let last = 0;

	function loop(now: number) {
		if (!visible) {
			if (dirty) ctx!.clearRect(0, 0, W, H);
			dirty = false;
			meteors = [];
			running = false;
			return;
		}
		requestAnimationFrame(loop);
		if (now - last <= frameGap()) return;
		const dt = Math.min(0.05, (now - last) / 1000); // pas de bond après une pause
		last = now;
		wait -= dt;
		if (wait <= 0) {
			const fireball = spawn();
			// Après un bolide, le ciel lui est laissé un moment
			wait = (fireball && !rain ? 6 : least) + Math.min(11, -Math.log(1 - Math.random()) * mean);
			if (rain && burst <= 0 && Math.random() * WAVE_ODDS < 1) burst = Math.round(between(6, 12));
			if (burst-- > 0) wait = between(0.02, 0.14); // hasard sans mémoire : parfois deux de suite
		}
		// Effacer un canvas plein écran coûte : seulement s'il y a quelque chose dessus.
		if (dirty) ctx!.clearRect(0, 0, W, H);
		dirty = meteors.length > 0;
		meteors = meteors.filter((m) => {
			m.age += dt;
			return draw(m);
		});
	}

	new IntersectionObserver(([entry]) => {
		visible = entry.isIntersecting;
		if (!visible || running) return;
		running = true;
		last = performance.now();
		requestAnimationFrame(loop);
	}).observe(area);
}
