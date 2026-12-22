// Langues du site. Deux réglages distincts :
// - defaultLang : la langue servie à la racine du site (/) ; les autres sont sous /<code>/ ;
// - contentLang : la langue de référence du contenu, toujours présente : un texte peut n'exister
//   qu'en anglais, et une traduction absente s'affiche en anglais.
// (Libellés des langues, publication et textes de l'interface : src/adapters/i18n.)

export const langs = ['fr', 'en'] as const;
export type Lang = (typeof langs)[number];
export const defaultLang: Lang = 'fr';
export const contentLang = 'en' satisfies Lang;

// Texte de contenu (projects.ts, events.ts) : une simple chaîne = anglais seulement,
// ou une version par langue. Une langue absente s'affiche en anglais.
export type Localized = string | ({ [L in typeof contentLang]: string } & { [L in Lang]?: string });

/** Le texte dans la langue voulue (anglais si cette version manque). */
export function pick(text: Localized, lang: Lang): string;
export function pick(text: Localized | undefined, lang: Lang): string | undefined;
export function pick(text: Localized | undefined, lang: Lang) {
	if (text === undefined || typeof text === 'string') return text;
	return typeset(text[lang] ?? text[contentLang], lang);
}

/** Espaces insécables du français : « : ; ! ? » et les guillemets ne partent jamais seuls à la ligne. */
export const typeset = (text: string, lang: Lang) => (lang === 'fr' ? text.replace(/ (?=[:;!?»])/g, '\u00a0').replace(/« /g, '«\u00a0') : text);
