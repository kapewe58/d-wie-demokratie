/** @OnlyCurrentDoc  (Skript darf nur diese eine Tabelle bearbeiten, nicht alle Tabellen im Konto) */

/**
 * Aufkleber-Bestellungen: Spiegel des Intranets in einer Google-Tabelle (seit 2026-12-20)
 *
 * Das Intranet (EspoCRM, Leads mit cArt = Bestellung) bleibt die einzige Stelle, an der Bestellungen
 * bearbeitet werden. Dieses Apps Script holt sie stündlich und schreibt die Blätter „Offen“,
 * „Verschickt“ und „Pro Motiv“ jedes Mal komplett neu. Änderungen in der Tabelle gehen beim
 * nächsten Abgleich verloren: Status immer im Intranet ändern (Link in jeder Zeile).
 * Was im Intranet gelöscht wird (3 Monate nach Versand), verschwindet auch hier. Sind Bestellungen zum Löschen
 * fällig, stehen sie in „Verschickt“ rot da und es kommt täglich eine Erinnerungsmail an info@.
 *
 * Seit 2026-12-31: Status „wartet“ (nichts vorrätig, wartet auf Druck) zählt als offen. Teilweise verschickte
 * Bestellungen (Status „verschickt“, aber cFolgtSpaeter noch gefüllt) bleiben in „Offen“ und werden nicht zum
 * Löschen markiert. „Pro Motiv“ hat die Zeile „Wartet auf Druck“ (aus cFolgtSpaeter); gedruckt wird ein Motiv,
 * sobald „Gesamt“ etwa 100 erreicht.
 *
 * Einrichtung (einmalig):
 * 1. In der Tabelle: Erweiterungen → Apps Script, diesen Code einfügen, speichern.
 * 2. Projekteinstellungen (Zahnrad) → Skripteigenschaften → Eigenschaft „ESPO_KEY“ mit dem
 *    API-Schlüssel des Intranet-Benutzers „Bestellungen-Tabelle“ (darf Leads nur lesen).
 *    Der Schlüssel steht nur dort, nie im Code oder in einer Zelle.
 * 3. Funktion „einrichten“ einmal ausführen (Berechtigungen erlauben): legt den stündlichen
 *    Abgleich an und gleicht sofort ab. Danach gibt es in der Tabelle das Menü „Bestellungen“.
 */

const INTRANET = 'https://intranet.d-wie-demokratie.de';
const FELDER = [
  'cBestellnummer',
  'id', 'createdAt', 'cBestellstatus', 'cPruefhinweis', 'cAnzahl', 'cBestellung', 'cVerschicktAm',
  'accountName', 'firstName', 'lastName', 'addressStreet', 'addressPostalCode', 'addressCity',
  'phoneNumber', 'emailAddress', 'description', 'cFolgtSpaeter',
];
const OFFEN = ['neu', 'bestätigt', 'genehmigt', 'wartet'];
// verschickt, aber ein Rest folgt noch (seit 2026-12-31)
const teilweise = (b) => b.cBestellstatus === 'verschickt' && Boolean(String(b.cFolgtSpaeter || '').trim());

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Bestellungen')
    .addItem('Jetzt abgleichen', 'abgleichen')
    .addToUi();
}

