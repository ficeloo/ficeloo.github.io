// Journal de bord : une suite d'étapes datées (les jours d'un événement, l'histoire d'un projet).
import type { ImageMetadata } from 'astro'; // type seul, effacé à la compilation
import type { Localized } from './language';

export interface Photo<T = Localized> {
	image: ImageMetadata;
	alt: T;
}

export interface LogEntry<T = Localized> {
	date: T; // « 18 Oct »
	title: T;
	text: T; // HTML : paragraphes <p>, <strong> pour les infos clés
	photo?: Photo<T>; // à côté du récit
}

// Une période de l'histoire d'un projet (ex. « seul », puis « avec un assistant IA »)
export interface Era<T = Localized> {
	title: T;
	period: T; // « May → June 2026 »
	entries: LogEntry<T>[];
}
