// Pluies d'étoiles filantes : comme les vraies (Perséides, Géminides…), elles reviennent chaque année aux
// mêmes dates, ici autour de la sortie d'un projet ou d'un événement, et prennent sa couleur.
// Fonctions pures : la liste est faite au build, le jour est comparé dans le navigateur.

/** Une pluie : le jour de la sortie (AAAA-MM-JJ) et le projet dont elle prend la couleur (--planet-<slug>). */
export type Shower = { day: string; slug: string };

/** Durée avant et après le jour de la sortie : 1 = la veille, le jour même et le lendemain. */
const AROUND = 1;

type Released = { released?: string };

/** Les pluies de l'année : une par projet ou événement dont le jour de sortie est connu. */
export function showersOf(projects: (Released & { slug: string })[], events: (Released & { project: string })[]): Shower[] {
	return [
		...projects.map((p) => ({ day: p.released, slug: p.slug })),
		...events.map((e) => ({ day: e.released, slug: e.project })), // un événement a la couleur de son projet
	].filter((s): s is Shower => s.day !== undefined);
}

/** Écart en jours entre `today` et l'anniversaire le plus proche de la sortie (jamais avant la première). */
function distance(day: string, today: Date) {
	const [year, month, date] = day.split('-').map(Number);
	const now = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()); // le jour du visiteur
	const years = [-1, 0, 1].map((n) => today.getFullYear() + n).filter((y) => y >= year); // une pluie peut enjamber le Nouvel An
	return Math.min(...years.map((y) => Math.abs(Date.UTC(y, month - 1, date) - now) / 86_400_000));
}

/** Les pluies en cours ce jour-là ; `peak` : c'est le jour même de la sortie, la pluie est plus dense. */
export function showersOn(showers: Shower[], today: Date) {
	return showers
		.map((s) => ({ slug: s.slug, away: distance(s.day, today) }))
		.filter((s) => s.away <= AROUND)
		.map((s) => ({ slug: s.slug, peak: s.away === 0 }));
}
