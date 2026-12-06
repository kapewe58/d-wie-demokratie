# Baut die Einzelbilder (JPG) für das Vögel-Video (Motiv 17), 24 Bilder/s. Gleiche Vorlage wie reel_hahn.py.
# Ablauf: das KI-Video (Kling, 5 s) vorwärts und in normalem Tempo wieder rückwärts, 240 Bilder = 10 s; das letzte
# Bild führt nahtlos ins erste (Ausgangspose = Motiv), damit das Reel auf Instagram endlos läuft. Die Schrift bleibt
# ruhig (kein Beben wie beim Krähen). Ton: mischen_voegel.py (echte Vogelstimmen, ohne Ausblenden).
# Aufruf: python3 reel_voegel.py reel   -> Instagram-Reel 1080 × 1920 (Ordner reel-voegel)
#         python3 reel_voegel.py web    -> Website 1200 × 800 (Ordner web-voegel)
# Das Reel hat seit 2026-11-29 einen dunklen Grund: Instagram legt Name, Beschreibung und Knöpfe weiß darüber,
# auf Weiß waren sie unsichtbar. Zusatz „vorschau“ baut nur das letzte Bild (vorschau.jpg) zum Ansehen.
import random, math, sys, os
from pathlib import Path
from PIL import Image, ImageDraw, ImageChops, ImageMath, ImageFont

# Arbeitsordner (Einzelbilder des Kling-Videos in voegel-frames/, Ausgabe); per Umgebungsvariable REEL_TMP setzen
S = Path(os.environ.get('REEL_TMP', '/tmp/reel'))
M = Path.home() / 'Library/Mobile Documents/com~apple~CloudDocs/Affinity/D wie Demokratie/Motive/Motiv 17 – Vögel'
FORMAT = sys.argv[1] if len(sys.argv) > 1 else 'reel'
VORSCHAU = 'vorschau' in sys.argv
OUT = S / ('web-voegel' if FORMAT == 'web' else 'reel-voegel')
OUT.mkdir(exist_ok=True)
for f in OUT.glob('*.jpg'):
    f.unlink()

W, H = (1200, 800) if FORMAT == 'web' else (1080, 1920)
SCHWARZ, ROT, GOLD, WEISS = (0, 0, 0), (221, 0, 0), (255, 206, 0), (255, 255, 255)
DUNKEL, HELLGRAU = (28, 28, 30), (205, 205, 205)
GRUND = DUNKEL if FORMAT == 'reel' else WEISS
# Layout: Abzeichen und Text als Block in der Bildmitte, sodass alles auch im quadratischen Ausschnitt
# (y 420–1500), im Feed (4:5) und im Profilraster (3:4) ganz zu sehen ist und im Vollbild über
# Beschreibung und Knöpfen bleibt
B = 840                       # Größe des Abzeichens im Reel (so groß wie möglich)
X0, Y0 = (W - B) // 2, 460    # linke obere Ecke des Abzeichens
if FORMAT == 'web':           # wie scripts/slider-querformate.py: so groß wie möglich, 20 px Rand
    B = H - 40
    X0, Y0 = (W - B) // 2, 20
# Der Ring reicht bei Motiv 17 nur bis 3800 px (100 px Rand); dieser Ausschnitt füllt das Abzeichen ganz aus
RAND = 100
k = B / (4000 - 2 * RAND)
SKALA, OX, OY = 3.31, 476, 416   # Videobild (960) -> Motiv (4000), per Bildvergleich mit 17-nur-voegel.png bestimmt

def farbe_zu_alpha(im):
    # Weiß wird durchsichtig, Farben bleiben (wie „Farbe zu Alpha“ in GIMP, Näherung)
    r, g, b = im.convert('RGB').split()
    mn = ImageChops.darker(ImageChops.darker(r, g), b)
    a = ImageChops.invert(mn)
    def kanal(c):
        return ImageMath.eval('convert(255 - (255 - c) * 255 / max(a, 1), "L")', c=c, a=a)
    return Image.merge('RGBA', (kanal(r), kanal(g), kanal(b), a))


# Ring + Adresse unverändert seit 2026-11-28, liegt seit 2026-12-06 in „Archiv 17“; die Schrift (17-schrift-oben.png) ist seit 2026-12-06 „Einigkeit · Recht · Freiheit“
RING = M / '17-ring-unten.png' if (M / '17-ring-unten.png').exists() else M / 'Archiv 17' / '17-ring-unten.png'
ring = Image.open(RING).convert('RGBA').crop((RAND, RAND, 4000 - RAND, 4000 - RAND)).resize((B, B), Image.LANCZOS)
# erst auf Weiß legen: durchsichtige Pixel haben in diesem Export schwarze Farbwerte und würden sonst schwarz
_w = Image.new('RGBA', (B, B), WEISS + (255,)); _w.alpha_composite(ring)
ring = farbe_zu_alpha(_w)
schrift = Image.open(M / '17-schrift-oben.png').convert('RGBA').crop((RAND, RAND, 4000 - RAND, 4000 - RAND)).resize((B, B), Image.LANCZOS)
motiv = Image.open('/Users/klauswolf/d-wie-demokratie/src/assets/motive/d-wie-demokratie-motiv-17.png').convert('RGBA').resize((B, B), Image.LANCZOS)

