// Les jours de pluie d'étoiles filantes, une phrase au-dessus du bandeau du Hero : « Joyeux anniversaire,
// Stellar Drift ». Le nom prend la teinte de la pluie et mène à la page du projet.
// Écrite dans le navigateur : la page est la même toute l'année, seul le visiteur sait quel jour on est.

import { rainColor } from './shooting-stars';

/** Les mots de la phrase, dans la langue de la page. */
export type ShowerWords = Record<'birthday' | 'welcome' | 'and', string>;

type Party = { slug: string; title: string; path: string; years: number };

/** `sky` : la toile du Hero que la pluie teinte doucement, du côté d'où elle vient. */
export function showNote(note: HTMLElement, sky: HTMLCanvasElement, showers: Party[], words: ShowerWords) {
	// Un anniversaire et une naissance le même jour : la phrase ne garde que l'anniversaire
	const birthdays = showers.filter((s) => s.years > 0);
	const parties = birthdays.length ? birthdays : showers;
	if (!parties.length) return;

	const text = document.createElement('span');
	text.append(birthdays.length ? words.birthday : words.welcome);
	parties.forEach((p, i) => {
		const link = document.createElement('a');
		link.href = p.path;
		link.textContent = p.title;
		link.style.setProperty('--tint', rainColor(p.slug));
		text.append(i ? ` ${words.and} ` : ' ', link);
	});
	note.replaceChildren(text);
	// Les deux traits, de chaque côté : la teinte du premier projet, et celle du dernier
	note.style.setProperty('--tint', rainColor(parties[0].slug));
	note.style.setProperty('--tint-end', rainColor(parties[parties.length - 1].slug));
	dawn(sky, rainColor(parties[0].slug));
	note.hidden = false;
}

/** La lueur du ciel, peinte une seule fois et à la taille de l'écran : en dégradé CSS ou en image étirée,
 *  Firefox la recalculait à chaque image des étoiles filantes (35 images/s au lieu de 60). */
function dawn(sky: HTMLCanvasElement, color: string) {
	sky.hidden = false;
	const w = (sky.width = sky.clientWidth), h = (sky.height = sky.clientHeight);
	const ctx = sky.getContext('2d')!;
	ctx.scale(w * 0.75, h * 0.95); // part du ciel couverte, depuis le coin d'où viennent les étoiles
	const light = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
	const rgb = color.slice(4, -1); // rainColor : « rgb(r, g, b) »
	for (const [at, alpha] of [[0, 0.3], [0.25, 0.19], [0.5, 0.1], [0.75, 0.035], [1, 0]]) {
		light.addColorStop(at, `rgba(${rgb}, ${alpha})`);
	}
	ctx.fillStyle = light;
	ctx.fillRect(0, 0, 1, 1);
}
