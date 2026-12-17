// Lance un décor une fois la page chargée et le navigateur au repos (au plus tard 1 s après le
// chargement) : le texte s'affiche et répond aux gestes d'abord, les animations suivent.
// Rien ne s'exécute à l'import.

export function afterLoad(fn: () => void) {
	const idle = () => {
		if ('requestIdleCallback' in window) requestIdleCallback(() => fn(), { timeout: 1000 });
		else setTimeout(fn, 100); // Safari : pas de requestIdleCallback
	};
	if (document.readyState === 'complete') idle();
	else addEventListener('load', idle, { once: true });
}
