import xlanCover from '../assets/getnextlan/xlan-2026/cover.jpg'
import xlanCrew from '../assets/getnextlan/xlan-2026/crew.jpg'
import xlanOnAirStage from '../assets/getnextlan/xlan-2026/on-air-stage.jpg'
import xlanOnAirStandings from '../assets/getnextlan/xlan-2026/on-air-standings.jpg'
import xlanStudio from '../assets/getnextlan/xlan-2026/studio.jpg'
import xlanControlRoom from '../assets/getnextlan/xlan-2026/control-room.jpg'
import xlanRack from '../assets/getnextlan/xlan-2026/rack.jpg'
import xlanSwitcher from '../assets/getnextlan/xlan-2026/switcher.jpg'
import xlanGreenScreen from '../assets/getnextlan/xlan-2026/green-screen.jpg'

import type { EventData } from '../domain/event';

// Événements d'un projet IRL (une association et ses LAN…) : une page chacun,
// sous celle du projet (/projects/<projet>/<événement>). Mêmes règles de texte que projects.ts.
// Champs et règles : src/domain/event.ts.

export const events: EventData[] = [
	{
		slug: "xlan-2026",
		project: "getnextlan",
		title: "XLAN 2026",
		// TODO (Théophile) : reste le lien du replay (vidéos sur ton ordi, à publier sur YouTube).
		// (Buvette au « Dernier café avant la fin du monde » : à placer dans un texte si tu veux.)
		description: {
			en: "XLAN, or XavLan, is GetNextLan’s flagship event.",
			fr: "La XLAN, ou XavLan, est l'événement phare de GetNextLan.",
		},
		tag: { en: "IRL  ·  Event  ·  Multigaming LAN", fr: "IRL  ·  Événement  ·  LAN multigaming" },
		date: { en: "18–19 Oct 2026", fr: "18–19 oct. 2026" },
		pitch: {
			en: "The biggest multigaming LAN party at École 42 Paris!",
			fr: "La plus grande LAN multigaming de l'école 42 Paris !",
		},
		overview: {
			en: `<p>XLAN, or XavLan, is GetNextLan’s <strong>flagship event</strong>. It is a video game competition in which students from 42 Paris compete in various games.</p><p>This year, it brought together <strong>8 teams of 2 players</strong> who faced off in <strong>8 different games</strong> selected by us. The entire event was <strong>streamed live on Twitch</strong> during the two days of competition.</p>`,
			fr: `<p>La XLAN, ou XavLan, est <strong>l'événement phare</strong> de GetNextLan. Il s'agit d'un tournoi de jeux vidéo qui met en compétition les étudiants de 42 Paris sur divers jeux.</p><p>Cette année, elle a regroupé <strong>8 équipes de 2 joueurs</strong> qui se sont affrontées sur <strong>8 jeux différents</strong> choisis par nos soins. Tout l'événement a été <strong>retransmis en direct sur Twitch</strong> pendant les deux jours de compétition.</p>`,
		},
		place: { en: "42 Paris · final in the Xavier Niel amphitheater", fr: "42 Paris · finale dans l'amphithéâtre Xavier Niel" },
		players: { en: "16 players · 8 teams", fr: "16 joueurs · 8 équipes" },
		games: [
			{ name: "MicroWorks" },
			{ name: "Brawlhalla" },
			{ name: "Spot The Bug" },
			{ name: "StarCraft II" },
			{ name: "Trackmania" },
			{ name: "Minecraft Bingo" },
			{ name: "Totally Accurate Battlegrounds" },
			{
				name: { en: "Mystery game", fr: "Jeu mystère" },
				note: { en: "A dictation, at the start of the final", fr: "Une dictée, au début de la finale" },
				mystery: true,
			},
		],
		role: { en: "Main caster · Host · Scene switching", fr: "Caster principal · Présentateur · Changement de scènes" },
		prep: { en: "Partnerships · Website front-end · Twitch scenes", fr: "Partenariats · Front du site web · Scènes Twitch" },
		cover: { image: xlanCover, alt: { en: "The XAVLAN end screen on the control rack monitor", fr: "L'écran de fin de la XAVLAN sur le moniteur de la baie de régie" } },
		days: [
			{
				date: { en: "18 Oct", fr: "18 oct." },
				title: { en: "Green-screen studio", fr: "Studio fond vert" },
				photo: { image: xlanStudio, alt: { en: "The green-screen studio, wide angle", fr: "Le studio fond vert, en grand angle" } },
				text: {
					en: `<p>First day: <strong>8h30 of live streaming</strong>, and I cast the whole thing! Every club member had picked a game to <strong>co-cast with me</strong>.</p><p>A blast to organize! <strong>Switching Twitch scenes live</strong> while filling the dead air was as challenging as it was exciting. I really loved it!</p>`,
					fr: `<p>Premier jour : <strong>8 h 30 de live</strong>, et j'ai casté du début à la fin ! Chaque membre de l'association avait choisi un jeu à <strong>co-caster avec moi</strong>.</p><p>Super amusant à organiser ! <strong>Changer de scène Twitch en direct</strong> tout en meublant les temps morts, c'était aussi difficile qu'excitant. J'ai vraiment kiffé !</p>`,
				},
			},
			{
				date: { en: "19 Oct", fr: "19 oct." },
				title: { en: "The final, on stage", fr: "La finale, sur scène" },
				photo: { image: xlanOnAirStandings, alt: { en: "Casting on stage in front of the team standings", fr: "Le cast sur scène, devant le classement des équipes" } },
				text: {
					en: `<p>The second day, the day of the final, was much harder to handle than the first! The stream was shorter (4h30), but this time I was <strong>on stage in front of a (small) audience</strong>!</p><p>We had booked the <strong>school's amphitheater</strong> to host the players and show their games on the big screens. I ran <strong>the staging and what went on screen</strong>, while the control room, staffed by club members, handled the sound and the cameras.</p>`,
					fr: `<p>Le deuxième jour, celui de la finale, était bien plus difficile à tenir que le premier ! Le live était plus court (4 h 30), mais cette fois j'étais <strong>sur scène devant un (petit) public</strong> !</p><p>Nous avions réservé <strong>l'amphithéâtre de l'école</strong> pour accueillir les joueurs et projeter leurs parties sur les grands écrans. Je gérais <strong>la mise en scène et ce qui passait à l'écran</strong>, pendant que la régie, tenue par des membres de l'association, s'occupait du son et des caméras.</p>`,
				},
			},
		],
		difficulties: [
			{
				label: { en: "Last minute", fr: "Dernière minute" },
				title: { en: "From three days to two", fr: "De trois jours à deux" },
				text: {
					en: "The event lost a day at the last minute. October 17 was a day of protest in France, so we dropped it to let our players take part. Which means I got to go protest too, hehe!",
					fr: "L'événement a perdu un jour à la dernière minute. Le 17 octobre était un jour de manifestation en France : pour permettre à nos joueurs d'y participer, nous avons décidé de retirer cette journée. J'ai donc pu aller manifester, hehe !",
				},
			},
			{
				label: { en: "Cast Away", fr: "Seul au monde" },
				title: { en: "Control room alert", fr: "Alerte en régie" },
				text: {
					en: "On the first day, we couldn't have a team in the control room to handle the scenes and the audio mix live. So I ran it all by myself, switching scenes by hand to get a decent result.",
					fr: "Le premier jour, nous n'avions pas la capacité d'avoir une équipe en régie pour gérer les scènes et le mixage audio en direct. Je l'ai donc tenue tout seul, en changeant les scènes à la mano pour avoir un rendu acceptable.",
				},
			},
			{
				label: { en: "Banned from Twitch!", fr: "Banni de Twitch !" },
				title: { en: "The live goes down mid-final", fr: "Le live coupe en pleine finale" },
				text: {
					en: "Right in the middle of the final, our live suddenly cut out. The reason: a temporary ban of our Twitch channel! We had to create a new account in a hurry to finish the event. We later found out that Twitch's DMCA bot had got it wrong: there's one job AI can't replace.",
					fr: "En pleine finale, notre live s'est coupé subitement. La raison : un ban temporaire de notre chaîne Twitch ! Il a fallu recréer un compte en vitesse pour terminer l'événement. On a su par la suite que le robot DMCA de Twitch s'était trompé : voilà un job que l'IA ne peut pas remplacer.",
				},
			},
		],
		backstage: [
			{ image: xlanOnAirStage, alt: { en: "The stage during the final, both teams' games on the XAVLAN wall", fr: "La scène pendant la finale, les parties des deux équipes sur le mur XAVLAN" } },
			{ image: xlanControlRoom, alt: { en: "The control room, a hand on the video switcher", fr: "La régie, une main sur le mélangeur vidéo" } },
			{ image: xlanRack, alt: { en: "The control rack showing the live stage", fr: "La baie de régie qui affiche la scène en direct" } },
			{ image: xlanSwitcher, alt: { en: "The video switcher and the multiview screens", fr: "Le mélangeur vidéo et les écrans multiview" } },
			{ image: xlanGreenScreen, alt: { en: "Two crew members working in front of the green screen", fr: "Deux membres de l'équipe au travail devant le fond vert" } },
		],
		crew: { image: xlanCrew, alt: { en: "The XLAN 2026 crew on stage", fr: "L'équipe de la XLAN 2026 sur scène" } },
		thanks: {
			en: `<p>Thank you to all the players for taking part in this event. Thank you to 42 for trusting us with the different rooms! Congrats to the finalists of XLAN 2026. And finally, thank you to the whole GNL team: we put on one hell of an event, and it won't be the last!</p>`,
			fr: `<p>Merci aux joueurs et joueuses d'avoir participé à cet événement. Merci à 42 de nous avoir fait confiance pour le prêt des différentes salles ! Bravo aux finalistes de cette édition XLAN 2026. Et enfin, merci à toute l'équipe de GNL : on a organisé un event de fou, et ce n'est pas le dernier !</p>`,
		},
		links: { site: "https://getnextlan.fr" }, // TODO (Théophile) : lien du replay une fois en ligne (replay: "…")
	},
]
