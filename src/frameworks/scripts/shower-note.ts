// Ligne sous les boutons du Hero les jours de pluie d'étoiles filantes : « Cette pluie d'étoiles fête les
// 2 ans de Stellar Drift. » Le nom prend la teinte de la pluie et mène à la page du projet.
// Écrite dans le navigateur : la page est la même toute l'année, seul le visiteur sait quel jour on est.

import { rainColor } from './shooting-stars';

/** Les mots de la phrase, dans la langue de la page. */
export type ShowerWords = Record<'intro' | 'birth' | 'year' | 'years' | 'of' | 'ofVowel' | 'and', string>;

type Party = { slug: string; title: string; path: string; years: number };

const VOWEL = /^[aeiouyàâäéèêëîïôöùûü]/i;

export function showNote(note: HTMLElement, parties: Party[], words: ShowerWords) {
	if (!parties.length) return;
	const age = (n: number) => (n === 0 ? words.birth : n === 1 ? words.year : words.years.replace('{n}', String(n)));
	note.replaceChildren(words.intro);
	parties.forEach((p, i) => {
		const of = VOWEL.test(p.title) ? words.ofVowel : words.of;
		// Deux projets du même âge : « les 1 an de Scop et de… », l'âge n'est pas répété
		const same = i > 0 && parties[i - 1].years === p.years;
		const link = document.createElement('a');
		link.href = p.path;
		link.textContent = p.title;
		link.style.color = rainColor(p.slug);
		note.append(`${i ? ` ${words.and}` : ''} ${same ? '' : `${age(p.years)} `}${of}${of.endsWith("'") || of.endsWith('’') ? '' : ' '}`, link);
	});
	note.append('.');
	note.hidden = false;
}
