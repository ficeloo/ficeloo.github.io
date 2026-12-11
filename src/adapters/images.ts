// Images des projets, préparées au build (astro:assets).
import { closeSync, openSync, readSync } from 'node:fs';
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

/** URL de l'image en webp à la largeur donnée. Un GIF est servi tel quel : la conversion lui ferait perdre son animation
 * (un WebP animé, lui, reste animé : Sharp garde toutes ses images). */
export async function webSrc(img: ImageMetadata, width: number) {
	return img.format === 'gif' ? img.src : (await getImage({ src: img, width, format: 'webp' })).src;
}

/** Même image en webp à plusieurs largeurs, pour srcset (le navigateur prend la plus petite suffisante) ;
 *  jamais plus large que l'original. Un GIF reste seul, tel quel. */
export async function webSrcset(img: ImageMetadata, widths: number[]) {
	if (img.format === 'gif') return { src: img.src, srcset: undefined };
	const sizes = [...new Set(widths.map((w) => Math.min(w, img.width)))];
	const urls = await Promise.all(sizes.map((w) => webSrc(img, w)));
	return { src: urls[urls.length - 1], srcset: urls.map((u, i) => `${u} ${sizes[i]}w`).join(', ') };
}

/** Vrai pour une image animée : un GIF, ou un WebP dont l'en-tête VP8X porte le drapeau d'animation. */
export function isAnimated(img: ImageMetadata) {
	if (img.format === 'gif') return true;
	const path = (img as ImageMetadata & { fsPath?: string }).fsPath; // chemin du fichier, posé par Astro (non énuméré)
	if (img.format !== 'webp' || !path) return false;
	const head = new Uint8Array(21); // RIFF…WEBP, puis le bloc VP8X et ses drapeaux (octet 20)
	const fd = openSync(path, 'r');
	readSync(fd, head, 0, head.length, 0);
	closeSync(fd);
	return String.fromCharCode(...head.subarray(12, 16)) === 'VP8X' && (head[20] & 0x02) !== 0;
}
