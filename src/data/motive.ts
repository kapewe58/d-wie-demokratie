// Unsere Motive, für die Seite /motive/ (alle Motive mit Download und Shop) und die Vorschau auf der Startseite.
//
// Neues Motiv = zwei Dateien ablegen und hier einen Eintrag ergänzen:
//   PNG (4000 px breit, transparent): src/assets/motive/d-wie-demokratie-motiv-<nr>.png  (Vorschaubild und Download)
//   PDF (CMYK, Druckgröße):           public/download/d-wie-demokratie-motiv-<nr>.pdf
// Ein Motiv erscheint erst, wenn sein PNG da ist; fehlen PDF oder Shop-Link, wird nur dieser Link weggelassen.
// Jedes Motiv hat eine eigene Seite /motive/<nr>/ (alte Links /motive/#motiv-<nr> und /#motiv-<nr> werden weitergeleitet)
// stichwoerter: für die Suche auf /motive/ (zusätzlich zu Titel, Bildbeschreibung und Nummer). Nur Besonderes, nichts,
// was bei fast allen passt (Demokratie, Schwarz-Rot-Gold, Grundgesetz …). Dieselben Wörter dienen als Tags im Spreadshop
// (dort zusätzlich die allgemeinen); übernommen am 2026-11-28 aus den Spreadshop-Tags, „Tiere“/„Vogel“ ergänzt.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import type { ImageMetadata } from 'astro';

