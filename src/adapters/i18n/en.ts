// Textes de l'interface en anglais : la langue de référence, toutes les clés sont ici.
// {name} est remplacé à l'affichage (voir t() dans src/adapters/i18n/index.ts).
// Les valeurs qui contiennent du HTML (<span class="accent">…) sont affichées telles quelles.
export const en = {
	// Balises <title> et meta description
	'meta.home.title': 'ficelo — Junior Game Designer & Developer',
	'meta.home.description': 'Portfolio of ficelo, a junior game designer & developer at 42 Paris. Small games and projects made with Rust, Bevy, C/C++ and Godot.',
	'meta.map.title': 'Star Map — ficelo',
	'meta.map.description': "ficelo's projects as a space map to explore: one system per kind of project, one planet per project.",
	'meta.legal.title': 'Legal Notices — ficelo',
	'meta.legal.description': "Legal notices of ficelo's portfolio: publisher, hosting, personal data and credits.",
	'meta.project.title': '{title} — ficelo',

	// Header
	'nav.work': 'Work',
	'nav.map': 'Star map',
	'nav.about': 'About',
	'nav.contact': 'Contact',
	'nav.back': 'Back',
	'nav.aria': 'Main',
	'header.indicator': 'Portfolio / {year}',
	'crumb.project': 'Project / {title}',
	'crumb.legal': 'Legal',
	'crumb.map': 'Star map',
	'lang.aria': 'Language',

	// Footer
	'footer.title': 'Let\'s <span class="accent">Talk</span> !',
	'footer.cv': 'CV available on request',
	'footer.made': 'Made with Astro',
	'footer.legal': 'Legal Notices',

	// Hero
	'hero.learning': 'Currently learning · Bevy · Vulkan',
	'hero.greeting': "I'm",
	'hero.role': 'a junior game designer & developer.',
	'hero.lede': "With my games, I'm exploring ways to leave a mark. Small projects and a lot of fun — trying to do better every time.",
	'hero.based': 'Based',
	'hero.basedValue': 'Paris, Fr',
	'hero.school': 'School',
	'hero.schoolValue': '42 (In progress)',
	'hero.skilled': 'Skilled in',
	'hero.skilledValue': 'Rust · C/C++ · Godot',
	'hero.lookingFor': 'Looking for',
	'hero.lookingForValue': 'Internship / work-study · Available now',
	'hero.ctaWork': 'See my work',
	'hero.ctaHi': 'Say hi !',

	// Star map
	// Liste des projets (accueil)
	'work.label': '// {n} projects · {s} systems',
	'work.title': '<span class="accent">Discover</span> my Work',
	'work.jumpsAria': 'Systems',
	'work.featured': 'Featured',
	'work.view': 'View project',

	// Bulle de la star map (accueil)
	'bubble.label': 'Explore the star map',

	'map.title': '<span class="accent">Star</span> map',
	'map.viewAll': 'View all',
	'map.systems': 'Systems',
	'map.system': '{name} system',
	// Nom affiché de chaque système (la catégorie de projects.ts reste la clé) : voir systemName()
	'system.Graphics': 'Graphics',
	'system.Game': 'Game',
	'system.Web': 'Web',
	'system.IRL': 'IRL',
	'map.selected': 'Selected',
	'map.entering': 'Entering system',
	'map.project': '{n} project',
	'map.projects': '{n} projects',
	'map.backToList': 'Back to projects',
	'map.touchAria': 'Projects',
	'map.top': 'Back to top',
	'map.prev': 'Prev',
	'map.next': 'Next',
	'map.bottom': 'Go to the bottom of the page',
	'map.close': 'Close',
	'map.viewProject': 'View project',
	'map.zoomAria': 'Project close-up',
	'map.prevPlanet': 'Previous planet',
	'map.nextPlanet': 'Next planet',
	'map.backToMap': 'Back to map',
	'map.targeting': 'Targeting',
	'map.lock': 'Lock',
	'map.keyNavigate': 'navigate',
	'map.keyOpen': 'open',
	'map.keyViewProject': 'view project',
	'map.keyClose': 'close',
	'map.allProjects': 'All <span class="accent">projects</span>',
	'map.filterAll': 'All',

	// Badge des projets en cours
	'badge.inProgress': 'In progress',

	// About
	'about.label': 'About',
	'about.title': 'About <span class="accent">me</span>',
	'about.body': `
		<p>I'm <span class="accent">Théophile</span>, a student at 42 Paris, passionate about game design and game development.</p>
		<p>To me, video games are <span class="accent">the purest form of artistic expression</span>: they invite players to feel the twists and turns of human complexity. I want to create <span class="accent">worlds people can fill with their dreams</span>.</p>
		<p>I build games in <span class="accent">Rust</span> with <span class="accent">Bevy</span>, and dig into graphics programming with <span class="accent">Vulkan</span>.</p>
		<p>I'm looking for a <span class="accent">first internship or work-study position</span> in game development — <span class="accent">available now</span>.</p>`,
	'about.moon': 'moon',
	'about.moons': 'moons',
	'about.projectWord': 'project',
	'about.projectsWord': 'projects',

	// Page projet
	'project.file': 'Project file',
	'project.overview': 'Overview',
	'project.highlights': 'Highlights',
	'project.history': 'Build log',
	'project.body': 'body',
	'project.bodies': 'bodies',
	'project.here': 'You are here',
	'project.stackAria': 'Tech stack: {list}',
	'project.skillsAria': 'Skills: {list}',
	'lightbox.hint': 'Click an image to enlarge · ← → to browse',
	'lightbox.hintTouch': 'Tap an image to enlarge',
	'lightbox.enlarge': 'Enlarge: {alt}',
	'lightbox.close': 'Close',
	'media.rec': 'REC · Gameplay',
	'media.recRender': 'REC · Render', // image animée d'un projet qui n'est pas un jeu (rendu 3D…)
	'media.preview': 'Preview',
	'media.prev': 'Previous image',
	'media.next': 'Next image',
	'media.show': 'Show image {n}',
	'media.screenshot': '{title}, screenshot {n}',
	'spec.title': 'Spec sheet',
	'spec.shipped': 'Shipped',
	'spec.done': 'Done',
	'spec.active': 'Active',
	'spec.context': 'Context',
	'spec.duration': 'Duration',
	'spec.playtime': 'Playtime',
	'spec.started': 'Started',
	'spec.released': 'Released',
	'spec.date': 'Date',
	'spec.stack': 'Stack',
	'spec.skills': 'Skills',
	'spec.play': '▷ Play in browser',
	'spec.source': '</> Source code',
	'spec.gdd': '🗎 Game design doc',
	'spec.replay': '▷ Watch the replay',
	'spec.site': '↗ Website',
	'spec.place': 'Place',
	'spec.players': 'Players',
	'spec.role': 'Role',
	'spec.prep': 'Prep',

	// Page événement (sous la page d'un projet IRL)
	'meta.event.title': '{title} — {project} — ficelo',
	'crumb.event': '{project} / {title}',
	'event.file': 'Event file',
	'event.live': 'Live',
	'event.partOf': 'Part of {project}',
	'event.days': 'Logbook',
	'event.day': 'Day {n}',
	'event.games': 'The lineup',
	'event.behind': 'Challenges',
	'event.backstage': 'Backstage',
	'event.crew': 'Crew',
	'event.back': 'Back to the association',
	'event.next': 'Next event',
	'event.soon': 'Coming soon',
	'event.list': 'Events',
	'event.open': 'Open the event file',
	'landing.label': 'Landing zone',
	'landing.title': 'Take the controls',
	'landing.browser': '{title} runs right in your browser.',
	'landing.itch': '{title} is available on itch.io.',
	'landing.best': 'Best played on a computer, with a keyboard.',
	'landing.open': 'Open on itch.io ↗',
	'landing.play': 'Play {title}',
	'landing.dialog': '{title}, playable in the browser',
	'landing.build': '{title} · in-browser build',
	'landing.close': 'Close ✕',
	'pager.aria': 'Other projects',
	'pager.prev': 'Previous body',
	'pager.next': 'Next body',

	// Mentions légales
	'legal.title': 'Legal Notices',
	'legal.body': `
		<section>
			<h2>Publisher</h2>
			<address>
				<p>Théophile CROS</p>
				<p>Non-commercial individual</p>
				<p><a href="mailto:contact@ficelo.dev">contact@ficelo.dev</a></p>
			</address>
		</section>

		<section>
			<h2>Host</h2>
			<p>GitHub Pages</p>
			<p>GitHub, Inc., 88 Colin P Kelly Jr St, San Francisco, CA 94107, USA</p>
			<p><a href="https://github.com" target="_blank" rel="noopener noreferrer">https://github.com</a></p>
		</section>

		<section>
			<h2>Personal Data</h2>
			<p>No personal data is collected on this website.</p>
			<p>There are no analytics, cookies, or forms of any kind.</p>
		</section>

		<section>
			<h2>Intellectual property</h2>
			<p>
				All content on this website — including texts, graphics, logos, and source code — is the exclusive property of the website owner, unless otherwise stated.
			</p>
			<p>© 2026 Théophile Cros. All rights reserved.</p>
			<p>Images of “À la poursuite du son perdu”: © Philharmonie de Paris (stills from the show's replay) and Aurélien Kalasz (photo of a host and a guest).</p>
		</section>

		<section>
			<h2>Credits</h2>
			<p>Syne and Syne Mono (Open Font License, by <a href="https://www.bonjourmonde.net" target="_blank" rel="noopener noreferrer">Bonjour Monde</a>)</p>
			<p>Built with <a href="https://astro.build" target="_blank" rel="noopener noreferrer">Astro</a>.</p>
			<p>Portfolio structure inspired by the <a href="https://generalistprogrammer.com/tutorials/game-development-portfolio-complete-career-guide-2025" target="_blank" rel="noopener noreferrer">Game Development Portfolio Guide</a> (Generalist Programmer).</p>
		</section>`,
};

export type UiKey = keyof typeof en;
