// Chrome de la star map : compteur, boutons précédent / suivant, HUD du projet courant, nav des
// systèmes, barre de touches.
import { clamp } from '../../../domain/math';
import { pad } from '../../../domain/format';
import { changed, css, txt } from './dom-writes';
import { ACCENT, TEXT, TEXT_DIM } from './colors';
import type { Frame } from './frame';
import type { MapEls } from './dom';
import type { MapState } from './state';
import type { Text } from './types';

export function createHud(st: MapState, els: MapEls, text: Text) {
	const { counterEl, hudEl, hud, navRows, navBars, keysEl, keyEnds, goPrev, goNext } = els;

	/** Compteur, boutons, HUD du projet courant, nav des systèmes et barre de touches (textes réécrits
	 *  seulement quand le projet change). */
	function render({ m, u, curG }: Frame) {
		const { P, ord, U, N, kN } = m;
		txt(counterEl, pad(kN + 1) + ' / ' + pad(N));
		if (goPrev && changed(goPrev, '#disabled', String(kN === 0))) goPrev.disabled = kN === 0;
		if (goNext && changed(goNext, '#disabled', String(kN === N - 1))) goNext.disabled = kN === N - 1;
		// Barre de touches : ← ou → grisée au premier / dernier projet (carte et vue rapprochée)
		keyEnds.forEach((b) => { const off = b.dataset.key === 'ArrowLeft' ? kN === 0 : kN === N - 1; if (changed(b, '#disabled', String(off))) b.disabled = off; });
		if (keysEl && changed(keysEl, '#zoom', String(st.zoomOn))) keysEl.toggleAttribute('data-zoom', st.zoomOn);
		const hudOp = st.zoomOn ? 0 : clamp(1 - Math.abs(u - U[kN]) * 3, 0, 1);
		if (hudEl) css(hudEl, 'opacity', hudOp.toFixed(3));
		const cur = P[ord[kN]];
		txt(hud.cat, text.selected + ' · ' + cur.num + ' · ' + (text.names[cur.cat] ?? cur.cat));
		if (hud.img && hud.img.getAttribute('src') !== cur.img) { hud.img.src = cur.img; hud.img.alt = cur.alt; }
		txt(hud.title, cur.title);
		txt(hud.tag, cur.tag);
		txt(hud.year, cur.year);
		if (hud.wip && changed(hud.wip, '#hidden', String(!cur.wip))) hud.wip.hidden = !cur.wip;
		navRows.forEach((rowEl, gi) => {
			const on = gi === curG;
			css(rowEl, 'color', on ? TEXT : TEXT_DIM);
			const bar = navBars[gi];
			if (bar) {
				css(bar, 'width', (on ? 28 : 12) + 'px');
				css(bar, 'background', on ? ACCENT : 'rgba(var(--rgb-secondary), 0.5)');
			}
		});
	}

	return { render };
}