const liste = [
	{
		// 2026-12-06 neu aufgebaut: Schildkröte in Photoshop freigestellt (4-nur-schildkroete.png), in Affinity mit Ring
		// Schwarz-Rot-Gold und neuer Schrift (4-motiv.af); weiß und transparent. Alter Shop-Link 360885974 entfernt; 2026-12-07 neue Designs weiß + transparent (je 6 Produkte, transparent nur helle Farben).
		nr: 4,
		name: 'Demokratie braucht Schutz',
		themen: ['tiere'],
		stichwoerter: ['Schildkröte', 'Schutz', 'wehrhafte Demokratie', 'Tiere', 'Natur', 'Kupferstich', 'Vintage', 'QR-Code'],
		qr: 'https://d-wie-demokratie.de/motive/4/',
		gestalter: 'klaus-p-wolf',
		entstehung: 'Die Schildkröte habe ich nach meinen Vorgaben mit KI (ChatGPT) erstellt, in Photoshop hochgerechnet und freigestellt. Ring und Schrift habe ich in Affinity gestaltet.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Die Schildkröte trägt ihren Schutz immer bei sich. Unsere Demokratie hat auch einen Panzer: das Grundgesetz, unabhängige Gerichte und eine freie Presse. Aber der muss gepflegt werden, sonst bekommt er Risse.',
				seit: '2026-12-19',
			},
		],
		alt: 'Eine Schildkröte, deren Panzer in Schwarz, Rot und Gold gestreift ist, blickt wachsam nach vorn, gezeichnet im Stil eines alten Kupferstichs. Oben im Bogen „Demokratie braucht Schutz“, unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361123513', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361123516', text: 'Motiv mit transparentem Hintergrund.' },
		],
	},
	{
		// 2026-12-06 neu aufgebaut: Igel freigestellt (5-nur-igel.png), in Affinity mit Ring Schwarz-Rot-Gold und neuer Schrift (5-Motiv.af); alter Shop-Link 360885979 entfernt; 2026-12-07 neue Designs weiß + transparent (je 6 Produkte, transparent nur helle Farben).
		nr: 5,
		name: 'Demokratie braucht Stacheln',
		themen: ['tiere'],
		stichwoerter: ['Igel', 'Stacheln', 'wehrhafte Demokratie', 'Tiere', 'Natur', 'Kupferstich', 'Vintage', 'niedlich', 'QR-Code'],
		qr: 'https://d-wie-demokratie.de/motive/5/',
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Igel habe ich nach meinen Vorgaben mit KI (ChatGPT) erstellt, in Photoshop hochgerechnet und freigestellt. Ring und Schrift habe ich in Affinity gestaltet.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Ein Igel greift niemanden an. Aber wer ihn packen will, sticht sich. So stelle ich mir eine wehrhafte Demokratie vor: friedlich, aber nicht wehrlos.',
				seit: '2026-11-26',
			},
		],
		alt: 'Ein Igel, dessen Stacheln von Schwarz über Rot zu Gold übergehen, blickt wachsam nach vorn, gezeichnet im Stil eines alten Kupferstichs. Oben im Bogen „Demokratie braucht Stacheln“, unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361123603', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361123573', text: 'Motiv mit transparentem Hintergrund.' },
		],
	},
	{
		// 2026-12-14 neu aus Affinity mit QR-Code zur Motivseite, weiß und transparent; Shop-Designs mit QR-Code seit
		// 2026-12-14: 361135349 (weiß), 361135369 (hell); altes 361090632 depubliziert. (Arbeitsdatei: Motiv 7 – Dackel lieben Demokratie/7-dackel-lieben-demokratie.af)
		nr: 7,
		name: 'Dackel lieben Demokratie',
		themen: ['tiere', 'kinder'],
		stichwoerter: ['Dackel', 'Hund', 'Hunde', 'Teckel', 'Dackelliebe', 'Hundeliebhaber', 'Tiere', 'niedlich', 'lustig', 'Kupferstich', 'QR-Code'],
		qr: 'https://d-wie-demokratie.de/motive/7/',
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Dackel habe ich nach meinen Vorgaben mit KI (ChatGPT) erstellt und in Photoshop hochgerechnet und freigestellt. Ring, Schrift und QR-Code habe ich in Affinity gestaltet.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Ich liebe Dackel, sie sind mutige Individualisten. Die brauchen wir.',
				seit: '2026-11-25',
			},
		],
		alt: 'Ein fröhlicher Dackel mit heraushängender Zunge und Ringelschwanz, sein Fell in Schwarz, Rot und Gold gestreift, gezeichnet im Stil eines alten Kupferstichs. Oben im Bogen „Dackel lieben Demokratie“, unten ein QR-Code und d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361135349', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361135369', text: 'Motiv mit transparentem Hintergrund.' },
		],
	},
	{
		nr: 10,
		name: 'Keine Angst, Hasen!',
		themen: ['tiere', 'kinder', 'humor'],
		stichwoerter: ['Hasen', 'Hase', 'Kaninchen', 'Keine Angst', 'Mut', 'Freundschaft', 'Tiere', 'niedlich', 'lustig'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Bild und Schrift habe ich nach meinen Vorgaben mit KI (ChatGPT) erstellt und für den Druck in Photoshop hochgerechnet.',
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361090707',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Angsthasen? Von wegen. Zusammen sind meine drei ziemlich frech. Angst ist ein schlechter Ratgeber, gerade bei Wahlen. Wer sich nicht einschüchtern lässt, bleibt frei.',
				seit: '2026-12-19',
			},
		],
		alt: 'Drei Hasen in Schwarz, Rot und Gold sitzen eng beieinander, der schwarze zeigt den Daumen hoch, der rote zwinkert, der gelbe streckt die Zunge heraus. Darüber „Keine Angst, Hasen!“, darunter d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		// 2026-12-09 neu aus Affinity: Ring in Schwarz-Rot-Gold, Schrift in zwei Bögen; nur mit weißem Hintergrund (Klaus).
		// Shop-Design 361077177 (2026-12-09, 6 Produkte); altes Design 360886052 depubliziert
		// (Arbeitsdatei: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 12 – Hinschauen Zuhören Mund aufmachen/Drei Schimpansen für Demokratie.af)
		nr: 12,
		name: 'Hinschauen. Zuhören. Mund aufmachen.',
		themen: ['tiere'],
		stichwoerter: ['Zivilcourage', 'drei Affen', 'Affen', 'Schimpansen', 'Meinungsfreiheit', 'Mitreden', 'drei Weisheiten', 'Tiere', 'Kupferstich', 'QR-Code'],
		qr: 'https://d-wie-demokratie.de/motive/12/',
		gestalter: 'klaus-p-wolf',
		entstehung: 'Das Bild habe ich nach meinen Vorgaben mit KI (ChatGPT) erstellt und in Photoshop hochgerechnet. Ring, Schrift und QR-Code habe ich in Affinity gestaltet.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Die drei Affen kennt jeder: nichts sehen, nichts hören, nichts sagen. Meine drei machen es genau umgekehrt. Das brauchen wir jetzt: hinschauen, zuhören und den Mund aufmachen, wenn etwas schiefläuft.',
				seit: '2026-12-19',
			},
		],
		alt: 'Drei Schimpansen mit Halstüchern in Schwarz, Rot und Gold, gezeichnet im Stil eines alten Kupferstichs: Der linke formt mit den Händen ein Fernglas vor den Augen, der mittlere legt die Hände hinter die Ohren, der rechte ruft mit den Händen am Mund. Oben in zwei Bögen „Hinschauen. Zuhören“ und „Mund aufmachen“, unten ein QR-Code und d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361135456', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361166993', text: 'Motiv mit transparentem Hintergrund.' },
		],
	},
	{
		// 2026-12-06 neu als rundes Abzeichen mit Ring in Schwarz-Rot-Gold, oben „Artikel 8 GG“ (vorher Querformat mit
		// Fassung -dunkel auf weißem Rechteck; alte Shop-Designs 360870008/360869973 zeigen noch das Querformat)
		// 2026-12-14 neu mit QR-Code zur Motivseite (unten), Adresse rechts im Bogen, weiß und transparent; Shop-Links der alten
		// Designs 361062316/361062369 (ohne QR) entfernt.
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 13 – DEMO/13-Motiv.af, motiv-13-qr-transparent.af)
		nr: 13,
		name: 'DEMO',
		themen: ['klare-kante'],
		stichwoerter: ['Demo', 'Demonstration', 'Artikel 8', 'Versammlungsfreiheit', 'Grundgesetz', 'Banner', 'Megafon', 'Mitmachen', 'Humor', 'lustig', 'QR-Code'],
		qr: 'https://d-wie-demokratie.de/motive/13/',
		gestalter: 'klaus-p-wolf',
		entstehung: 'Die laufenden Buchstaben habe ich nach meinen Vorgaben mit KI (ChatGPT) erstellt und in Photoshop hochgerechnet. Ring, Schrift und QR-Code habe ich in Affinity gestaltet.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Artikel 8 des Grundgesetzes gibt allen Deutschen das Recht, sich friedlich und ohne Waffen zu versammeln. Eine Demokratie erkennt man auch daran, dass man für oder gegen etwas auf die Straße gehen darf. Ohne Demo keine Demokratie.',
				seit: '2026-12-19',
			},
		],
		alt: 'Die Buchstaben K, R, A, T, I, E in Schwarz, Rot und Gold laufen auf Armen und Beinen in Turnschuhen nebeneinander her und tragen ein Banner mit der Aufschrift „DEMO“, zusammen „DEMOKRATIE“; ganz links ruft einer durch ein Megafon. Oben im Bogen „Artikel 8 GG“, rechts d-wie-demokratie.de, unten ein QR-Code, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361148836', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361148914', text: 'Motiv mit transparentem Hintergrund.' },
		],
	},
	{
		// 2026-11-27, erstes Motiv, das Klaus selbst Schritt für Schritt druckfertig gemacht hat
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 16 – Hahn/).
		nr: 16,
		name: 'Aufwachen, Demokraten!',
		themen: ['tiere', 'klare-kante'],
		// Video mit Ton (1200 × 800 wie das Startseiten-Bild, Ende = Motivpose): ▶ auf der Startseite und in der Großansicht
		video: '/video/motiv-16.mp4',
		// 2026-12-06 QR-Code zum Video eingefügt (16-motiv.af); Shop-Links (360940165, 360940098) entfernt: die Designs hatten noch keinen QR-Code; 2026-12-07 neue Designs mit QR-Code weiß + transparent (je 6 Produkte, transparent nur helle Farben)
		qr: 'https://d-wie-demokratie.de/motive/16/#abspielen',
		stichwoerter: ['Hahn', 'Gockel', 'Vogel', 'Weckruf', 'Aufwachen', 'Krähen', 'Wachsam', 'Engagement', 'Freiheit', 'Mut', 'Haltung', 'Tiere', 'Bauernhof', 'Illustration', 'QR-Code'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Hahn habe ich nach meinen Vorgaben mit KI (ChatGPT) erstellt, in Photoshop hochgerechnet und den Pfahl mit der KI-Funktion von Photoshop verlängert. Ring und Schrift habe ich in Affinity gestaltet.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Ich bin 1958 in München geboren, 13 Jahre nach dem Ende des Zweiten Weltkriegs und der Nazi-Diktatur. Ich habe nur die Demokratie erlebt und hielt sie lange für selbstverständlich. Jetzt weiß ich, dass es nicht so ist. Höchste Zeit für alle Demokraten, aufzuwachen und irgendwie aktiv zu werden, um unsere gefährdete Demokratie zu retten.',
				seit: '2026-11-27',
			},
		],
		alt: 'Ein krähender Hahn mit Gefieder in Schwarz, Rot und Gold steht mit erhobenem Kopf auf einem Holzpfahl. Oben im Bogen „Aufwachen, Demokraten!“, rechts unten d-wie-demokratie.de, darüber ein QR-Code zum Video, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361049085', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361049164', text: 'Motiv mit transparentem Hintergrund.' },
		],
	},
	{
		// 2026-11-28, erstes Motiv mit dem Ring in Schwarz-Rot-Gold (seitdem auch 15 und 16)
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 17 – Vögel/).
		// 2026-12-06 Titel im Bogen geändert: vorher „Amsel, Gimpel und Pirol“ (Arbeitsdatei jetzt 17-motiv-v2.af); am selben Tag QR-Code zum Video eingefügt
		nr: 17,
		name: 'Einigkeit · Recht · Freiheit',
		themen: ['tiere', 'natur'],
		// Video (10 s, vorwärts singen und zurück in die Motivpose) mit echten Vogelstimmen von xeno-canto; die Lizenz
		// CC BY-NC-SA verlangt die Nennung (steht unter den Video-Knöpfen) und dieselbe Lizenz für das Video
		video: '/video/motiv-17.mp4',
		tonQuellen: [
			{ art: 'Pirol', name: 'Walter Wallner', xc: '1139998' },
			{ art: 'Amsel', name: 'Manuel Grosselet', xc: '1005323' },
			{ art: 'Gimpel', name: 'Stanislas Wroza', xc: '1168160' },
		],
		stichwoerter: ['Einigkeit und Recht und Freiheit', 'Einigkeit', 'Recht', 'Freiheit', 'Nationalhymne', 'Amsel', 'Gimpel', 'Pirol', 'Vogel', 'Vögel', 'Singvögel', 'Vogelgesang', 'Gesang', 'Singen', 'Musizieren', 'Tiere', 'Natur', 'Frühling', 'Kupferstich', 'Vogelillustration', 'Zusammenhalt', 'Vielfalt', 'Gemeinschaft', 'QR-Code'],
		qr: 'https://d-wie-demokratie.de/motive/17/#abspielen',
		gestalter: 'klaus-p-wolf',
		// Shop-Links (360940172, 360940149) am 2026-12-06 entfernt: die Designs zeigten noch den alten Titel; 2026-12-07 neue Designs weiß + transparent (je 6 Produkte, transparent nur helle Farben)
		entstehung: 'Die drei Vögel habe ich nach meinen Vorgaben mit KI (ChatGPT) erstellt und in Photoshop hochgerechnet und bereinigt. Ring und Schrift habe ich in Affinity gestaltet.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Als Tierfotograf hätte ich in der Natur dieses Motiv nie bekommen. Mit KI habe ich es geschafft. Mit diesem Prompt:',
				anhang: 'motiv-17-prompt',
				seit: '2026-11-28',
			},
		],
		alt: 'Eine schwarze Amsel, ein Gimpel mit roter Brust und ein goldgelber Pirol sitzen nebeneinander auf einem Zweig mit hellgrünen Blättern und singen, gezeichnet im Stil eines alten Kupferstichs. Oben im Bogen „Einigkeit · Recht · Freiheit“, unten ein QR-Code zum Video und d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361049166', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361049168', text: 'Motiv mit transparentem Hintergrund.' },
		],
	},

	{
		// 2026-12-14 neu: wehende Flagge mit eingestickter Schrift „Ich wehe für Demokratie“ (KI-Bild, in Photoshop hochgerechnet),
		// ohne Bogenschrift und ohne Fahnenstange, darunter QR-Code. Ersetzt die Fassung vom 09.12. („Flagge zeigen gegen Blau“,
		// Shop-Designs 361077181/361077253) und das kurzzeitige 46a/46b. Der QR-Code führt zu /motive/46b/, das hierher weiterleitet
		// (src/pages/motive/46b.astro; ebenso 46a.astro). Weiße und transparente Fassung, noch ohne Shop und PDF.
		// (Arbeitsdatei: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 46 – Ich wehe für Demokratie/46-flagge-weht.af)
		nr: 46,
		name: 'Ich wehe für Demokratie',
		themen: ['klare-kante'],
		stichwoerter: ['Flagge', 'Fahne', 'Schwarz-Rot-Gold', 'Flagge zeigen', 'wehen', 'Wortspiel', 'Haltung', 'Stickerei', 'QR-Code'],
		qr: 'https://d-wie-demokratie.de/motive/46b/',
		gestalter: 'klaus-p-wolf',
		entstehung: 'Die wehende Flagge mit der Schrift ist nach meinen Vorgaben mit KI entstanden; in Photoshop habe ich sie hochgerechnet. Ring, QR-Code und Schrift im Bogen habe ich in Affinity gestaltet.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Schwarz-Rot-Gold sind die Farben der Demokratie, spätestens seit dem Hambacher Fest 1832 und der Revolution von 1848. Ich möchte sie nicht denen überlassen, die sie missbrauchen. Deshalb weht meine Flagge für die Demokratie.',
				seit: '2026-12-19',
			},
		],
		alt: 'Eine große wehende Flagge in Schwarz, Rot und Gold, darauf wie eingestickt „Ich wehe für Demokratie“, „Ich“ in Gold, der Rest in Schwarz. Darunter ein QR-Code und im Bogen d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361135402', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361135405', text: 'Motiv mit transparentem Hintergrund.' },
		],
	},
	{
		// 2026-12-14; reines Textmotiv aus Affinity (Arbeitsdatei: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 53 – GG vorgelesen/53-gg-vorgelesen.af),
		// QR-Code zur eigenen Motivseite, wo später eine Audiodatei mit Art. 1–5 GG zu hören sein soll. Weiß + transparent, noch ohne Shop und PDF.
		nr: 53,
		name: 'Unser Grundgesetz: Art. 1 bis 5 hören',
		themen: [],
		qr: 'https://d-wie-demokratie.de/motive/53/',
		stichwoerter: ['Grundgesetz', 'GG', 'Artikel 1 bis 5', 'Grundrechte', 'Menschenwürde', 'hören', 'vorgelesen', 'Hörbuch', 'Audio', 'Schriftzug', 'QR-Code'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Text habe ich mir ausgedacht und in Affinity gesetzt.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Hier kannst du bald die Artikel 1 bis 5 unseres Grundgesetzes vorgelesen hören. Die Audiodatei kommt in den nächsten Tagen.',
				seit: '2026-12-14',
			},
		],
		alt: 'Textmotiv: Oben im Bogen „Unser Grundgesetz“, darunter „GG“ in Schwarz, „Art. 1 bis 5“ in Rot und „hören“ in Gold. Unten ein QR-Code zur Motivseite und d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361148885', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361148849', text: 'Motiv mit transparentem Hintergrund.' },
		],
	},
	{
		// 2026-12-19; reines Textmotiv in Affinity (Ordner „Motiv 58 – Die Fahne zurückholen“, 58-fahne.af; Exporte motiv-58-qr*.png),
		// seit 18:15 Fassung v2 (58-fahne-v2.af): gelbe Scheibe #FFCE00, „ZURÜCKHOLEN“ schwarz, Ring Schwarz und Rot doppelt so breit; nur eine Fassung. QR-Code zum Klopp-Video (YouTube _jfi8T6pU0I ab 17:32, wie Startseite und FAQ #farben).
		nr: 58,
		name: 'Die Fahne zurückholen',
		themen: [],
		qr: 'https://www.youtube.com/watch?v=_jfi8T6pU0I&t=1052s',
		stichwoerter: ['Fahne', 'Flagge', 'Zurückholen', 'Jürgen Klopp', 'Klopp', 'Bundestrainer', 'Fußball', 'Nationalmannschaft', 'Schwarz-Rot-Gold', 'Video', 'QR-Code'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Satz hat Jürgen Klopp gesagt; Text und Gestaltung habe ich in Affinity gesetzt.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Jürgen Klopp hat als Bundestrainer gesagt, er würde sich gern die Fahne zurückholen. Genau darum geht es mir auch: Schwarz-Rot-Gold gehört allen Demokraten. Das Video findest du hinter dem QR-Code.',
				seit: '2026-12-19',
			},
		],
		alt: 'Textmotiv auf gelbem Grund: „DIE“ in Schwarz, „FAHNE“ in Rot und „ZURÜCKHOLEN“ in Schwarz, darunter „BUNDESTRAINER JÜRGEN KLOPP:“ und ein QR-Code zu seinem Video. Unten im Bogen d-wie-demokratie.de, in einem runden Abzeichen mit breitem Rand in Schwarz und Rot.',
	},
	{
		// 2026-12-19; reines Textmotiv in Affinity (Ordner „Motiv 59 – Jesus“, 59-Jesus.af; Export motiv-59-qr.png), nur eine Fassung (weiß/gelb).
		// Matthäus 2,13–15 = Flucht nach Ägypten. QR-Code bis 2026-12-21 zur Motivseite /motive/59/; ab der Neugestaltung
		// (2026-12-21) zur QR-Adresse /q/59 (Ziel in src/data/qr-codes.ts).
		nr: 59,
		name: 'Jesus war ein Flüchtling',
		themen: ['klare-kante'],
		qr: 'https://d-wie-demokratie.de/q/59',
		stichwoerter: ['Jesus', 'Flüchtling', 'Flucht', 'Geflüchtete', 'Matthäus', 'Bibel', 'Ägypten', 'Weihnachten', 'Christen', 'Kirche', 'QR-Code'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Text und Gestaltung habe ich in Affinity gesetzt.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'In der Bibel steht es klar: Josef musste mit Maria und dem Jesuskind vor König Herodes nach Ägypten fliehen (Matthäus 2,13–15). Gerade an Weihnachten sollten wir daran denken, wenn über Geflüchtete gesprochen wird.',
				seit: '2026-12-19',
			},
		],
		alt: 'Textmotiv auf weißem Grund: „Jesus“ groß in Schwarz, darunter „WAR EIN“ in Rot und „FLÜCHTLING“ groß in Gold mit schwarzem Rand, darunter „Matthäus 2, 13–15“ und ein QR-Code. Unten im Bogen d-wie-demokratie.de, in einem runden Abzeichen mit Ring in Schwarz, Rot und Gold.',
		// seit 2026-12-21 Fassung v2 (59-Jesus-v2.af, Exporte motiv-59-qr.png / -qr-transparent.png), QR-Code zu /q/59
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', text: 'Motiv mit transparentem Hintergrund.' },
		],
	},




	// Entwürfe („Kommt bald“): noch ohne Nummer, Download und Shop; stehen unter den fertigen Motiven.
	// id = Sprungmarke (/motive/#<id>), Vorschaubild src/assets/motive/bald/<id>.png.
	// Regel: Eine Nummer bekommt ein Motiv erst, wenn es fertig ist (Druck-PNG da), und zwar die nächste freie,
	// egal in welcher Reihenfolge die Entwürfe fertig werden. Dann bald und id löschen, nr eintragen, PNG ablegen.
	// Auf der Startseite erscheinen Entwürfe nicht.
];

