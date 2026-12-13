// Traduction d'un journal de bord : partagée par les événements et les projets.
import { pick, type Lang } from '../domain/language';
import type { LogEntry, Photo } from '../domain/log';

/** Une photo, avec son texte alternatif dans une langue. */
export const localizePhoto = (p: Photo, lang: Lang): Photo<string> => ({ ...p, alt: pick(p.alt, lang) });

/** Une étape de la frise dans une langue. */
export const localizeEntry = (e: LogEntry, lang: Lang): LogEntry<string> => ({
	date: pick(e.date, lang),
	title: pick(e.title, lang),
	text: pick(e.text, lang),
	photo: e.photo && localizePhoto(e.photo, lang),
});
