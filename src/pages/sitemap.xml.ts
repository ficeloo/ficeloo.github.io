// Plan du site pour les moteurs de recherche (https://ficelo.dev/sitemap.xml, annoncé dans public/robots.txt) :
// chaque page, dans chaque langue publiée (languages[lang].live). Généré au build depuis le catalogue.
import type { APIRoute } from 'astro';
import { eventPaths, slugs } from '../adapters/catalog';
import { langs, languages, localizePath } from '../adapters/i18n';

const pages = [
	'/',
	'/starmap',
	'/legal',
	...slugs.map((slug) => `/projects/${slug}`),
	...eventPaths.map(({ slug, event }) => `/projects/${slug}/${event}`),
];

export const GET: APIRoute = ({ site }) => {
	const urls = langs.filter((l) => languages[l].live).flatMap((l) => pages.map((p) => new URL(localizePath(p, l), site).href));
	const body = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		...urls.map((u) => `\t<url><loc>${u}</loc></url>`),
		'</urlset>',
		'',
	].join('\n');
	return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