// stoff: Hintergrund der Vorschau, sonst je nach Endung (dunkel/schwarz) bzw. ein heller Stoffton
// versteckt: true blendet die Fassung aus (Dateien bleiben liegen, zum Zurückholen nur die Zeile löschen)
type Variante = { endung: string; name?: string; text?: string; stoff?: string; versteckt?: boolean; shop?: string };
export const stoff: Record<string, string> = { '-farbig': '#5a7aa3', '-dunkel': '#3d3d3d' };
const pngs = import.meta.glob<{ default: ImageMetadata }>('../assets/motive/d-wie-demokratie-motiv-*.png', { eager: true });
const vorschauen = import.meta.glob<{ default: ImageMetadata }>('../assets/motive/bald/*.png', { eager: true });

// je Motiv die Fassungen, deren PNG da ist; ohne Angabe nur die eine Standardfassung
export const motive = liste
	.map((motiv) => {
		const { bald, id, nr, zusatz } = motiv as { bald?: boolean; id?: string; nr?: number; zusatz?: string };
		// kennung: Nummer mit Buchstabe, wenn es zu einer Nummer mehrere Motive gibt (49a, 49b, 49c, seit 2026-12-13);
		// steht in Adresse (/motive/49a/), Dateinamen und „Motiv 49a“. rang: zum Sortieren (49a < 49b < 49c < 50)
		const kennung = `${nr ?? 0}${zusatz ?? ''}`;
		return {
			...motiv,
			nr: nr ?? 0,
			kennung,
			rang: (nr ?? 0) + (zusatz ? (zusatz.charCodeAt(0) - 96) / 10 : 0),
			// Sprungmarke: fertige Motive #motiv-<nr>, Entwürfe #<id>
			anker: bald ? id! : `motiv-${kennung}`,
			bald: bald ?? false,
			fassungen: bald
				? [{ endung: '', bild: vorschauen[`../assets/motive/bald/${id}.png`]?.default } as Variante & { bild?: ImageMetadata }]
				: ((motiv as { varianten?: Variante[] }).varianten ?? [{ endung: '' }])
						.map((v: Variante) => ({ ...v, bild: pngs[`../assets/motive/d-wie-demokratie-motiv-${kennung}${v.endung}.png`]?.default }))
						.filter((v) => v.bild && !v.versteckt),
		};
	})
	.filter((motiv) => motiv.fassungen.length > 0 && motiv.fassungen[0].bild);

