import { readFileSync } from 'node:fs';

// Zahl oben in der Kopfleiste („12 Antworten“): so viele Fragen stehen auf /haeufige-fragen/
// (gezählt beim Bauen der Seite: jedes <details data-kategorie=…> dort ist eine Frage mit Antwort)
export const anzahlAntworten = (readFileSync('src/pages/haeufige-fragen.astro', 'utf8').match(/<details data-kategorie=/g) ?? []).length;
