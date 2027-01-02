// QR-Adressen für gedruckte Aufkleber: https://d-wie-demokratie.de/q/<code> (ohne Schrägstrich am Ende, damit der
// Code möglichst kurz bleibt; nginx ergänzt ihn). Jede Adresse ist eine kleine Seite (src/pages/q/[code].astro), die
// den Scan in Umami zählt (Ereignis „qr-scan“ mit `code`) und dann zum Ziel weiterleitet.
//
// REGEL: Aus dieser Liste wird NIE ein Eintrag gelöscht. Was einmal gedruckt ist, muss für immer funktionieren.
// Geht ein Motiv offline, wird nur sein Ziel geändert (z. B. auf '/motive/').
// Ziel = Pfad auf unserer Seite ('/motive/59/', '/motive/59/#abspielen', '/audio/….mp3') oder eine volle https-Adresse.
// Seit 2026-12-21; erstes Motiv mit /q/-Code: 59.
export const qrCodes: Record<string, string> = {
	// 59 seit 2026-12-21 (Klaus) direkt zur Bibelstelle „Die Flucht nach Ägypten“ (Matthäus 2, Lutherbibel) bei bibleserver.com (Verse 13–15; ein #:~:text=-Sprung greift nach Weiterleitungen nicht)
	// Motiv 5 seit 2026-12-22 (Flyeralarm-Testdruck 1000 Stück)
	'5': '/motive/5/',
	// Motiv 6 seit 2026-12-31 („Scharf auf Demokratie“, Exporte motiv-6-qr.png / -qr-transparent.png)
	'6': '/motive/6/',
	// Motiv 27 seit 2027-01-02 („Lass dich nicht verhetzen“, Klaus) zum YouTube-Video
	'27': 'https://www.youtube.com/shorts/4_AQsIr7sAM',
	// Motiv 53 seit 2026-12-31 (Klaus) zur Motivseite; im Motiv steckt noch /motive/53/, bis Klaus neu exportiert
	'53': '/motive/53/',
	// Motiv 56 seit 2027-01-02 (neue Gestaltung, Klaus) zur Motivseite
	'56': '/motive/56/',
	'59': 'https://www.bibleserver.com/LUT/Matth%C3%A4us2%2C13-15',
	// 60 seit 2026-12-31 (Klaus) zu Matthäus 22, 39 („Liebe deinen Nächsten wie dich selbst“), Lutherbibel (bis zum Abend des 31.12. zusätzlich mit englischer ESV)
	'60': 'https://www.bibleserver.com/LUT/Matth%C3%A4us22%2C39',
	// Motiv 61 seit 2026-12-31 (Klaus) zur Motivseite
	'61': '/motive/61/',
	// Motiv 62 seit 2026-12-31 (Klaus) zur Motivseite
	'62': '/motive/62/',
	// Motiv 65 seit 2026-12-31 (Klaus) zur Motivseite
	'65': '/motive/65/',
	// Motiv 66 seit 2027-01-02 (Klaus) zur Motivseite
	'66': '/motive/66/',
	'67': '/motive/67/',
};