// Ziel des QR-Codes nur, wenn es auf eine fremde Website führt (z. B. 27 → YouTube). Führt der QR-Code auf unsere eigene
// Website (1 → Startseite, 16/17 → Video der Motivseite), gibt es weder das kleine QR-Zeichen noch „Link im QR-Code öffnen“
// Shop-Link für das kleine graue T-Shirt unter den Vorschaubildern (/motive/ und Startseite): erste sichtbare Fassung,
// sonst der Link des Motivs; leer, wenn es keinen gibt oder der Shop ausgeschaltet ist (seit 2026-12-09)
// ist schon die erste Fassung „Für helle Produkte“ (transparent, z. B. Motiv 2), gibt es kein graues, sondern nur das weiße T-Shirt
const nurHell = (motiv: { fassungen?: { name?: string }[] }) => motiv.fassungen?.[0]?.name === 'Für helle Produkte';
const ersterShop = (motiv: { shop?: string; fassungen?: { shop?: string }[] }) =>
	shopAktiv ? (motiv.fassungen?.[0]?.shop ?? motiv.shop ?? '') : '';
export const shopLinkVon = (motiv: { shop?: string; fassungen?: { name?: string; shop?: string }[] }) =>
	nurHell(motiv) ? '' : ersterShop(motiv);

