// @ts-check
import { defineConfig } from 'astro/config';
import flatScripts from './tools/flat-scripts.mjs';

// https://astro.build/config
export default defineConfig({
	site: 'https://ficelo.dev',
	// Pages servies en dossier (/projects/scop/) : GitHub Pages redirige /projects/scop vers /projects/scop/,
	// les liens internes gardent donc le « / » final (localizePath dans src/adapters/i18n/).
	trailingSlash: 'always',
	// CSS écrit dans chaque page plutôt qu'en fichiers à part : le premier affichage n'attend plus de
	// requête (quelques Ko par page ; GitHub Pages ne garde les fichiers en cache que 10 minutes de toute façon).
	build: { inlineStylesheets: 'always' },
	// Scripts de chaque page annoncés d'un coup, plutôt que découverts l'un après l'autre
	integrations: [flatScripts()],
	// Anciennes adresses → nouvelles (une page de redirection est générée à l'ancienne adresse)
	redirects: {
		'/projects/ft_transcendence/': '/projects/ft-transcendence/',
		'/en/projects/ft_transcendence/': '/en/projects/ft-transcendence/',
	},
	// Français à la racine (/), anglais sous /en/. Langues : src/domain/language.ts, textes de l'interface : src/adapters/i18n/.
	i18n: {
		locales: ['fr', 'en'],
		defaultLocale: 'fr',
		routing: { prefixDefaultLocale: false },
	},
});
