// Pluies d'étoiles filantes : comme les vraies (Perséides, Géminides…), elles reviennent chaque année aux
// mêmes dates, ici autour de la sortie d'un projet ou d'un événement, et prennent sa couleur.
// Fonctions pures : la liste est faite au build, le jour est comparé dans le navigateur.

/** Une pluie : le jour fêté (AAAA-MM-JJ), le projet dont elle prend la couleur (--planet-<slug>), ce
 *  qu'elle fête (titre) et sa page. */
export type Shower = { day: string; slug: string; title: string; path: string };

/** Durée avant et après le jour de la sortie : 1 = la veille, le jour même et le lendemain. */
const AROUND = 1;

type Released = { released?: string; title: string };

/** Les pluies de l'année : une par projet ou événement dont le jour de sortie est connu. */
export function showersOf(projects: (Released & { slug: string })[], events: (Released & { slug: string; project: string })[]): Shower[] {
	return [
		...projects.map((p) => ({ day: p.released, slug: p.slug, title: p.title, path: `/projects/${p.slug}` })),
		...events.map((e) => ({ day: e.released, slug: e.project, title: e.title, path: `/projects/${e.project}/${e.slug}` })), // la couleur de son projet
	].filter((s): s is Shower => s.day !== undefined);
}

/** L'anniversaire le plus proche de `today` (jamais avant le premier jour) : écart en jours, et âge fêté. */
function nearest(day: string, today: Date) {
	const [year, month, date] = day.split('-').map(Number);
	const now = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()); // le jour du visiteur
	const years = [-1, 0, 1].map((n) => today.getFullYear() + n).filter((y) => y >= year); // une pluie peut enjamber le Nouvel An
	return years
		.map((y) => ({ away: Math.abs(Date.UTC(y, month - 1, date) - now) / 86_400_000, years: y - year }))
		.reduce((a, b) => (b.away < a.away ? b : a), { away: Infinity, years: 0 });
}

/** Les pluies en cours ce jour-là ; `peak` : c'est le jour même, la pluie est plus dense ; `years` : l'âge fêté (0 = la naissance). */
export function showersOn<S extends Pick<Shower, 'day'>>(showers: S[], today: Date) {
	return showers
		.map((s) => ({ ...s, ...nearest(s.day, today) }))
		.filter((s) => s.away <= AROUND)
		.map((s) => ({ ...s, peak: s.away === 0 }));
}