// zweites, weißes T-Shirt daneben: Shop-Link der Fassung „Für helle Produkte“ (transparent), falls es eine eigene gibt
export const shopHellVon = (motiv: { shop?: string; fassungen?: { name?: string; shop?: string }[] }) => {
	if (!shopAktiv) return '';
	if (nurHell(motiv)) return ersterShop(motiv);
	const hell = motiv.fassungen?.slice(1).find((f) => f.name === 'Für helle Produkte' && f.shop)?.shop ?? '';
	return hell && hell !== shopLinkVon(motiv) ? hell : '';
};

export const qrFremd = (motiv: object) => {
	const qr = (motiv as { qr?: string }).qr ?? '';
	return /^https?:\/\/(www\.)?d-wie-demokratie\.de(\/|$)/.test(qr) ? '' : qr;
};

// ?v= mit einem Fingerabdruck der Datei: ändert sich das PDF, ist es eine neue Adresse und kein Browser zeigt die alte
// Fassung aus seinem Zwischenspeicher (der Server erlaubt dort einen Tag)
export const pdfLink = (nr: number | string, endung = '') => {
	const datei = `public/download/d-wie-demokratie-motiv-${nr}${endung}.pdf`;
	if (!existsSync(datei)) return '';
	const fingerabdruck = createHash('md5').update(readFileSync(datei)).digest('hex').slice(0, 8);
	return `/download/d-wie-demokratie-motiv-${nr}${endung}.pdf?v=${fingerabdruck}`;
};

