# Banner für die Startseite des Spreadshops (2026-11-30): echte Produktbilder aus dem Shop (Spreadshirt-Bildserver,
# freigestellt) als Collage auf hellem Grund. Die Mitte (etwa 30 % der Breite) ist das, was auf dem Handy zu sehen ist;
# unten in der Mitte legt der Shop „Der Non-Profit-Shop“ und den roten Knopf darüber, dort bleibt es ruhig.
# Aufruf: python3 scripts/spreadshop-banner.py <ordner mit den produkt-pngs> <ziel.jpg>  (1400 × 400 px)
import sys
from PIL import Image, ImageDraw, ImageFilter

ORDNER, ZIEL = sys.argv[1], sys.argv[2]
W, H = 3150, 900  # 3,5 : 1 wie vom Shop verlangt (höchstens 1400 × 400 px, 400 KB)
VERSATZ = 75      # Produkte sind für 3000 px Breite gesetzt und rücken um diesen Betrag nach rechts
BODEN = 830  # Standlinie

grund = Image.new('RGB', (W, H), (247, 245, 240))
d = ImageDraw.Draw(grund)
for y in range(H):  # leichter Verlauf nach unten
    t = y / H
    d.line([(0, y), (W, y)], fill=(round(250 - 10 * t), round(248 - 10 * t), round(244 - 12 * t)))
bild = grund.convert('RGBA')


def setze(name, mitte_x, hoehe, boden=BODEN, schatten=True):
    p = Image.open(f'{ORDNER}/{name}.png').convert('RGBA')
    f = hoehe / p.height
    p = p.resize((round(p.width * f), round(hoehe)), Image.LANCZOS)
    x, y = round(VERSATZ + mitte_x - p.width / 2), round(boden - p.height)
    if schatten:
        s = Image.new('RGBA', (W, H), (0, 0, 0, 0))
        ImageDraw.Draw(s).ellipse([x + p.width * 0.08, boden - 14, x + p.width * 0.92, boden + 18], fill=(60, 50, 40, 70))
        bild.alpha_composite(s.filter(ImageFilter.GaussianBlur(14)))
    bild.alpha_composite(p, (x, y))


# links (hinten nach vorn)
setze('6-schuerze', 210, 640)
setze('15-hoodie', 520, 610)
setze('7-sweat', 830, 570)
setze('16-cap', 330, 230, 845)
setze('15-flasche', 1010, 360, 850)
# rechts
setze('17-turn', 2330, 580)
setze('8-tasche', 2620, 540)
setze('12-beanie', 2860, 400)
setze('8-bandana', 2010, 440)  # Hund vorn, sonst verdeckt der Turnbeutel den Kopf
# Mitte: Motiv 18, klein genug, dass der Shop oben nichts abschneidet (er zeigt je nach Breite nur 3,8 : 1)
# und unten Platz für die Schrift bleibt
setze('18-shirt', 1440, 450, 530)
setze('18-tasse', 1680, 260, 530)

bild.convert('RGB').resize((1400, 400), Image.LANCZOS).save(ZIEL, quality=95, optimize=True)
print('fertig', ZIEL)
