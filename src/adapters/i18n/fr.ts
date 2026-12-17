import type { UiKey } from './en';

// Textes de l'interface en français. Une clé absente s'affiche en anglais (en.ts) :
// on peut traduire au fur et à mesure, en recopiant les clés de en.ts.
// Quand tout est prêt, passer fr à live: true dans src/adapters/i18n/index.ts.
// Le visiteur est vouvoyé partout.
export const fr: Partial<Record<UiKey, string>> = {
	// Balises <title> et meta description
	'meta.home.title': 'ficelo — Game designer & développeur junior',
	'meta.home.description': 'Portfolio de ficelo, game designer & développeur junior à 42 Paris. De petits jeux et projets faits avec Rust, Bevy, C/C++ et Godot.',
	'meta.map.title': 'Carte stellaire — ficelo',
	'meta.map.description': "Les projets de ficelo sous forme de carte de l'espace à explorer : un système par type de projet, une planète par projet.",
	'meta.legal.title': 'Mentions légales — ficelo',
	'meta.legal.description': 'Mentions légales du portfolio de ficelo : éditeur, hébergement, données personnelles et crédits.',
	'meta.project.title': '{title} — ficelo',

	// Header
	'nav.work': 'Projets',
	'nav.map': 'Carte stellaire',
	'nav.about': 'À propos',
	'nav.contact': 'Contact',
	'nav.back': 'Retour',
	'nav.aria': 'Principale',
	'header.indicator': 'Portfolio / {year}',
	'crumb.project': 'Projet / {title}',
	'crumb.legal': 'Mentions légales',
	'crumb.map': 'Carte stellaire',
	'lang.aria': 'Langue',

	// Footer
	'footer.title': 'On <span class="accent">discute</span> ?',
	'footer.cv': 'CV disponible sur demande',
	'footer.made': 'Fait avec Astro',
	'footer.legal': 'Mentions légales',

	// Hero
	'hero.learning': "J'apprends · Bevy · Vulkan",
	'hero.greeting': "Moi, c'est",
	'hero.role': 'game designer & développeur junior.',
	'hero.lede': 'Avec mes jeux, je cherche à laisser une trace. De petits projets mais beaucoup de plaisir, en essayant de faire mieux à chaque fois.',
	'hero.based': 'Basé à',
	'hero.basedValue': 'Paris, Fr',
	'hero.school': 'École',
	'hero.schoolValue': '42 (en cours)',
	'hero.skilled': 'Compétences',
	'hero.skilledValue': 'Rust · C/C++ · Godot',
	'hero.lookingFor': 'Je cherche',
	'hero.lookingForValue': 'Stage / alternance · Disponible dès maintenant',
	'hero.ctaWork': 'Voir mes projets',
	'hero.ctaHi': 'Dites bonjour !',

	// Liste des projets (accueil)
	'work.label': '// {n} projets · {s} systèmes',
	'work.title': '<span class="accent">Découvrez</span> mon travail',
	'work.jumpsAria': 'Systèmes',
	'work.featured': 'À la une',
	'work.view': 'Voir le projet',

	// Bulle de la star map (accueil)
	'bubble.label': 'Parcourir les étoiles',

	// Star map
	'map.title': '<span class="accent">Carte</span> stellaire',
	'map.viewAll': 'Tout voir',
	'map.systems': 'Systèmes',
	'map.system': 'Système {name}',
	'system.Graphics': 'Graphique',
	'system.Game': 'Jeu',
	'system.Web': 'Web',
	'system.IRL': 'IRL',
	'map.selected': 'Sélection',
	'map.entering': 'Entrée dans le système',
	'map.project': '{n} projet',
	'map.projects': '{n} projets',
	'map.backToList': 'Retour aux projets',
	'map.touchAria': 'Projets',
	'map.top': 'Retour en haut',
	'map.prev': 'Préc.',
	'map.next': 'Suiv.',
	'map.bottom': 'Aller en bas de la page',
	'map.close': 'Fermer',
	'map.viewProject': 'Voir le projet',
	'map.zoomAria': 'Vue rapprochée du projet',
	'map.prevPlanet': 'Planète précédente',
	'map.nextPlanet': 'Planète suivante',
	'map.backToMap': 'Retour à la carte',
	'map.targeting': 'Ciblage',
	'map.lock': 'Verrouillé',
	'map.keyNavigate': 'naviguer',
	'map.keyOpen': 'ouvrir',
	'map.keyViewProject': 'voir le projet',
	'map.keyClose': 'fermer',
	'map.allProjects': 'Tous les <span class="accent">projets</span>',
	'map.filterAll': 'Tous',

	// Badge des projets en cours
	'badge.inProgress': 'En cours',

	// About
	'about.label': 'À propos',
	'about.title': 'À propos de <span class="accent">moi</span>',
	'about.body': `
		<p>Je m'appelle <span class="accent">Théophile</span>, je suis étudiant à 42 Paris et passionné de game design et de développement de jeux vidéo.</p>
		<p>Pour moi, le jeu vidéo est la forme la plus pure de l'expression artistique : il invite ses joueurs à ressentir les méandres de la complexité humaine. Je veux créer des mondes que chacun peut remplir de ses rêves.</p>
		<p>Je fais des jeux en <span class="accent">Rust</span> avec <span class="accent">Bevy</span>, et j'aborde la programmation graphique avec <span class="accent">Vulkan</span>.</p>
		<p>Je cherche un <span class="accent">premier stage ou une alternance</span> dans le monde du jeu vidéo, <span class="accent">disponible dès maintenant</span>.</p>`,
	'about.moon': 'lune',
	'about.moons': 'lunes',
	'about.projectWord': 'projet',
	'about.projectsWord': 'projets',

	// Page projet
	'project.file': 'Fichier de projet',
	'project.overview': 'Présentation',
	'project.highlights': 'Points forts',
	'project.history': 'Journal de bord',
	'project.body': 'corps',
	'project.bodies': 'corps',
	'project.here': 'Vous êtes ici',
	'project.stackAria': 'Technologies : {list}',
	'project.skillsAria': 'Compétences : {list}',
	'lightbox.hint': "Cliquez sur une image pour l'agrandir · ← → pour naviguer",
	'lightbox.hintTouch': "Touchez une image pour l'agrandir",
	'lightbox.enlarge': 'Agrandir : {alt}',
	'lightbox.close': 'Fermer',
	'media.rec': 'REC · Gameplay',
	'media.recRender': 'REC · Rendu',
	'media.preview': 'Aperçu',
	'media.prev': 'Image précédente',
	'media.next': 'Image suivante',
	'media.show': "Afficher l'image {n}",
	'media.screenshot': '{title}, capture {n}',
	'spec.title': 'Fiche technique',
	'spec.shipped': 'Publié',
	'spec.done': 'Terminé',
	'spec.active': 'Actif',
	'spec.context': 'Contexte',
	'spec.duration': 'Durée',
	'spec.playtime': 'Durée de jeu',
	'spec.started': 'Début',
	'spec.released': 'Sortie',
	'spec.date': 'Date',
	'spec.stack': 'Stack',
	'spec.skills': 'Compétences',
	'spec.play': '▷ Jouer en ligne',
	'spec.source': '</> Code source',
	'spec.gdd': '🗎 Document de game design',
	'spec.replay': '▷ Voir le replay',
	'spec.site': '↗ Site web',
	'spec.place': 'Lieu',
	'spec.players': 'Joueurs',
	'spec.role': 'Rôle',
	'spec.prep': 'Préparation',

	// Page événement (sous la page d'un projet IRL)
	'meta.event.title': '{title} — {project} — ficelo',
	'crumb.event': '{project} / {title}',
	'event.file': "Fichier d'événement",
	'event.live': 'Live',
	'event.partOf': 'Fait partie de {project}',
	'event.days': 'Jour par jour',
	'event.day': 'Jour {n}',
	'event.games': 'Au programme',
	'event.behind': 'Difficultés',
	'event.backstage': 'Coulisses',
	'event.crew': "L'équipe",
	'event.back': "Retour à l'association",
	'event.next': 'Prochain événement',
	'event.soon': 'Bientôt',
	'event.list': 'Événements',
	'event.open': "Ouvrir le fichier d'événement",
	'landing.label': "Zone d'atterrissage",
	'landing.title': 'Prenez les commandes',
	'landing.browser': '{title} tourne directement dans votre navigateur.',
	'landing.itch': '{title} est disponible sur itch.io.',
	'landing.best': 'À jouer de préférence sur ordinateur, au clavier.',
	'landing.open': 'Ouvrir sur itch.io ↗',
	'landing.play': 'Jouer à {title}',
	'landing.dialog': '{title}, jouable dans le navigateur',
	'landing.build': '{title} · version navigateur',
	'landing.close': 'Fermer ✕',
	'pager.aria': 'Autres projets',
	'pager.prev': 'Corps précédent',
	'pager.next': 'Corps suivant',

	// Mentions légales
	'legal.title': 'Mentions légales',
	'legal.body': `
		<section>
			<h2>Éditeur</h2>
			<address>
				<p>Théophile CROS</p>
				<p>Particulier, à titre non commercial</p>
				<p><a href="mailto:contact@ficelo.dev">contact@ficelo.dev</a></p>
			</address>
		</section>

		<section>
			<h2>Hébergeur</h2>
			<p>GitHub Pages</p>
			<p>GitHub, Inc., 88 Colin P Kelly Jr St, San Francisco, CA 94107, États-Unis</p>
			<p><a href="https://github.com" target="_blank" rel="noopener noreferrer">https://github.com</a></p>
		</section>

		<section>
			<h2>Données personnelles</h2>
			<p>Aucune donnée personnelle n'est collectée sur ce site.</p>
			<p>Il n'y a ni outil de statistiques, ni cookies, ni formulaire d'aucune sorte.</p>
		</section>

		<section>
			<h2>Propriété intellectuelle</h2>
			<p>
				Tout le contenu de ce site (textes, graphismes, logos et code source) est la propriété exclusive de son auteur, sauf mention contraire.
			</p>
			<p>© 2026 Théophile Cros. Tous droits réservés.</p>
			<p>Images d'« À la poursuite du son perdu » : © Philharmonie de Paris (captures du replay de l'émission) et Aurélien Kalasz (photo d'un animateur et d'un invité).</p>
		</section>

		<section>
			<h2>Crédits</h2>
			<p>Syne et Syne Mono (Open Font License, par <a href="https://www.bonjourmonde.net" target="_blank" rel="noopener noreferrer">Bonjour Monde</a>)</p>
			<p>Site construit avec <a href="https://astro.build" target="_blank" rel="noopener noreferrer">Astro</a>.</p>
			<p>Structure du portfolio inspirée du <a href="https://generalistprogrammer.com/tutorials/game-development-portfolio-complete-career-guide-2025" target="_blank" rel="noopener noreferrer">Game Development Portfolio Guide</a> (Generalist Programmer).</p>
		</section>`,
};