// Der Shop liegt bei Spreadshop (Spreadshirt, Non-Profit-Shop: Marge 0) und wird nur verlinkt (pro Motiv bzw. Fassung),
// nicht eingebettet, damit diese Website frei von Cookies und Inhalten Dritter bleibt.
// false: „Zum Shop“ steht bei den Motiven grau und ohne Link da (Shop vorübergehend abgeschaltet)
export const shopAktiv = true;

// Kommentare von Verbündeten zu einem Motiv (💬 am Titel). Nur Verbündete dürfen kommentieren: das Formular schickt
// Kommentar + E-Mail an das Intranet (Lead Capture „Kommentare zu Motiven“, Art „Kommentar“); Klaus prüft, ob die
// Adresse zu einem Verbündeten gehört, dann kommt der Kommentar hier beim Motiv in `kommentare`
// ({ name, zusatz, text, seit: 'JJJJ-MM-TT' }) und der Verbündete bekommt die Mail „Wir haben deinen Kommentar eingetragen“.
// false: Kommentare (💬 und Formular) ausblenden.
export const kommentareAktiv = true;
// öffentlich wie beim Verbündeten-Formular: der Schlüssel erlaubt nur das Anlegen von Kommentaren als Leads
export const kommentarUrl = 'https://intranet.d-wie-demokratie.de/api/v1/LeadCapture/a6d7fbe06ebdc04426a9ec3ec01ddc1f';
// anhang: Name einer Markdown-Datei in src/data/kommentare/ (ohne .md), wird unter dem Text angezeigt (z. B. ein Prompt).
// Kommentare über 10 Zeilen zeigt /motive/ gekürzt mit „Mehr anzeigen“ (gemessen im Browser).
export type Kommentar = { name: string; zusatz?: string; text: string; seit: string; anhang?: string };
export const shopStart = 'https://d-wie-demokratie.myspreadshop.de/';

