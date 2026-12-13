#!/usr/bin/env python3
"""Druckvorlagen für Buttonmaschinen (58 mm und 38 mm) aus allen runden Motiven.

Baut zwei Sammeldateien, je eine A4-Seite pro rundem Motiv (neueste zuerst):
  public/download/d-wie-demokratie-buttons-58mm.pdf  (11 Buttons pro Seite, Papierkreis 70 mm)
  public/download/d-wie-demokratie-buttons-38mm.pdf  (20 Buttons pro Seite, Papierkreis 47 mm)

Aufruf:  python3 scripts/button-vorlagen.py            (alle runden Motive)
         python3 scripts/button-vorlagen.py 50 46 17   (nur diese, zum Testen)
Nach jedem neuen oder geänderten runden Motiv erneut ausführen.

Rund = PNG fast quadratisch, Ecken und Bereich außerhalb des Kreises transparent.
Verwendet wird die weiße Fassung d-wie-demokratie-motiv-<nr>.png.
Das PDF zeichnet scripts/button-pdf.swift (CoreGraphics, keine Zusatzpakete).
"""
import json, math, os, re, subprocess, sys, tempfile
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MOTIVE = os.path.join(ROOT, 'src/assets/motive')
ZIEL = os.path.join(ROOT, 'public/download')

# Maße in mm: Papierkreis (Schnittlinie), Motivdurchmesser (sichtbare Vorderseite mit etwas Luft)
GROESSEN = [
    {'name': '58mm', 'button': 58, 'schnitt': 70, 'motiv': 54, 'px': 900},
    {'name': '38mm', 'button': 38, 'schnitt': 47, 'motiv': 35, 'px': 600},
]


def motive_aus_ts():
    text = open(os.path.join(ROOT, 'src/data/motive.ts'), encoding='utf-8').read()
    # name steht nicht immer direkt nach nr (manchmal kommt shop dazwischen)
    # mit Buchstaben (zusatz: 'a' → 49a, seit 2026-12-13); Ergebnis: (Sortierwert, Kennung, Name)
    for m in re.finditer(r"\bnr: (\d+),\s*(?:zusatz: '([a-z])',)?(?:(?!\bnr: ).)*?\bname: '((?:[^'\\]|\\.)*)'", text, re.S):
        z = m.group(2) or ''
        rang = int(m.group(1)) + ((ord(z) - 96) / 10 if z else 0)
        yield rang, f'{m.group(1)}{z}', m.group(3).replace("\\'", "'")


def ist_rund(im):
    w, h = im.size
    if abs(w - h) > 0.02 * max(w, h):
        return False
    a = im.getchannel('A')
    r = min(w, h) / 2
    cx, cy = w / 2, h / 2
    for wink in range(0, 360, 30):
        x, y = math.cos(math.radians(wink)), math.sin(math.radians(wink))
        innen = a.getpixel((int(cx + x * r * 0.93), int(cy + y * r * 0.93)))
        if innen < 250:
            return False
    for x, y in [(int(w * 0.1), int(h * 0.1)), (int(w * 0.9), int(h * 0.1)), (int(w * 0.1), int(h * 0.9)), (int(w * 0.9), int(h * 0.9))]:
        if a.getpixel((x, y)) > 5:
            return False
    return True


def main():
    nur = sys.argv[1:]
    tmp = tempfile.mkdtemp(prefix='buttons-')
    seiten = []
    for _, nr, name in sorted(motive_aus_ts(), key=lambda t: -t[0]):
        if nur and nr not in nur:
            continue
        pfad = os.path.join(MOTIVE, f'd-wie-demokratie-motiv-{nr}.png')
        if not os.path.exists(pfad):
            continue
        im = Image.open(pfad).convert('RGBA')
        im = im.crop(im.getchannel('A').getbbox())  # durchsichtigen Rand weg, der Kreis füllt dann das Bild
        if not ist_rund(im):
            print(f'  Motiv {nr}: nicht rund, ausgelassen')
            continue
        # auf Weiß legen, quadratisch zuschneiden
        s = min(im.size)
        im = im.crop(((im.width - s) // 2, (im.height - s) // 2, (im.width - s) // 2 + s, (im.height - s) // 2 + s))
        weiss = Image.new('RGB', im.size, 'white')
        weiss.paste(im, mask=im.getchannel('A'))
        dateien = {}
        for g in GROESSEN:
            f = os.path.join(tmp, f'{nr}-{g["name"]}.jpg')
            weiss.resize((g['px'], g['px']), Image.LANCZOS).save(f, quality=92)
            dateien[g['name']] = f
        seiten.append({'nr': nr, 'name': name, 'bilder': dateien})
        print(f'  Motiv {nr}: {name}')
    if not seiten:
        sys.exit('Keine runden Motive gefunden.')
    swift = os.path.join(ROOT, 'scripts/button-pdf.swift')
    for g in GROESSEN:
        auftrag = os.path.join(tmp, f'auftrag-{g["name"]}.json')
        ausgabe = os.path.join(ZIEL, f'd-wie-demokratie-buttons-{g["name"]}.pdf')
        json.dump({'groesse': g, 'seiten': seiten, 'ausgabe': ausgabe}, open(auftrag, 'w'), ensure_ascii=False)
        subprocess.run(['swift', swift, auftrag], check=True)
        print(f'{ausgabe}: {len(seiten)} Seiten, {os.path.getsize(ausgabe) / 1e6:.1f} MB')


if __name__ == '__main__':
    main()
