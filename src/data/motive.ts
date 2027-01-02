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
import { qrCodes } from './qr-codes';

const liste = [
	{
		nr: 1,
		// seit 2026-12-21 wieder online, bis 2026-12-31 nur Shop und Download (seitdem bestellbar); Shop-Links am selben Tag wieder
		// eingetragen, nachdem Klaus die Spreadshop-Designs (seit 19.12. depubliziert) wieder veröffentlicht hat.
		// Seit 2026-12-31 (Klaus) wieder mit Gratis-Aufklebern (nurShop entfernt).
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
		// seit 2026-12-21 wieder online, bis 2026-12-31 nur Shop und Download (seitdem bestellbar); Shop-Links am selben Tag wieder
		// eingetragen, nachdem Klaus die Spreadshop-Designs (seit 19.12. depubliziert) wieder veröffentlicht hat
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360826940',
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
		// seit 2026-12-21 wieder online, bis 2026-12-31 nur Shop und Download (seitdem bestellbar); Shop-Links am selben Tag wieder
		// eingetragen, nachdem Klaus die Spreadshop-Designs (seit 19.12. depubliziert) wieder veröffentlicht hat
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361090681',
		name: 'Gesunde Vielfalt',
		themen: ['natur'],
		stichwoerter: ['Früchte', 'Obst', 'Erdbeeren', 'Aprikosen', 'Johannisbeeren', 'Vielfalt'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Bild und Schrift habe ich nach meinen Vorgaben mit KI (ChatGPT) erstellt und für den Druck in Photoshop hochgerechnet.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Schwarze Johannisbeeren, rote Erdbeeren, goldene Aprikosen: Das sieht nach Obst aus dem deutschen Garten aus. Doch zwei der drei Früchte sind eingewandert.\n\nDie Aprikose stammt aus Zentralasien und China und kam über Armenien und die Römer zu uns. Ihr botanischer Name Prunus armeniaca bedeutet „armenische Pflaume“. Die Gartenerdbeere entstand im 18. Jahrhundert in Frankreich, als sich in den Gärten eine Erdbeere aus Chile mit einer aus Nordamerika kreuzte. Nur die Schwarze Johannisbeere ist bei uns heimisch.\n\nWas wir heute für typisch deutsch halten, ist oft durch Austausch entstanden. Gesunde Vielfalt eben.',
				seit: '2026-12-19',
			},
		],
		alt: 'Schwarze Johannisbeeren, rote Erdbeeren mit Blüte und goldgelbe Aprikosen mit Blättern, gezeichnet im Stil eines alten Kupferstichs. Oben im Bogen „Gesunde Vielfalt“, unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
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
		qr: 'https://d-wie-demokratie.de/q/5', // seit 2026-12-22 (Flyeralarm-Testdruck); ältere Aufkleber zeigen auf /motive/5/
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
		// seit 2026-12-21 wieder online, bis 2026-12-31 nur Shop und Download (seitdem bestellbar); Shop-Links am selben Tag wieder
		// eingetragen, nachdem Klaus die Spreadshop-Designs (seit 19.12. depubliziert) wieder veröffentlicht hat
		// 2026-12-31 neu aus Affinity als „Scharf auf Demokratie“ mit QR-Code /q/6, weiß und transparent (Schatten
		// erhalten); Exporte motiv-6-qr.png / -qr-transparent.png. Shop-Link 361090683 entfernt, weil das Design noch
		// „Demokratie braucht Schärfe“ ohne QR-Code zeigt; neue Designs hochladen und hier als `shop` in `varianten` eintragen.
		name: 'Scharf auf Demokratie',
		themen: ['natur', 'klassiker'],
		stichwoerter: ['Chili', 'Chilischoten', 'scharf', 'Schärfe', 'Streitkultur', 'Meinungsfreiheit', 'Küche', 'Kupferstich', 'Vintage', 'QR-Code'],
		qr: 'https://d-wie-demokratie.de/q/6',
		gestalter: 'klaus-p-wolf',
		entstehung: 'Die Chilis habe ich nach meinen Vorgaben mit KI (ChatGPT) erstellt und in Photoshop hochgerechnet. Ring, Schrift und QR-Code habe ich in Affinity gestaltet.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Demokratie ist kein lauwarmer Eintopf. Sie lebt vom Streit um die beste Lösung, mit Respekt, aber gern mit Würze.',
				seit: '2026-11-26',
			},
		],
		alt: 'Drei Chilischoten in Schwarz, Rot und Gelb liegen schräg und gestaffelt nebeneinander, gezeichnet im Stil eines alten Kupferstichs. Oben im Bogen „Scharf auf Demokratie“, unten ein QR-Code und d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361353869', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361355165', text: 'Motiv mit transparentem Hintergrund.' },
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
		nr: 8,
		// seit 2026-12-21 wieder online, bis 2026-12-31 nur Shop und Download (seitdem bestellbar); Shop-Links am selben Tag wieder
		// eingetragen, nachdem Klaus die Spreadshop-Designs (seit 19.12. depubliziert) wieder veröffentlicht hat
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361090682',
		name: 'Farbe bekennen!',
		themen: ['tiere', 'humor'],
		stichwoerter: ['Dackel', 'Hund', 'Teckel', 'Farbeimer', 'Farbe bekennen', 'Hundeliebhaber', 'Tiere', 'lustig', 'Comic'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Bild und Schrift habe ich nach meinen Vorgaben mit KI (ChatGPT) erstellt und für den Druck in Photoshop hochgerechnet.',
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
		// 2027-01-02 (Klaus): neue Gestaltung, wieder online (Ordner „Motiv 25 – Demokratisch gewählt“, Arbeitsdatei
		// demokratisch-gewaehlt.af, Export motiv-25.png von 19:55 Uhr): „Ziele undemokratisch“ im hellroten Balken, blauer Pfeil unten, ohne QR-Code.
		// Nur weiße Fassung, noch ohne Shop (Spreadshirt lehnte 25 im Dezember 2026 wegen „Copyright“ ab) und Aufkleber-PDF.
		nr: 25,
		name: 'Gewählt demokratisch, Ziele undemokratisch',
		themen: ['klare-kante'],
		stichwoerter: ['Demokratisch gewählt', 'Undemokratische Ziele', 'Wahl', 'Wahlen', 'Wählen', 'Ziele', 'Verfassung', 'Wehrhafte Demokratie', 'Pfeil', 'Haltung'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Spruch habe ich mir ausgedacht und in Affinity gesetzt.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Auch Hitler kam 1933 nicht durch einen Putsch an die Macht, sondern weil seine Partei die stärkste im Reichstag war und Konservative ihn zum Reichskanzler machten. Wenige Monate später war die Demokratie abgeschafft. Wer gewählt ist, ist deshalb noch lange kein Demokrat.',
				seit: '2026-12-19',
			},
		],
		alt: 'Textmotiv auf weißem Grund: „gewählt demokratisch“ in Schwarz, darunter „Ziele undemokratisch“ in Schwarz auf einem breiten roten Balken. Darunter ein gebogener blauer Pfeil und im Bogen d-wie-demokratie.de, in einem runden Abzeichen mit Ring in Schwarz, Rot und Gold.',
	},
	{
		// 2027-01-02 (Klaus): neues Textmotiv „Lass dich nicht verhetzen“ (Ordner „Motiv 27 – Hassen macht dumm“, Arbeitsdatei
		// 27-verhetzen-v2.af, Exporte motiv-27-qr.png / -qr-transparent.png), QR-Code zu /q/27 (YouTube-Video). Bis 20.12.2026 war
		// 27 „Hassen macht blind!“; dessen Shop-Designs 361062371 / 361062373 sind depubliziert. Noch ohne Shop und Aufkleber-PDF.
		nr: 27,
		name: 'Lass dich nicht verhetzen',
		themen: ['klare-kante'],
		qr: 'https://d-wie-demokratie.de/q/27',
		stichwoerter: ['Hetze', 'verhetzen', 'Hass', 'aufhetzen', 'Sprechblase', 'Haltung', 'Schriftzug', 'QR-Code'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Spruch habe ich in Affinity gesetzt und gestaltet.',
		alt: 'Textmotiv auf weißem Grund: „Lass dich nicht verhetzen“ groß in Schwarz, darunter eine blaue Sprechblase mit einem QR-Code. Unten im Bogen d-wie-demokratie.de, in einem runden Abzeichen mit Ring in Schwarz, Rot und Gold.',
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
		// seit 2026-12-21 wieder online, aber nur Download und Shop (keine kostenlosen Aufkleber)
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
		// 2026-12-08; KI-Bild im Stil eines alten Kupferstichs (Barrikadenkampf mit Schwarz-Rot-Gold), in Photoshop auf 4000 px
		// hochgerechnet; in Affinity Ring, leichter dunkler Verlauf zum Rand und Schrift mit schwarzer Kontur. Nur weiße Fassung.
		// Die Website-PNG ist verlustfrei (18,5 MB); für Spreadshirt (max. 10 MB) wurde eine Kopie mit 256 Farben (3,5 MB) hochgeladen.
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 48 – Freiheitskampf/)
		// 2026-12-10 neu exportiert: zweite Zeile „1848“ unter dem Bogen, Ausrufezeichen weg (Klaus). Shop-Design 361081092 (2026-12-10, 6 Produkte, Upload-Kopie mit auf 6er-Stufen gerundeten Farbwerten, 9,1 MB); altes Design 361064210 depubliziert. Seit 2026-12-14 Design 361133658 mit QR-Code (44 Produkte).
		nr: 48,
		// seit 2026-12-21 wieder online, aber nur Download und Shop (keine kostenlosen Aufkleber)
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361133658',
		name: 'Danke Freiheitskämpfer',
		themen: ['klare-kante'],
		stichwoerter: ['Freiheitskampf', 'Freiheitskämpfer', 'Danke', 'Geschichte', 'Revolution', 'Barrikade', 'Märzrevolution', '1848', 'Freiheit', 'Flagge', 'Kupferstich', 'Illustration', 'QR-Code'],
		qr: 'https://d-wie-demokratie.de/motive/48/',
		gestalter: 'klaus-p-wolf',
		entstehung: 'Das Bild im Stil eines alten Kupferstichs ist nach meinen Vorgaben mit KI entstanden; in Photoshop habe ich es hochgerechnet. Ring, Verlauf und Schrift habe ich in Affinity gestaltet.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: '1848 kämpften Bürger, Handwerker und Studenten auf den Barrikaden für Freiheit, Einheit und eine Verfassung, unter Schwarz-Rot-Gold. Viele bezahlten dafür mit ihrem Leben. Ihnen verdanken wir unsere Farben und manches, was heute im Grundgesetz steht.',
				seit: '2026-12-19',
			},
		],
		alt: 'Kampf an einer Barrikade vor einem Schloss im Stil eines alten Kupferstichs: Aufständische schwenken eine große Flagge in Schwarz, Rot und Gold, davor Pulverdampf, Reiter und Soldaten mit Gewehren. Oben im Bogen in goldener Schrift „Danke Freiheitskämpfer“, darunter „1848“, unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		// 2026-12-12; KI-Bild (Rattenfänger in blauem Umhang mit Flöte, dahinter eine Menschenmenge), in Photoshop freigestellt,
		// in Affinity Ring, Bogenschrift (bis 2026-12-15 „Kein Märchen“, seitdem „Rattenfänger“) und Adresse in Weiß. Gegenstück zu Motiv 45 (heute „Hänsel und Gretel“). Nur weiße Fassung,
		// verlustfrei 16 MB (für Spreadshirt braucht es eine Kopie unter 10 MB).
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 51 – Rattenfaenger/rattenfaenger.af)
		// Altes Shop-Design 361123554 („Kein Märchen“) am 2026-12-17 depubliziert; neues Design 361148873.
		nr: 51,
		// seit 2026-12-21 wieder online, aber nur Download und Shop (keine kostenlosen Aufkleber)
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
		// 2026-12-14; reines Textmotiv aus Affinity (Arbeitsdatei: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 53 – GG vorgelesen/53-gg-vorgelesen.af),
		// QR-Code zur eigenen Motivseite, wo später eine Audiodatei mit Art. 1–5 GG zu hören sein soll. Weiß + transparent, noch ohne Shop und PDF.
		// Seit 2026-12-31 (Klaus) neue Fassung „Grundrechte anhören“ mit Kopfhörer und QR-Code zu /q/53 (Exporte motiv-53-qr.png / -qr-transparent.png;
		// bis dahin „Unser Grundgesetz: Art. 1 bis 5 hören“). Shop-Links (361148885/361148849, alte Fassung) am selben Tag entfernt (Klaus), neue Designs fehlen noch.
		nr: 53,
		name: 'Grundrechte anhören',
		themen: [],
		qr: 'https://d-wie-demokratie.de/q/53',
		stichwoerter: ['Grundgesetz', 'GG', 'Artikel 1 bis 5', 'Grundrechte', 'anhören', 'Kopfhörer', 'Menschenwürde', 'hören', 'vorgelesen', 'Hörbuch', 'Audio', 'Schriftzug', 'QR-Code'],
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
		alt: 'Schwarzer Kopfhörer, zwischen den Hörmuscheln „Grund-rechte“ in Rot und „anhören“ in Gold. Darunter ein QR-Code und d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361353820', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361355134', text: 'Motiv mit transparentem Hintergrund.' },
		],
	},
	{
		nr: 54,
		// seit 2026-12-21 wieder online, aber nur Download und Shop (keine kostenlosen Aufkleber)
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361166989',
		name: 'All we need is Love',
		themen: [],
		stichwoerter: ['Love', 'Liebe', 'All we need is Love', 'Lila', 'Herz', 'Zusammenhalt', 'Schriftzug'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Text habe ich mir ausgedacht und in Affinity gesetzt.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Frei nach den Beatles (1967). Gegen Hass hilft am Ende nur Liebe. Ich weiß, das klingt naiv. Ist es aber nicht.',
				seit: '2026-12-19',
			},
		],
		alt: 'Textmotiv auf Lila: Oben im Bogen „All we need is“ in Dunkelblau, darunter dreimal „Love“, jedes Mal größer und schräg ansteigend: in schwarzer Schreibschrift, in Rot und in großen goldenen Buchstaben. Unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		nr: 55,
		// seit 2026-12-21 wieder online, aber nur Download und Shop (keine kostenlosen Aufkleber)
		name: 'Diese Alternative macht’s schlimmer',
		themen: ['klare-kante'],
		qr: 'https://d-wie-demokratie.de/motive/55/',
		stichwoerter: ['Alternative', 'schlimmer', 'macht’s schlimmer', 'Blau', 'Wahl', 'Rechts', 'Schriftzug', 'QR-Code'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Text habe ich mir ausgedacht und in Affinity gesetzt.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Viele Menschen sind unzufrieden, und das verstehe ich. Aber eine Partei, die vor allem Wut schürt, macht nichts besser, sondern vieles schlimmer.',
				seit: '2026-12-19',
			},
		],
		alt: 'Textmotiv: „Diese Alternative“ in Hellblau, darunter „macht’s“ in Schwarz und „SCHLIMMER“ in großen roten Buchstaben. Unten ein QR-Code zur Motivseite und d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361166945', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361167042', text: 'Motiv mit transparentem Hintergrund.' },
		],
	},
	{
		// 2027-01-02 wieder online in neuer Gestaltung (Ordner „Motiv 56 – Putin“, 56-Putin-v3.af; Exporte motiv-56-qr*.png): obere Zeilen in
		// gebrochener Schrift, „Das soll er nicht kriegen“ statt „DAS SOLL ER NICHT BEKOMMEN“, QR-Code /q/56. Vom 19.12.2026 bis dahin offline.
		// Alte Shop-Designs 361179510 / 361179511 sind depubliziert und zeigen die alte Fassung. Noch ohne Shop und Aufkleber-PDF.
		nr: 56,
		name: 'Putin will unser Bestes',
		themen: ['klare-kante'],
		qr: 'https://d-wie-demokratie.de/q/56',
		stichwoerter: ['Putin', 'Russland', 'unser Bestes', 'nicht kriegen', 'Freiheit', 'Einflussnahme', 'Schriftzug', 'QR-Code'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Text habe ich mir ausgedacht und in Affinity gesetzt.',
		alt: 'Textmotiv: „Putin will unser Bestes“ in hellblauer gebrochener Schrift, darunter groß und schwarz „Das soll er nicht kriegen“. Unten ein QR-Code und d-wie-demokratie.de, in einem runden Abzeichen mit Ring in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', text: 'Motiv mit transparentem Hintergrund.' },
		],
	},
	{
		nr: 57,
		// seit 2026-12-21 wieder online, aber nur Download und Shop (keine kostenlosen Aufkleber)
		name: 'Gute Karten',
		themen: [],
		qr: 'https://d-wie-demokratie.de/motive/57/',
		stichwoerter: ['Gute Karten', 'Karten', 'Spielkarten', 'Europa', 'EU', 'Europäische Union', 'Sterne', 'Deutschland', 'Schwarz-Rot-Gold', 'QR-Code'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Die Idee hatte ich selbst, Motiv und Text habe ich in Affinity gestaltet.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Mit Deutschland und Europa haben wir gute Karten: Frieden in der Mitte Europas seit über 80 Jahren, Freiheit, offene Grenzen. Diese Karten sollten wir nicht leichtfertig aus der Hand geben.',
				seit: '2026-12-19',
			},
		],
		alt: 'Oben im Bogen „GUTE KARTEN“ in schwarzen Großbuchstaben, darunter zwei Spielkarten, leicht gefächert: links eine Karte in Schwarz, Rot und Gold, rechts davor eine blaue Karte mit dem Sternenkreis der Europaflagge. Unten ein QR-Code zur Motivseite und d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361217240', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361217324', text: 'Motiv mit transparentem Hintergrund.' },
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
		// Spreadshop-Design 361218022 (2026-12-21) wurde von Spreadshirt abgelehnt (Klopps Name), Link am 2026-12-22 entfernt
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
		alt: 'Textmotiv auf weißem Grund: „Jesus“ groß in Schwarz, darunter „war ein“ in Rot und „Flüchtling“ groß in Gold mit schwarzem Rand, darunter „Matthäus 2, 13–15“ und ein QR-Code. Unten im Bogen d-wie-demokratie.de, in einem runden Abzeichen mit Ring in Schwarz, Rot und Gold.',
		// seit 2026-12-21 Fassung v2 (59-Jesus-v2.af, Exporte motiv-59-qr.png / -qr-transparent.png), QR-Code zu /q/59
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361353769', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361355097', text: 'Motiv mit transparentem Hintergrund.' },
		],
	},
	{
		// 2026-12-31 (Klaus): Textmotiv aus Affinity (Ordner „Motiv 60 Liebe deinen Nächsten“, Arbeitsdatei 60-Liebe.af,
		// Exporte motiv-60-qr.png / -qr-transparent.png), QR-Code zu /q/60 (Matthäus 22, 39 bei bibleserver.com, Lutherbibel).
		// Weiß + transparent, noch ohne Shop-Designs und ohne Aufkleber-PDF. Am Abend des 2026-12-31 neu exportiert mit kräftigerer,
		// schmalerer Schrift (Arbeitsdatei 60-Liebe-q2.af); ein Zwischenstand „Liebe deine Nächsten“ wurde verworfen.
		nr: 60,
		name: 'Liebe deinen Nächsten',
		themen: ['klare-kante'],
		qr: 'https://d-wie-demokratie.de/q/60',
		stichwoerter: ['Nächstenliebe', 'Nächster', 'Liebe', 'Matthäus', 'Bibel', 'Gebot', 'Christen', 'Kirche', 'Schriftzug', 'QR-Code'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Text und Gestaltung habe ich in Affinity gesetzt.',
		alt: 'Textmotiv auf weißem Grund: „Liebe“ groß in Schwarz, darunter „deinen“ in Rot und „Nächsten“ groß in Gold mit schwarzem Rand, darunter „Matthäus 22, 39“ und ein QR-Code. Unten im Bogen d-wie-demokratie.de, in einem runden Abzeichen mit Ring in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361353861', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361355095', text: 'Motiv mit transparentem Hintergrund.' },
		],
	},
	{
		// 2026-12-31 (Klaus): Textmotiv im Stil eines Verkehrsschilds aus Affinity (Ordner „Motiv 61 - Kein Platz für Hass“,
		// Arbeitsdatei 61-Hass.af, Export motiv-61-qr.png), QR-Code zu /q/61 (Motivseite). Nur weiß (ein Schild braucht seinen
		// weißen Grund), noch ohne Aufkleber-PDF. 2027-01-01 Fassung v2 (61-Hass-v2.af): Schrift ganz in Schwarz; Shop
		// seit 2027-01-02 361355152 (v2), vorher 361353760 (farbige Fassung).
		nr: 61,
		name: 'Kein Platz für Hass',
		themen: ['klare-kante'],
		qr: 'https://d-wie-demokratie.de/q/61',
		stichwoerter: ['Hass', 'Hetze', 'Verkehrsschild', 'Schild', 'Verbot', 'Respekt', 'Schriftzug', 'QR-Code'],
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361355152',
		gestalter: 'klaus-p-wolf',
		entstehung: 'Text und Gestaltung habe ich in Affinity gesetzt.',
		alt: 'Motiv im Stil eines Verkehrsschilds: weißer Kreis mit breitem roten Rand, darin „Kein Platz für Hass“ groß in Schwarz, darunter ein QR-Code. Unten im roten Rand d-wie-demokratie.de in Schwarz.',
	},
	{
		// 2026-12-31 (Klaus): Bilderrätsel Fr + Ei + Hai + t = Freiheit (Ordner „Motiv 62 - Freiheit“, Arbeitsdatei 62-freiheit.af,
		// Exporte motiv-62-qr.png / -qr-transparent.png); Ei und Hai von ChatGPT, in Photoshop auf 4000 px hochgerechnet
		// (Ei-4000.png, Hai-4000.png). QR-Code zu /q/62 (Motivseite). Weiß + transparent, noch ohne Shop und Aufkleber-PDF.
		nr: 62,
		name: 'Freiheit',
		themen: ['humor'],
		qr: 'https://d-wie-demokratie.de/q/62',
		stichwoerter: ['Freiheit', 'Ei', 'Hai', 'Bilderrätsel', 'Rätsel', 'Rebus', 'Tiere', 'QR-Code'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Ei und Hai habe ich nach meinen Vorgaben mit KI (ChatGPT) erstellt und in Photoshop hochgerechnet. Schrift und Ring habe ich in Affinity gestaltet.',
		alt: 'Bilderrätsel: oben „Fr“ in Schwarz und daneben ein braunes Ei, darunter ein gezeichneter Hai und ein schwarzes „t“, zusammen gelesen „Freiheit“. Darunter ein QR-Code und im Bogen d-wie-demokratie.de, in einem runden Abzeichen mit Ring in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361353855', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361355140', text: 'Motiv mit transparentem Hintergrund.' },
		],
	},
	{
		// 2026-12-31 (Klaus): Tiger mit Schwanz in Schwarz-Rot-Gold, Bogentext „Demokratiger“ (Ordner „Motiv 63 - Demokratiger“,
		// Arbeitsdatei 63-demokratiger.af, Exporte motiv-63.png / -transparent.png); Tiger von ChatGPT, in Photoshop auf 4000 px
		// hochgerechnet (Tiger-4000.png). Bewusst ohne QR-Code (Klaus). Weiß + transparent, noch ohne Shop und Aufkleber-PDF.
		nr: 63,
		name: 'Demokratiger',
		themen: ['tiere', 'humor'],
		stichwoerter: ['Tiger', 'Demokratiger', 'Raubkatze', 'Schwanz', 'Schwarz-Rot-Gold', 'Tiere', 'Wortspiel'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Tiger habe ich nach meinen Vorgaben mit KI (ChatGPT) erstellt und in Photoshop hochgerechnet. Schrift und Ring habe ich in Affinity gestaltet.',
		alt: 'Gezeichneter Tiger, der zur Seite steht und den Betrachter ansieht; sein Schwanz ist geringelt in Schwarz, Rot und Gold. Oben im Bogen „Demokratiger“, unten im Bogen d-wie-demokratie.de, in einem runden Abzeichen mit Ring in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361353852', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361355139', text: 'Motiv mit transparentem Hintergrund.' },
		],
	},
	{
		// 2026-12-31 (Klaus): Textmotiv „mit-einander reden“ in Schwarz, Rot und Gold (Ordner „Motiv 65 - Miteinander reden“,
		// Arbeitsdatei 65-reden.af, Exporte motiv-65-qr.png / -qr-transparent.png), QR-Code zu /q/65 (Motivseite).
		// Weiß + transparent, noch ohne Shop und Aufkleber-PDF. Motiv 64 („Einigkeit“) war zu dem Zeitpunkt noch nicht fertig.
		nr: 65,
		name: 'Miteinander reden',
		themen: ['klare-kante'],
		qr: 'https://d-wie-demokratie.de/q/65',
		stichwoerter: ['miteinander', 'reden', 'Gespräch', 'Dialog', 'zuhören', 'Streitkultur', 'Schriftzug', 'QR-Code'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Text und Gestaltung habe ich in Affinity gesetzt.',
		alt: 'Textmotiv auf weißem Grund: „mit-“ in Schwarz, „einander“ in Rot und „reden“ in Gold mit schwarzem Rand, darunter ein QR-Code. Unten im Bogen d-wie-demokratie.de, in einem runden Abzeichen mit Ring in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361353758', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361355086', text: 'Motiv mit transparentem Hintergrund.' },
		],
	},
	{
		// 2027-01-01 (Klaus): drei Narrenkappen in Schwarz, Rot und Gold, „Jede Jeck es anders“ (Kölsches Grundgesetz, Art. 7;
		// Ordner „Motiv 66 - Jede Jeck“, Arbeitsdatei 66-jeck.af, Exporte motiv-66.png / -transparent.png). Kappen mit ChatGPT,
		// in Photoshop hochgerechnet (Narrenkappen-4000.png). Seit 2027-01-02 v2 (66-jeck-v2.af) mit QR-Code zu /q/66 und
		// mittiger weißer Scheibe; die Shop-Designs zeigen noch die Fassung ohne QR-Code. Noch ohne Aufkleber-PDF.
		nr: 66,
		name: 'Jede Jeck es anders',
		themen: ['humor'],
		qr: 'https://d-wie-demokratie.de/q/66',
		stichwoerter: ['Jeck', 'Narrenkappe', 'Karneval', 'Fasching', 'Köln', 'Kölsch', 'Kölsches Grundgesetz', 'Vielfalt', 'Schwarz-Rot-Gold', 'QR-Code'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Die Narrenkappen habe ich nach meinen Vorgaben mit KI (ChatGPT) erstellt und in Photoshop hochgerechnet. Schrift und Ring habe ich in Affinity gestaltet.',
		alt: 'Drei gezeichnete Narrenkappen mit Schellen nebeneinander, in Schwarz, Rot und Gold. Oben im Bogen „Jede Jeck“, darunter „es anders“ und ein QR-Code, unten im Bogen d-wie-demokratie.de, in einem runden Abzeichen mit Ring in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361353757', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361355137', text: 'Motiv mit transparentem Hintergrund.' },
		],
	},
	{
		// 2027-01-01 (Klaus): Textmotiv „ich bin dankbar“ in Schwarz, Rot und Gold (Ordner „Motiv 67 - dankbar“,
		// Arbeitsdatei 67-dankbar-v3.af, Exporte motiv-67-qr.png / -qr-transparent.png), QR-Code zu /q/67 (Motivseite).
		// Weiß + transparent, noch ohne Shop und Aufkleber-PDF.
		nr: 67,
		name: 'Ich bin dankbar',
		themen: ['klare-kante'],
		qr: 'https://d-wie-demokratie.de/q/67',
		stichwoerter: ['dankbar', 'Dankbarkeit', 'danke', 'Freiheit', 'Frieden', 'Grundgesetz', 'Schriftzug', 'QR-Code'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Text und Gestaltung habe ich in Affinity gesetzt.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Ich bin dankbar, dass ich in Frieden, Freiheit und Wohlstand leben durfte und darf. Ich kann sagen, was ich denke, lernen, was mich interessiert, reisen, wohin ich will. Ich konnte studieren, ohne mich verschulden zu müssen, und konnte mir meinen Beruf selbst aussuchen. Ich kann Wasser aus der Leitung trinken, und mein Müll wird abtransportiert. Nichts davon ist selbstverständlich.\n\nIch bin dankbar für unser Grundgesetz, das die Würde jedes Menschen schützt, für freie Wahlen, unabhängige Gerichte und eine freie Presse. Und ich bin dankbar für die vielen Menschen, die das jeden Tag mittragen: in Vereinen und Parlamenten, in Schulen und Krankenhäusern, in der Nachbarschaft.\n\nDankbarkeit heißt für mich auch, etwas zurückzugeben. Deshalb gibt es diese Initiative.\n\nWofür bist du dankbar?',
				seit: '2027-01-01',
			},
		],
		alt: 'Textmotiv auf weißem Grund: „ich“ in Schwarz, „bin“ in Rot und „dankbar“ in Gold mit schwarzem Rand, darunter ein QR-Code. Unten im Bogen d-wie-demokratie.de, in einem runden Abzeichen mit Ring in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361353646', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=361355085', text: 'Motiv mit transparentem Hintergrund.' },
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
	let qr = (motiv as { qr?: string }).qr ?? '';
	// /q/<code>-Adressen (seit 2026-12-21): das Ziel aus src/data/qr-codes.ts zeigen, damit der Knopf direkt dorthin führt
	// (und nicht als Scan gezählt wird); bleibt das Ziel auf unserer Seite, gibt es wie bisher keinen Knopf
	const q = qr.match(/^https?:\/\/(?:www\.)?d-wie-demokratie\.de\/q\/([^/?#]+)\/?$/);
	if (q && qrCodes[q[1]]) qr = qrCodes[q[1]].startsWith('/') ? 'https://d-wie-demokratie.de' + qrCodes[q[1]] : qrCodes[q[1]];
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
	// Seit 2026-12-20 (später am Tag) gibt es keine Sets mehr: Aufkleber werden einzeln über „Gratis bestellen“ (/aufkleber-bestellen/, bis 2026-12-21 /will-haben/) bestellt.
	// Die Listen bleiben leer, damit der Mechanismus (Chips, Blättern im Set) bei Bedarf zurückkommen kann.
	{ id: 'set-1', name: 'Set 1', nrn: [] as string[] },
	{ id: 'set-2', name: 'Set 2', nrn: [] as string[] },
	// Set 3: die nächsten Motive nach Set 2, füllt sich mit neuen Motiven bis 12 (seit 2026-12-19).
	// Seit dem Offline-Nehmen von Motiv 6 (19.12.2026) leer: Chip ausgeblendet, FAQ nennt zwei Sets; beim nächsten neuen Motiv wieder füllen und FAQ anpassen.
	{ id: 'set-3', name: 'Set 3', nrn: [] as string[] },
];
export const themenVon = (m: unknown): string[] => (m as { themen?: string[] }).themen ?? [];
// Angebot je Motiv (seit 2026-12-21): kostenlose Aufkleber über „Will haben“ oder nur Download und Shop (Feld nurShop: true).
// Seit 2026-12-31 (Klaus) hat KEIN Motiv mehr nurShop: alle sind bestellbar, auch die noch nicht gedruckten. Die Website
// macht keinen Unterschied; welche Motive vorrätig sind, steht in der Lead-Formel im Intranet ($vorraetig). Was nicht
// vorrätig ist, packt SWW nicht ein, sondern es folgt später (Druck ab etwa 100 bestellten Aufklebern, Frist 30.06.2027).
// Filter, Hinweise und Helfer bleiben im Code und kommen von selbst zurück, sobald ein Motiv wieder nurShop: true hat.
// Die beiden Filterknöpfe auf /motive/ (?thema=kostenlos / ?thema=nur-shop) und das Blättern darin nutzen den Themen-Mechanismus.
export const angebote = [
	{ id: 'kostenlos', name: 'Gratis-Aufkleber' },
	{ id: 'nur-shop', name: 'Nur Shop und Download' },
];
export const nurShop = (m: unknown) => Boolean((m as { nurShop?: boolean }).nurShop);
export const angebotVon = (m: unknown) => (nurShop(m) ? 'nur-shop' : 'kostenlos');
// Kennungen der Motive, für die es kostenlose Aufkleber gibt (für „Will haben“)
export const bestellbar = () => motive.filter((m) => !m.bald && !nurShop(m)).map((m) => m.kennung);

// Motive, die nicht rund oder oval sind, bekommen in Vorschauen keinen Schatten (2 drei Entchen, 13 DEMO, 14 Tiger);
// neue runde Motive bekommen ihn automatisch (Startseite, Galerie)
export const ohneSchatten = [2, 13, 14];