// Themen für die Motive-Seite (Knöpfe über dem Raster, /motive/?thema=<id>); jedes Motiv hat 1–3 davon im Feld `themen`.
// Reihenfolge hier = Reihenfolge der Knöpfe. Neues Motiv: beim Einbauen gleich die passenden Themen eintragen.
// Themen-Filter seit 2026-12-19 ausgeblendet (Klaus: bei 24 Motiven in zwei Sets sinnlos): keine Themenknöpfe auf /motive/,
// keine Zeile „Thema: …“ und kein „Mehr aus dem Thema“ auf den Motivseiten. Die Themen bleiben in den Daten; true holt alles zurück.
export const themenZeigen = false;
export const themen = [
	{ id: 'tiere', name: 'Tiere' },
	{ id: 'natur', name: 'Natur und Genuss' },
	{ id: 'kinder', name: 'Für Kinder' },
	{ id: 'humor', name: 'Humor' },
	{ id: 'wer-ist-demokrat', name: 'Demokraten' },
	{ id: 'fragen', name: 'Fragen' },
	{ id: 'klare-kante', name: 'Klare Kante' },
	// „Klassiker“ am 2026-12-19 auf Klaus' Wunsch entfernt (Filterknopf und Thema); 50, 53, 54, 57, 58 haben seitdem kein Thema.
] as const;
// Filterknöpfe „Set 1“ und „Set 2“ direkt hinter „Alle Motive“ (?thema=set-1 / set-2, seit 2026-12-15): Aufkleber-Sets,
// je 12 Motive, durchgezählt nach Nummer. Seit 2026-12-19 (nach dem Offline-Nehmen von 18, 42, 43, 44, 49, 56) auf Klaus' Wunsch:
// Set 1 = 12 Motive ab Motiv 3 (seit dem Offline-Nehmen von 52 und 3 ab Motiv 4), Set 2 = die nächsten 12, Set 3 = die übrigen (noch weniger als 12); ohne Motiv 1. Keine normalen Themen, erscheinen nicht auf den Motivseiten.
// Der Filter „Hitparade“ wurde am 2026-12-19 entfernt (alte Links ?thema=hitparade zeigen einfach alle Motive).
export const sets = [
	// Seit 2026-12-20 nur noch 12 Motive (die in der Wirkungsmatrix grün markierten; 23, 19, 25, 50 und danach 27, 29, 45, 48, 51, 54, 55, 57 offline): ein Set mit allen 12.
	// Seit 2026-12-20 (später am Tag) gibt es keine Sets mehr: Aufkleber werden einzeln über „Will haben“ (/will-haben/) bestellt.
	// Die Listen bleiben leer, damit der Mechanismus (Chips, Blättern im Set) bei Bedarf zurückkommen kann.
	{ id: 'set-1', name: 'Set 1', nrn: [] as string[] },
	{ id: 'set-2', name: 'Set 2', nrn: [] as string[] },
	// Set 3: die nächsten Motive nach Set 2, füllt sich mit neuen Motiven bis 12 (seit 2026-12-19).
	// Seit dem Offline-Nehmen von Motiv 6 (19.12.2026) leer: Chip ausgeblendet, FAQ nennt zwei Sets; beim nächsten neuen Motiv wieder füllen und FAQ anpassen.
	{ id: 'set-3', name: 'Set 3', nrn: [] as string[] },
];
export const themenVon = (m: unknown): string[] => (m as { themen?: string[] }).themen ?? [];

// Motive, die nicht rund oder oval sind, bekommen in Vorschauen keinen Schatten (2 drei Entchen, 13 DEMO, 14 Tiger);
// neue runde Motive bekommen ihn automatisch (Startseite, Galerie)
export const ohneSchatten = [2, 13, 14];
