// Un événement d'un projet IRL (une association et ses LAN…) : une page chacun, sous celle du projet
// (/projects/<projet>/<événement>). Les événements eux-mêmes sont dans src/data/events.ts.
import type { Localized } from './language';
import type { LogEntry, Photo } from './log';

export interface Card<T = Localized> {
	label: T; // catégorie courte, comme les Highlights
	title: T;
	text: T;
}

export interface Game<T = Localized> {
	name: T;
	note?: T; // précision sous le nom
	mystery?: boolean; // carte « ? » mise en avant
}

export interface EventData<T = Localized> {
	slug: string; // identifiant URL
	project: string; // slug du projet parent (projects.ts)
	title: T;
	description: T; // balise meta
	tag: T;
	date: T;
	released?: string; // premier jour, AAAA-MM-JJ : même pluie d'étoiles filantes que pour un projet
	pitch: T; // une phrase sous le titre
	overview?: T; // HTML, section Overview sous la fiche
	place: T;
	players: T;
	games: Game<T>[]; // section des jeux, sous les jours
	role: T; // pendant l'événement
	prep: T; // pendant la préparation
	cover: Photo<T>; // image à côté de la fiche
	days: LogEntry<T>[]; // journal de bord, une étape par jour
	difficulties?: Card<T>[];
	backstage?: Photo<T>[]; // mosaïque : une photo très large prend 2 colonnes, une photo en hauteur 2 rangées
	crew?: Photo<T>;
	thanks?: T; // HTML
	links: { replay?: string; site?: string };
}

export type ProjectEvent = EventData<string>;