# Innenkreis (Maske für den Hahn): Innenkante des goldenen Rings
R_INNEN = 1840 * k   # knapp unter der Innenkante des goldenen Rings (1825 px vom Mittelpunkt)
maske = Image.new('L', (B * 4, B * 4), 0)
ImageDraw.Draw(maske).ellipse([(B * 2 - R_INNEN * 4), (B * 2 - R_INNEN * 4), (B * 2 + R_INNEN * 4), (B * 2 + R_INNEN * 4)], fill=255)
maske = maske.resize((B, B), Image.LANCZOS)

vgross = round(960 * SKALA * k)
vframes = sorted((S / 'voegel-frames').glob('v*.png'))
cache = {}


def videobild(i):
    if i not in cache:
        # Videoweiß (253) auf reines Weiß heben, nur die hellsten Töne, damit kein grauer Kasten in der Scheibe bleibt
        hell = [c if c < 240 else min(255, 240 + round((c - 240) * 15 / 13)) for c in range(256)]
        cache[i] = Image.open(vframes[i]).convert('RGB').point(hell * 3).resize((vgross, vgross), Image.LANCZOS)
    return cache[i]


def schrift_fon(size, fett=True):
    return ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', size, index=1 if fett else 0)


grund = Image.new('RGB', (W, H), GRUND)
d = ImageDraw.Draw(grund)
for i, farbe in (enumerate([SCHWARZ, ROT, GOLD]) if FORMAT == 'reel' else []):
    d.rectangle([0, i * 14, W, (i + 1) * 14], fill=farbe)
    d.rectangle([0, H - 42 + i * 14, W, H - 42 + (i + 1) * 14], fill=farbe)
def mitte(y, text, font, farbe=SCHWARZ):
    d.text(((W - d.textlength(text, font=font)) / 2, y), text, font=font, fill=farbe)
TITEL = 'Zeig Flagge für unsere Demokratie!'
ZEILE = 'Motive kostenlos downloaden · T-Shirts bestellen'
LINK = 'd-wie-demokratie.de'
if FORMAT == 'reel':
    y = Y0 + B + 22
    mitte(y, TITEL, schrift_fon(42), WEISS)
    y += 56
    mitte(y, ZEILE, schrift_fon(36, False), HELLGRAU)
    y += 50
    mitte(y, LINK, schrift_fon(40), GOLD)
    print('Textblock endet bei y =', y + 44)

rnd = random.Random(16)


def abzeichen(vi, staerke):
    a = Image.new('RGBA', (B, B), WEISS + (255,))
    v = Image.new('RGBA', (B, B), (0, 0, 0, 0))
    v.paste(videobild(vi), (round((OX - RAND) * k), round((OY - RAND) * k)))
    a.paste(v, (0, 0), ImageChops.multiply(maske, v.getchannel('A')))
    a.alpha_composite(ring)
    if staerke > 0.02:
        winkel = rnd.uniform(-1, 1) * 0.9 * staerke
        amp = 4.5 * B / 840
        dx, dy = rnd.uniform(-1, 1) * amp * staerke, rnd.uniform(-1, 1) * amp * staerke
        s = schrift.rotate(winkel, resample=Image.BICUBIC, center=(B / 2, B / 2), translate=(dx, dy))
    else:
        s = schrift
    a.alpha_composite(s)
    return a


n = 0
LETZTES = False


def speichern(a):
    global n
    if VORSCHAU and not LETZTES:
        n += 1
        return
    im = grund.copy()
    im.paste(a.convert('RGB'), (X0, Y0), maske_kreis)
    im.save(OUT / f'r{n:04d}.jpg', quality=93)
    n += 1


# Abzeichen als Kreis einsetzen (außen bleibt der weiße Grund)
maske_kreis = Image.new('L', (B * 4, B * 4), 0)
ImageDraw.Draw(maske_kreis).ellipse([0, 0, B * 4 - 1, B * 4 - 1], fill=255)
maske_kreis = maske_kreis.resize((B, B), Image.LANCZOS)

# vorwärts 0..120, rückwärts 119..1; danach beginnt die Schleife wieder bei 0
for i in list(range(len(vframes))) + list(range(len(vframes) - 2, 0, -1)):
    LETZTES = i == 0
    speichern(abzeichen(i, 0))
print('Bilder', n, 'Dauer', round(n / 24, 2))
