#!/usr/bin/env python3
"""Ersetzt den alten schwarzen Ring runder Motive durch den Ring in Schwarz-Rot-Gold (wie ab Motiv 17).

Aufruf: python3 scripts/ring-schwarz-rot-gold.py <eingabe.png> <ausgabe.png> [--256]

Ergebnis: 4000 × 4000 px, Kreis mittig wie bei Motiv 17 (Außenradius 1900 px),
Ringe wie in Affinity: Schwarz 1900–1875, Rot 1876–1850, Gold 1851–1825 (je 1 px Überlappung),
innen der alte Inhalt; reicht er zu nah an den Rand, wird er minimal verkleinert,
damit 15 px Weiß zum Goldring bleiben. Metadaten (Titel, Urheber, Copyright, ICC, XMP) bleiben erhalten.
"""
import math, sys
from PIL import Image, ImageDraw, PngImagePlugin

GROESSE, MITTE = 4000, 2000.0
RINGE = [(1900, 1875, (0, 0, 0)), (1876, 1850, (221, 0, 0)), (1851, 1825, (255, 206, 0))]
INNEN = 1825
LUFT = 15


def ring_breite(im, cx, cy, R):
    """Breite des alten schwarzen Rings (Maximum über viele Winkel)."""
    breite = 0
    for w in range(0, 360, 10):
        a = math.radians(w)
        for k in range(2, 200):
            p = im.getpixel((int(cx + (R - k) * math.cos(a)), int(cy + (R - k) * math.sin(a))))
            if p[3] > 128 and sum(p[:3]) > 600:
                breite = max(breite, k)
                break
    return breite


def inhalt_abstand(im, cx, cy, R, rb):
    """Kleinster Abstand (alte px) von der Außenkante bis zum ersten nicht-weißen Pixel innerhalb des Rings."""
    m = 10 ** 9
    for w10 in range(0, 3600, 5):
        a = math.radians(w10 / 10)
        for k in range(rb + 1, 600):
            p = im.getpixel((int(cx + (R - k) * math.cos(a)), int(cy + (R - k) * math.sin(a))))
            if p[3] < 128 or sum(p[:3]) < 690:
                m = min(m, k)
                break
    return m


def abdeckung(d, r):
    return min(1.0, max(0.0, r - d + 0.5))


def main(ein, aus):
    quelle = Image.open(ein)
    meta = quelle.info
    im = quelle.convert('RGBA')
    bb = im.getchannel('A').getbbox()
    cx, cy = (bb[0] + bb[2]) / 2, (bb[1] + bb[3]) / 2
    R = min(bb[2] - bb[0], bb[3] - bb[1]) / 2
    rb = ring_breite(im, cx, cy, R)
    abst = inhalt_abstand(im, cx, cy, R, rb)
    s = 1900 / R                                   # alte → neue Pixel
    inhalt_r = (R - abst) * s                      # äußerster Inhalt (neu)
    f = min(1.0, (INNEN - LUFT) / inhalt_r)
    # Inhalt innerhalb des alten Rings ausschneiden, skalieren, mittig auf 4000 px legen
    gesamt = s * f
    neu = int(round(im.width * gesamt)), int(round(im.height * gesamt))
    gross = im.resize(neu, Image.LANCZOS)
    ncx, ncy = cx * gesamt, cy * gesamt
    leinwand = Image.new('RGBA', (GROESSE, GROESSE), (255, 255, 255, 255))
    leinwand.alpha_composite(gross, (int(round(MITTE - ncx)), int(round(MITTE - ncy))))
    # Außen durchsichtig (Kante wird unten geglättet)
    maske = Image.new('L', (GROESSE, GROESSE), 0)
    ImageDraw.Draw(maske).ellipse((MITTE - 1902, MITTE - 1902, MITTE + 1902, MITTE + 1902), fill=255)
    leinwand.putalpha(maske)
    # Band vom alten Ring bis zur Außenkante: alter Ring wird weiß, darüber die neuen Ringe
    r_alt_innen = (R - rb - 2) * gesamt
    von, bis = min(r_alt_innen, INNEN) - 2, 1903
    px = leinwand.load()
    for y in range(GROESSE):
        dy = y + 0.5 - MITTE
        if abs(dy) > bis:
            continue
        xa = math.sqrt(max(0.0, bis * bis - dy * dy))
        xi = math.sqrt(von * von - dy * dy) if abs(dy) < von else 0.0
        for seite in (-1, 1):
            for xx in range(int(MITTE + seite * xi - 2), int(MITTE + seite * xa + 2), seite):
                if not 0 <= xx < GROESSE:
                    continue
                d = math.hypot(xx + 0.5 - MITTE, dy)
                if d < von or d > bis:
                    continue
                r_, g_, b_, _ = px[xx, y]
                w = 1 - abdeckung(d, r_alt_innen)
                farbe = [r_ * (1 - w) + 255 * w, g_ * (1 - w) + 255 * w, b_ * (1 - w) + 255 * w]
                for aussen, innen, rgb in RINGE:
                    c = max(0.0, abdeckung(d, aussen) - abdeckung(d, innen))
                    if c:
                        farbe = [farbe[i] * (1 - c) + rgb[i] * c for i in range(3)]
                px[xx, y] = (round(farbe[0]), round(farbe[1]), round(farbe[2]), round(255 * abdeckung(d, 1900)))
    ergebnis = leinwand
    if len(sys.argv) > 3 and sys.argv[3] == '--256':
        # wie die Originale auf 256 Farben (Spreadshirt-Limit 10 MB); Alpha bleibt
        ergebnis = ergebnis.quantize(256, method=Image.Quantize.FASTOCTREE).convert('RGBA')
    pi = PngImagePlugin.PngInfo()
    for k, v in meta.items():
        if isinstance(v, str):
            pi.add_itxt(k, v)  # Titel, Urheber, Copyright, Quelle und XMP (XML:com.adobe.xmp)
    kw = {'pnginfo': pi, 'optimize': True}
    if 'icc_profile' in meta:
        kw['icc_profile'] = meta['icc_profile']
    ergebnis.save(aus, **kw)
    print(f'{ein}: alter Ring {rb} px, Inhalt {abst} px vom Rand, Faktor {f:.4f}')


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])  # --256 wird in main über sys.argv gelesen