function einrichten() {
  ScriptApp.getProjectTriggers()
    .filter((t) => t.getHandlerFunction() === 'abgleichen')
    .forEach((t) => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('abgleichen').timeBased().everyHours(1).create();
  abgleichen();
}

function abgleichen() {
  const bestellungen = holen();
  const offen = bestellungen
    .filter((b) => OFFEN.includes(b.cBestellstatus) || teilweise(b))
    .sort((a, b) => (a.createdAt < b.createdAt ? -1 : 1)); // älteste zuerst
  const verschickt = bestellungen
    .filter((b) => b.cBestellstatus === 'verschickt' && !teilweise(b))
    .sort((a, b) => ((a.cVerschicktAm || a.createdAt) > (b.cVerschicktAm || b.createdAt) ? -1 : 1)); // neueste zuerst

  const stand = 'Stand: ' + Utilities.formatDate(new Date(), 'Europe/Berlin', 'dd.MM.yyyy HH:mm') + ' Uhr';
  schreibeListe('Offen', offen, false, stand);
  schreibeListe('Verschickt', verschickt, true, stand);
  schreibeProMotiv(offen, verschickt, stand);
  erinnern(verschickt);
}

// alle Bestellungen aus dem Intranet, seitenweise (höchstens 200 je Abruf)
function holen() {
  const schluessel = PropertiesService.getScriptProperties().getProperty('ESPO_KEY');
  if (!schluessel) throw new Error('Skripteigenschaft ESPO_KEY fehlt (API-Schlüssel des Intranet-Benutzers).');
  const alle = [];
  for (let offset = 0; ; offset += 200) {
    const parameter = {
      'where[0][type]': 'equals',
      'where[0][attribute]': 'cArt',
      'where[0][value]': 'Bestellung',
      select: FELDER.join(','),
      orderBy: 'createdAt',
      order: 'asc',
      maxSize: 200,
      offset: offset,
    };
    const query = Object.keys(parameter)
      .map((k) => encodeURIComponent(k) + '=' + encodeURIComponent(parameter[k]))
      .join('&');
    const antwort = UrlFetchApp.fetch(INTRANET + '/api/v1/Lead?' + query, {
      headers: { 'X-Api-Key': schluessel },
      muteHttpExceptions: true,
    });
    if (antwort.getResponseCode() !== 200) {
      throw new Error('Intranet antwortet mit ' + antwort.getResponseCode());
    }
    const daten = JSON.parse(antwort.getContentText());
    alle.push(...daten.list);
    if (daten.list.length < 200) break;
  }
  return alle;
}

function schreibeListe(name, liste, mitVersand, stand) {
  const kopf = ['Nr.', 'Eingang'];
  if (mitVersand) kopf.push('Verschickt am', 'Löschen ab');
  kopf.push('Status', 'Anzahl', 'Prüfhinweis', 'Organisation', 'Vorname', 'Nachname', 'Straße', 'PLZ', 'Ort',
    'Telefon', 'E-Mail', 'Hinweis', 'Bestellung', 'Folgt später', 'Intranet');
  const zeilen = liste.map((b) => {
    const z = [b.cBestellnummer || '', datum(b.createdAt)];
    if (mitVersand) z.push(b.cVerschicktAm ? datum(b.cVerschicktAm) : '', b.cVerschicktAm ? loeschenAb(b.cVerschicktAm) : '');
    z.push(
      b.cBestellstatus || '',
      b.cAnzahl || anzahlAusText(b.cBestellung),
      text(b.cPruefhinweis),
      text(b.accountName),
      text(b.firstName),
      text(b.lastName),
      text(b.addressStreet),
      text(b.addressPostalCode),
      text(b.addressCity),
      text(b.phoneNumber),
      text(b.emailAddress),
      text(b.description),
      text(motivZeilen(b.cBestellung)),
      text(motivZeilen(b.cFolgtSpaeter)),
      '=HYPERLINK("' + INTRANET + '/#Lead/view/' + b.id + '";"öffnen")'
    );
    return z;
  });
  const blatt = blattLeeren(name);
  blatt.getRange(1, 1).setValue(name + ': ' + liste.length + ' Bestellungen · ' + stand).setFontWeight('bold');
  blatt.getRange(2, 1, 1, kopf.length).setValues([kopf]).setFontWeight('bold').setBackground('#fff4c2');
  if (zeilen.length) {
    blatt.getRange(3, 1, zeilen.length, kopf.length).setValues(zeilen).setVerticalAlignment('top');
    blatt.getRange(3, 1, zeilen.length, 1).setNumberFormat('0'); // Bestellnummer als Zahl, nicht als Datum
    blatt.getRange(3, 2, zeilen.length, mitVersand ? 2 : 1).setNumberFormat('dd.MM.yyyy HH:mm');
    if (mitVersand) {
      blatt.getRange(3, 4, zeilen.length, 1).setNumberFormat('dd.MM.yyyy');
      // fällige Löschungen rot markieren
      liste.forEach((b, i) => {
        if (b.cVerschicktAm && loeschenAb(b.cVerschicktAm) <= new Date()) {
          blatt.getRange(3 + i, 1, 1, kopf.length).setBackground('#f8d0d0');
        }
      });
    }
  }
  blatt.setFrozenRows(2);
  blatt.autoResizeColumns(1, kopf.length);
  const spalteBestellung = kopf.indexOf('Bestellung') + 1;
  blatt.setColumnWidth(spalteBestellung, 320);
  // lange Texte nicht beliebig breit, sondern umbrechen (seit 2026-12-22, Klaus: „Textumbruch → Umbrechen“)
  blatt.setColumnWidth(kopf.indexOf('Hinweis') + 1, 260);
  blatt.setColumnWidth(kopf.indexOf('Prüfhinweis') + 1, 200);
  blatt.getRange(3, 1, Math.max(zeilen.length, 1), kopf.length).setWrap(true);
  // schmale Spalten mindestens so breit, dass die Überschrift (z. B. „Anzahl“) nicht zerbricht
  for (let i = 1; i <= kopf.length; i++) {
    if (blatt.getColumnWidth(i) < 80) blatt.setColumnWidth(i, 80);
  }
}

// Motive in Spalten (wie die Wirkungsmatrix): oben das Bildchen, darunter offen / verschickt / gesamt
function schreibeProMotiv(offen, verschickt, stand) {
  const motive = {};
  const neu = (nr) => (motive[nr] = motive[nr] || { nr: nr, name: '', bild: '', offen: 0, verschickt: 0, wartet: 0 });
  motiveVonWebsite().forEach((m) => { neu(m.nr).bild = m.bild; });
  const zaehlen = (liste, spalte) => liste.forEach((b) => {
    const teils = teilweise(b);
    motivListe(b.cBestellung).forEach((m) => {
      const eintrag = neu(m.nr);
      eintrag.name = m.name;
      eintrag[teils ? 'verschickt' : spalte] += m.anzahl;
    });
    // Rest, der auf den Druck wartet (seit 2026-12-31); bei teilweise verschickten zählt er als offen
    motivListe(b.cFolgtSpaeter).forEach((m) => {
      const eintrag = neu(m.nr);
      eintrag.wartet += m.anzahl;
      if (teils) { eintrag.verschickt -= m.anzahl; eintrag.offen += m.anzahl; }
    });
  });
  zaehlen(offen, 'offen');
  zaehlen(verschickt, 'verschickt');
  const liste = Object.values(motive).sort((a, b) => parseFloat(a.nr) - parseFloat(b.nr));

  const summe = (feld) => liste.reduce((s, m) => s + m[feld], 0);
  const zeilen = [
    [''].concat(liste.map((m) => (m.bild ? '=IMAGE("' + m.bild + '")' : '')), ['']),
    ['Motiv'].concat(liste.map((m) => m.nr), ['Insgesamt']),
    ['Offen'].concat(liste.map((m) => m.offen), [summe('offen')]),
    ['Verschickt'].concat(liste.map((m) => m.verschickt), [summe('verschickt')]),
    ['Gesamt'].concat(liste.map((m) => m.offen + m.verschickt), [summe('offen') + summe('verschickt')]),
    ['Wartet auf Druck'].concat(liste.map((m) => m.wartet), [summe('wartet')]),
  ];
  const breite = zeilen[0].length;

  const blatt = blattLeeren('Pro Motiv');
  // Titel aufgeteilt, weil die feste erste Spalte längeren Text abschneidet
  blatt.getRange(1, 1).setValue('Pro Motiv').setFontWeight('bold');
  blatt.getRange(1, 2).setValue(stand);
  blatt.getRange(2, 1, zeilen.length, breite).setValues(zeilen)
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  blatt.getRange(2, 1, zeilen.length, 1).setFontWeight('bold').setHorizontalAlignment('left');
  blatt.getRange(3, 1, 1, breite).setFontWeight('bold').setBackground('#fff4c2');
  // Gesamt-Zeile und Insgesamt-Spalte deutlich abheben
  blatt.getRange(3, breite, 5, 1).setFontWeight('bold').setBackground('#fff4c2');
  blatt.getRange(7, 1, 1, breite).setFontColor('#dd0000');
  blatt.getRange(6, 1, 1, breite).setFontWeight('bold').setFontSize(12).setBackground('#ffce00')
    .setBorder(true, null, true, null, null, null, '#000000', SpreadsheetApp.BorderStyle.SOLID_MEDIUM);
  blatt.setRowHeight(6, 28);
  // Motivname beim Darüberfahren über der Nummer
  blatt.getRange(3, 2, 1, liste.length).setNotes([liste.map((m) => m.name)]);
  blatt.setRowHeight(2, 80);
  blatt.setColumnWidth(1, 90);
  if (liste.length) blatt.setColumnWidths(2, liste.length, 80);
  blatt.setColumnWidth(breite, 90);
  blatt.setFrozenColumns(1);
}

// alle Motive, die gerade auf d-wie-demokratie.de/motive/ stehen, mit Bildchen (1 Stunde zwischengespeichert)
function motiveVonWebsite() {
  const cache = CacheService.getScriptCache();
  const gemerkt = cache.get('motive');
  if (gemerkt) return JSON.parse(gemerkt);
  try {
    const html = UrlFetchApp.fetch('https://d-wie-demokratie.de/motive/').getContentText();
    const motive = [];
    const muster = /<a href="\/motive\/(\w+)\/"[^>]*>\s*<img src="([^"]+)"/g;
    let m;
    while ((m = muster.exec(html))) motive.push({ nr: m[1], bild: 'https://d-wie-demokratie.de' + m[2] });
    // seit 2026-12-20 gibt es Vorschaubilder auf weißem Grund unter fester Adresse (/tabelle/motiv-<nr>.jpg);
    // solange es sie noch nicht gibt, bleibt das Bild von /motive/ (durchsichtige Ecken erscheinen dann schwarz)
    if (motive.length) {
      const weiss = (nr) => 'https://d-wie-demokratie.de/tabelle/motiv-' + nr + '.jpg';
      const probe = UrlFetchApp.fetch(weiss(motive[0].nr), { muteHttpExceptions: true });
      if (probe.getResponseCode() === 200) motive.forEach((x) => { x.bild = weiss(x.nr); });
    }
    cache.put('motive', JSON.stringify(motive), 60 * 60);
    return motive;
  } catch (e) {
    return []; // Website nicht erreichbar: dann nur die bestellten Motive, ohne Bild
  }
}

