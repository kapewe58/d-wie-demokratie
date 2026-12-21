// @ts-check

import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://d-wie-demokratie.de',
	// die Statistik-Einstellung und die Weiterleitungen /jobs/ und /flagge-zeigen/ gehören nicht in Suchmaschinen
	integrations: [sitemap({ filter: (seite) => !seite.includes('/statistik/') && !seite.includes('/q/') && !seite.includes('/will-haben/') && !seite.includes('/aufkleber-bestellen/') && !seite.includes('/jobs/') && !seite.includes('/flagge-zeigen/') && !seite.includes('/motiv-einreichen/') && !seite.includes('/galerie/') && !seite.includes('/mitmachen/') && !seite.includes('/unterstuetzen/') && !seite.includes('/unterstuetzer/') })],
	// alte Adressen der Seite, damit bestehende Links weiter funktionieren
	redirects: {
		'/ueber-uns': '/haeufige-fragen',
		'/ueber-d-wie-demokratie': '/haeufige-fragen',
		'/unterstuetzer': '/',
		'/sag-es-weiter': '/#sag-es-weiter',
		// seit 2026-12-21: die Bestellseite heißt /aufkleber-bestellen/ (vorher /will-haben/, steht in verschickten Mails)
		'/will-haben': '/aufkleber-bestellen',
	},
});
