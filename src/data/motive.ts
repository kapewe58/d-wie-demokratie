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
		stichwoerter: ['Logo', 'Oval', 'Deutschlandfahne', 'Deutschlandflagge', 'Länderkennzeichen', 'Auto', 'QR-Code'],
		// wohin der QR-Code im Motiv führt (aus dem PNG ausgelesen); die Seiten zeigen ein QR-Zeichen, das diesen Link öffnet
		qr: 'https://d-wie-demokratie.de',
		// Über dieses Motiv (vorerst nur lokal sichtbar, siehe src/data/gestalter.ts):
		// gestalter = id aus gestalter.ts, entstehung = wie es entstanden ist (Ich-Form); Persönliches schreibt der Gestalter als Kommentar
		gestalter: 'klaus-p-wolf',
		entstehung: 'Ich habe das Motiv als Vektorgrafik in Affinity gezeichnet, damit es in jeder Größe gestochen scharf bleibt, vom kleinen Aufkleber bis zum Banner.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Ich bin mit dem D-Oval am Auto aufgewachsen. Für mich stand das D immer für Deutschland und Deutschland für Demokratie.',
				seit: '2026-11-25',
			},
		],
		alt: 'Ein großes D in Schwarz-Rot-Gold, darunter „wie Demokratie“ und die Adresse d-wie-demokratie.de, rechts ein QR-Code, in einem Oval wie beim Länderkennzeichen am Auto.',
		// shop: „Zum Shop“ bei diesem Motiv (Design im Spreadshop, Nummer = mainDesignId); eine Fassung kann ein eigenes shop haben
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360830677',
		// weitere Fassungen: Dateien wie oben, nur mit Endung, z. B. d-wie-demokratie-motiv-1-qr-weiss.png / .pdf
		varianten: [
			// mittlerer Ton, damit man das weiße Oval sieht (wie ein Aufkleber auf einem Laptop)
			{ endung: '', name: 'Für alle Produkte', text: 'Motiv mit weißem Hintergrund.', stoff: '#71839b' },
			{
				endung: '-qr-weiss',
				name: 'Für helle Produkte',
				text: 'Motiv mit transparentem Hintergrund, nur hinter dem QR-Code weiß, damit er sich überall scannen lässt.',
			},
			{
				endung: '-farbig',
				name: 'Für mittlere Produkte',
				versteckt: true,
				text: 'Rand und Schrift weiß, QR-Code auf weißem Feld. Für farbige Textilien wie Blau, Grün oder Grau.',
			},
			{
				endung: '-dunkel',
				name: 'Für dunkle Produkte',
				shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360830721',
				text: 'Motiv mit transparentem Hintergrund. Rand und Schrift weiß, QR-Code auf weißem Feld und ein feiner weißer Rand um das D.',
			},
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
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360885813',
		alt: 'Schwarze Johannisbeeren, rote Erdbeeren mit Blüte und goldgelbe Aprikosen mit Blättern, gezeichnet im Stil eines alten Kupferstichs. Oben im Bogen „Gesunde Vielfalt“, unten d-wie-demokratie.de, in einem runden Abzeichen.',
	},
	{
		nr: 4,
		name: 'Demokratie braucht Schutz',
		themen: ['tiere', 'klassiker'],
		stichwoerter: ['Schildkröte', 'Schutz', 'wehrhafte Demokratie', 'Tiere', 'Natur', 'Kupferstich', 'Vintage'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Bild und Schrift habe ich nach meinen Vorgaben mit KI (ChatGPT) erstellt und für den Druck in Photoshop hochgerechnet.',
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360885974',
		alt: 'Eine Schildkröte, deren Panzer in Schwarz, Rot und Gold gestreift ist, blickt wachsam nach vorn, gezeichnet im Stil eines alten Kupferstichs. Oben im Bogen „Demokratie braucht Schutz“, unten d-wie-demokratie.de, in einem runden Abzeichen.',
	},
	{
		nr: 5,
		name: 'Demokratie braucht Stacheln',
		themen: ['tiere', 'klassiker'],
		stichwoerter: ['Igel', 'Stacheln', 'wehrhafte Demokratie', 'Tiere', 'Natur', 'Kupferstich', 'Vintage', 'niedlich'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Bild und Schrift habe ich nach meinen Vorgaben mit KI (ChatGPT) erstellt und für den Druck in Photoshop hochgerechnet.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Ein Igel greift niemanden an. Aber wer ihn packen will, sticht sich. So stelle ich mir eine wehrhafte Demokratie vor: friedlich, aber nicht wehrlos.',
				seit: '2026-11-26',
			},
		],
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360885979',
		alt: 'Ein Igel, dessen Stacheln von Schwarz über Rot zu Gold übergehen, blickt wachsam nach vorn, gezeichnet im Stil eines alten Kupferstichs. Oben im Bogen „Demokratie braucht Stacheln“, unten d-wie-demokratie.de, in einem runden Abzeichen.',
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
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360885892',
		alt: 'Drei Chilischoten in Schwarz, Rot und Gelb liegen schräg und gestaffelt nebeneinander, gezeichnet im Stil eines alten Kupferstichs. Oben im Bogen „Demokratie braucht Schärfe“, unten d-wie-demokratie.de, in einem runden Abzeichen.',
	},
	{
		nr: 7,
		name: 'Dackel lieben Demokratie',
		themen: ['tiere', 'kinder'],
		stichwoerter: ['Dackel', 'Hund', 'Hunde', 'Teckel', 'Dackelliebe', 'Hundeliebhaber', 'Tiere', 'niedlich', 'lustig', 'Kupferstich'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Bild und Schrift habe ich nach meinen Vorgaben mit KI (ChatGPT) erstellt und für den Druck in Photoshop hochgerechnet.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Ich liebe Dackel, sie sind mutige Individualisten. Die brauchen wir.',
				seit: '2026-11-25',
			},
		],
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360885982',
		alt: 'Ein fröhlicher Dackel mit heraushängender Zunge und Ringelschwanz, sein Fell in Schwarz, Rot und Gold gestreift, gezeichnet im Stil eines alten Kupferstichs. Oben im Bogen „Dackel lieben Demokratie“, unten d-wie-demokratie.de, in einem runden Abzeichen.',
	},
	{
		nr: 8,
		name: 'Farbe bekennen!',
		themen: ['tiere', 'humor'],
		stichwoerter: ['Dackel', 'Hund', 'Teckel', 'Farbeimer', 'Farbe bekennen', 'Hundeliebhaber', 'Tiere', 'lustig', 'Comic'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Bild und Schrift habe ich nach meinen Vorgaben mit KI (ChatGPT) erstellt und für den Druck in Photoshop hochgerechnet.',
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360886012',
		alt: 'Ein fröhlicher Dackel hat drei Farbeimer umgeworfen und sich selbst in Schwarz, Rot und Gold angemalt, um ihn herum laufen schwarze, rote und gelbe Farbpfützen aus. Oben im Bogen „Farbe bekennen!“, unten d-wie-demokratie.de, in einem runden Abzeichen.',
	},
	{
		nr: 9,
		name: 'Alles wird Hut',
		themen: ['humor'],
		stichwoerter: ['Hut', 'Hüte', 'Zylinder', 'Baskenmütze', 'Strohhut', 'Alles wird gut', 'Zuversicht', 'Wortspiel', 'lustig'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Bild und Schrift habe ich nach meinen Vorgaben mit KI (ChatGPT) erstellt und für den Druck in Photoshop hochgerechnet.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Zylinder, Baskenmütze, Sonnenhut: Demokratie bringt sehr verschiedene Köpfe unter einen Hut, ohne dass alle gleich aussehen müssen.',
				seit: '2026-11-26',
			},
		],
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360885891',
		alt: 'Drei Hüte in Schwarz, Rot und Gold: ein schwarzer Zylinder mit rotem Band, eine rote Baskenmütze und ein gelber Hut mit schwarzem Band. Darüber „Alles wird Hut“, darunter d-wie-demokratie.de, in einem runden Abzeichen.',
	},
	{
		nr: 10,
		name: 'Keine Angst, Hasen!',
		themen: ['tiere', 'kinder', 'humor'],
		stichwoerter: ['Hasen', 'Hase', 'Kaninchen', 'Keine Angst', 'Mut', 'Freundschaft', 'Tiere', 'niedlich', 'lustig'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Bild und Schrift habe ich nach meinen Vorgaben mit KI (ChatGPT) erstellt und für den Druck in Photoshop hochgerechnet.',
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360886023',
		alt: 'Drei Hasen in Schwarz, Rot und Gold sitzen eng beieinander, der schwarze zeigt den Daumen hoch, der rote zwinkert, der gelbe streckt die Zunge heraus. Darüber „Keine Angst, Hasen!“, darunter d-wie-demokratie.de, in einem runden Abzeichen.',
	},
	{
		nr: 11,
		name: 'Entchen gut, alles gut',
		themen: ['tiere', 'kinder', 'humor'],
		stichwoerter: ['Entchen', 'Enten', 'Küken', 'Entenküken', 'Ende gut, alles gut', 'Zuversicht', 'Wortspiel', 'Tiere', 'niedlich', 'Kupferstich'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Bild und Schrift habe ich nach meinen Vorgaben mit KI (ChatGPT) erstellt und für den Druck in Photoshop hochgerechnet.',
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360861765',
		alt: 'Drei flauschige Entenküken in Schwarz, Rot und Gold sitzen dicht nebeneinander und schnattern fröhlich, gezeichnet im Stil eines alten Kupferstichs. Darüber im Bogen „Entchen gut, alles gut“, darunter d-wie-demokratie.de, in einem Oval.',
	},
	{
		nr: 12,
		name: 'Hinschauen. Zuhören. Mund aufmachen.',
		themen: ['tiere'],
		stichwoerter: ['Zivilcourage', 'drei Affen', 'Affen', 'Schimpansen', 'Meinungsfreiheit', 'Mitreden', 'drei Weisheiten', 'Tiere', 'Kupferstich'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Bild und Schrift habe ich nach meinen Vorgaben mit KI (ChatGPT) erstellt und für den Druck in Photoshop hochgerechnet.',
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360886052',
		alt: 'Drei Schimpansen mit Halstüchern in Schwarz, Rot und Gold, gezeichnet im Stil eines alten Kupferstichs: Der linke formt mit den Händen ein Fernglas vor den Augen, der mittlere legt die Hände hinter die Ohren, der rechte ruft mit den Händen am Mund. Oben im Bogen „Hinschauen. Zuhören. Mund aufmachen.“, unten d-wie-demokratie.de, in einem runden Abzeichen.',
	},
	{
		nr: 13,
		name: 'DEMO',
		themen: ['klare-kante'],
		stichwoerter: ['Demo', 'Demonstration', 'Banner', 'Megafon', 'Mitmachen', 'Humor', 'lustig'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Die laufenden Buchstaben habe ich nach meinen Vorgaben mit KI (ChatGPT) erstellt und in Photoshop hochgerechnet. Schrift und weißen Hintergrund habe ich in Affinity gestaltet.',
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360870008',
		alt: 'Die Buchstaben K, R, A, T, I, E in Schwarz, Rot und Gold laufen auf Armen und Beinen in Turnschuhen nebeneinander her und tragen ein Banner mit der Aufschrift „DEMO“, zusammen „DEMOKRATIE“; ganz links ruft einer durch ein Megafon. Darunter d-wie-demokratie.de.',
		varianten: [
			{ endung: '-dunkel', name: 'Für alle Produkte', stoff: '#71839b', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360869973', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '', name: 'Für helle Produkte', text: 'Motiv mit transparentem Hintergrund.' },
		],
	},
	{
		nr: 14,
		name: 'Schnurren war gestern',
		themen: ['tiere', 'humor'],
		stichwoerter: ['Tiger', 'Raubkatze', 'wehrhafte Demokratie', 'Biss', 'Mut', 'Haltung', 'Tiere', 'Holzschnitt'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Tiger habe ich nach meinen Vorgaben mit KI (ChatGPT) erstellt und in Photoshop hochgerechnet. Die Schrift habe ich in Affinity gesetzt.',
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360892112',
		alt: 'Ein brüllender Tigerkopf von vorn im Holzschnitt-Stil, gelb mit schwarzen Streifen, die rote Zunge im weit geöffneten Maul. Darüber „SCHNURREN WAR GESTERN“, darunter d-wie-demokratie.de.',
		varianten: [
			{ endung: '', name: 'Für helle Produkte', text: 'Motiv mit transparentem Hintergrund. Schrift schwarz.' },
			{ endung: '-dunkel', name: 'Für dunkle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360886791', text: 'Motiv mit transparentem Hintergrund. Schrift weiß.' },
		],
	},
	{
		nr: 15,
		name: 'Freie Fahrt für freie Kinder',
		themen: ['kinder'],
		stichwoerter: ['Kinder', 'Fahrrad', 'Radfahren', 'Mädchen', 'Kinderrechte', 'Freiheit', 'Mut', 'Zukunft', 'Kindheit', 'Spielzeug', 'Zöpfe', 'Bewegung', 'Familie'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Das Mädchen auf dem Fahrrad habe ich nach meinen Vorgaben mit KI (ChatGPT) erstellt und in Photoshop hochgerechnet. Ring, Schrift und weißen Hintergrund habe ich in Affinity gestaltet.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Das ist mein Lieblingsmotiv. In den 70er Jahren wurden wegen der Ölkrise nicht nur Sonntagsfahrverbote verhängt, sondern es wurde auch über ein Tempolimit diskutiert. Der ADAC ließ daraufhin eine Million Protestaufkleber mit dem Slogan ‚Freie Bürger fordern freie Fahrt!‘ drucken und hatte damit Erfolg bis heute. Lasst uns den ADAC von damals zum Vorbild nehmen und den Aufkleber ebenso oft und mit dem gleichen Erfolg verbreiten.',
				seit: '2026-11-25',
			},
		],
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360940099',
		alt: 'Ein Mädchen im Stil einer glänzenden Spielfigur fährt entschlossen auf einem gelben Fahrrad nach rechts; es trägt einen roten Anzug mit Schwarz-Rot-Gold am Ärmel, die schwarzen Zöpfe mit gelben Haargummis wehen im Fahrtwind. Oben im Bogen „Freie Fahrt für freie Kinder“, unten d-wie-demokratie.de, in einem runden Abzeichen.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360940170', text: 'Motiv mit transparentem Hintergrund.' },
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
		stichwoerter: ['Hahn', 'Gockel', 'Vogel', 'Weckruf', 'Aufwachen', 'Krähen', 'Wachsam', 'Engagement', 'Freiheit', 'Mut', 'Haltung', 'Tiere', 'Bauernhof', 'Illustration'],
		gestalter: 'klaus-p-wolf',
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360940165',
		entstehung: 'Den Hahn habe ich nach meinen Vorgaben mit KI (ChatGPT) erstellt, in Photoshop hochgerechnet und den Pfahl mit der KI-Funktion von Photoshop verlängert. Ring und Schrift habe ich in Affinity gestaltet.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Ich bin 1958 in München geboren, 13 Jahre nach dem Ende des Zweiten Weltkriegs und der Nazi-Diktatur. Ich habe nur die Demokratie erlebt und hielt sie lange für selbstverständlich. Jetzt weiß ich, dass es nicht so ist. Höchste Zeit für alle Demokraten, aufzuwachen und irgendwie aktiv zu werden, um unsere gefährdete Demokratie zu retten.',
				seit: '2026-11-27',
			},
		],
		alt: 'Ein krähender Hahn mit Gefieder in Schwarz, Rot und Gold steht mit erhobenem Kopf auf einem Holzpfahl. Oben im Bogen „Aufwachen, Demokraten!“, rechts unten d-wie-demokratie.de, in einem runden Abzeichen.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360940098', text: 'Motiv mit transparentem Hintergrund.' },
		],
	},
	{
		// 2026-11-28, erstes Motiv mit dem Ring in Schwarz-Rot-Gold (seitdem auch 15 und 16)
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 17 – Vögel/).
		nr: 17,
		name: 'Amsel, Gimpel und Pirol',
		themen: ['tiere', 'natur'],
		// Video (10 s, vorwärts singen und zurück in die Motivpose) mit echten Vogelstimmen von xeno-canto; die Lizenz
		// CC BY-NC-SA verlangt die Nennung (steht unter den Video-Knöpfen) und dieselbe Lizenz für das Video
		video: '/video/motiv-17.mp4',
		tonQuellen: [
			{ art: 'Pirol', name: 'Walter Wallner', xc: '1139998' },
			{ art: 'Amsel', name: 'Manuel Grosselet', xc: '1005323' },
			{ art: 'Gimpel', name: 'Stanislas Wroza', xc: '1168160' },
		],
		stichwoerter: ['Amsel', 'Gimpel', 'Pirol', 'Vogel', 'Vögel', 'Singvögel', 'Vogelgesang', 'Gesang', 'Singen', 'Musizieren', 'Tiere', 'Natur', 'Frühling', 'Kupferstich', 'Vogelillustration', 'Zusammenhalt', 'Vielfalt', 'Gemeinschaft'],
		gestalter: 'klaus-p-wolf',
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360940172',
		entstehung: 'Die drei Vögel habe ich nach meinen Vorgaben mit KI (ChatGPT) erstellt und in Photoshop hochgerechnet und bereinigt. Ring und Schrift habe ich in Affinity gestaltet.',
		kommentare: [
			{
				name: 'Klaus P. Wolf',
				zusatz: 'Initiator von d-wie-demokratie.de, München',
				text: 'Als Tierfotograf hätte ich in der Natur dieses Motiv nie bekommen. Mit ChatGPT habe ich es geschafft. Mit diesem Prompt:',
				anhang: 'motiv-17-prompt',
				seit: '2026-11-28',
			},
		],
		alt: 'Eine schwarze Amsel, ein Gimpel mit roter Brust und ein goldgelber Pirol sitzen nebeneinander auf einem Zweig mit hellgrünen Blättern und singen, gezeichnet im Stil eines alten Kupferstichs. Oben im Bogen „Amsel, Gimpel und Pirol“, unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360940149', text: 'Motiv mit transparentem Hintergrund.' },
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
		// 2026-12-01, Reihe „… sind Demokraten“ aus vier Text-Motiven, immer in dieser Reihenfolge: 19 Demokraten, 20 Starke Frauen,
		// 21 Echte Männer, 22 Kluge Kinder. Gerade Zeilen in Schwarz, Rot und Gold (Gold mit schwarzer Kontur), Arial Fett, ohne KI;
		// Adresse unten nach rechts gedreht, damit die Schrift groß bleibt. Bis zum selben Tag war 19 „Echte Männer sind Demokraten“.
		// Seit 2026-12-01 abends ist 19 „Demokraten bleiben Demokraten“ (nur weiße Fassung, Gold ohne Kontur; Export 19-demokraten-v3.png);
		// Shop-Design folgt, die alten „sind Demokraten“-Designs 360976429/360976385 werden depubliziert.
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 19 – sind Demokraten/, Vorlagen vorlage-1-demokraten.af
		// bis vorlage-4-kinder.af in …/Motive/Text – Drei Zeilen/)
		nr: 19,
		name: 'Demokraten bleiben Demokraten',
		themen: ['wer-ist-demokrat'],
		stichwoerter: ['Demokraten', 'Demokrat', 'bleiben', 'Standhaft', 'Treue', 'Spruch', 'Schriftzug', 'Text', 'Haltung', 'Mut', 'Zivilcourage', 'Zusammenhalt'],
		gestalter: 'klaus-p-wolf',
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360989522',
		entstehung: 'Den Spruch habe ich mir ausgedacht und ohne KI in Affinity gesetzt, in den Farben unserer Flagge.',
		alt: '„Demokraten bleiben Demokraten“ in großer, gerader Schrift auf drei Zeilen: „Demokraten“ in Schwarz, „bleiben“ in Rot, „Demokraten“ in Gold. Unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		// Reihe „… sind Demokraten“ (siehe 19); seit 2026-12-01 abends Fassung v3 „… sind Demokratinnen“ (Arbeitsdatei-Exporte
		// 19-frauen-v3*.png); Shop-Designs 360981577/360981578; die alten „Demokraten“-Designs 360976432/360976345 sind depubliziert
		nr: 20,
		name: 'Starke Frauen sind Demokratinnen',
		themen: ['wer-ist-demokrat'],
		stichwoerter: ['Starke Frauen', 'Frauen', 'Frau', 'Demokratinnen', 'Demokratin', 'Demokraten', 'Spruch', 'Schriftzug', 'Text', 'Stärke', 'Gleichberechtigung', 'Haltung', 'Mut', 'Zivilcourage'],
		gestalter: 'klaus-p-wolf',
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360981577',
		entstehung: 'Den Spruch habe ich mir ausgedacht und ohne KI in Affinity gesetzt, in den Farben unserer Flagge.',
		alt: '„Starke Frauen sind Demokratinnen“ in großer, gerader Schrift: „Starke Frauen“ in Schwarz, „sind“ in Rot, „Demokra-tinnen“ in Gold mit schwarzem Rand. Unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360981578', text: 'Motiv mit transparentem Hintergrund.' },
		],
	},
	{
		// Reihe „… sind Demokraten“ (siehe 19)
		nr: 21,
		name: 'Echte Männer sind Demokraten',
		themen: ['wer-ist-demokrat'],
		stichwoerter: ['Echte Männer', 'Männer', 'Mann', 'Demokraten', 'Demokrat', 'Spruch', 'Schriftzug', 'Text', 'Männlichkeit', 'Stärke', 'Haltung', 'Mut', 'Zivilcourage'],
		gestalter: 'klaus-p-wolf',
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360976386',
		entstehung: 'Den Spruch habe ich mir ausgedacht und ohne KI in Affinity gesetzt, in den Farben unserer Flagge.',
		alt: '„Echte Männer sind Demokraten“ in großer, gerader Schrift: „Echte Männer“ in Schwarz, „sind“ in Rot, „Demo-kraten“ in Gold mit schwarzem Rand. Unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360976430', text: 'Motiv mit transparentem Hintergrund.' },
		],
	},
	{
		// Reihe „… sind Demokraten“ (siehe 19)
		nr: 22,
		name: 'Kluge Kinder sind Demokraten',
		themen: ['wer-ist-demokrat', 'kinder'],
		stichwoerter: ['Kluge Kinder', 'Kinder', 'Kind', 'Kinderrechte', 'Demokraten', 'Demokrat', 'Spruch', 'Schriftzug', 'Text', 'Schule', 'Bildung', 'Haltung', 'Mut', 'Zukunft'],
		gestalter: 'klaus-p-wolf',
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360976431',
		entstehung: 'Den Spruch habe ich mir ausgedacht und ohne KI in Affinity gesetzt, in den Farben unserer Flagge.',
		alt: '„Kluge Kinder sind Demokraten“ in großer, gerader Schrift: „Kluge Kinder“ in Schwarz, „sind“ in Rot, „Demo-kraten“ in Gold mit schwarzem Rand. Unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
		varianten: [
			{ endung: '', name: 'Für alle Produkte', stoff: '#71839b', text: 'Motiv mit weißem Hintergrund.' },
			{ endung: '-transparent', name: 'Für helle Produkte', shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360976346', text: 'Motiv mit transparentem Hintergrund.' },
		],
	},
	{
		// 2026-12-01; gebogene Überschrift oben (Vorlage – Ring Schwarz-Rot-Gold), Frage in Knewave hellblau, Fragezeichen von
		// ChatGPT (wehende Flagge, freigestellt als fragezeichen-sauber.png); bewusst nur mit weißer Scheibe, ohne Umrandungen
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 23 – Wähle nicht blau/)
		nr: 23,
		name: 'Wähle nicht blauäugig!',
		themen: ['klare-kante'],
		stichwoerter: ['Wählen', 'Wahl', 'Wahlen', 'blauäugig', 'Blau', 'Fragezeichen', 'Geschichte', 'Erinnern', 'Nie wieder', 'Spruch', 'Haltung', 'Mut'],
		gestalter: 'klaus-p-wolf',
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360989436',
		entstehung: 'Den Spruch habe ich mir ausgedacht und in Affinity gesetzt. Das Fragezeichen in den Farben unserer Flagge hat ChatGPT nach meinen Vorgaben gezeichnet.',
		alt: 'Oben im Bogen „Wähle nicht blauäugig!“, das Wort „blau“ in Hellblau. In der Mitte in hellblauer Pinselschrift „Was war beim letzten Mal“, darunter ein großes Fragezeichen, das wie eine wehende Flagge schwarz, rot und gold gestreift ist. Unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		// 2026-12-01; gleicher Aufbau wie 23 (gebogene Überschrift, Frage in Knewave hellblau, Fragezeichen fragezeichen-sauber.png),
		// nur weiße Fassung. Bewusst scharf: stellt „Remigration“ neben „Endlösung“ (Klaus' Entscheidung, Bedenken besprochen)
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 24 – Remigration/)
		nr: 24,
		name: 'Endlösung / Remigration – Was klingt moderner?',
		themen: ['klare-kante'],
		stichwoerter: ['Remigration', 'Endlösung', 'Sprache', 'Begriffe', 'Wörter', 'Geschichte', 'Erinnern', 'Nie wieder', 'Menschenwürde', 'Fragezeichen', 'Haltung'],
		gestalter: 'klaus-p-wolf',
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360989476',
		entstehung: 'Den Spruch habe ich mir ausgedacht und in Affinity gesetzt. Das Fragezeichen in den Farben unserer Flagge hat ChatGPT nach meinen Vorgaben gezeichnet.',
		alt: 'Oben im Bogen „Endlösung / Remigration“. In der Mitte in hellblauer Pinselschrift „Was klingt moderner“, darunter ein großes Fragezeichen, das wie eine wehende Flagge schwarz, rot und gold gestreift ist. Unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		// 2026-12-01 spätabends; gleicher Aufbau wie 23 und 24 (gebogene Überschrift, Frage in Knewave hellblau, Fragezeichen
		// fragezeichen-sauber.png), nur weiße Fassung (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 25 – Demokratisch gewählt/)
		nr: 25,
		name: 'Demokratisch gewählt / Undemokratische Ziele – kann das sein?',
		themen: ['klare-kante'],
		stichwoerter: ['Demokratisch gewählt', 'Undemokratische Ziele', 'Wahl', 'Wahlen', 'Wählen', 'Ziele', 'Verfassung', 'Wehrhafte Demokratie', 'Fragezeichen', 'Haltung'],
		gestalter: 'klaus-p-wolf',
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360989521',
		entstehung: 'Den Spruch habe ich mir ausgedacht und in Affinity gesetzt. Das Fragezeichen in den Farben unserer Flagge hat ChatGPT nach meinen Vorgaben gezeichnet.',
		alt: 'Oben im Bogen „Demokratisch gewählt / Undemokratische Ziele“. In der Mitte in hellblauer Pinselschrift „kann das sein“, darunter ein großes Fragezeichen, das wie eine wehende Flagge schwarz, rot und gold gestreift ist. Unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		// 2026-12-02; seit 7 Uhr Fassung v2: blaue Sprechblase mit QR-Code, darunter das Fragezeichen (v1 „Abreissen / Aufbauen – Was willst Du?“
		// liegt in Alte Fassungen); nur weiße Fassung (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 26 – Abreissen/)
		nr: 26,
		name: 'Ist das sinnvoll?',
		themen: ['fragen'],
		stichwoerter: ['Ist das sinnvoll', 'Sinnvoll', 'Nachdenken', 'Fragen', 'QR-Code', 'Sprechblase', 'Fragezeichen', 'Haltung'],
		// wohin der QR-Code im Motiv führt (aus dem PNG ausgelesen); die Seiten zeigen ein QR-Zeichen, das diesen Link öffnet
		qr: 'https://www.youtube.com/shorts/4_AQsIr7sAM',
		gestalter: 'klaus-p-wolf',
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360989437',
		entstehung: 'Den Spruch habe ich mir ausgedacht und in Affinity gesetzt. Das Fragezeichen in den Farben unserer Flagge hat ChatGPT nach meinen Vorgaben gezeichnet.',
		alt: 'Oben im Bogen „Ist das sinnvoll“. In der Mitte eine hellblaue Sprechblase mit einem QR-Code, darunter ein großes Fragezeichen, das wie eine wehende Flagge schwarz, rot und gold gestreift ist. Unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		// 2026-12-02; Aufbau wie 26 (Sprechblase mit QR-Code, Fragezeichen); nur weiße Fassung
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 27 – Abreissen II/)
		nr: 27,
		name: 'Macht hassen dumm?',
		themen: ['fragen'],
		stichwoerter: ['Hass', 'Hassen', 'Hetze', 'Dumm', 'Nachdenken', 'Fragen', 'QR-Code', 'Sprechblase', 'Fragezeichen', 'Haltung'],
		// wohin der QR-Code im Motiv führt (aus dem PNG ausgelesen); die Seiten zeigen ein QR-Zeichen, das diesen Link öffnet
		qr: 'https://www.youtube.com/shorts/4_AQsIr7sAM',
		gestalter: 'klaus-p-wolf',
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360989435',
		entstehung: 'Den Spruch habe ich mir ausgedacht und in Affinity gesetzt. Das Fragezeichen in den Farben unserer Flagge hat ChatGPT nach meinen Vorgaben gezeichnet.',
		alt: 'Oben im Bogen „Macht hassen dumm“. In der Mitte eine hellblaue Sprechblase mit einem QR-Code, darunter ein großes Fragezeichen, das wie eine wehende Flagge schwarz, rot und gold gestreift ist. Unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		// 2026-12-02; drei Zeilen in Knewave (Schwarz, Rot, Gold) und das schwarz-rot-goldene Fragezeichen; nur weiße Fassung
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 28 – Handeln Demokraten jetzt/)
		nr: 28,
		name: 'Handeln Demokraten jetzt?',
		themen: ['fragen'],
		stichwoerter: ['Handeln', 'Demokraten', 'Jetzt', 'Handeln jetzt', 'Mut', 'Zivilcourage', 'Engagement', 'Mitmachen', 'Fragezeichen', 'Haltung'],
		gestalter: 'klaus-p-wolf',
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360989524',
		entstehung: 'Den Spruch habe ich mir ausgedacht und in Affinity gesetzt. Das Fragezeichen in den Farben unserer Flagge hat ChatGPT nach meinen Vorgaben gezeichnet.',
		alt: '„Handeln Demokraten jetzt?“ in Pinselschrift auf drei Zeilen: „Handeln“ in Schwarz, „Demokraten“ in Rot, „jetzt“ in Gold, darunter ein großes Fragezeichen, das wie eine wehende Flagge schwarz, rot und gold gestreift ist. Unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		// 2026-12-02; Gegenstück zu 28, gleicher Aufbau; nur weiße Fassung
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 29 – Halten Demokraten zusammen/)
		nr: 29,
		name: 'Halten Demokraten zusammen?',
		themen: ['fragen'],
		stichwoerter: ['Zusammenhalten', 'Zusammenhalt', 'Demokraten', 'Gemeinschaft', 'Solidarität', 'Miteinander', 'Haltung', 'Mut', 'Fragezeichen'],
		gestalter: 'klaus-p-wolf',
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360989479',
		entstehung: 'Den Spruch habe ich mir ausgedacht und in Affinity gesetzt. Das Fragezeichen in den Farben unserer Flagge hat ChatGPT nach meinen Vorgaben gezeichnet.',
		alt: '„Halten Demokraten zusammen?“ in Pinselschrift auf drei Zeilen: „Halten“ in Schwarz, „Demokraten“ in Rot, „zusammen“ in Gold, darunter ein großes Fragezeichen, das wie eine wehende Flagge schwarz, rot und gold gestreift ist. Unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		// 2026-12-02; Reihe der Demokraten-Fragen (wie 28/29); nur weiße Fassung
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 30 – Haben Demokraten Humor/)
		nr: 30,
		name: 'Haben Demokraten Humor?',
		themen: ['fragen', 'humor'],
		stichwoerter: ['Humor', 'Lachen', 'Witz', 'Spaß', 'Demokraten', 'Gelassenheit', 'Fröhlich', 'Fragezeichen'],
		gestalter: 'klaus-p-wolf',
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360989440',
		entstehung: 'Den Spruch habe ich mir ausgedacht und in Affinity gesetzt. Das Fragezeichen in den Farben unserer Flagge hat ChatGPT nach meinen Vorgaben gezeichnet.',
		alt: '„Haben Demokraten Humor?“ in Pinselschrift auf drei Zeilen: „Haben“ in Schwarz, „Demokraten“ in Rot, „Humor“ in Gold, darunter ein großes Fragezeichen, das wie eine wehende Flagge schwarz, rot und gold gestreift ist. Unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		// 2026-12-02; Reihe der Demokraten-Fragen (wie 28/29); nur weiße Fassung
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 31 – Können Demokraten kämpfen/)
		nr: 31,
		name: 'Können Demokraten kämpfen?',
		themen: ['fragen'],
		stichwoerter: ['Kämpfen', 'Einsatz', 'Engagement', 'Mut', 'Standhaft', 'Demokraten', 'Zivilcourage', 'Fragezeichen'],
		gestalter: 'klaus-p-wolf',
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360989526',
		entstehung: 'Den Spruch habe ich mir ausgedacht und in Affinity gesetzt. Das Fragezeichen in den Farben unserer Flagge hat ChatGPT nach meinen Vorgaben gezeichnet.',
		alt: '„Können Demokraten kämpfen?“ in Pinselschrift auf drei Zeilen: „Können“ in Schwarz, „Demokraten“ in Rot, „kämpfen“ in Gold, darunter ein großes Fragezeichen, das wie eine wehende Flagge schwarz, rot und gold gestreift ist. Unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		// 2026-12-02; Reihe der Demokraten-Fragen (wie 28/29); nur weiße Fassung
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 32 – Können Demokraten lieben/)
		nr: 32,
		name: 'Können Demokraten lieben?',
		themen: ['fragen'],
		stichwoerter: ['Lieben', 'Liebe', 'Herz', 'Zuneigung', 'Miteinander', 'Demokraten', 'Fragezeichen'],
		gestalter: 'klaus-p-wolf',
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360989525',
		entstehung: 'Den Spruch habe ich mir ausgedacht und in Affinity gesetzt. Das Fragezeichen in den Farben unserer Flagge hat ChatGPT nach meinen Vorgaben gezeichnet.',
		alt: '„Können Demokraten lieben?“ in Pinselschrift auf drei Zeilen: „Können“ in Schwarz, „Demokraten“ in Rot, „lieben“ in Gold, darunter ein großes Fragezeichen, das wie eine wehende Flagge schwarz, rot und gold gestreift ist. Unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		// 2026-12-02; Reihe der Demokraten-Fragen (wie 28/29); nur weiße Fassung
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 33 – Brauchen Demokraten Dich/)
		nr: 33,
		name: 'Brauchen Demokraten Dich?',
		themen: ['fragen'],
		stichwoerter: ['Brauchen', 'Dich', 'Mitmachen', 'Engagement', 'Ehrenamt', 'Gemeinschaft', 'Demokraten', 'Fragezeichen'],
		gestalter: 'klaus-p-wolf',
		shop: 'https://d-wie-demokratie.myspreadshop.de/all?mainDesignId=360989527',
		entstehung: 'Den Spruch habe ich mir ausgedacht und in Affinity gesetzt. Das Fragezeichen in den Farben unserer Flagge hat ChatGPT nach meinen Vorgaben gezeichnet.',
		alt: '„Brauchen Demokraten Dich?“ in Pinselschrift auf drei Zeilen: „Brauchen“ in Schwarz, „Demokraten“ in Rot, „Dich“ in Gold, darunter ein großes Fragezeichen, das wie eine wehende Flagge schwarz, rot und gold gestreift ist. Unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		// 2026-12-02; Reihe der Demokraten-Fragen (wie 28–33); nur weiße Fassung
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 34 – Denken Demokraten nach/)
		nr: 34,
		name: 'Denken Demokraten nach?',
		themen: ['fragen'],
		stichwoerter: ['Nachdenken', 'Denken', 'Überlegen', 'Verstand', 'Vernunft', 'Demokraten', 'Fragezeichen'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Spruch habe ich mir ausgedacht und in Affinity gesetzt. Das Fragezeichen in den Farben unserer Flagge hat ChatGPT nach meinen Vorgaben gezeichnet.',
		alt: '„Denken Demokraten nach?“ in Pinselschrift auf drei Zeilen: „Denken“ in Schwarz, „Demokraten“ in Rot, „nach“ in Gold, darunter ein großes Fragezeichen, das wie eine wehende Flagge schwarz, rot und gold gestreift ist. Unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		// 2026-12-02; Reihe der Demokraten-Fragen (wie 28–33); nur weiße Fassung
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 35 – Denken Demokraten voraus/)
		nr: 35,
		name: 'Denken Demokraten voraus?',
		themen: ['fragen'],
		stichwoerter: ['Vorausdenken', 'Zukunft', 'Weitsicht', 'Planen', 'Verantwortung', 'Demokraten', 'Fragezeichen'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Spruch habe ich mir ausgedacht und in Affinity gesetzt. Das Fragezeichen in den Farben unserer Flagge hat ChatGPT nach meinen Vorgaben gezeichnet.',
		alt: '„Denken Demokraten voraus?“ in Pinselschrift auf drei Zeilen: „Denken“ in Schwarz, „Demokraten“ in Rot, „voraus“ in Gold, darunter ein großes Fragezeichen, das wie eine wehende Flagge schwarz, rot und gold gestreift ist. Unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		// 2026-12-02; Reihe der Demokraten-Fragen (wie 28–33); nur weiße Fassung
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 36 – Wissen Demokraten was war/)
		nr: 36,
		name: 'Wissen Demokraten, was war?',
		themen: ['fragen'],
		stichwoerter: ['Geschichte', 'Erinnern', 'Wissen', 'Vergangenheit', 'Nie wieder', 'Demokraten', 'Fragezeichen'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Spruch habe ich mir ausgedacht und in Affinity gesetzt. Das Fragezeichen in den Farben unserer Flagge hat ChatGPT nach meinen Vorgaben gezeichnet.',
		alt: '„Wissen Demokraten, was war?“ in Pinselschrift auf drei Zeilen: „Wissen“ in Schwarz, „Demokraten“ in Rot, „was war“ in Gold, darunter ein großes Fragezeichen, das wie eine wehende Flagge schwarz, rot und gold gestreift ist. Unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		// 2026-12-02; Reihe der Demokraten-Fragen (wie 28–33); nur weiße Fassung
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 37 – Können Demokraten überzeugen/)
		nr: 37,
		name: 'Können Demokraten überzeugen?',
		themen: ['fragen'],
		stichwoerter: ['Überzeugen', 'Argumente', 'Reden', 'Diskutieren', 'Gespräch', 'Demokraten', 'Fragezeichen'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Spruch habe ich mir ausgedacht und in Affinity gesetzt. Das Fragezeichen in den Farben unserer Flagge hat ChatGPT nach meinen Vorgaben gezeichnet.',
		alt: '„Können Demokraten überzeugen?“ in Pinselschrift auf drei Zeilen: „Können“ in Schwarz, „Demokraten“ in Rot, „überzeugen“ in Gold, darunter ein großes Fragezeichen, das wie eine wehende Flagge schwarz, rot und gold gestreift ist. Unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		// 2026-12-02; Reihe der Demokraten-Fragen (wie 28–33); nur weiße Fassung
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 38 – Wollen Demokraten frei leben/)
		nr: 38,
		name: 'Wollen Demokraten frei leben?',
		themen: ['fragen'],
		stichwoerter: ['Freiheit', 'Frei leben', 'Grundrechte', 'Selbstbestimmung', 'Demokraten', 'Fragezeichen'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Spruch habe ich mir ausgedacht und in Affinity gesetzt. Das Fragezeichen in den Farben unserer Flagge hat ChatGPT nach meinen Vorgaben gezeichnet.',
		alt: '„Wollen Demokraten frei leben?“ in Pinselschrift auf drei Zeilen: „Wollen“ in Schwarz, „Demokraten“ in Rot, „frei leben“ in Gold, darunter ein großes Fragezeichen, das wie eine wehende Flagge schwarz, rot und gold gestreift ist. Unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		// 2026-12-02; Reihe der Demokraten-Fragen (wie 28–33); nur weiße Fassung
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 39 – Lieben Demokraten die Natur/)
		nr: 39,
		name: 'Lieben Demokraten die Natur?',
		themen: ['fragen', 'natur'],
		stichwoerter: ['Natur', 'Lieben', 'Umwelt', 'Heimat', 'Landschaft', 'Demokraten', 'Fragezeichen'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Spruch habe ich mir ausgedacht und in Affinity gesetzt. Das Fragezeichen in den Farben unserer Flagge hat ChatGPT nach meinen Vorgaben gezeichnet.',
		alt: '„Lieben Demokraten die Natur?“ in Pinselschrift auf drei Zeilen: „Lieben“ in Schwarz, „Demokraten“ in Rot, „die Natur“ in Gold, darunter ein großes Fragezeichen, das wie eine wehende Flagge schwarz, rot und gold gestreift ist. Unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		// 2026-12-02; Reihe der Demokraten-Fragen (wie 28–33); nur weiße Fassung
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 40 – Schützen Demokraten die Natur/)
		nr: 40,
		name: 'Schützen Demokraten die Natur?',
		themen: ['fragen', 'natur'],
		stichwoerter: ['Naturschutz', 'Umweltschutz', 'Natur', 'Klima', 'Nachhaltigkeit', 'Demokraten', 'Fragezeichen'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Spruch habe ich mir ausgedacht und in Affinity gesetzt. Das Fragezeichen in den Farben unserer Flagge hat ChatGPT nach meinen Vorgaben gezeichnet.',
		alt: '„Schützen Demokraten die Natur?“ in Pinselschrift auf drei Zeilen: „Schützen“ in Schwarz, „Demokraten“ in Rot, „die Natur“ in Gold, darunter ein großes Fragezeichen, das wie eine wehende Flagge schwarz, rot und gold gestreift ist. Unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		// 2026-12-02; Aufbau wie 25 (Spruch im Bogen, Frage in hellblauer Pinselschrift); nur weiße Fassung; seit 20:30 Fassung v2
		// „Klimawahn / Klimaerwärmung“ statt „… / Klimakrise“, Adresse gerade (v1 in Alte Fassungen)
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 41 – Klimawahn I/)
		nr: 41,
		name: 'Klimawahn / Klimaerwärmung – Was spürst Du?',
		themen: ['klare-kante', 'natur'],
		stichwoerter: ['Klimawahn', 'Klimaerwärmung', 'Klimakrise', 'Klimawandel', 'Klima', 'Hitze', 'Spüren', 'Umwelt', 'Fragezeichen', 'Haltung'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Spruch habe ich mir ausgedacht und in Affinity gesetzt. Das Fragezeichen in den Farben unserer Flagge hat ChatGPT nach meinen Vorgaben gezeichnet.',
		alt: 'Oben im Bogen „Klimawahn / Klimaerwärmung“. In der Mitte in hellblauer Pinselschrift „Was spürst Du“, darunter ein großes Fragezeichen, das wie eine wehende Flagge schwarz, rot und gold gestreift ist. Unten gerade d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},

	{
		// 2026-12-02 abends; der Wahlspruch „Endlich frei sein“ in hellblauer Pinselschrift, darunter die Frage; nur weiße Fassung
		// (seit 20:36 Fassung V2 ohne Sprechblase; V1 mit Sprechblase in Alte Fassungen)
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 43 – Endlich frei sein/)
		nr: 43,
		name: '„Endlich frei sein“ – Zu Straftaten?',
		themen: ['klare-kante', 'fragen'],
		stichwoerter: ['Endlich frei sein', 'Freiheit', 'Frei sein', 'Straftaten', 'Recht', 'Gesetz', 'Rechtsstaat', 'Fragezeichen', 'Haltung'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Spruch habe ich mir ausgedacht und in Affinity gesetzt. Das Fragezeichen in den Farben unserer Flagge hat ChatGPT nach meinen Vorgaben gezeichnet.',
		alt: 'Oben „Endlich frei sein“ in Anführungszeichen, in hellblauer Pinselschrift auf zwei Zeilen. Darunter in großer schwarzer Schrift „Zu Straftaten“, darunter ein großes Fragezeichen, das wie eine wehende Flagge schwarz, rot und gold gestreift ist. Unten gerade d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		// 2026-12-02 abends; Aufbau wie 43: Spruch in hellblauer Pinselschrift, darunter die Frage; nur weiße Fassung
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 44 – Endlich wieder sagen/)
		nr: 44,
		name: '„Endlich wieder sagen dürfen, was man will“ – Ungestrafte Beleidigungen?',
		themen: ['klare-kante', 'fragen'],
		stichwoerter: ['Meinungsfreiheit', 'Sagen dürfen', 'Beleidigung', 'Beleidigungen', 'Hetze', 'Respekt', 'Rechtsstaat', 'Fragezeichen', 'Haltung'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Den Spruch habe ich mir ausgedacht und in Affinity gesetzt. Das Fragezeichen in den Farben unserer Flagge hat ChatGPT nach meinen Vorgaben gezeichnet.',
		alt: 'Oben „Endlich wieder sagen dürfen, was man will“ in Anführungszeichen, in hellblauer Pinselschrift auf drei Zeilen. Darunter in schwarzer Schrift „Ungestrafte Beleidigungen“, darunter ein großes Fragezeichen, das wie eine wehende Flagge schwarz, rot und gold gestreift ist. Unten gerade d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
	},
	{
		// 2026-12-03; Hexe (KI-Bild, in Photoshop auf 3000 px gebracht, freigestellt, Fingernagel blau) im runden Abzeichen,
		// in Affinity mit der weißen Scheibe als Maske auf den Kreis beschnitten. Zwei Fassungen wie Motiv 16. Die PNGs sind
		// um höchstens 1/255 je Farbwert gerundet, damit sie unter Spreadshirts 10-MB-Grenze bleiben (sonst 12 MB)
		// (Arbeitsdateien: iCloud Drive/Affinity/D wie Demokratie/Motive/Motiv 45 – Von Märchen lernen I/)
		nr: 45,
		name: 'Von Märchen lernen I',
		themen: ['klare-kante', 'humor'],
		stichwoerter: ['Märchen', 'Hexe', 'Von Märchen lernen', 'Verführung', 'Lügen', 'Vorsicht', 'Warnung', 'Blau', 'Fingernagel', 'Haltung', 'Illustration'],
		gestalter: 'klaus-p-wolf',
		entstehung: 'Die Hexe ist nach meinen Vorgaben mit KI entstanden; in Photoshop habe ich sie hochgerechnet und freigestellt. Ring und Schrift habe ich in Affinity gestaltet.',
		alt: 'Eine alte Hexe mit rotem, zerfranstem Umhang, langen grauen Haaren, Warzen und schiefen Zähnen grinst verschlagen und lockt mit dem Zeigefinger, an dem ein langer hellblauer Fingernagel steckt. Oben im Bogen „Von Märchen lernen“, rechts unten d-wie-demokratie.de, in einem runden Abzeichen mit Rand in Schwarz, Rot und Gold.',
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
		const { bald, id, nr } = motiv as { bald?: boolean; id?: string; nr?: number };
		return {
			...motiv,
			nr: nr ?? 0,
			// Sprungmarke: fertige Motive #motiv-<nr>, Entwürfe #<id>
			anker: bald ? id! : `motiv-${nr}`,
			bald: bald ?? false,
			fassungen: bald
				? [{ endung: '', bild: vorschauen[`../assets/motive/bald/${id}.png`]?.default } as Variante & { bild?: ImageMetadata }]
				: ((motiv as { varianten?: Variante[] }).varianten ?? [{ endung: '' }])
						.map((v: Variante) => ({ ...v, bild: pngs[`../assets/motive/d-wie-demokratie-motiv-${motiv.nr}${v.endung}.png`]?.default }))
						.filter((v) => v.bild && !v.versteckt),
		};
	})
	.filter((motiv) => motiv.fassungen.length > 0 && motiv.fassungen[0].bild);

// ?v= mit einem Fingerabdruck der Datei: ändert sich das PDF, ist es eine neue Adresse und kein Browser zeigt die alte
// Fassung aus seinem Zwischenspeicher (der Server erlaubt dort einen Tag)
export const pdfLink = (nr: number, endung = '') => {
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
export const themenVon = (m: unknown): string[] => (m as { themen?: string[] }).themen ?? [];

// Motive, die nicht rund oder oval sind, bekommen in Vorschauen keinen Schatten (2 drei Entchen, 13 DEMO, 14 Tiger);
// neue runde Motive bekommen ihn automatisch (Startseite, Galerie)
export const ohneSchatten = [2, 13, 14];
