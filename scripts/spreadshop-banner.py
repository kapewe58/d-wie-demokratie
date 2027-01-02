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


# Fassung vom 2027-01-02; links (hinten nach vorn)
setze('6-schuerze', 130, 640)
setze('62-hoodie', 460, 620)
setze('63-sweat', 850, 570)
setze('16-cap', 280, 220, 850)
setze('60-flasche', 1130, 400, 850)
# rechts
setze('17-turn', 2290, 560)
setze('66-tasche', 2640, 620)
setze('61-beanie', 2890, 300, 850)
setze('7-bandana', 1990, 480)  # Hund vorn, sonst verdeckt der Turnbeutel den Kopf
# Mitte: klein genug, dass der Shop oben nichts abschneidet (er zeigt je nach Breite nur 3,8 : 1)
# und unten Platz für die Schrift bleibt
setze('65-shirt', 1400, 450, 530)
setze('67-tasse', 1680, 270, 530)

bild.convert('RGB').resize((1400, 400), Image.LANCZOS).save(ZIEL, quality=95, optimize=True)
print('fertig', ZIEL)
