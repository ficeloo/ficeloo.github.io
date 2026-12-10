// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://ficelo.dev',
	// Pages servies en dossier (/projects/scop/) : GitHub Pages redirige /projects/scop vers /projects/scop/,
	// les liens internes gardent donc le « / » final (localizePath dans src/adapters/i18n/).
	trailingSlash: 'always',
	// CSS écrit dans chaque page plutôt qu'en fichiers à part : le premier affichage n'attend plus de
	// requête (quelques Ko par page ; GitHub Pages ne garde les fichiers en cache que 10 minutes de toute façon).
	build: { inlineStylesheets: 'always' },
	// Anciennes adresses → nouvelles (une page de redirection est générée à l'ancienne adresse)
	redirects: {
		'/projects/ft_transcendence/': '/projects/ft-transcendence/',
		'/fr/projects/ft_transcendence/': '/fr/projects/ft-transcendence/',
	},
	// Anglais à la racine (/), français sous /fr/. Langues : src/domain/language.ts, textes de l'interface : src/adapters/i18n/.
	i18n: {
		locales: ['en', 'fr'],
		defaultLocale: 'en',
		routing: { prefixDefaultLocale: false },
	},
});
