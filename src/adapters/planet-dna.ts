// « ADN » de la planète d'un projet, en attributs data-* : ce que lit le moteur des planètes
// (src/frameworks/scripts/planet/), en grand comme en miniature.
import type { Project } from '../domain/project';

export const planetDna = ({ category, slug, inProgress, planet }: Project) => ({
	'data-system': category,
	'data-slug': slug,
	'data-seed': String(planet.seed),
	'data-signature': planet.signature,
	'data-retrograde': planet.retrograde ? '' : undefined,
	'data-belt': planet.belt ? '' : undefined,
	'data-rings': planet.rings ? String(planet.rings) : undefined,
	'data-signs': planet.signs?.join(','),
	'data-wip': inProgress ? '' : undefined,
});
