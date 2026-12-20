// „Will haben“ (seit 2026-12-20): Merkliste der gewünschten Aufkleber, nur im Browser des Besuchers gespeichert
// (localStorage 'will-haben' = {"4": 2, "16": 1}). Nichts davon geht ans Netz, bis jemand auf /will-haben/ bestellt.
// Jede Änderung löst das Ereignis 'will-haben' auf window aus; Reiter in der Kopfleiste, Mengenfelder und die
// Bestellseite hören darauf (auch auf Änderungen aus anderen Tabs über 'storage').

export type Liste = Record<string, number>;

declare global {
	interface Window {
		umami?: { track: (name: string, daten?: Record<string, string | number>) => void };
	}
}

const SCHLUESSEL = 'will-haben';

export function lesen(): Liste {
	try {
		const roh = JSON.parse(localStorage.getItem(SCHLUESSEL) || '{}');
		if (!roh || typeof roh !== 'object') return {};
		const liste: Liste = {};
		for (const [nr, menge] of Object.entries(roh)) {
			const n = Math.floor(Number(menge));
			if (n > 0) liste[nr] = n;
		}
		return liste;
	} catch {
		return {};
	}
}

export function schreiben(liste: Liste) {
	try {
		if (Object.keys(liste).length) localStorage.setItem(SCHLUESSEL, JSON.stringify(liste));
		else localStorage.removeItem(SCHLUESSEL);
	} catch {
		/* privater Modus o. Ä.: dann eben nur für diese Seite */
	}
	window.dispatchEvent(new CustomEvent('will-haben'));
}

export function setzen(nr: string, menge: number) {
	const liste = lesen();
	const n = Math.max(0, Math.min(99999, Math.floor(menge) || 0));
	if (n > 0) liste[nr] = n;
	else delete liste[nr];
	schreiben(liste);
}

export const summe = (liste: Liste = lesen()) => Object.values(liste).reduce((a, b) => a + b, 0);

// Mengenfelder „– 0 +“ (Komponente Menge.astro) einschalten und mit der Liste abgleichen
export function mengenfelder() {
	const felder = [...document.querySelectorAll<HTMLElement>('.menge[data-nr]')];
	if (!felder.length) return;
	const abgleichen = () => {
		const liste = lesen();
		for (const f of felder) {
			const n = liste[f.dataset.nr!] ?? 0;
			const eingabe = f.querySelector<HTMLInputElement>('input')!;
			// nicht überschreiben, während jemand gerade tippt
			if (document.activeElement !== eingabe) eingabe.value = String(n);
			f.classList.toggle('gewaehlt', n > 0);
			f.querySelector<HTMLButtonElement>('.minus')!.disabled = n === 0;
		}
	};
	for (const f of felder) {
		const nr = f.dataset.nr!;
		const eingabe = f.querySelector<HTMLInputElement>('input')!;
		f.querySelector('.minus')!.addEventListener('click', () => setzen(nr, (lesen()[nr] ?? 0) - 1));
		f.querySelector('.plus')!.addEventListener('click', () => {
			const vorher = lesen()[nr] ?? 0;
			setzen(nr, vorher + 1);
			if (vorher === 0) {
				window.umami?.track('will-haben-dazu', { motiv: nr });
			}
		});
		eingabe.addEventListener('input', () => {
			const ziffern = eingabe.value.replace(/\D/g, '');
			if (ziffern !== eingabe.value) eingabe.value = ziffern;
			setzen(nr, Number(ziffern || 0));
		});
		eingabe.addEventListener('blur', abgleichen);
		eingabe.addEventListener('focus', () => eingabe.select());
		f.hidden = false;
	}
	window.addEventListener('will-haben', abgleichen);
	abgleichen();
}

// Änderungen aus anderen Tabs weiterreichen (einmal je Seite)
if (!(window as unknown as { __willHabenStorage?: boolean }).__willHabenStorage) {
	(window as unknown as { __willHabenStorage?: boolean }).__willHabenStorage = true;
	window.addEventListener('storage', (e) => {
		if (e.key === SCHLUESSEL) window.dispatchEvent(new CustomEvent('will-haben'));
	});
}
