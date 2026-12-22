import sdClip from '../assets/stellar-drift/gameplay-clip.mp4'
import sdPoster from '../assets/stellar-drift/gameplay-clip.png'
import sdMenu from '../assets/stellar-drift/menu.png'
import sdPause from '../assets/stellar-drift/pause.png'
import sdGameOver from '../assets/stellar-drift/game-over.png'
import sdPlaying from '../assets/stellar-drift/gameplay.png'
import ftHome from '../assets/ft-transcendence/home.png'
import ftAccount from '../assets/ft-transcendence/account.png'
import ftChat from '../assets/ft-transcendence/chat.png'
import ftPrivacy from '../assets/ft-transcendence/privacy-policy.png'
import ftGame from '../assets/ft-transcendence/game.png'
import ftWin from '../assets/ft-transcendence/win.png'
import egCover from '../assets/endgame/cover.png'
import egStart from '../assets/endgame/start.png'
import egBroken from '../assets/endgame/broken-world.png'
import egNarrator from '../assets/endgame/narrator.png'
// Photos de la jam : têtes pixelisées dans le fichier lui-même (pas d'original dans le dépôt)
import egTeam from '../assets/endgame/team.jpg'
import egMusic from '../assets/endgame/music.jpg'
import egBoard from '../assets/endgame/jam-board.jpg'
// Scop et HumanGL : images des README ; les animations en vidéo (tools/clip.sh : .mp4 + poster .png)
import scopTransition from '../assets/scop/transition.mp4'
import scopTransitionPoster from '../assets/scop/transition.png'
import scopTeapot from '../assets/scop/teapot.png'
import scopPlanar from '../assets/scop/planar.png'
import scopBoxMapping from '../assets/scop/box-mapping.png'
import scopEarClipping from '../assets/scop/ear-clipping.png'
import hglCat from '../assets/humangl/cat.mp4'
import hglCatPoster from '../assets/humangl/cat.png'
import hglMan from '../assets/humangl/man.mp4'
import hglManPoster from '../assets/humangl/man.png'
import hglJump from '../assets/humangl/jump.mp4'
import hglJumpPoster from '../assets/humangl/jump.png'
import hglDance from '../assets/humangl/dance.mp4'
import hglDancePoster from '../assets/humangl/dance.png'
import hglTree from '../assets/humangl/tree.mp4'
import hglTreePoster from '../assets/humangl/tree.png'
import hglInterface from '../assets/humangl/interface.png'
import pfCover from '../assets/portfolio/cover.png'
// Anciennes versions du site, reconstruites depuis git
import pfConstruction from '../assets/portfolio/history/2026-05-11-under-construction.webp'
import pfFirstWork from '../assets/portfolio/history/2026-05-20-first-work.webp'
import pfFirstHero from '../assets/portfolio/history/2026-05-26-hero.webp'
import pfStaggered from '../assets/portfolio/history/2026-06-08-staggered-list.webp'
import pfFirstProject from '../assets/portfolio/history/2026-06-09-project.webp'
import pfStarMap from '../assets/portfolio/history/2026-09-30-star-map.webp'
import pfProjectPage from '../assets/portfolio/history/2026-10-07-project-page.webp'
import pfZoom from '../assets/portfolio/history/2026-10-16-planet-zoom.webp'
import pfProjectList from '../assets/portfolio/history/2026-12-13-project-list.webp'
import pfNewSky from '../assets/portfolio/history/2026-12-22-new-sky.webp'
// Images © Philharmonie de Paris : captures du replay YouTube (interview, musicians, stage) et photo
// d'Aurélien Kalasz (host-kalasz). Créditées dans les mentions légales (legal.body).
import lbInterview from '../assets/la-balise/interview.jpg'
import lbMusicians from '../assets/la-balise/musicians.jpg'
import lbStage from '../assets/la-balise/stage.jpg'
import lbHost from '../assets/la-balise/host-kalasz.jpg'
import gnlCover from '../assets/getnextlan/cover.png'

import type { ProjectData } from '../domain/project';

