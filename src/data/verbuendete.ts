import type { ImageMetadata } from 'astro';

// Unsere Verbündeten: angezeigt auf /verbuendete/ (src/pages/verbuendete.astro), gezählt oben in der Leiste („10 Verbündete“)

export type Verbuendeter = {
	name: string;
	// Organisation: Vereine, Schulen, Firmen usw.
	art: 'person' | 'organisation';
	// Tätigkeit und/oder Ort, z. B. „Lehrerin, Köln“
	zusatz?: string;
	url?: string;
	// kurzer Satz des Verbündeten, warum er dabei ist (ohne Anführungszeichen eintragen; Zeilenumbruch als \n)
	zitat?: string;
	// Logo (meist bei Organisationen), Datei in src/assets/verbuendete/
	logo?: ImageMetadata;
	// Tag der Aufnahme (JJJJ-MM-TT), bestimmt die Reihenfolge (Neueste zuerst)
	seit: string;
	// immer als Letzter seiner Gruppe (Klaus als Initiator, auf eigenen Wunsch)
	zuletzt?: boolean;
};

// Neue Einträge erst nach Prüfung und schriftlicher Einwilligung aufnehmen.
// `seit` = Tag der Aufnahme; angezeigt werden die Neuesten zuerst (bei gleichem Tag der später eingetragene oben).
export const verbuendete: Verbuendeter[] = [
	{ name: 'Heinz Krimmer', art: 'person', seit: '2026-11-20', zusatz: 'Autor und Journalist, Berlin', url: 'https://heinzkrimmer.com', zitat: 'Weltweit ist eine Zunahme von autokratischen und undemokratischen Tendenzen und Regierungen zu beobachten. Auch in Europa und bei uns in Deutschland, z. B. durch die AfD. Es ist an der Zeit, diesen Entwicklungen etwas entgegenzusetzen.' },
	{ name: 'EduStock', art: 'organisation', seit: '2026-11-20', zusatz: 'Bilder für Bildung, Berlin', url: 'https://edustock.org', zitat: 'Es ist eine geschichtliche Tatsache, dass Diktaturen und autokratische Systeme immer nur Folgendes bedeuten: Unterdrückung, Missachtung der Menschenrechte, Konflikte und Gewalt bis zum Krieg. Es lohnt sich deshalb, die Demokratie zu verteidigen.' },
	{ name: 'Birgit Koch', art: 'person', seit: '2026-11-22', zusatz: 'Fotografin, München', zitat: 'Weil wir unsere Demokratie stärken müssen.' },
	{ name: 'Klaus P. Wolf', art: 'person', seit: '2026-11-23', zuletzt: true, zusatz: 'Initiator von d-wie-demokratie.de, München', url: 'https://5-finger.com', zitat: 'Ich habe d-wie-demokratie.de gegründet und da muss ich doch mit gutem Vorbild vorangehen :)' },
	{ name: 'Kieran Oswald', art: 'person', seit: '2026-11-24', zusatz: 'Doktorand, München', zitat: 'Man kann nie genug machen, um unsere Demokratie zu schützen.' },
	{ name: 'Dr. Jonas Kvarnström', art: 'person', seit: '2026-11-25', zusatz: 'Musikschulleiter, München', url: 'https://jonaskvarnstrom.com', zitat: 'Um auch in Zukunft frei entscheiden zu können.' },
	{ name: 'Lisa Bahnmüller', art: 'person', seit: '2026-11-30', zusatz: 'Bad Heilbrunn', zitat: 'In Zeiten wie diesen ist die Demokratie mehr als wichtig!' },
	{ name: 'Heike L.', art: 'person', seit: '2026-12-05', zusatz: 'Kauffrau, München', zitat: 'Weil nur Demokratie Teilhabe und Rechtsstaatlichkeit sichern kann.' },
	{ name: 'Knut Amberg', art: 'person', seit: '2026-12-06', zusatz: 'Zahnarzt, München', url: 'https://www.solln44.de', zitat: 'Es ist Zeit Farbe zu bekennen!' },
	{ name: 'Gregor von Gregory', art: 'person', seit: '2026-12-08', zusatz: 'Jurist, München', zitat: 'Ohne Demokratie gibt es keinen Rechtsstaat.' },
	{ name: 'Carmela Röck', art: 'person', seit: '2026-12-10', zusatz: 'Huglfing', zitat: 'Wehret den Anfängen...\n...seit Magdeburg erst recht.' },
	{ name: 'Roswitha Zapf', art: 'person', seit: '2026-12-17', zusatz: 'Mitglied von OMAS GEGEN RECHTS- Lingen', zitat: 'Nie wieder! Wenn nicht jetzt - wann dann?!!\nTolle Aktion, um vereinnahmte Begriffe/Symbole zurückzugewinnen.' },
];

// Zahl oben in der Kopfleiste vor „Verbündete“: alle Einträge, Klaus als Initiator eingeschlossen (sein Wunsch, 2026-12-06)
export const anzahlVerbuendete = verbuendete.length;