// Löschfrist: 3 Monate nach Versand (Datenschutzerklärung Abschnitt 4 #bestellungen)
function loeschenAb(verschicktAm) {
  const d = datum(verschicktAm);
  d.setMonth(d.getMonth() + 3);
  return d;
}

// Erinnerungsmail an info@, höchstens einmal am Tag (ab 8 Uhr), solange Bestellungen zum Löschen fällig sind
function erinnern(verschickt) {
  const jetzt = new Date();
  const faellig = verschickt.filter((b) => b.cVerschicktAm && loeschenAb(b.cVerschicktAm) <= jetzt);
  const eigenschaften = PropertiesService.getScriptProperties();
  const heute = Utilities.formatDate(jetzt, 'Europe/Berlin', 'yyyy-MM-dd');
  if (!faellig.length || eigenschaften.getProperty('erinnertAm') === heute) return;
  if (Number(Utilities.formatDate(jetzt, 'Europe/Berlin', 'H')) < 8) return;
  const zeilen = faellig.map((b) => '- ' + (b.cBestellnummer ? 'Nr. ' + b.cBestellnummer + ': ' : '') + [b.firstName, b.lastName].join(' ') + ', ' + (b.addressCity || '') +
    ', verschickt am ' + Utilities.formatDate(datum(b.cVerschicktAm), 'Europe/Berlin', 'dd.MM.yyyy') +
    ': ' + INTRANET + '/#Lead/view/' + b.id);
  MailApp.sendEmail({
    to: 'info@d-wie-demokratie.de',
    subject: 'Bitte löschen: ' + faellig.length + (faellig.length === 1 ? ' Aufkleber-Bestellung' : ' Aufkleber-Bestellungen') + ' (3 Monate nach Versand)',
    body: 'Diese Bestellungen wurden vor mehr als 3 Monaten verschickt und müssen laut Datenschutzerklärung gelöscht werden:\n\n' +
      zeilen.join('\n') + '\n\nIm Intranet öffnen, dann „…“ → Löschen. Die dazugehörige Aufgabe „Bestellung löschen“ kannst du auch löschen.\n' +
      'Diese Mail kommt jeden Tag, bis nichts mehr fällig ist.',
  });
  eigenschaften.setProperty('erinnertAm', heute);
}