// Ordre d'affichage (liste de l'accueil et star map) : les systèmes apparaissent dans l'ordre de leur
// premier projet (Graphics → Game → Web → IRL), le premier est mis en avant sur l'accueil ; dans un
// système, du plus ancien au plus récent (progression). Les numéros 01, 02… suivent cet ordre.
export const projects: ProjectData[] = [
	{
		slug: "scop",
		title: "Scop",
		description: { en: "My first step into 3D: a home-made .obj viewer that textures and moves a model in real time, in Rust with Vulkan.", fr: "Mes premiers pas en 3D : un visualiseur .obj fait maison qui texture et fait bouger un modèle en temps réel, en Rust avec Vulkan." },
		longDescription: {
			en: `
			<p>
				<em>This project is part of the 42 curriculum.</em><br>
				<br>
				Scop is my <span class="accent">first foray into 3D development</span>: an application built from scratch that reads a 3D object from a .obj file, textures it, and lets you move and rotate it.<br>
				<br>
				I chose <strong class="accent">Vulkan</strong> over OpenGL: about 1,000 lines of setup just to draw a first triangle (versus ~100), but a much more comprehensive understanding of how the CPU and the GPU work together.<br>
			</p>
			<p>
				The Vulkan setup follows Kyle Mayes' vulkanalia tutorial. The .obj parser, the texture loader, the math library and the triangulation are my own, and writing the README is how I came to understand the project in depth.
			</p>`,
			fr: `
			<p>
				<em>Ce projet fait partie du cursus de 42.</em><br>
				<br>
				Scop, c'est ma <span class="accent">première incursion dans le développement 3D</span> : une application partie de zéro qui lit un objet 3D dans un fichier .obj, le texture, et permet de le déplacer et de le faire tourner.<br>
				<br>
				J'ai choisi <strong class="accent">Vulkan</strong> plutôt qu'OpenGL : environ 1 000 lignes de configuration rien que pour afficher un premier triangle (contre ~100), mais une compréhension bien plus complète de la façon dont le CPU et le GPU travaillent ensemble.<br>
			</p>
			<p>
				La mise en place de Vulkan suit le tutoriel vulkanalia de Kyle Mayes. Le parseur .obj, le chargement des textures, la bibliothèque de maths et la triangulation sont de moi, et c'est en écrivant le README que j'ai vraiment compris le projet en profondeur.
			</p>`,
		},
		category: "Graphics",
		tag: { en: "Graphics, Rust, Vulkan", fr: "Graphique, Rust, Vulkan" },
		year: { en: "November 2026", fr: "novembre 2026" },
		released: "2026-06-16", // premier commit
		pitch: { en: "A home-made introduction to 3D rendering: reading a .obj model, texturing it and moving it in real time, on Vulkan with Rust.", fr: "Une initiation à la 3D faite maison : lire un modèle .obj, le texturer et le faire bouger en temps réel, sur Vulkan avec Rust." },
		context: { en: "Solo, 42 curriculum", fr: "Solo, cursus 42" },
		duration: { en: "5 months", fr: "5 mois" },
		stack: ["Rust", "Vulkan", "GLSL"],
		highlights: [
			{
				label: { en: "Parsing", fr: "Parsing" },
				title: { en: "Home-made .obj loader", fr: "Un chargeur .obj fait maison" },
				text: { en: "Positions, UVs, normals and faces read from the file, with the line number of any malformed line.", fr: "Positions, UV, normales et faces lues dans le fichier, avec le numéro de ligne de chaque ligne mal formée." },
			},
			{
				label: { en: "Geometry", fr: "Géométrie" },
				title: { en: "Ear clipping triangulation", fr: "Triangulation par ear clipping" },
				text: { en: "Concave faces are flattened with Newell's normal, then cut ear by ear into triangles the GPU can draw.", fr: "Les faces concaves sont aplaties grâce à la normale de Newell, puis découpées oreille par oreille en triangles que le GPU sait dessiner." },
			},
			{
				label: { en: "Texturing", fr: "Texture" },
				title: { en: "Box mapping", fr: "Box mapping" },
				text: { en: "Without UVs in the file, each triangle is textured along the axis its normal points to the most, so the texture never stretches.", fr: "Sans UV dans le fichier, chaque triangle est texturé selon l'axe vers lequel sa normale pointe le plus : la texture ne s'étire jamais." },
			},
			{
				label: { en: "Shaders", fr: "Shaders" },
				title: { en: "Grey ↔ texture transition", fr: "Transition gris ↔ texture" },
				text: { en: "Each face gets one of 8 shades of grey, and M blends smoothly into the texture in about 0.2 second.", fr: "Chaque face reçoit une des 8 nuances de gris, et M fond en douceur vers la texture en 0,2 seconde environ." },
			},
			{
				label: { en: "Math", fr: "Maths" },
				title: { en: "Home-made math library", fr: "Une bibliothèque de maths maison" },
				text: { en: "Vectors, 4×4 matrices, perspective, look-at and axis rotation, written without any math crate.", fr: "Vecteurs, matrices 4×4, perspective, look-at et rotation autour d'un axe, écrits sans aucune crate de maths." },
			},
		],
		planet: { seed: 7, signature: "teapot" },
		image: { video: scopTransition, poster: scopTransitionPoster },
		alt: { en: "Scop: the 42 logo in shades of grey, blending into its texture", fr: "Scop : le logo de 42 en nuances de gris, qui se fond dans sa texture" },
		screenshots: [scopTeapot, scopPlanar, scopBoxMapping, scopEarClipping],
		links: { github: "https://github.com/ficeloo/scop" },
	},
	{
		slug: "humangl",
		title: "HumanGL",
		description: { en: "A skeletal animation on our own matrix stack: a human that walks, jumps and dances, in Rust with Vulkan.", fr: "Une animation squelettique sur notre propre pile de matrices : un humain qui marche, saute et danse, en Rust avec Vulkan." },
		longDescription: {
			en: `
			<p>
				<em>This project was created as part of the 42 curriculum by tcros and <a href="https://github.com/4kesan">nbacconn</a>.</em><br>
				<br>
				HumanGL explores the basics of an <span class="accent">animated model</span>, from a hierarchy of matrices to the position of every body part. Each part of the body is the same cube, with its own size, colour and matrix.<br>
				<br>
				It starts from my Scop, and we stayed on <strong class="accent">Vulkan</strong> for the simple reason that we take pleasure in <s>suffering</s> understanding the inner workings of low-level 3D modelling, hence our choice of Rust.<br>
			</p>
			<p>
				I built the bones, the skeletons, the animations and the camera; nbacconn built the interface (Dear ImGui on our own Vulkan pipeline) and the Podman container, and we wrote the matrix stack together.
			</p>`,
			fr: `
			<p>
				<em>Ce projet a été réalisé dans le cadre du cursus de 42 par tcros et <a href="https://github.com/4kesan">nbacconn</a>.</em><br>
				<br>
				HumanGL explore les bases d'un <span class="accent">modèle animé</span>, de la hiérarchie de matrices jusqu'à la position de chaque partie du corps. Chaque partie du corps est le même cube, avec sa propre taille, sa couleur et sa matrice.<br>
				<br>
				Il part de mon Scop, et on est restés sur <strong class="accent">Vulkan</strong> pour la simple et bonne raison qu'on prend plaisir à <s>souffrir</s> comprendre les rouages de la modélisation 3D bas niveau, d'où notre choix de Rust.<br>
			</p>
			<p>
				J'ai fait les os, les squelettes, les animations et la caméra ; nbacconn a fait l'interface (Dear ImGui sur notre propre pipeline Vulkan) et le conteneur Podman, et on a écrit la pile de matrices ensemble.
			</p>`,
		},
		category: "Graphics",
		tag: { en: "Graphics, Rust, Vulkan", fr: "Graphique, Rust, Vulkan" },
		year: { en: "December 2026", fr: "décembre 2026" },
		released: "2026-10-27", // premier commit
		pitch: { en: "A skeletal animation built on our own matrix stack: a human that walks, jumps and dances, on Vulkan with Rust.", fr: "Une animation squelettique construite sur notre propre pile de matrices : un humain qui marche, saute et danse, sur Vulkan avec Rust." },
		context: { en: "42, team of 2", fr: "42, équipe de 2" },
		duration: { en: "6 weeks", fr: "6 semaines" },
		stack: ["Rust", "Vulkan", "Dear ImGui", "Podman"],
		highlights: [
			{
				label: { en: "Hierarchy", fr: "Hiérarchie" },
				title: { en: "Our own matrix stack", fr: "Notre propre pile de matrices" },
				text: { en: "The skeleton is a tree visited from the torso: push and pop keep each parent's transform, so when an upper arm turns, only its forearm follows.", fr: "Le squelette est un arbre parcouru depuis le torse : push et pop gardent la transformation de chaque parent, donc quand un bras tourne, seul son avant-bras suit." },
			},
			{
				label: { en: "Animation", fr: "Animation" },
				title: { en: "Keyframes and interpolation", fr: "Keyframes et interpolation" },
				text: { en: "Each move is a list of keyframes, interpolated so it stays smooth at any frame rate: 10 moves for the human, from walk and jump to orange_justice.", fr: "Chaque mouvement est une liste de keyframes, interpolées pour rester fluides à n'importe quel framerate : 10 mouvements pour l'humain, de la marche et du saut jusqu'à orange_justice." },
			},
			{
				label: { en: "Rendering", fr: "Rendu" },
				title: { en: "One cube, one draw call per bone", fr: "Un cube, un draw call par os" },
				text: { en: "The GPU stores a single 1×1×1 cube, and each bone draws it with its own matrix: resizing a limb never re-uploads a vertex.", fr: "Le GPU ne stocke qu'un seul cube 1×1×1, et chaque os le dessine avec sa propre matrice : redimensionner un membre ne renvoie jamais le moindre sommet." },
			},
			{
				label: { en: "Data", fr: "Données" },
				title: { en: "Bodies from files", fr: "Des corps dans des fichiers" },
				text: { en: "Skeletons and moves are .ron files: a woman, a man, a cat and a 312-bone apple tree in a storm, with no new code.", fr: "Squelettes et mouvements sont des fichiers .ron : une femme, un homme, un chat et un pommier de 312 os dans la tempête, sans une ligne de code en plus." },
			},
			{
				label: { en: "Tools", fr: "Outils" },
				title: { en: "Live editing", fr: "Édition en direct" },
				text: { en: "Resize or recolour any bone at runtime from the interface, and its children stay attached.", fr: "Redimensionnez ou recolorez n'importe quel os pendant l'exécution depuis l'interface, et ses enfants restent attachés." },
			},
		],
		planet: { seed: 13, signature: "figure" },
		image: { video: hglCat, poster: hglCatPoster },
		alt: { en: "HumanGL: the cat, sitting, licking its paw then washing its face", fr: "HumanGL : le chat, assis, qui se lèche la patte puis se débarbouille" },
		screenshots: [
			{ video: hglMan, poster: hglManPoster },
			{ video: hglJump, poster: hglJumpPoster },
			{ video: hglDance, poster: hglDancePoster },
			{ video: hglTree, poster: hglTreePoster },
			hglInterface,
		],
		links: { github: "https://github.com/La-Pastateam/humangl" },
	},
	{
		slug: "stellar-drift",
		title: "Stellar Drift",
		description: {
			en: "A minimalist remake of Atari's Asteroids, in Rust with Bevy: my first game made from start to finish.",
			fr: "Une reprise minimaliste d'Asteroids d'Atari, en Rust avec Bevy : mon premier jeu fait de A à Z.",
		},
		longDescription: {
			en: `
			<p>
				Stellar Drift is my <span class="accent">first game made from start to finish</span>: a deliberately minimalist remake of Atari's <em>Asteroids</em>. You clear wave after wave of asteroids, and survive for as long as you can.<br>
				<br>
				Above all, I wanted to learn. Keeping the game small let me focus on the <strong class="accent">ECS</strong> (Entity Component System) and on <strong class="accent">Bevy</strong>, a game engine written in Rust. So no score, no new enemies and no particles: that was a choice.<br>
				<br>
				It started as a prototype with no real ending. I reworked it into a complete, published game that <strong class="accent">runs in the browser</strong>: my first WebAssembly port! If I had to do it again, I would start with the state machine, because everything else is built around it.<br>
			</p>
			<div>
				Credits:
				<ul style="padding-left: 1.2rem;">
					<li>Art by anim86 (itch.io).</li>
					<li>Sound design made together with Nam-Son.</li>
				</ul>
			</div>`,
			fr: `
			<p>
				Stellar Drift est mon <span class="accent">premier jeu fait de A à Z</span> : une reprise volontairement minimaliste d'<em>Asteroids</em> d'Atari. On enchaîne les vagues d'astéroïdes, et on survit le plus longtemps possible.<br>
				<br>
				Le but était avant tout d'apprendre. Faire un petit jeu m'a permis de me concentrer sur l'<strong class="accent">ECS</strong> (Entity Component System) et sur <strong class="accent">Bevy</strong>, un moteur écrit en Rust. Donc pas de score, pas de nouveaux ennemis, pas de particules : c'est un choix.<br>
				<br>
				Au départ, c'était un prototype sans vraie fin de partie. La refonte en a fait un jeu complet et publié, <strong class="accent">jouable dans le navigateur</strong> : mon premier portage en WebAssembly !<br> En revanche, je dois dire que si c'était à refaire, je commencerais directement par la machine à états, car c'est elle qui structure tout le reste.<br>
			</p>
			<div>
				Crédits :
				<ul style="padding-left: 1.2rem;">
					<li>Graphismes par anim86 (itch.io).</li>
					<li>Sound design réalisé en co-création avec Nam-Son.</li>
				</ul>
			</div>`,
		},
		category: "Game",
		tag: { en: "Game, Rust, Arcade", fr: "Jeu, Rust, Arcade" },
		year: { en: "June 2026", fr: "juin 2026" },
		released: "2026-02-23", // premier commit
		pitch: {
			en: "A minimalist remake of Atari's Asteroids, built in Rust with Bevy: my first game made from start to finish.",
			fr: "Une reprise minimaliste d'Asteroids d'Atari, en Rust avec Bevy : mon premier jeu fait de A à Z.",
		},
		context: { en: "Solo, personal project", fr: "Solo, projet perso" },
		duration: { en: "3.5 months, alongside my studies", fr: "3 mois et demi, en parallèle de mes études" },
		stack: ["Rust", "Bevy", "ECS", "Rapier2D"],
		// Textes tirés du README et du GDD du dépôt, vérifiés dans le code
		highlights: [
			{
				label: { en: "Physics", fr: "Physique" },
				title: { en: "Inertia and endless space", fr: "Inertie et espace sans fin" },
				text: {
					en: "The ship turns, thrusts and keeps drifting, with Rapier2D physics. Fly off one edge of the screen and you come back on the other side.",
					fr: "Le vaisseau pivote, accélère et garde son inertie, avec la physique de Rapier2D. Sortez d'un côté de l'écran, et vous réapparaissez de l'autre.",
				},
			},
			{
				label: { en: "Flow", fr: "États" },
				title: { en: "From a loop to a full game", fr: "D'une boucle à un vrai jeu" },
				text: {
					en: "A state machine runs the menu, the game, the pause, the waves and the game over. Pausing freezes the physics without destroying the world.",
					fr: "Une machine à états gère le menu, le jeu, la pause, les vagues et le game over. La pause gèle la physique sans détruire le monde.",
				},
			},
			{
				label: { en: "Difficulty", fr: "Difficulté" },
				title: { en: "One more asteroid per wave", fr: "Un astéroïde de plus par vague" },
				text: {
					en: "The first wave has 3 large asteroids, and each new one adds another. You have 3 lives to get as far as you can.",
					fr: "La première vague compte 3 grands astéroïdes, et chaque nouvelle vague en ajoute un. Vous avez 3 vies pour aller le plus loin possible.",
				},
			},
			{
				label: { en: "Gameplay", fr: "Gameplay" },
				title: { en: "Shooting makes it harder", fr: "Tirer complique tout" },
				text: {
					en: "A large asteroid splits into 2 medium ones, and each of those into 2 small ones. Clearing a wave creates its own peak of intensity.",
					fr: "Un grand astéroïde se scinde en 2 moyens, et chaque moyen en 2 petits. Chaque vague a donc son propre pic de tension.",
				},
			},
			{
				label: { en: "Feel", fr: "Son" },
				title: { en: "An engine you can hear", fr: "Un moteur qui s'entend" },
				text: {
					en: "The engine gets louder and higher-pitched as the ship speeds up, on top of the laser and the impacts.",
					fr: "Le moteur monte en volume et dans les aigus quand le vaisseau accélère, en plus des sons du laser et des impacts.",
				},
			},
		],
		planet: { seed: 11, signature: "ship", retrograde: true, belt: true },
		image: { video: sdClip, poster: sdPoster },
		alt: { en: "Stellar Drift gameplay: a spaceship shooting at asteroids", fr: "Gameplay de Stellar Drift : un vaisseau qui tire sur des astéroïdes" },
		screenshots: [sdMenu, sdPlaying, sdPause, sdGameOver],
		links: { itch: "https://ficelo.itch.io/stellar-drift", github: "https://github.com/ficeloo/stellar_drift", gdd: "https://github.com/ficeloo/stellar_drift/blob/master/doc/GDD.md" },
		embedUrl: "https://itch.io/embed-upload/17819152?color=191a1c",
	},
	{
		slug: "endgame",
		title: "Endgame",
		description: {
			en: "A platformer made in less than 96 hours with three friends for the GMTK Game Jam 2026, our first game with Godot.",
			fr: "Un jeu de plateforme fait en moins de 96 heures avec trois amis pour la GMTK Game Jam 2026, notre premier jeu sous Godot.",
		},
		// Textes : ses brouillons (fr) + le dépôt de la jam (~/Projects/Jam/gmtk-2026 : historique git, dialogues, code) et la page itch.io
		longDescription: {
			en: `
			<p>
				<em>Made by Cyprien, Marion, Noé and Théophile during the GMTK Game Jam 2026.</em><br>
				<br>
				Endgame was created in <span class="accent">less than 96 hours</span>, on the theme “Count Down”, and we were so involved that we finished it at the last moment.<br>
				<br>
				Here, the game presents itself as a friend, there to keep the player company while they play. Well, that's what it tries to make us believe, anyway...<br>
				<br>
				It has platformer mechanics, but above all we hope its <strong class="accent">theme and story</strong> will speak to those who play it until the end. We discovered <strong class="accent">Godot</strong> for this jam.<br>
				<br>
				It was my first game jam, and I loved it. In a way, I got to follow every step of making a game, in fast-forward: from narrative design to music composition, through the code. On my side, I mostly took care of the <strong class="accent">code</strong> and the design of some levels. I also set up small tools to help the team move faster.<br>
				<br>
				We were exhausted by the end of the jam. After a whole night of coding and finishing the levels, the voice acting and the music, we still had to figure out how to export the game to itch.io: we submitted it <span class="accent">3 minutes before the deadline</span>! I really thought we would have to throw away 4 days of work.<br>
			</p>
			<div>
				Credits:
				<ul style="padding-left: 1.2rem;">
					<li>Music by John, a friend of the team.</li>
					<li>Playable character by toulhane (Red Guard).</li>
					<li>Ground, creatures and nature by kenney.nl (Pico-8 Platformer).</li>
					<li>Coins by thepeeps191, clock pixel art by bontt.</li>
				</ul>
			</div>`,
			fr: `
			<p>
				<em>Réalisé par Cyprien, Marion, Noé et Théophile pendant la GMTK Game Jam 2026.</em><br>
				<br>
				Endgame a été créé en <span class="accent">moins de 96 heures</span>, sur le thème « Count Down », et on s'est tellement investis qu'on l'a rendu au dernier moment.<br>
				<br>
				Ici, le jeu est comme un ami, présent pour accompagner le joueur pendant sa partie. Et comme tous les amis, il a sa part de conflits internes...<br>
				<br>
				Il reprend les mécaniques d'un jeu de plateforme, mais on espère surtout que son <strong class="accent">thème et son histoire</strong> parleront à ceux qui iront jusqu'au bout. On a découvert <strong class="accent">Godot</strong> pour cette jam.<br>
				<br>
				C'était ma première game jam, et j'ai adoré. J'ai pu suivre en accéléré toutes les étapes de la création d'un jeu : de la conception narrative à la composition musicale, en passant par le code. De mon côté, je me suis surtout occupé du <strong class="accent">code</strong> et de la conception de certains niveaux. J'ai aussi mis en place de petits outils pour aider l'équipe à avancer plus vite.<br>
				<br>
				Nous étions à bout de forces à la fin de la jam. Après une nuit entière à coder et à finir les niveaux, le doublage et la musique, il fallait encore comprendre comment exporter le jeu vers itch.io : on l'a rendu <span class="accent">3 minutes avant la fin</span> ! J'ai vraiment cru qu'il allait falloir jeter ces 4 jours de boulot.<br>
			</p>
			<div>
				Crédits :
				<ul style="padding-left: 1.2rem;">
					<li>Musique de John, un ami de l'équipe.</li>
					<li>Personnage jouable par toulhane (Red Guard).</li>
					<li>Sol, créatures et nature par kenney.nl (Pico-8 Platformer).</li>
					<li>Pièces par thepeeps191, horloge en pixel art par bontt.</li>
				</ul>
			</div>`,
		},
		category: "Game",
		tag: { en: "Game, Godot, Game Jam", fr: "Jeu, Godot, Game jam" },
		year: { en: "July 2026", fr: "juillet 2026" },
		released: "2026-07-22", // premier commit
		pitch: {
			en: "A platformer made in less than 96 hours for the GMTK Game Jam 2026, on the theme “Count Down”, where the game itself talks to you.",
			fr: "Un jeu de plateforme fait en moins de 96 heures pour la GMTK Game Jam 2026, sur le thème « Count Down », où le jeu lui-même vous parle.",
		},
		context: { en: "GMTK Game Jam 2026, team of 4, code and level design", fr: "GMTK Game Jam 2026, équipe de 4, code et level design" },
		duration: { en: "96 hours", fr: "96 heures" },
		playtime: { en: "15 to 35 minutes", fr: "15 à 35 minutes" },
		stack: ["Godot", "GDScript"],
		// Vérifiés dans le code et l'historique du dépôt de la jam (la fin du jeu reste un teasing : un fichier FINAL_GOODBYE.txt sur le bureau, puis un plantage voulu)
		highlights: [
			{
				label: { en: "Story", fr: "Narration" },
				title: { en: "The game is the narrator", fr: "Le jeu est le narrateur" },
				text: {
					en: "The game talks to you in every level, with recorded voice lines and subtitles. A helpful guide at first... until you wonder why it cares so much about your time.",
					fr: "Le jeu vous parle à chaque niveau, avec des répliques enregistrées et sous-titrées. Un guide serviable au début... jusqu'à ce qu'on se demande pourquoi votre temps l'intéresse tant.",
				},
			},
			{
				label: { en: "Theme", fr: "Thème" },
				title: { en: "A countdown over the whole game", fr: "Un compte à rebours sur tout le jeu" },
				text: {
					en: "The countdown never resets between levels: clocks and defeated enemies give you time back. The save keeps both your level and the time left.",
					fr: "Le compte à rebours ne repart jamais à zéro d'un niveau à l'autre : les horloges et les ennemis vaincus vous redonnent du temps. La sauvegarde garde le niveau et le temps restant.",
				},
			},
			{
				label: { en: "Level design", fr: "Level design" },
				title: { en: "The fun corridor", fr: "Le couloir du fun" },
				text: {
					en: "One of my levels: an endless corridor where the flag always stays a few tiles ahead, clocks rain down, and the narrator praises you for standing still.",
					fr: "Un de mes niveaux : un couloir sans fin où le drapeau garde toujours quelques cases d'avance, les horloges pleuvent et le narrateur vous félicite de ne plus bouger.",
				},
			},
			{
				label: { en: "Genres", fr: "Genres" },
				title: { en: "The game changes genre", fr: "Le jeu change de genre" },
				text: {
					en: "To make you give up, the game drops its own rules: a top-down level, then two levels I made: a 3D one and a clicker.",
					fr: "Pour vous faire abandonner, le jeu casse ses propres règles : un niveau vu de dessus, puis deux niveaux que j'ai faits, un en 3D et un clicker.",
				},
			},
			{
				label: { en: "Code", fr: "Code" },
				title: { en: "A base for 4 developers", fr: "Une base pour 4 développeurs" },
				text: {
					en: "On day one, I set up the global signals, the level queue and the reusable pieces (flag, dialogue zones, collectibles), so everyone could build their levels in parallel.",
					fr: "Dès le premier jour, j'ai posé les signaux globaux, l'enchaînement des niveaux et les briques réutilisables (drapeau, zones de dialogue, objets à ramasser), pour que chacun puisse construire ses niveaux en parallèle.",
				},
			},
			{
				label: { en: "Ending", fr: "Fin" },
				title: { en: "And if the countdown reaches zero?", fr: "Et si le compte à rebours arrive à zéro ?" },
				text: {
					en: "The game has planned something for that moment, and not only on screen. Play the downloadable version to find out...",
					fr: "Le jeu a prévu quelque chose pour ce moment-là, et pas seulement à l'écran. Jouez à la version téléchargeable pour le découvrir...",
				},
			},
		],
		planet: { seed: 23, signature: "clock" },
		image: egCover,
		alt: {
			en: "The hero of Endgame, sword in hand, under three clocks and the countdown",
			fr: "Le héros d'Endgame, épée à la main, sous trois horloges et le compte à rebours",
		},
		screenshots: [egStart, egBroken, egNarrator, egTeam, egMusic, egBoard],
		links: { itch: "https://ficelo.itch.io/endgame", github: "https://github.com/GameJam-NACRE/GMTK-2026" },
		embedUrl: "https://itch.io/embed-upload/18543975?color=191a1c",
	},
	{
		slug: "ft-transcendence", // tiret (pas de « _ » dans une URL) ; l'ancienne adresse redirige ici (astro.config.mjs)
		title: "Ft_Transcendence",
		description: {
			en: "A real-time multiplayer web platform built by a team of 5 around our own game, Pixel Fight. I was the Product Owner, and I made the game.",
			fr: "Une plateforme web multijoueur en temps réel, construite à 5 autour de notre propre jeu, Pixel Fight. J'en étais le Product Owner, et j'ai fait le jeu.",
		},
		longDescription: {
			en: `
			<p>
				<em>This project was created as part of the 42 curriculum by dbhujoo, ocgraf, nbacconn, ebenoist and tcros.</em><br>
				<br>
				ft_transcendence is the last project of the 42 common core: a complete web platform, with accounts, friends, chat and a real-time game. We built ours around a game of our own, <strong class="accent">Pixel Fight</strong>.<br>
				<br>
				I was the team's <strong class="accent">Product Owner</strong>: I set the product vision, prioritised the backlog, validated the features and was the contact for the evaluators. I also <span class="accent">made the game</span>: its rules, its game loop on the server and its rendering in the browser.<br>
				<br>
				Pixel Fight is a fast duel on a 15 × 15 grid. Each player starts in a corner, and each click paints a cell next to their territory. Wipe out your opponent, or own the most cells when the 20 seconds are up.<br>
			</p>`,
			fr: `
			<p>
				<em>Projet réalisé dans le cadre du cursus de 42 par dbhujoo, ocgraf, nbacconn, ebenoist et tcros.</em><br>
				<br>
				ft_transcendence est le dernier projet du tronc commun de 42 : une plateforme web complète, avec comptes, amis, chat et jeu en temps réel. Nous avons construit la nôtre autour d'un jeu bien à nous, <strong class="accent">Pixel Fight</strong>.<br>
				<br>
				J'étais le <strong class="accent">Product Owner</strong> de l'équipe : je portais la vision du produit, je priorisais le backlog, je validais les fonctionnalités et j'étais l'interlocuteur des correcteurs. J'ai aussi <span class="accent">fait le jeu</span> : ses règles, sa boucle de jeu côté serveur et son affichage dans le navigateur.<br>
				<br>
				Pixel Fight est un duel éclair sur une grille de 15 × 15. Chaque joueur part d'un coin, et chaque clic peint une case voisine de son territoire. On gagne en effaçant l'autre joueur, ou en possédant le plus de cases à la fin des 20 secondes.<br>
			</p>`,
		},
		category: "Web",
		tag: "Web, TypeScript, Full-stack",
		year: { en: "May 2026", fr: "mai 2026" },
		released: "2026-03-10", // premier commit
		pitch: {
			en: "A real-time multiplayer web platform built around our own game, Pixel Fight: I was the Product Owner, and I made the game.",
			fr: "Une plateforme web multijoueur en temps réel, construite autour de notre propre jeu, Pixel Fight : j'en étais le Product Owner, et j'ai fait le jeu.",
		},
		context: { en: "42, team of 5, Product Owner", fr: "42, équipe de 5, Product Owner" },
		duration: { en: "2 months", fr: "2 mois" },
		stack: ["Nuxt 3", "TypeScript", "WebSockets", "PostgreSQL"],
		highlights: [
			{
				label: { en: "Product", fr: "Produit" },
				title: { en: "Product Owner of a team of 5", fr: "Product Owner d'une équipe de 5" },
				text: {
					en: "Product vision, backlog priorities and feature validation, with two meetings a week and a written report each time.",
					fr: "Vision du produit, priorités du backlog et validation des fonctionnalités, avec deux réunions par semaine et un compte rendu écrit à chaque fois.",
				},
			},
			{
				label: { en: "Game design", fr: "Game design" },
				title: { en: "A duel in 20 seconds", fr: "Un duel en 20 secondes" },
				text: {
					en: "Each click paints a random cell around your territory. Simple to get, tense right away, with a winner, a score and even draws.",
					fr: "Chaque clic peint une case au hasard autour de son territoire. Simple à comprendre, tendu tout de suite, avec un gagnant, un score et même des égalités.",
				},
			},
			{
				label: { en: "Real-time", fr: "Temps réel" },
				title: { en: "The server has the last word", fr: "Le serveur a le dernier mot" },
				text: {
					en: "The whole game runs on the server: the browsers send their clicks and only draw the cells they get back through WebSockets. Nobody can cheat from their own screen.",
					fr: "Toute la partie tourne sur le serveur : les navigateurs envoient leurs clics et ne font que dessiner les cases reçues par WebSocket. Impossible de tricher depuis son écran.",
				},
			},
			{
				label: { en: "Matchmaking", fr: "Matchmaking" },
				title: { en: "From the queue to the score", fr: "De la file d'attente au score" },
				text: {
					en: "Rooms go from waiting to a 10-second countdown, then the game and the final score. A player who leaves mid-game loses their whole territory.",
					fr: "Une partie passe de l'attente à un compte à rebours de 10 secondes, puis au jeu et au score final. Un joueur qui quitte en pleine partie perd tout son territoire.",
				},
			},
			{
				label: { en: "Team", fr: "Équipe" },
				title: { en: "A full platform around it", fr: "Toute une plateforme autour" },
				text: {
					en: "My teammates built the rest: accounts, friends, chat, a Prisma + PostgreSQL database, a ModSecurity firewall with Vault, and Prometheus + Grafana monitoring.",
					fr: "Mes coéquipiers ont construit le reste : comptes, amis, chat, base de données Prisma + PostgreSQL, pare-feu ModSecurity avec Vault, et supervision Prometheus + Grafana.",
				},
			},
		],
		planet: { seed: 5, signature: "station", rings: 3 },
		image: ftHome,
		alt: { en: "Home page of the Ft_Transcendence project", fr: "Page d'accueil du projet Ft_Transcendence" },
		screenshots: [ftAccount, ftGame, ftWin, ftChat, ftPrivacy],
		links: { github: "https://github.com/pixel-fight42/ft_transcendance/" },
	},
	{
		slug: "portfolio",
		title: "ficelo.dev",
		description: {
			en: "Here's my portfolio: a map of space to explore! I hope you'll enjoy uncovering its secrets...",
			fr: "Voici mon portfolio : une carte de l'espace à explorer ! J'espère que vous aimerez découvrir ses secrets...",
		},
		longDescription: {
			en: `
			<p>
				A little meta moment here: you are browsing the project page of the portfolio itself!<br>
				<br>
				I decided to create my portfolio towards the end of my common core at 42. I wanted to start a <strong class="accent">career in video games</strong>, and having my own site to gather all my projects in one place was ideal!<br>
				<br>
				I started by following tutorials online, learning <strong class="accent">Astro</strong>, HTML and CSS, and developing my own style: the choice of typeface, colours, visual direction. Overall, the site had to convey my vision and make people dream: <strong class="accent">space</strong> came naturally as the main theme.<br>
				<br>
				As the months went by, I learned solid <strong class="accent">basics in web design</strong>, but I wasn't satisfied. I was juggling my projects, school and my personal life, and front-end work was really wearing me out: it didn't make me want to keep working on the site at all.<br>
				<br>
				So I decided to use <strong class="accent">Claude Code</strong> to help me develop the portfolio. It wrote the code, and I kept <strong class="accent">the design, the direction and every decision</strong>. It was really interesting to see how an AI agent could work, and a bit scary too: I was shocked by how much it could do.
			</p>`,
			fr: `
			<p>
				Petite mise en abyme ici : vous êtes en train de parcourir la page projet du portfolio lui-même !<br>
				<br>
				J'ai décidé de créer mon portfolio vers la fin de mon tronc commun à l'école 42. Je voulais commencer une <strong class="accent">carrière dans le jeu vidéo</strong>, et avoir mon propre site pour centraliser tous mes projets, c'était l'idéal !<br>
				<br>
				J'ai commencé par suivre des tutos sur internet, apprendre <strong class="accent">Astro</strong>, le HTML et le CSS, et développer mon propre style : le choix de la typo, des couleurs, de l'orientation visuelle. Globalement, le site devait transmettre ma vision et faire rêver : c'est tout naturellement que j'ai choisi <strong class="accent">l'espace</strong> comme thème principal.<br>
				<br>
				Au fur et à mesure des mois, j'ai appris de bonnes <strong class="accent">bases en web design</strong>, mais je n'étais pas satisfait. Je devais jongler entre mes projets, les cours et ma vie perso, et le front m'épuisait vraiment : ça ne me donnait pas du tout envie de continuer le site.<br>
				<br>
				J'ai alors pris la décision d'utiliser <strong class="accent">Claude Code</strong> pour m'aider à développer le portfolio. Lui écrivait le code, et moi je gardais <strong class="accent">le design, la direction et chaque décision</strong>. C'était très intéressant de voir comment un agent IA pouvait travailler, et un peu flippant aussi : j'ai été choqué de l'étendue de ses capacités.
			</p>`,
		},
		category: "Web",
		tag: "Web, Astro, TypeScript",
		year: { en: "May 2026", fr: "mai 2026" },
		pitch: { en: "A young developer's dreams, laid out as a small universe to explore.", fr: "Les rêves d'un jeune développeur, réunis dans un petit univers à explorer." },
		context: { en: "Solo, personal project", fr: "Solo, projet perso" },
		duration: { en: "Alongside my studies", fr: "En parallèle de mes études" },
		stack: ["Astro", "TypeScript"],
		history: [
			{
				title: { en: "On my own", fr: "Tout seul" },
				period: { en: "May to June 2026", fr: "mai à juin 2026" },
				entries: [
					{
						date: { en: "11 May 2026", fr: "11 mai 2026" },
						title: { en: "Under construction", fr: "En construction" },
						text: {
							en: "<p>A header, a colour, two fonts and one line of text: the first page of the site.</p><p><em>Before that, there were several days of research and thinking about how to show off my famous projects.</em></p>",
							fr: "<p>Un en-tête, une couleur, deux polices et une ligne de texte : la première page du site.</p><p><em>Avant cela, il y a eu plusieurs jours de recherches et de réflexions sur la manière d'exposer mes fameux projets.</em></p>",
						},
						photo: { image: pfConstruction, alt: { en: "The first page of the site: a header and the words « Site en construction »", fr: "La première page du site : un en-tête et les mots « Site en construction »" } },
					},
					{
						date: { en: "20 May 2026", fr: "20 mai 2026" },
						title: { en: "A first Work section", fr: "Une première section Work" },
						text: {
							en: "<p>One big image per project, left then right, with placeholders to find the layout.</p><p><em>There we go, the site is starting to look a bit like a portfolio... even if you can tell I have zero appetite for web design haha</em></p>",
							fr: "<p>Une grande image par projet, à gauche puis à droite, avec des images provisoires pour trouver la mise en page.</p><p><em>Ça y est, le site commence un peu à ressembler à un portfolio... même si on voit que je n'ai aucune appétence pour le web design haha</em></p>",
						},
						photo: { image: pfFirstWork, alt: { en: "The first Work section: two very large PLACE HOLDER images, one on the left, one on the right", fr: "La première section Work : deux très grandes images PLACE HOLDER, une à gauche, une à droite" } },
					},
					{
						date: { en: "26 May 2026", fr: "26 mai 2026" },
						title: { en: "The Hero takes shape", fr: "Le Hero prend forme" },
						text: {
							en: "<p>Who I am, what I am learning and what I am looking for, on one screen: an almost perfect Hero!</p><p><em>I have to admit I was super proud of this Hero, I'd put quite a lot of effort into a home page that makes you want to stay, and I was really happy with the result!</em></p>",
							fr: "<p>Qui je suis, ce que j'apprends et ce que je cherche, sur un seul écran : un Hero presque parfait !</p><p><em>J'avoue que j'étais super fier du Hero, j'avais mis pas mal d'efforts dedans pour avoir une page d'accueil qui donne envie, et j'étais très content du résultat !</em></p>",
						},
						photo: { image: pfFirstHero, alt: { en: "The first finished Hero, on a plain navy background", fr: "Le premier Hero terminé, sur un fond bleu marine uni" } },
					},
					{
						date: { en: "8 Jun 2026", fr: "8 juin 2026" },
						title: { en: "Real projects, staggered", fr: "De vrais projets, en quinconce" },
						text: {
							en: "<p>Real images replace the placeholders, smaller, so the text has room to breathe.</p><p><em>This is where I struggled a lot to size the images properly. On top of that, I wanted a mini presentation GIF for a dynamic look. I found out later that it was killing performance like crazy. Today they're small videos, 5 to 8 times lighter!</em></p>",
							fr: "<p>Les vraies images remplacent les provisoires, en plus petit, pour laisser respirer le texte.</p><p><em>Ici, j'ai eu beaucoup de mal à dimensionner correctement les images. En plus de ça, je voulais un mini GIF de présentation pour un rendu dynamique. J'ai su par la suite que ça faisait perdre en performance de zinzin. Aujourd'hui, ce sont de petites vidéos, 5 à 8 fois plus légères !</em></p>",
						},
						photo: { image: pfStaggered, alt: { en: "The staggered project list: Stellar Drift with its image on the left, Ft_Transcendence with its image on the right", fr: "La liste des projets en quinconce : Stellar Drift avec son image à gauche, Ft_Transcendence avec son image à droite" } },
					},
					{
						date: { en: "9 Jun 2026", fr: "9 juin 2026" },
						title: { en: "Project pages and ficelo.dev", fr: "Pages projet et ficelo.dev" },
						text: {
							en: "<p>Each project gets its own page, and the site moves to its own <strong>domain name</strong>.</p><p><em>This is where I really felt my start in the professional world: my own domain name! Can you imagine? I was taking my very first step in a world I had built myself!</em></p>",
							fr: "<p>Chaque projet a sa propre page, et le site passe sur son propre <strong>nom de domaine</strong>.</p><p><em>C'est à partir d'ici que j'ai vraiment ressenti mon départ dans le monde professionnel, mon propre nom de domaine ! Vous imaginez ? Je faisais mon tout premier pas dans un monde que j'avais construit moi-même !</em></p>",
						},
						photo: { image: pfFirstProject, alt: { en: "The first project page, for Stellar Drift", fr: "La première page projet, celle de Stellar Drift" } },
					},
				],
			},
			{
				title: { en: "With an AI assistant, from my design and direction", fr: "Avec un agent IA, à partir de mon design et de ma direction" },
				period: { en: "September to December 2026", fr: "septembre à décembre 2026" },
				entries: [
					{
						date: { en: "30 Sep 2026", fr: "30 sept. 2026" },
						title: { en: "The star map", fr: "La star map" },
						text: {
							en: "<p>The project list becomes a <strong>space map</strong> you travel through by scrolling.</p><p><em>If I was going to use AI, it might as well be grand! I admit I aimed a bit too big at first, but it was a real pleasure to add loads of beautiful new visual elements.</em></p>",
							fr: "<p>La liste des projets devient une <strong>carte de l'espace</strong> qu'on parcourt en scrollant.</p><p><em>Quitte à utiliser l'IA, autant que ça soit grandiose ! J'avoue que j'ai vu un peu trop gros au début, mais c'était un réel plaisir de pouvoir ajouter plein de nouveaux éléments visuels super jolis.</em></p>",
						},
						photo: { image: pfStarMap, alt: { en: "The first version of the star map, with two systems", fr: "La première version de la star map, avec deux systèmes" } },
					},
					{
						date: { en: "7 Oct 2026", fr: "7 oct. 2026" },
						title: { en: "A planet per project", fr: "Une planète par projet" },
						text: {
							en: "<p>Project pages become mission files, each one with <strong>its own planet</strong>.</p><p><em>The start of a real visual identity for each project, and all that while I was adding my school projects.</em></p>",
							fr: "<p>Les pages projet deviennent des dossiers de mission, chacune avec <strong>sa planète</strong>.</p><p><em>C'est le début d'une vraie identité visuelle pour chacun des projets, et tout ça pendant que j'ajoutais mes projets d'école.</em></p>",
						},
						photo: { image: pfProjectPage, alt: { en: "The Stellar Drift page with its planet and spec sheet", fr: "La page de Stellar Drift, avec sa planète et sa fiche technique" } },
					},
					{
						date: { en: "16 Oct 2026", fr: "16 oct. 2026" },
						title: { en: "Nebulas and planet zoom", fr: "Nébuleuses et zoom sur les planètes" },
						text: {
							en: "<p>Each system gets its colour and its nebula, and the camera can <strong>dive down to a planet</strong>.</p><p><em>This is where I told myself I was overdoing it: too many animations, too many visual effects, too much time spent polishing tiny details...</em></p>",
							fr: "<p>Chaque système a sa couleur et sa nébuleuse, et la caméra peut <strong>plonger vers une planète</strong>.</p><p><em>C'est ici que je me suis dit que j'en faisais trop : trop d'animations, trop d'effets visuels, trop de temps passé à améliorer des petits détails...</em></p>",
						},
						photo: { image: pfZoom, alt: { en: "The close-up of the Stellar Drift planet, inside a purple nebula", fr: "La vue rapprochée de la planète de Stellar Drift, dans une nébuleuse violette" } },
					},
					{
						date: { en: "11 Dec 2026", fr: "11 déc. 2026" },
						title: { en: "Projects first", fr: "Les projets d'abord" },
						text: {
							en: "<p>The projects are back on the home page, and the star map gets <strong>a page of its own</strong>.</p><p><em>The star map was interesting to build, but a friend pointed out that it took too many clicks to see one of my projects. So I put everything on the home page and gave the star map its own page: it was much better that way!</em></p>",
							fr: "<p>Les projets reviennent sur l'accueil, et la star map a <strong>sa propre page</strong>.</p><p><em>La star map était intéressante à mettre en place, mais un ami m'a fait remarquer qu'il fallait trop de clics pour voir un de mes projets. J'ai donc tout mis sur la page d'accueil et donné à la star map sa propre page : c'était bien mieux comme ça !</em></p>",
						},
						photo: { image: pfProjectList, alt: { en: "The project list on the home page, with Scop and HumanGL in front", fr: "La liste des projets sur l'accueil, avec Scop et HumanGL en avant" } },
					},
					{
						date: { en: "22 Dec 2026", fr: "22 déc. 2026" },
						title: { en: "A new sky", fr: "Un nouveau ciel" },
						text: {
							en: "<p>A <strong>painted Milky Way</strong> replaces the plain background, the planets are redrawn in flat colours, and the pages lose their frames and small labels. The layout stays the same.</p>",
							fr: "<p>Une <strong>Voie lactée peinte</strong> remplace le fond uni, les planètes sont redessinées en aplats de couleur, et les pages perdent leurs cadres et leurs petites étiquettes. La présentation, elle, reste la même.</p>",
						},
						photo: { image: pfNewSky, alt: { en: "The new home page: the Hero over a painted Milky Way, with a band of key facts at the bottom", fr: "La nouvelle page d'accueil : le Hero devant une Voie lactée peinte, avec un bandeau d'infos en bas" } },
					},
				],
			},
		],
		planet: { seed: 9, signature: "beacon", rings: 1 },
		inProgress: true,
		image: pfCover,
		alt: { en: "The star map of the portfolio", fr: "La star map du portfolio" },
		links: { github: "https://github.com/ficeloo/ficeloo.github.io" },
	},
	{
		slug: "la-balise",
		title: "À la poursuite du son perdu",
		description: {
			en: "A live radio show about video game music, on stage at the Philharmonie de Paris (La Balise Live #8), where I was one of the seven interviewers.",
			fr: "Une émission de radio live sur la musique de jeu vidéo, sur scène à la Philharmonie de Paris (La Balise Live n°8), dont j'étais l'un des sept intervieweurs.",
		},
		longDescription: {
			en: `
			<p>
				<em>À la poursuite du son perdu</em> is the 8th La Balise Live: a 62-minute live radio show about <strong class="accent">video game music</strong>, at the Philharmonie de Paris.<br>
				<br>
				I was one of the <span class="accent">seven interviewers</span>, trained for three months by Elodie Maillot, and we co-wrote the narration and the questions with the professionals around us. And on the day, we had to perform it live on stage, in front of an audience!<br>
				<br>
				We had exceptional guests for this edition of La Balise!! We kicked off the interviews with a jazz quartet, straight from the <em>Dernier Bar avant la Fin du Monde</em>, a Paris bar that hosts jam sessions. Right after them, it was chiptune time with <strong class="accent">2080</strong> (Walid Dalhoumi), whose pre-recorded interview was played during the show.<br>
				<br>
				Next came the great <strong class="accent">Eric-Maria Couturier</strong>, lead cellist of the incredible <em>A Plague Tale</em> games!<br>
				<br>
				And finally, I had the immense honour of interviewing <strong class="accent">Lorien Testard and Orane Donnadieu</strong>: the composer of <em>Clair Obscur: Expedition 33</em>, and the pianist of its concert tour. This game is the quintessence of artistic expression in video games, so imagine how excited and stressed I was when I found out I was going to meet its composer!<br>
			</p>`,
			fr: `
			<p>
				<em>À la poursuite du son perdu</em> est le 8e La Balise Live : une émission de radio live de 62 minutes sur la <strong class="accent">musique de jeu vidéo</strong>, à la Philharmonie de Paris.<br>
				<br>
				J'étais l'un des <span class="accent">sept intervieweurs</span>, formés pendant trois mois par Elodie Maillot, et nous avons coécrit la narration et les questions avec les professionnels qui nous encadraient. Et le jour J, il a fallu jouer sur scène, en direct, devant des spectateurs !<br>
				<br>
				Nous avons eu des intervenants exceptionnels pour cette édition de La Balise !! On a commencé les interviews avec un quartet de jazz venu tout droit du <em>Dernier Bar avant la Fin du Monde</em>, un bar parisien qui organise des jam sessions. Juste après, place au chiptune avec <strong class="accent">2080</strong> (Walid Dalhoumi), dont l'interview enregistrée a été diffusée pendant l'émission.<br>
				<br>
				On a enchaîné avec le grand <strong class="accent">Eric-Maria Couturier</strong>, le violoncelliste principal des incroyables jeux <em>A Plague Tale</em> !<br>
				<br>
				Enfin, j'ai eu l'immense honneur d'interviewer <strong class="accent">Lorien Testard et Orane Donnadieu</strong> : le compositeur de <em>Clair Obscur: Expedition 33</em> et la pianiste de sa tournée de concerts. Ce jeu représente, pour moi, la quintessence de l'expression artistique dans le jeu vidéo : imaginez donc mon excitation et mon stress quand j'ai su que j'allais rencontrer son compositeur !<br>
			</p>`,
		},
		category: "IRL",
		tag: { en: "IRL, Radio, Live show", fr: "IRL, Radio, Émission live" },
		year: { en: "June 2026", fr: "juin 2026" },
		released: "2026-06-17",
		pitch: {
			en: "A 62-minute live radio show about video game music, performed on stage in front of an audience at the Philharmonie de Paris.",
			fr: "Une émission de radio live de 62 minutes sur la musique de jeu vidéo, jouée sur scène devant un public, à la Philharmonie de Paris.",
		},
		context: { en: "La Balise, Philharmonie de Paris, 7 interviewers", fr: "La Balise, Philharmonie de Paris, 7 intervieweurs" },
		duration: { en: "3 months of training, 62-minute show", fr: "3 mois de formation, 62 minutes d'émission" },
		stack: ["Interview", "Narration", { en: "Live radio", fr: "Radio en direct" }],
		planet: { seed: 17, signature: "mic", signs: ["mic", "radio", "onair", "phones", "sine", "clock"] },
		image: lbInterview,
		alt: {
			en: "Interviewing Lorien Testard on stage during La Balise Live #8, at the Philharmonie de Paris",
			fr: "L'interview de Lorien Testard sur scène pendant La Balise Live n°8, à la Philharmonie de Paris",
		},
		screenshots: [lbMusicians, lbStage, lbHost],
		links: { replay: "https://www.youtube.com/watch?v=936bTZvjJEE" },
	},
	{
		slug: "getnextlan",
		title: "GetNextLan",
		// La planète présente l'ASSOCIATION ; ses événements (XLAN 2026…) auront leurs pages plus tard, avec photos.
		description: {
			en: "A small student association at 42 Paris that organises LAN parties and game jams.",
			fr: "Une petite association étudiante de 42 Paris qui organise des LAN et des game jams.",
		},
		longDescription: {
			en: `
			<p>
				GetNextLan is a student association at 42 Paris that I co-founded in May 2026: we organise <span class="accent">LAN parties and game jams</span>, and as a small team, everyone does a bit of everything.<br>
				<br>
				I'm the association's <strong class="accent">partnerships manager</strong>. I also built a large part of the front-end of our website. I'm the main caster at every event (follow us on <a href="https://www.twitch.tv/getnextlan">Twitch</a>!) and I helped develop a <strong class="accent">full app for our control room</strong>: it switches the scenes and mixes their audio.<br>
				<br>
				We also run plenty of small events between the big ones (not listed here), so there's always something going on for 42 students!<br>
			</p>`,
			fr: `
			<p>
				GetNextLan est une association étudiante de 42 Paris que j'ai cofondée en mai 2026 : nous organisons des <span class="accent">LAN et des game jams</span>, et comme l'équipe est petite, tout le monde touche un peu à tout.<br>
				<br>
				Je suis le <strong class="accent">responsable partenariats</strong> de l'association. J'ai aussi réalisé une grande partie du front-end de notre site. Je suis le caster principal de tous nos événements (suivez-nous sur <a href="https://www.twitch.tv/getnextlan">Twitch</a> !) et j'ai participé au développement d'une <strong class="accent">application complète pour notre régie</strong> : elle change les scènes et gère leur mixage audio.<br>
				<br>
				Nous organisons aussi de nombreux petits événements entre les gros (qui ne sont pas inscrits ici), afin d'avoir toujours quelque chose à proposer aux étudiants de 42 !<br>
			</p>`,
		},
		category: "IRL",
		tag: "IRL, Association, LAN & game jams",
		year: { en: "Since May 2026", fr: "Depuis mai 2026" },
		pitch: {
			en: "A student association at 42 Paris that brings players together, from LAN parties to game jams.",
			fr: "Une association étudiante de 42 Paris qui rassemble les joueurs, des LAN aux game jams.",
		},
		context: { en: "Student association, 42 Paris, co-founder", fr: "Association étudiante, 42 Paris, cofondateur" },
		ongoing: true,
		stack: [{ en: "Partnerships", fr: "Partenariats" }, { en: "Casting", fr: "Cast" }, { en: "Stage control", fr: "Régie" }, "Front-end"],
		planet: { seed: 41, signature: "joystick", signs: ["joystick", "rj45", "gg", "trophy", "chrono", "pad"] },
		image: gnlCover,
		alt: { en: "The home page of the GetNextLan website", fr: "La page d'accueil du site de GetNextLan" },
		links: { site: "https://getnextlan.fr" },
	},
]
