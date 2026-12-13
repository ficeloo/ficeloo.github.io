// Vidéos des cartes de l'accueil (Work.astro) : chaque projet animé joue sa boucle par-dessus son image.
// Rien n'est téléchargé avant la fin du chargement de la page, puis chaque vidéo l'est seulement quand
// sa carte arrive à l'écran. Pause hors écran et fenêtre inactive (html[data-idle], frame-pace.ts).
// Animations réduites, économie de données ou lecture refusée par le navigateur : l'image reste.

const VISIBLE = 0.4; // part de la carte à l'écran pour lancer la lecture

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Économie de données : connue de Chrome et d'Edge seulement, absente des types du DOM
const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

function start() {
	const root = document.documentElement;
	const videos = [...document.querySelectorAll<HTMLVideoElement>('[data-card-video]')];
	const onScreen = new Set<HTMLVideoElement>();

	const sync = (video: HTMLVideoElement) => {
		if (!onScreen.has(video) || root.hasAttribute('data-idle')) return video.pause();
		if (!video.hasAttribute('src')) video.src = video.dataset.cardVideo ?? '';
		video.play().catch(() => {});
	};

	const observer = new IntersectionObserver((entries) => {
		for (const { target, isIntersecting } of entries) {
			const video = target as HTMLVideoElement;
			if (isIntersecting) onScreen.add(video);
			else onScreen.delete(video);
			sync(video);
		}
	}, { threshold: VISIBLE });

	videos.forEach((video) => {
		// La vidéo ne couvre l'image qu'une fois lancée : pas d'écran noir pendant le téléchargement
		video.addEventListener('playing', () => video.setAttribute('data-on', ''), { once: true });
		observer.observe(video);
	});
	new MutationObserver(() => videos.forEach(sync)).observe(root, { attributeFilter: ['data-idle'] });
}

if (!reduce && !saveData) {
	if (document.readyState === 'complete') start();
	else addEventListener('load', start, { once: true });
}
