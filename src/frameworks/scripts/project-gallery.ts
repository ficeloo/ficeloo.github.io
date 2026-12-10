// Carrousel du média de la page projet, façon Steam : le média principal puis les captures
// défilent seuls (10 s pour un média animé : GIF, WebP animé ou vidéo ; 6 s pour une image fixe).
// La barre orange sous la vignette active est une animation CSS : sa fin déclenche l'image suivante.
// Clic sur une vignette ou une flèche : saut puis pause de 8 s. Survol du média : pause.
// Hors écran : pause (la vidéo aussi). Animations réduites : pas de défilement automatique, vidéo
// arrêtée sur son poster.

import { pad } from '../../domain/format';

const HOLD_MS = 8000;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll<HTMLElement>('[data-gallery]').forEach((gallery) => {
	const main = gallery.querySelector<HTMLImageElement>('[data-main]');
	const video = gallery.querySelector<HTMLVideoElement>('[data-main-video]');
	const thumbs = [...gallery.querySelectorAll<HTMLButtonElement>('[data-slide]')];
	const count = gallery.querySelector('[data-count]');
	if (!main || !video) return;

	let visible = true;
	// La vidéo ne tourne que si elle est affichée, à l'écran, et sans animations réduites
	const syncVideo = () => {
		if (!video.hidden && visible && !reduce) video.play().catch(() => {});
		else video.pause();
	};
	new IntersectionObserver(([entry]) => {
		visible = entry.isIntersecting;
		gallery.classList.toggle('away', !visible);
		syncVideo();
	}).observe(gallery);
	if (thumbs.length < 2) return;

	gallery.querySelectorAll<HTMLElement>('[data-prev], [data-next], [data-count]').forEach((el) => { el.hidden = false; });
	const duration = (thumb: HTMLElement) => ('animated' in thumb.dataset ? '10s' : '6s');
	let current = 0;
	let holdTimer = 0;
	let swapTimer = 0;

	function go(index: number) {
		current = (index + thumbs.length) % thumbs.length;
		const thumb = thumbs[current];
		const { slide, video: clip, alt } = thumb.dataset;
		// Fondu : le média s'efface, change, puis réapparaît
		main!.classList.add('swap');
		video!.classList.add('swap');
		clearTimeout(swapTimer);
		swapTimer = window.setTimeout(() => {
			if (clip) {
				if (video!.getAttribute('src') !== clip) { video!.poster = slide ?? ''; video!.src = clip; }
				video!.setAttribute('aria-label', alt ?? '');
			} else {
				main!.src = slide ?? main!.src;
				main!.alt = alt ?? '';
			}
			main!.hidden = !!clip;
			video!.hidden = !clip;
			syncVideo();
			main!.classList.remove('swap');
			video!.classList.remove('swap');
		}, 200);
		thumbs.forEach((t) => t.removeAttribute('aria-current'));
		thumb.style.setProperty('--slide', duration(thumb));
		void thumb.offsetWidth; // relance l'animation de la barre
		thumb.setAttribute('aria-current', 'true');
		if (count) count.textContent = `${pad(current + 1)} / ${pad(thumbs.length)}`;
	}

	// Après une action de l'utilisateur, la barre reste figée un moment
	function hold() {
		gallery.classList.add('held');
		clearTimeout(holdTimer);
		holdTimer = window.setTimeout(() => gallery.classList.remove('held'), HOLD_MS);
	}

	thumbs.forEach((thumb, i) => {
		thumb.addEventListener('click', () => { go(i); hold(); });
		thumb.addEventListener('animationend', () => { if (!reduce) go(current + 1); });
	});
	gallery.querySelector('[data-prev]')?.addEventListener('click', () => { go(current - 1); hold(); });
	gallery.querySelector('[data-next]')?.addEventListener('click', () => { go(current + 1); hold(); });

	const screen = main.parentElement;
	screen?.addEventListener('mouseenter', () => gallery.classList.add('paused'));
	screen?.addEventListener('mouseleave', () => gallery.classList.remove('paused'));

	thumbs[0].style.setProperty('--slide', duration(thumbs[0]));
});