// „3 × Motiv 17 „Name““ (seit 2026-12-20) oder alt „Motiv 17 „Name“: 3“ → { nr: '17', name: 'Name', anzahl: 3 }
function motivListe(bestellung) {
  return String(bestellung || '')
    .split('\n')
    .map((z) => {
      let m = z.match(/^(\d+) × Motiv (\S+) „(.*)“$/);
      if (m) return { nr: m[2], name: m[3], anzahl: parseInt(m[1], 10) };
      m = z.match(/^Motiv (\S+) „(.*)“: (\d+)$/);
      return m ? { nr: m[1], name: m[2], anzahl: parseInt(m[3], 10) } : null;
    })
    .filter(Boolean);
}

function motivZeilen(bestellung) {
  // Summenzeile weglassen: „6 Aufkleber insgesamt“ (seit 2026-12-20), vorher „Zusammen: 6 Aufkleber“
  return String(bestellung || '').split('\n').filter((z) => !z.startsWith('Zusammen') && !/ Aufkleber insgesamt$/.test(z)).join('\n');
}

function anzahlAusText(bestellung) {
  const m = String(bestellung || '').match(/Zusammen: (\d+)/) || String(bestellung || '').match(/^(\d+) Aufkleber insgesamt$/m);
  return m ? parseInt(m[1], 10) : '';
}

// Eingaben von Bestellern nie als Formel auswerten lassen (z. B. „=…“ oder „+49 …“)
function text(wert) {
  const s = wert == null ? '' : String(wert);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

// EspoCRM speichert UTC („2026-12-20 09:46:00“)
function datum(s) {
  if (!s) return '';
  return new Date(s.length === 10 ? s + 'T00:00:00' : s.replace(' ', 'T') + 'Z');
}

function blattLeeren(name) {
  const tabelle = SpreadsheetApp.getActive();
  const blatt = tabelle.getSheetByName(name) || tabelle.insertSheet(name);
  blatt.clear();
  return blatt;
}
