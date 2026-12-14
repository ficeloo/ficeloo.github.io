// Cas d'usage des événements : ce que les pages en font, sans savoir d'où ils viennent
// (src/adapters/catalog.ts leur passe les données de src/data/events.ts).
import { pick, type Lang } from '../domain/language';
import type { EventData, ProjectEvent } from '../domain/event';
import type { Photo } from '../domain/log';
import { localizeEntry, localizePhoto } from './log';

/** Un événement dans une langue (texte absent de cette langue : anglais). */
export function localizeEvent(e: EventData, lang: Lang): ProjectEvent {
	return {
		...e,
		title: pick(e.title, lang),
		description: pick(e.description, lang),
		tag: pick(e.tag, lang),
		date: pick(e.date, lang),
		pitch: pick(e.pitch, lang),
		overview: pick(e.overview, lang),
		place: pick(e.place, lang),
		players: pick(e.players, lang),
		games: e.games.map((g) => ({ ...g, name: pick(g.name, lang), note: pick(g.note, lang) })),
		role: pick(e.role, lang),
		prep: pick(e.prep, lang),
		cover: localizePhoto(e.cover, lang),
		days: e.days.map((d) => localizeEntry(d, lang)),
		difficulties: e.difficulties?.map((c) => ({ label: pick(c.label, lang), title: pick(c.title, lang), text: pick(c.text, lang) })),
		backstage: e.backstage?.map((p) => localizePhoto(p, lang)),
		crew: e.crew && localizePhoto(e.crew, lang),
		thanks: pick(e.thanks, lang),
	};
}

/** Les événements d'un projet, dans l'ordre donné. */
export const eventsOfProject = (events: ProjectEvent[], project: string) => events.filter((e) => e.project === project);

const LANDSCAPE = 4 / 3; // plus étroite, une photo serait trop coupée dans un cadre 16:9

/** Photos d'événements à montrer sur la page de leur projet : couverture, jours et coulisses, en paysage.
 *  Pas la photo d'équipe (crew) : on y voit aussi des gens hors de l'association. */
export function photosOfEvents(events: ProjectEvent[]): Photo<string>[] {
	const photos = events.flatMap((e) => [e.cover, ...e.days.flatMap((d) => d.photo ?? []), ...(e.backstage ?? [])]);
	return photos.filter((p) => p.image.width / p.image.height >= LANDSCAPE);
}
