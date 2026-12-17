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
		nr: 1,
		name: 'D wie Demokratie',
		themen: ['klassiker'],
		stichwoerter: ['Logo', 'Oval', 'Deutschlandfahne', 'Deutschlandflagge', 'Länderkennzeichen', 'Auto'],
		// 2026-12-08 ersetzt durch v2 (nur D im Oval + Adresse, ohne QR-Code; 145 × 95 mm wie der Flyeralarm-Aufkleber).
		// Die alten Fassungen sind ausgeblendet; vorher: qr 'https://d-wie-demokratie.de', Stichwort 'QR-Code',
		// shop 360830677 (alte Fassung) und 360830721 (-dunkel). Shop-Designs v2 seit 2026-12-08: 361061817 (weiß), 361061858 (hell); die alten sind depubliziert.
		// Über dieses Motiv (vorerst nur lokal sichtbar, siehe src/data/gestalter.ts):
		// gestalter = id aus gestalter.ts, entstehung = wie es entstanden ist (Ich-Form); Persönliches schreibt der Gestalter als Kommentar
		gestalter: 'klaus-p-wolf',
		entstehung: 'Ich habe das Motiv als Vektorgrafik in Affinity gezeichnet, damit es in jeder Größe gestochen scharf bleibt, vom kleinen Aufkleber bis zum Banner.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Ich bin mit dem D-Oval am VW-Käfer aufgewachsen. Für mich stand dieses D immer für Deutschland und Deutschland für Demokratie. Jetzt erlebe ich zum ersten Mal das Gefühl, dass meine geliebte Demokratie gefährdet ist – meine geliebte Demokratie, die mir so viel ermöglicht hat, und für die ich bisher nichts getan habe. Daher spüre ich das Bedürfnis, etwas zu tun, um zum Schutz unserer gefährdeten Demokratie beizutragen. Diese Initiative ist mein kleiner Beitrag dazu.',
				seit: '2026-11-25',
			},
		],
		alt: 'Ein großes D in Schwarz-Rot-Gold, darunter die Adresse D-wie-Demokratie.de, in einem schwarz umrandeten weißen Oval wie beim Länderkennzeichen am Auto.',
		// weitere Fassungen: Dateien wie oben, nur mit Endung, z. B. d-wie-demokratie-motiv-1-v2.png / .pdf
		varianten: [
			// mittlerer Ton, damit man das weiße Oval sieht (wie ein Aufkleber auf einem Laptop)
			{ endung: '-v2', name: 'Für alle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361061817', text: 'Motiv mit weißem Hintergrund.', stoff: '#71839b' },
			{ endung: '-v2-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361061858', text: 'Motiv mit transparentem Hintergrund.' },
			// alte Fassungen (bis 2026-12-08), ausgeblendet; Dateien bleiben liegen
			{ endung: '', name: 'Für alle Produkte', versteckt: true, text: 'Motiv mit weißem Hintergrund.', stoff: '#71839b' },
			{ endung: '-qr-weiss', name: 'Für helle Produkte', versteckt: true, text: 'Motiv mit transparentem Hintergrund, nur hinter dem QR-Code weiß, damit er sich überall scannen lässt.' },
			{ endung: '-farbig', name: 'Für mittlere Produkte', versteckt: true, text: 'Rand und Schrift weiß, QR-Code auf weißem Feld. Für farbige Textilien wie Blau, Grün oder Grau.' },
			{ endung: '-dunkel', name: 'Für dunkle Produkte', versteckt: true, text: 'Motiv mit transparentem Hintergrund. Rand und Schrift weiß, QR-Code auf weißem Feld und ein feiner weißer Rand um das D.' },
		],
	},
	{
		nr: 2,
		name: 'Drei Entchen für die Demokratie',
		themen: ['tiere', 'kinder'],
		stichwoerter: ['Entchen', 'Enten', 'Badeenten', 'Tiere', 'Humor', 'lustig'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Umriss der Entchen habe ich nach meinen Vorgaben mit KI (ChatGPT) entwerfen lassen und das Motiv dann als Vektorgrafik in Affinity ausgearbeitet.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Wer Loriots „Herren im Bad“ kennt, weiß, wie wichtig Entchen sind.',
				seit: '2026-11-25',
			},
		],
		alt: 'Drei Badeenten nebeneinander, gezeichnet in Schwarz, Rot und Gold, darunter die Adresse d-wie-demokratie.de.',
		// eine Fassung erscheint erst, wenn ihr PNG da ist (die schwarze folgt noch)
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360826940',
		varianten: [
			{ endung: '', name: 'Für helle Produkte', text: 'Motiv mit transparentem Hintergrund. Schrift und Augen schwarz.' },
			{ endung: '-farbig', name: 'Für mittlere Produkte', versteckt: true, text: 'Schrift und Augen weiß. Für farbige Textilien wie Blau, Grün oder Grau.' },
			{
				endung: '-dunkel',
				name: 'Für dunkle Produkte',
				shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360830490',
				text: 'Motiv mit transparentem Hintergrund. Schrift und Augen weiß und ein feiner weißer Rand um die schwarze Ente.',
			},
		],
	},
	{
		nr: 3,
		name: 'Gesunde Vielfalt',
		themen: ['natur'],
		stichwoerter: ['Früchte', 'Obst', 'Erdbeeren', 'Aprikosen', 'Johannisbeeren', 'Vielfalt'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Bild und Schrift habe ich nach meinen Vorgaben mit KI (ChatGPT) erstellt und für den Druck in Photoshop hochgerechnet.',
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361090681',
		alt: 'Schwarze Johannisbeeren, rote Erdbeeren mit Blüte und goldgelbe Aprikosen mit Blättern, gezeichnet im Stil eines alten Kupferstichs. Oben im Bogen „Gesunde Vielfalt“, unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		// 2026-12-06 neu aufgebaut: Schildkröte in Photoshop freigestellt (4-nur-schildkroete.png), in Affinity mit Ring
		// Schwarz-Rot-Gold und neuer Schrift (4-motiv.af); weiß und transparent. Alter Shop-Link 360885974 entfernt; 2026-12-07 neue Designs weiß + transparent (je 6 Produkte, transparent nur helle Farben).
		nr: 4,
		name: 'Demokratie braucht Schutz',
		themen: ['tiere', 'klassiker'],
		stichwoerter: ['Schildkröte', 'Schutz', 'wehrhafte Demokratie', 'Tiere', 'Natur', 'Kupferstich', 'Vintage', 'QR-Code'],
		qr: 'https://d-wie-demokratie.de/motive/4/',
		gestalter: 'klaus-p-wolf',
		entstehung: 'Die Schildkröte habe ich nach meinen Vorgaben mit KI (ChatGPT) erstellt, in Photoshop hochgerechnet und freigestellt. Ring und Schrift habe ich in Affinity gestaltet.',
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
		themen: ['tiere', 'klassiker'],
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
		nr: 6,
		name: 'Demokratie braucht Schärfe',
		themen: ['natur', 'klassiker'],
		stichwoerter: ['Chili', 'Chilischoten', 'scharf', 'Schärfe', 'Streitkultur', 'Meinungsfreiheit', 'Küche', 'Kupferstich', 'Vintage'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Bild und Schrift habe ich nach meinen Vorgaben mit KI (ChatGPT) erstellt und für den Druck in Photoshop hochgerechnet.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Demokratie ist kein lauwarmer Eintopf. Sie lebt vom Streit um die beste Lösung, mit Respekt, aber gern mit Würze.',
				seit: '2026-11-26',
			},
		],
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361090683',
		alt: 'Drei Chilischoten in Schwarz, Rot und Gelb liegen schräg und gestaffelt nebeneinander, gezeichnet im Stil eines alten Kupferstichs. Oben im Bogen „Demokratie braucht Schärfe“, unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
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
		nr: 8,
		name: 'Farbe bekennen!',
		themen: ['tiere', 'humor'],
		stichwoerter: ['Dackel', 'Hund', 'Teckel', 'Farbeimer', 'Farbe bekennen', 'Hundeliebhaber', 'Tiere', 'lustig', 'Comic'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Bild und Schrift habe ich nach meinen Vorgaben mit KI (ChatGPT) erstellt und für den Druck in Photoshop hochgerechnet.',
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361090682',
		alt: 'Ein fröhlicher Dackel hat drei Farbeimer umgeworfen und sich selbst in Schwarz, Rot und Gold angemalt, um ihn herum laufen schwarze, rote und gelbe Farbpfützen aus. Oben im Bogen „Farbe bekennen!“, unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		nr: 10,
		name: 'Keine Angst, Hasen!',
		themen: ['tiere', 'kinder', 'humor'],
		stichwoerter: ['Hasen', 'Hase', 'Kaninchen', 'Keine Angst', 'Mut', 'Freundschaft', 'Tiere', 'niedlich', 'lustig'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Bild und Schrift habe ich nach meinen Vorgaben mit KI (ChatGPT) erstellt und für den Druck in Photoshop hochgerechnet.',
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361090707',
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
		// 2026-11-30, für die PRÜF-Demo in München am 12.12.2026 (Sticker); Schilder als Vektorgrafik von ChatGPT,
		// Pfeile und Text entfernt, Schrift „Prüfen!“ in Knewave (hellblau mit schwarzem Rand, bewusst wie das Blau der AfD)
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 18 – Prüfen/)
		nr: 18,
		name: 'Keine Prüfungsangst!',
		themen: ['klare-kante'],
		stichwoerter: ['Prüfen', 'Prüfung', 'Prüfungsangst', 'Demo', 'Demonstration', 'Protest', 'Schilder', 'Plakate', 'Grundgesetz', 'Verfassung', 'Bundesverfassungsgericht', 'Rechtsstaat', 'Wehrhafte Demokratie', 'Mut', 'Haltung', 'Engagement'],
		gestalter: 'klaus-p-wolf',
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360968384',
		entstehung: 'Die drei Schilder hat ChatGPT nach meinen Vorgaben als Vektorgrafik gezeichnet. Die Schrift auf den Schildern, Ring und Bogenschrift habe ich in Affinity gestaltet.',
		alt: 'Drei Demo-Schilder in Schwarz, Rot und Gold an Holzstäben, auf jedem steht in hellblauer Pinselschrift mit schwarzem Rand „Prüfen!“. Oben im Bogen „Keine Prüfungsangst!“, unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360968383', text: 'Motiv mit transparentem Hintergrund.' },
		],
	},
	{
		// Neue weiße und transparente Fassungen vom 04.12.2026 aus „Motiv 19 – Wir bleiben Demokraten“; Shop folgt.
		// 2026-12-06 Text geändert: vorher „Wir bleiben Demokraten“ (Arbeitsdatei: Motiv 19 – Wir sind Demokraten/19-wir-sind-demokraten.af)
		nr: 19,
		name: 'Wir sind Demokraten',
		themen: ['wer-ist-demokrat'],
		stichwoerter: ['Wir', 'Demokraten', 'Demokrat', 'sind', 'Bekenntnis', 'Standhaft', 'Spruch', 'Schriftzug', 'Text', 'Haltung', 'Mut', 'Zivilcourage', 'Zusammenhalt', 'D'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Spruch habe ich mir ausgedacht und ohne KI in Affinity gesetzt, in den Farben unserer Flagge.',
		alt: '„WIR SIND DEMOKRATEN“ in großer, gerader Schrift auf drei Zeilen: „WIR“ in Schwarz, „SIND“ in Rot und „DEMOKRATEN“ in Gold. Darunter ein großes D in Schwarz, Rot und Gold. Unten im Bogen d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361062319', stoff: '#71839b', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361062287', text: 'Motiv mit transparentem Hintergrund. Schrift schwarz, rot und gold.' },
		],
	},
	{
		// Wieder online am 04.12.2026: neue weiße und transparente Fassung mit blauen Pfeilen; Shop folgt.
		// 2026-12-14 neue Fassung mit QR-Code zur Motivseite, nur noch ein blauer Pfeil oben
		// (Arbeitsdatei: Motiv 23 – Wähle nicht blau/23-waehle-nicht-blau.af)
		nr: 23,
		name: 'Wähle nicht blauäugig!',
		themen: ['klare-kante'],
		stichwoerter: ['Wählen', 'Wahl', 'Wahlen', 'blauäugig', 'Blau', 'Pfeile', 'Geschichte', 'Erinnern', 'Nie wieder', 'Spruch', 'Haltung', 'Mut', 'QR-Code'],
		qr: 'https://d-wie-demokratie.de/motive/23/',
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Spruch habe ich mir ausgedacht und mit dem QR-Code in Affinity gesetzt.',
		alt: '„Wähle nicht BLAUÄUGIG“ in großer, schwarzer Schrift auf zwei Zeilen, „BLAU“ in Hellblau. Darunter „Was war beim letzten Mal?“ in schwarzer Kursivschrift. Darüber ein gebogener blauer Pfeil, darunter ein QR-Code. Unten im Bogen d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', text: 'Motiv mit transparentem Hintergrund. Schrift schwarz und hellblau.' },
		],
	},
	{
		// Neue Fassungen vom 04.12.2026: blaue Pfeile, weißer bzw. transparenter Hintergrund; Shop seit 09.12.2026 nur hell (361068191), weiß 361068283 wird noch von Spreadshirt geprüft.
		// 2026-12-14 neue Fassung mit QR-Code zur Motivseite: nur noch ein blauer Pfeil oben, dazu rot „ABER“; Shop-Link
		// (361068191 zeigt die alte Fassung) entfernt. (Arbeitsdatei: Motiv 25 – Demokratisch gewählt/demokratisch-gewaehlt.af)
		nr: 25,
		name: 'Demokratisch gewählt / undemokratische Ziele',
		themen: ['klare-kante'],
		stichwoerter: ['Demokratisch gewählt', 'Undemokratische Ziele', 'Wahl', 'Wahlen', 'Wählen', 'Ziele', 'Verfassung', 'Wehrhafte Demokratie', 'Pfeil', 'aber', 'Haltung', 'QR-Code'],
		qr: 'https://d-wie-demokratie.de/motive/25/',
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Spruch habe ich mir ausgedacht und mit dem QR-Code in Affinity gesetzt.',
		alt: '„Demokratisch gewählt ABER undemokratische Ziele“ in schwarzer, fetter Schrift auf fünf Zeilen, „ABER“ in Rot, darüber ein gebogener blauer Pfeil. Darunter ein QR-Code und im Bogen d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', text: 'Motiv mit transparentem Hintergrund. Schrift schwarz.' },
		],
	},
	{
		// Neue weiße und transparente Fassungen vom 04.12.2026 aus „Motiv 27 – Hassen macht dumm“; Shop folgt.
		// 2026-12-06 Titel geändert: vorher „Hassen macht dumm!“ (Arbeitsdatei: Motiv 27 – Hassen macht blind/hassen-macht-blind.af); QR-Code unverändert
		nr: 27,
		name: 'Hassen macht blind!',
		themen: ['klare-kante'],
		stichwoerter: ['Hass', 'Hassen', 'Hetze', 'Blind', 'Blindheit', 'Nachdenken', 'QR-Code', 'Sprechblase', 'Ausrufezeichen', 'Haltung'],
		qr: 'https://www.youtube.com/shorts/4_AQsIr7sAM',
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Spruch habe ich mir ausgedacht und in Affinity gesetzt.',
		alt: 'Oben im Bogen „Hassen macht blind“. In der Mitte eine hellblaue Sprechblase mit einem QR-Code, darunter ein großes Ausrufezeichen in Schwarz, Rot und Gold. Unten im Bogen d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361062371', stoff: '#71839b', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361062373', text: 'Motiv mit transparentem Hintergrund. Schrift schwarz.' },
		],
	},

	{
		// Neue Fassungen vom 04.12.2026 aus „Motiv 29 – Demokraten halten zusammen“; Shop seit 09.12.2026.
		nr: 29,
		name: 'Demokraten halten zusammen',
		themen: ['wer-ist-demokrat'],
		stichwoerter: ['Demokraten', 'Zusammenhalten', 'Zusammenhalt', 'Gemeinschaft', 'Solidarität', 'Miteinander', 'Haltung', 'Schriftzug', 'QR-Code'],
		qr: 'https://d-wie-demokratie.de/motive/29/',
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Spruch habe ich mir ausgedacht und in Affinity gesetzt.',
		alt: 'Oben ein großes D in Schwarz, Rot und Gold. Darunter „Demokraten halten zusammen“ auf drei Zeilen: „Demokraten“ in Rot, „halten“ in Schwarz und „zusammen“ in Gold. Unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361123609', stoff: '#71839b', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361133412', text: 'Motiv mit transparentem Hintergrund. Schrift schwarz, rot und gold.' },
		],
	},

	{
		// Wieder online am 04.12.2026 mit dem aktuellen Export aus „Motiv 42 – Klimawahn II“; nur weiße Fassung.
		// 2026-12-14 neue Fassung mit QR-Code zur Motivseite: „Spürst DU was?“ (DU rot) statt „Was spürst du“ mit
		// Flaggen-Fragezeichen; weiß und transparent. Altes Shop-Design 361064169 (zeigt die alte Fassung) nicht mehr verlinkt.
		// (Arbeitsdatei: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 42 – Klimawahn II /klimawahn-II.af)
		nr: 42,
		name: '„Klimawahn!!!“ – Spürst du was?',
		themen: ['klare-kante', 'natur'],
		stichwoerter: ['Klimawahn', 'Klimakrise', 'Klimawandel', 'Klima', 'Klimaerwärmung', 'Hitze', 'Spüren', 'Umwelt', 'Haltung', 'QR-Code'],
		qr: 'https://d-wie-demokratie.de/motive/42/',
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Spruch habe ich mir ausgedacht und mit dem QR-Code in Affinity gesetzt.',
		alt: 'Oben „KLIMA-WAHN!!!“ in Anführungszeichen in hellblauer Pinselschrift auf zwei Zeilen. Darunter in großer schwarzer Schrift „Spürst DU was?“, „DU“ in Rot, darunter ein QR-Code. Unten im Bogen d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361179457', text: 'Motiv mit transparentem Hintergrund.' },
		],
	},
	{
		// 2026-12-02 abends; der Wahlspruch „Endlich frei sein“ in hellblauer Pinselschrift, darunter die Frage; nur weiße Fassung
		// (seit 20:36 Fassung V2 ohne Sprechblase; V1 mit Sprechblase in Alte Fassungen)
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 43 – Endlich frei sein/)
		nr: 43,
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360998960',
		name: '„Endlich frei sein“ – Zu Straftaten?',
		themen: ['klare-kante', 'fragen'],
		stichwoerter: ['Endlich frei sein', 'Freiheit', 'Frei sein', 'Straftaten', 'Recht', 'Gesetz', 'Rechtsstaat', 'Fragezeichen', 'Haltung'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Spruch habe ich mir ausgedacht und in Affinity gesetzt. Das Fragezeichen in den Farben unserer Flagge hat ChatGPT nach meinen Vorgaben gezeichnet.',
		alt: 'Oben „Endlich frei sein“ in Anführungszeichen, in hellblauer Pinselschrift auf zwei Zeilen. Darunter in großer schwarzer Schrift „Zu Straftaten“, darunter ein großes Fragezeichen, das wie eine wehende Flagge schwarz, rot und gold gestreift ist. Unten im Bogen d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		// 2026-12-02 abends; Aufbau wie 43: Spruch in hellblauer Pinselschrift. Seit 2026-12-14 neue Fassung mit QR-Code zur
		// Motivseite: statt „Ungestrafte Beleidigungen?“ mit Fragezeichen jetzt „→ NS-Parolen“; weiß und transparent.
		// Altes Shop-Design 360998887 (zeigt noch die Frage) nicht mehr verlinkt.
		// (Arbeitsdatei: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 44 – Endlich wieder sagen/Endlich wieder sagen.af)
		nr: 44,
		name: '„Endlich wieder sagen dürfen, was man will“ → NS-Parolen',
		themen: ['klare-kante'],
		stichwoerter: ['Meinungsfreiheit', 'Sagen dürfen', 'NS-Parolen', 'Parolen', 'Nazi-Parolen', 'Hetze', 'Rechtsstaat', 'Haltung', 'QR-Code'],
		qr: 'https://d-wie-demokratie.de/motive/44/',
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Spruch habe ich mir ausgedacht und mit dem QR-Code in Affinity gesetzt.',
		alt: 'Oben „Endlich wieder sagen dürfen, was man will“ in Anführungszeichen, in hellblauer Pinselschrift auf vier Zeilen. Darunter in großer schwarzer Schrift ein Pfeil und „NS-Parolen“, darunter ein QR-Code. Unten im Bogen d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', text: 'Motiv mit transparentem Hintergrund.' },
		],
	},
	{
		// 2026-12-03; Hexe (KI-Bild, in Photoshop auf 3000 px gebracht, freigestellt, Fingernagel blau) im runden Abzeichen,
		// in Affinity mit der weißen Scheibe als Maske auf den Kreis beschnitten. Zwei Fassungen wie Motiv 16. Die PNGs sind
		// um höchstens 1/255 je Farbwert gerundet, damit sie unter Spreadshirts 10-MB-Grenze bleiben (sonst 12 MB)
		// 2026-12-15 neu: Umhang blau statt rot (in Photoshop auf 6000 px hochgerechnet), Bogentext „Hänsel und Gretel“ statt
		// „Von Märchen lernen“; Shop-Links der alten Designs 361135451/361135380 entfernt (zeigen den roten Umhang).
		// 2026-12-16 Bogentext wieder „Von Märchen lernen“ (Titel ebenso); Shop-Links 361148747/361148830 entfernt (zeigen „Hänsel und Gretel“).
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 45 – Von Märchen lernen/45-haensel-und-gretel.af)
		nr: 45,
		name: 'Von Märchen lernen',
		themen: ['klare-kante', 'humor'],
		stichwoerter: ['Märchen', 'Hexe', 'Hänsel und Gretel', 'Verführung', 'Lügen', 'Vorsicht', 'Warnung', 'Blau', 'Fingernagel', 'Haltung', 'Illustration', 'QR-Code'],
		qr: 'https://d-wie-demokratie.de/motive/45/',
		gestalter: 'klaus-p-wolf',
		entstehung: 'Die Hexe ist nach meinen Vorgaben mit KI entstanden; in Photoshop habe ich sie hochgerechnet und freigestellt. Ring, Schrift und QR-Code habe ich in Affinity gestaltet.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Hänsel und Gretel – die Verführung durch falsche Versprechungen\nIm Märchen der Brüder Grimm lockt die Hexe Hänsel und Gretel mit einem verführerischen Lebkuchenhaus an. Sie verspricht Nahrung, Geborgenheit und Sicherheit. Doch hinter der freundlichen Fassade verbergen sich ganz andere Absichten.\n\nMit diesem Motiv möchte ich auf politische Verführung, falsche Versprechungen und die Gefahren aufmerksam machen, die entstehen, wenn Menschen vermeintlich einfachen Lösungen vertrauen.\n\nDabei unterscheide ich ausdrücklich zwischen der fiktiven Märchenfigur und den historischen Opfern der Hexenverfolgung. Über Jahrhunderte wurden unschuldige Menschen, überwiegend Frauen, der Hexerei bezichtigt, verfolgt, gefoltert und ermordet. Auch weibliches Wissen, Selbstbestimmung und Unabhängigkeit wurden in patriarchalisch geprägten Gesellschaften unterdrückt. Dieses Unrecht darf nicht vergessen oder verharmlost werden.\n\nHexenverfolgung ist jedoch keineswegs nur ein dunkles Kapitel der Vergangenheit. Noch heute werden in zahlreichen Ländern Menschen, insbesondere Frauen, der Hexerei beschuldigt, ausgegrenzt, vertrieben und sogar ermordet. Die eindrucksvolle Ausstellung [„Witches in Exile“](https://muenchen-ausstellungen.de/museum-fuenf-kontinente-witches-in-exile/) im Museum Fünf Kontinente in München widmete sich 2023 und 2024 diesem bis heute bestehenden Unrecht.\n\nMit meinem Motiv greife ich ausschließlich die literarische Figur aus dem Märchen „Hänsel und Gretel“ auf. Es richtet sich weder gegen Frauen noch gegen Menschen, die sich heute als Hexen verstehen. Sollte das Motiv dennoch als respektlos oder verletzend empfunden werden, tut mir das leid.\n\nMeine Botschaft lautet: Nicht alles, was verlockend erscheint, dient unserem Wohl. Kritisches Denken, Zusammenhalt und der Mut zum selbstbestimmten Handeln sind wesentliche Voraussetzungen für eine wehrhafte Demokratie.',
				seit: '2026-12-15',
			},
		],
		alt: 'Die Hexe aus dem Märchen „Hänsel und Gretel“: eine alte Hexe mit blauem, zerfranstem Umhang, langen grauen Haaren, Warzen und schiefen Zähnen grinst verschlagen und lockt mit dem Zeigefinger, an dem ein langer hellblauer Fingernagel steckt. Oben im Bogen „Von Märchen lernen“, unten ein QR-Code und rechts unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361167047', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361166992', text: 'Motiv mit transparentem Hintergrund.' },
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
		themen: ['klassiker', 'klare-kante'],
		stichwoerter: ['Flagge', 'Fahne', 'Schwarz-Rot-Gold', 'Flagge zeigen', 'wehen', 'Wortspiel', 'Haltung', 'Stickerei', 'QR-Code'],
		qr: 'https://d-wie-demokratie.de/motive/46b/',
		gestalter: 'klaus-p-wolf',
		entstehung: 'Die wehende Flagge mit der Schrift ist nach meinen Vorgaben mit KI entstanden; in Photoshop habe ich sie hochgerechnet. Ring, QR-Code und Schrift im Bogen habe ich in Affinity gestaltet.',
		alt: 'Eine große wehende Flagge in Schwarz, Rot und Gold, darauf wie eingestickt „Ich wehe für Demokratie“, „Ich“ in Gold, der Rest in Schwarz. Darunter ein QR-Code und im Bogen d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361135402', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361135405', text: 'Motiv mit transparentem Hintergrund.' },
		],
	},
	{
		// 2026-12-08; KI-Bild im Stil eines alten Kupferstichs (Barrikadenkampf mit Schwarz-Rot-Gold), in Photoshop auf 4000 px
		// hochgerechnet; in Affinity Ring, leichter dunkler Verlauf zum Rand und Schrift mit schwarzer Kontur. Nur weiße Fassung.
		// Die Website-PNG ist verlustfrei (18,5 MB); für Spreadshirt (max. 10 MB) wurde eine Kopie mit 256 Farben (3,5 MB) hochgeladen.
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 48 – Freiheitskampf/)
		// 2026-12-10 neu exportiert: zweite Zeile „1848“ unter dem Bogen, Ausrufezeichen weg (Klaus). Shop-Design 361081092 (2026-12-10, 6 Produkte, Upload-Kopie mit auf 6er-Stufen gerundeten Farbwerten, 9,1 MB); altes Design 361064210 depubliziert. Seit 2026-12-14 Design 361133658 mit QR-Code (44 Produkte).
		nr: 48,
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361133658',
		name: 'Danke Freiheitskämpfer',
		themen: ['klare-kante'],
		stichwoerter: ['Freiheitskampf', 'Freiheitskämpfer', 'Danke', 'Geschichte', 'Revolution', 'Barrikade', 'Märzrevolution', '1848', 'Freiheit', 'Flagge', 'Kupferstich', 'Illustration', 'QR-Code'],
		qr: 'https://d-wie-demokratie.de/motive/48/',
		gestalter: 'klaus-p-wolf',
		entstehung: 'Das Bild im Stil eines alten Kupferstichs ist nach meinen Vorgaben mit KI entstanden; in Photoshop habe ich es hochgerechnet. Ring, Verlauf und Schrift habe ich in Affinity gestaltet.',
		alt: 'Kampf an einer Barrikade vor einem Schloss im Stil eines alten Kupferstichs: Aufständische schwenken eine große Flagge in Schwarz, Rot und Gold, davor Pulverdampf, Reiter und Soldaten mit Gewehren. Oben im Bogen in goldener Schrift „Danke Freiheitskämpfer“, darunter „1848“, unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		nr: 49,
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361123443',
		zusatz: 'a',
		name: 'Ich bin Spitze',
		themen: ['natur', 'demokraten'],
		stichwoerter: ['Spitze', 'Ich bin Spitze', 'Gipfel', 'Gipfelkreuz', 'Zugspitze', 'Deutschlands höchster Berg', 'Berg', 'Berge', 'Bergsteigen', 'Klettersteig', 'Wandern', 'Alpen', 'Gemeinschaft', 'Foto', 'QR-Code', 'Selbstvertrauen'],
		qr: 'https://d-wie-demokratie.de/motive/49a/',
		gestalter: 'klaus-p-wolf',
		foto: 'imageBROKER.com / Arnulf Hettrich',
		entstehung: 'Das Foto stammt von Arnulf Hettrich (imageBROKER.com). Ring und Schrift habe ich in Affinity gestaltet.',
		alt: 'Foto vom Gipfel der Zugspitze, Deutschlands höchstem Berg: Eine Gruppe von Bergsteigern mit Kletterhelmen und Gurten steht auf dem felsigen Gipfel unter tiefblauem Himmel, rechts ragt das goldene Gipfelkreuz der Zugspitze mit Strahlenkranz auf. Links groß „Ich“ in Schwarz, „bin“ in Rot und „Spitze“ in Gold, daneben ein QR-Code, unten im Bogen d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		// 2026-12-12; echtes Foto (imageBROKER iblarh19521288, Fotograf Arnulf Hettrich; Rechte inkl. Personen laut Klaus geklärt)
		// im runden Abzeichen, Schrift „Du bist Spitze“ in Schwarz, Rot und Gold, in Affinity gestaltet. Nur weiße Fassung.
		// Feld foto = Bildnachweis, steht auf der Motivseite unter „Idee und Gestaltung“.
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 49 – Demokratie ist Spitze/)
		nr: 49,
		zusatz: 'b',
		// 49a/49b/49c seit 2026-12-13 drei Motive aus demselben Foto; /motive/49/ leitet hierher weiter (src/pages/motive/49.astro)
		name: 'Du bist Spitze',
		// Shop-Design 361123447 mit QR-Code; altes 361111541 (ohne QR) depubliziert.
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361123447',
		themen: ['natur', 'demokraten'],
		stichwoerter: ['Spitze', 'Du bist Spitze', 'Gipfel', 'Gipfelkreuz', 'Zugspitze', 'Deutschlands höchster Berg', 'Berg', 'Berge', 'Bergsteigen', 'Klettersteig', 'Wandern', 'Alpen', 'Gemeinschaft', 'Foto', 'QR-Code'],
		qr: 'https://d-wie-demokratie.de/motive/49b/',
		gestalter: 'klaus-p-wolf',
		foto: 'imageBROKER.com / Arnulf Hettrich',
		entstehung: 'Das Foto stammt von Arnulf Hettrich (imageBROKER.com). Ring und Schrift habe ich in Affinity gestaltet.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Demokratie ist Spitze!\n\nDas frisch restaurierte, goldglänzende Gipfelkreuz auf der Zugspitze, Deutschlands höchstem Berg (2.962 m), steht weithin sichtbar für Beständigkeit und Orientierung. Das heutige Kreuz ist eine Nachbildung aus dem Jahr 1993. Ende 2025 wurde es im Tal restauriert: Die Kunstschmiedin Andrea Würzinger, Tochter des Erbauers, entfernte in ihrer Werkstatt in Eschenlohe Hunderte Aufkleber und vergoldete das Kreuz neu, bevor ein Hubschrauber es wieder auf den Gipfel brachte. Das Original von 1851, samt Einschusslöchern, ist im Museum Werdenfels in Garmisch-Partenkirchen zu sehen.\n\nAlso bitte unsere Aufkleber nur auf eigene Sachen kleben oder dort, wo die Aufkleber garantiert nichts beschädigen.\n\nUnser Motiv verbindet dieses Wahrzeichen mit einer klaren Botschaft: Demokratie ist ein hohes Gut. Sie braucht Zusammenhalt, gegenseitige Verantwortung und Menschen, die sich für sie einsetzen. Damit unsere Demokratie auch in Zukunft Spitze bleibt!',
				seit: '2026-12-12',
			},
		],
		alt: 'Foto vom Gipfel der Zugspitze, Deutschlands höchstem Berg: Eine Gruppe von Bergsteigern mit Kletterhelmen und Gurten steht auf dem felsigen Gipfel unter tiefblauem Himmel, rechts ragt das goldene Gipfelkreuz der Zugspitze mit Strahlenkranz auf. Links groß „Du“ in Schwarz, „bist“ in Rot und „Spitze“ in Gold, daneben ein QR-Code, unten im Bogen d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		nr: 49,
		zusatz: 'c',
		name: 'Wir sind Spitze',
		themen: ['natur', 'demokraten'],
		stichwoerter: ['Spitze', 'Wir sind Spitze', 'Gipfel', 'Gipfelkreuz', 'Zugspitze', 'Deutschlands höchster Berg', 'Berg', 'Berge', 'Bergsteigen', 'Klettersteig', 'Wandern', 'Alpen', 'Gemeinschaft', 'Foto', 'QR-Code', 'Zusammenhalt'],
		qr: 'https://d-wie-demokratie.de/motive/49c/',
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361123399',
		gestalter: 'klaus-p-wolf',
		foto: 'imageBROKER.com / Arnulf Hettrich',
		entstehung: 'Das Foto stammt von Arnulf Hettrich (imageBROKER.com). Ring und Schrift habe ich in Affinity gestaltet.',
		alt: 'Foto vom Gipfel der Zugspitze, Deutschlands höchstem Berg: Eine Gruppe von Bergsteigern mit Kletterhelmen und Gurten steht auf dem felsigen Gipfel unter tiefblauem Himmel, rechts ragt das goldene Gipfelkreuz der Zugspitze mit Strahlenkranz auf. Links groß „Wir“ in Schwarz, „sind“ in Rot und „Spitze“ in Gold, daneben ein QR-Code, unten im Bogen d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		// 2026-12-10; reines Textmotiv, in Affinity gestaltet (Verlauf von Weiß zu Admiralsblau #002060), nur weiße Fassung
		// (die transparente war auf dunklem Stoff unlesbar und liegt im Ordner archiv). Noch ohne PDF; Spreadshop-Design 361089262 (weiß, 6 Produkte). 2026-12-14 Design 361134386 mit QR-Code;
		// am selben Abend neu exportiert mit „ALLGEMEINWOHL“ in Großbuchstaben, Shop-Link entfernt (Design zeigt die alte Schreibweise). Seit 2026-12-15 neues Design 361148882.
		// Kommentartext: Links als [Text](https://…) schreiben.
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 50 – Allgemeinwohl/50-allgemeinwohl-v2.af)
		nr: 50,
		name: 'Oberstes Gesetz ist das Allgemeinwohl',
		themen: ['klassiker'],
		stichwoerter: ['Allgemeinwohl', 'Gemeinwohl', 'Oberstes Gesetz', 'Cicero', 'Salus populi suprema lex esto', 'Wohl des Volkes', 'Amtseid', 'Grundgesetz in einem Satz', 'Rom', 'Philosophie', 'Text', 'QR-Code'],
		qr: 'https://d-wie-demokratie.de/motive/50/',
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361148882',
		gestalter: 'klaus-p-wolf',
		entstehung: 'Das Motiv habe ich ganz in Affinity gestaltet: Ring, Verlauf und Schrift, ohne KI.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Oberstes Gesetz ist das Allgemeinwohl\nDieser Satz geht auf den römischen Staatsmann und Philosophen Marcus Tullius Cicero (106–43 v. Chr.) zurück. In seinem Werk De legibus (um 51 v. Chr.) formulierte er den Grundsatz:\n\nSalus populi suprema lex esto.\n‚Das Wohl des Volkes soll oberstes Gesetz sein.‘\n\nDer Satz bringt einen bis heute gültigen demokratischen Leitgedanken zum Ausdruck: Staatliche Macht und politisches Handeln sollen dem Gemeinwohl dienen, nicht den Eigeninteressen der Regierenden oder einzelner Interessengruppen.\n\nDieser Gedanke findet sich auch im Amtseid unseres Bundespräsidenten, des Bundeskanzlers und der Bundesminister gemäß Artikel 56 und 64 des Grundgesetzes wieder:\n\n‚Ich schwöre, daß ich meine Kraft dem Wohle des deutschen Volkes widmen, seinen Nutzen mehren, Schaden von ihm wenden, das Grundgesetz und die Gesetze des Bundes wahren und verteidigen, meine Pflichten gewissenhaft erfüllen und Gerechtigkeit gegen jedermann üben werde.‘\n\nAuch der Ministerpräsident und die Minister von Sachsen-Anhalt leisten gemäß Artikel 66 der [Landesverfassung](https://www.landtag.sachsen-anhalt.de/fileadmin/Downloads/Rechtsgrundlagen/Gesetze_8.WP/20260601_Landesverfassung_LV1.pdf) einen entsprechenden Amtseid:\n\n‚Ich schwöre, dass ich meine Kraft dem Wohle des Volkes widmen, Verfassung und Gesetz wahren, meine Pflichten gewissenhaft erfüllen und Gerechtigkeit gegen jedermann üben werde.‘\n\nDie Verpflichtung auf das Gemeinwohl, die Verfassung und die Gerechtigkeit gilt für jede Regierung, unabhängig von ihrer politischen Ausrichtung.',
				seit: '2026-12-10',
			},
		],
		alt: 'Rundes Abzeichen mit Rand in Schwarz, Rot und Gold, innen ein Verlauf von Weiß oben zu Admiralsblau unten. Oben im Bogen „Grundgesetz in einem Satz“, in der Mitte groß „Oberstes Gesetz“ in Schwarz, „ist das“ in Rot und „Allgemeinwohl“ in Gold, unten in Weiß d-wie-demokratie.de.',
	},
	{
		// 2026-12-12; KI-Bild (Rattenfänger in blauem Umhang mit Flöte, dahinter eine Menschenmenge), in Photoshop freigestellt,
		// in Affinity Ring, Bogenschrift (bis 2026-12-15 „Kein Märchen“, seitdem „Rattenfänger“) und Adresse in Weiß. Gegenstück zu Motiv 45 (heute „Hänsel und Gretel“). Nur weiße Fassung,
		// verlustfrei 16 MB (für Spreadshirt braucht es eine Kopie unter 10 MB).
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 51 – Rattenfaenger/rattenfaenger.af)
		// Altes Shop-Design 361123554 („Kein Märchen“) am 2026-12-17 depubliziert; neues Design 361148873.
		nr: 51,
		name: 'Rattenfänger',
		themen: ['klare-kante'],
		stichwoerter: ['Rattenfänger', 'Rattenfänger von Hameln', 'Märchen', 'Flöte', 'Verführung', 'Mitläufer', 'Folgen', 'Blau', 'Menschenmenge', 'Illustration', 'QR-Code'],
		qr: 'https://d-wie-demokratie.de/motive/51/',
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361148873',
		gestalter: 'klaus-p-wolf',
		entstehung: 'Das Bild ist nach meinen Vorgaben mit KI entstanden; in Photoshop habe ich es freigestellt. Ring und Schrift habe ich in Affinity gestaltet.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Das Märchen vom Rattenfänger von Hameln hat einen wahren Kern: Nach alten Aufzeichnungen verschwanden im Jahr 1284 130 Kinder aus der Stadt. Was genau mit ihnen geschah, weiß bis heute niemand.\n\nDie Sage zeigt, wie leicht Menschen einem Verführer folgen, der sie mit Lügen und Versprechungen lockt. Genau das macht die AfD und wenn wir ihr folgen, führt sie uns ins Verderben.',
				seit: '2026-12-12',
			},
		],
		alt: 'Zeichnung im Stil eines Kupferstichs zum Märchen vom Rattenfänger von Hameln: Der Rattenfänger in einem weiten blauen Umhang mit blauer Zipfelmütze spielt Flöte, hinter ihm folgt eine dicht gedrängte Menge von Menschen jeden Alters und blickt ihm nach. Rechts unten ein QR-Code. Oben im Bogen „Rattenfänger“, unten in Weiß d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		// 2026-12-13; Website-PNG = Export d-wie-demokratie-motiv-52-qr.png (QR-Code zu /motive/52/); Fassung ohne QR liegt im Ordner.
		// Foto eines Obstkuchens (Erdbeeren, Pfirsich, Heidelbeeren = Rot, Gold, Schwarz) von Claudia, in Photoshop freigestellt,
		// in Affinity Ring und Bogenschrift. Nur weiße Fassung, 11 MB (für Spreadshirt Kopie unter 10 MB).
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 52 – Kuchen/)
		nr: 52,
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361123563',
		name: 'Demokratie ist gemeinsam Kuchen essen',
		themen: ['natur', 'humor'],
		qr: 'https://d-wie-demokratie.de/motive/52/',
		stichwoerter: ['Kuchen', 'Obstkuchen', 'Kuchen essen', 'Gemeinsam', 'Gemeinschaft', 'Erdbeeren', 'Heidelbeeren', 'Pfirsich', 'Backen', 'Genuss', 'Foto', 'QR-Code'],
		gestalter: 'klaus-p-wolf',
		foto: 'Claudia',
		entstehung: 'Das Foto stammt von Claudia. Ring und Schrift habe ich in Affinity gestaltet.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Danke Claudia für das Foto. Ich hoffe, wir bekommen noch das Rezept.',
				seit: '2026-12-13',
			},
		],
		alt: 'Foto: Ein runder Obstkuchen von oben, belegt mit Erdbeerstücken, Pfirsichwürfeln und Heidelbeeren in Rot, Gold und Schwarz. Rundherum im Bogen „Demokratie ist gemeinsam Kuchen essen“, unten ein QR-Code zur Motivseite und d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		// 2026-12-14; reines Textmotiv aus Affinity (Arbeitsdatei: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 53 – GG vorgelesen/53-gg-vorgelesen.af),
		// QR-Code zur eigenen Motivseite, wo später eine Audiodatei mit Art. 1–5 GG zu hören sein soll. Weiß + transparent, noch ohne Shop und PDF.
		nr: 53,
		name: 'Unser Grundgesetz: Art. 1 bis 5 hören',
		themen: ['klassiker'],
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
		nr: 54,
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361166989',
		name: 'All we need is Love',
		themen: ['klassiker'],
		stichwoerter: ['Love', 'Liebe', 'All we need is Love', 'Lila', 'Herz', 'Zusammenhalt', 'Schriftzug'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Text habe ich mir ausgedacht und in Affinity gesetzt.',
		alt: 'Textmotiv auf Lila: Oben im Bogen „All we need is“ in Dunkelblau, darunter dreimal „Love“, jedes Mal größer und schräg ansteigend: in schwarzer Schreibschrift, in Rot und in großen goldenen Buchstaben. Unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		nr: 55,
		name: 'Diese Alternative macht’s schlimmer',
		themen: ['klare-kante'],
		qr: 'https://d-wie-demokratie.de/motive/55/',
		stichwoerter: ['Alternative', 'schlimmer', 'macht’s schlimmer', 'Blau', 'Wahl', 'Rechts', 'Schriftzug', 'QR-Code'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Text habe ich mir ausgedacht und in Affinity gesetzt.',
		alt: 'Textmotiv: „Diese Alternative“ in Hellblau, darunter „macht’s“ in Schwarz und „SCHLIMMER“ in großen roten Buchstaben. Unten ein QR-Code zur Motivseite und d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', text: 'Motiv mit transparentem Hintergrund.' },
		],
	},
	{
		nr: 56,
		name: 'Putin will unser Bestes',
		themen: ['klare-kante'],
		qr: 'https://d-wie-demokratie.de/motive/56/',
		stichwoerter: ['Putin', 'Russland', 'unser Bestes', 'nicht bekommen', 'Freiheit', 'Einflussnahme', 'Schriftzug', 'QR-Code'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Text habe ich mir ausgedacht und in Affinity gesetzt.',
		alt: 'Textmotiv: „Putin will unser Bestes“ in hellblauer Schrägschrift, darunter in schwarzen Großbuchstaben „DAS SOLL ER NICHT BEKOMMEN“; die Wörter „DAS SOLL ER NICHT“ werden von links nach rechts größer, „NICHT“ in Rot. Unten ein QR-Code zur Motivseite und d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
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
export const themen = [
	{ id: 'tiere', name: 'Tiere' },
	{ id: 'natur', name: 'Natur und Genuss' },
	{ id: 'kinder', name: 'Für Kinder' },
	{ id: 'humor', name: 'Humor' },
	{ id: 'wer-ist-demokrat', name: 'Demokraten' },
	{ id: 'fragen', name: 'Fragen' },
	{ id: 'klare-kante', name: 'Klare Kante' },
	{ id: 'klassiker', name: 'Klassiker' },
] as const;
// Filterknöpfe „Set 1“ und „Set 2“ hinter „Hitparade“ (?thema=set-1 / set-2, seit 2026-12-15): Aufkleber-Sets (geplant für den Verkauf),
// beide mit Motiv 1, je 12 Motive; durchgezählt nach Nummer: die niedrigsten in Set 1 (beide seit 2026-12-16 voll). Keine normalen Themen, erscheinen nicht auf den Motivseiten.
export const sets = [
	{ id: 'set-1', name: 'Set 1', nrn: ['1', '3', '4', '5', '7', '12', '13', '16', '17', '25', '27', '29'] },
	{ id: 'set-2', name: 'Set 2', nrn: ['1', '42', '45', '46', '48', '49c', '50', '51', '53', '54', '55', '56'] },
];
// Filterknopf „Hitparade“ auf /motive/ (?thema=hitparade): die Motive, von denen wir Aufkleber drucken lassen
// (Flyeralarm-Auftrag vom 15.12.2026, je 1000), dazu seit 2026-12-15 automatisch alle Motive aus Set 1 und Set 2.
// Kein normales Thema, erscheint nicht auf den Motivseiten.
const hitparadeDruck = ['4', '5', '7', '12', '13', '16', '17', '25', '27', '29', '42', '45', '46', '48', '50', '51', '53'];
export const hitparade = [...new Set([...hitparadeDruck, ...sets.flatMap((t) => t.nrn)])];
export const themenVon = (m: unknown): string[] => (m as { themen?: string[] }).themen ?? [];

// Motive, die nicht rund oder oval sind, bekommen in Vorschauen keinen Schatten (2 drei Entchen, 13 DEMO, 14 Tiger);
// neue runde Motive bekommen ihn automatisch (Startseite, Galerie)
export const ohneSchatten = [2, 13, 14];
