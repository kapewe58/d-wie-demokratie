// QR-Adressen für gedruckte Aufkleber: https://d-wie-demokratie.de/q/<code> (ohne Schrägstrich am Ende, damit der
// Code möglichst kurz bleibt; nginx ergänzt ihn). Jede Adresse ist eine kleine Seite (src/pages/q/[code].astro), die
// den Scan in Umami zählt (Ereignis „qr-scan“ mit `code`) und dann zum Ziel weiterleitet.
//
// REGEL: Aus dieser Liste wird NIE ein Eintrag gelöscht. Was einmal gedruckt ist, muss für immer funktionieren.
// Geht ein Motiv offline, wird nur sein Ziel geändert (z. B. auf '/motive/').
// Ziel = Pfad auf unserer Seite ('/motive/59/', '/motive/59/#abspielen', '/audio/….mp3') oder eine volle https-Adresse.
// Seit 2026-12-21; erstes Motiv mit /q/-Code: 59.
export const qrCodes: Record<string, string> = {
	'59': '/motive/59/',
};
