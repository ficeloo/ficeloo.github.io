import { en, type UiKey } from './en';
import { fr } from './fr';
import { defaultLang, langs, typeset, type Lang } from '../../domain/language';

export { defaultLang, langs, pick, type Lang, type Localized } from '../../domain/language';

// Langues du site. Le français est à la racine (/), les autres sous /<code>/ (voir astro.config.mjs).
// live: false → les pages de la langue sont générées (pour traduire en local), mais
// aucun lien n'y mène et elles sont exclues des moteurs de recherche.
export const languages: Record<Lang, { label: string; short: string; live: boolean }> = {
	fr: { label: 'Français', short: 'FR', live: true },
	en: { label: 'English', short: 'EN', live: true },
};

const dictionaries: Record<Lang, Partial<Record<UiKey, string>>> = { en, fr };

/** Langue de la page, depuis Astro.currentLocale. */
export function getLang(locale: string | undefined): Lang {
	return locale && locale in languages ? (locale as Lang) : defaultLang;
}

/** t('map.system', { name: 'Game' }) → « Game system ». Clé non traduite → texte anglais. */
export function useTranslations(lang: Lang) {
	return (key: UiKey, vars: Record<string, string | number> = {}) =>
		typeset(dictionaries[lang][key] ?? en[key], lang).replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}

/** Nom affiché d'un système : systemName('fr', 'Graphics') → « Graphique ».
 *  La catégorie (projects.ts) reste la clé des couleurs et des filtres ; une catégorie sans traduction s'affiche telle quelle. */
export function systemName(lang: Lang, category: string) {
	const key = `system.${category}`;
	return key in en ? useTranslations(lang)(key as UiKey) : category;
}

/** Ajoute le « / » final d'une page (avant un éventuel #ancre) : c'est l'adresse que sert GitHub Pages,
 *  sans lui chaque lien passe par une redirection 301. '/legal' → '/legal/', '/#work' reste '/#work'. */
const withSlash = (path: string) => path.replace(/^([^#?]*?)\/?([#?].*)?$/, (_, page: string, rest = '') => `${page}/${rest}`);

/** Chemin du site dans une langue : localizePath('/projects/scop', 'en') → '/en/projects/scop/'. */
export function localizePath(path: string, lang: Lang) {
	if (lang === defaultLang) return withSlash(path);
	return withSlash(`/${lang}${path.startsWith('/') ? path : `/${path}`}`);
}

/** La même page dans une autre langue (pour le sélecteur de langue). */
export function switchPath(pathname: string, to: Lang) {
	const prefix = langs.find((l) => l !== defaultLang && (pathname === `/${l}` || pathname.startsWith(`/${l}/`)));
	const base = prefix ? pathname.slice(prefix.length + 1) || '/' : pathname;
	return localizePath(base, to);
}
