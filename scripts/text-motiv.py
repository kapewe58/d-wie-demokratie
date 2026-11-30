# Text-Motiv auf runder Deutschlandflagge (Vorlage seit 2026-11-29).
# Die Flagge wirkt wie ein Ausschnitt aus einer hängenden Stoffflagge: leicht schräg (Streifen steigen nach rechts an),
# weiche Falten, Webmuster statt Lackglanz. Drei Zeilen: im schwarzen Streifen goldene Schrift, im roten und im
# goldenen Streifen schwarze Schrift; unten klein im Bogen d-wie-demokratie.de. Kein Ring: die Flagge reicht bis an den Rand.
#
# Aufruf:  python3 scripts/text-motiv.py "Echte Männer" "sind" "Demokraten" <ziel.png> [glatt]
#   <ziel.png>  rundes Motiv 4000 × 4000 px, außen transparent
#   glatt       ohne Falten und Webmuster (zum Vergleich)
# Umgebung: SCHRIFT=<datei.ttf>   SCHRAEG=<0..0.3> (Neigung nach rechts für aufrechte Schriften)
import math, os, random, sys
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont

Z1, Z2, Z3, ZIEL = sys.argv[1:5]
GLATT = 'glatt' in sys.argv[5:]

N = 4000                       # Motivgröße
RAND = 520                     # Flagge größer als der Kreis (Drehung, Falten)
F = N + 2 * RAND
R = N / 2
KIPP = 3.0                     # Grad, um die die Flagge gedreht ist (rechts höher)
SCHWARZ, ROT, GOLD = (0, 0, 0), (221, 0, 0), (255, 206, 0)
# Knewave (Pinsel, nach rechts geneigt; SIL Open Font License, siehe scripts/schriften/Knewave-OFL.txt)
SCHRIFT = os.environ.get('SCHRIFT', str(__import__('pathlib').Path(__file__).parent / 'schriften' / 'Knewave-Regular.ttf'))
SCHRAEG = float(os.environ.get('SCHRAEG', '0'))
URL_SCHRIFT = '/System/Library/Fonts/Supplemental/Arial Rounded Bold.ttf'
URL = 'd-wie-demokratie.de'


def font(groesse):
    return ImageFont.truetype(SCHRIFT, groesse)


def sehne(y):
    d = abs(R - y)
    return 2 * math.sqrt(max(0, R * R - d * d))


def zeile(text, groesse, farbe):
    """Text als eigene Ebene, bei Bedarf nach rechts geneigt (Scherung)."""
    f = font(groesse)
    l, o, r, u = f.getbbox(text)
    w, h = r - l, u - o
    extra = int(h * SCHRAEG) + 40
    z = Image.new('RGBA', (w + 2 * extra, h + 80), (0, 0, 0, 0))
    ImageDraw.Draw(z).text((extra - l, 40 - o), text, font=f, fill=farbe)
    if SCHRAEG:
        z = z.transform(z.size, Image.AFFINE, (1, SCHRAEG, -SCHRAEG * z.size[1] / 2, 0, 1, 0), resample=Image.BICUBIC)
    return z.crop(z.getbbox())


def passend(text, mitte_y, max_g, anteil=0.90):
    g = max_g
    while g > 40:
        z = zeile(text, g, SCHWARZ)
        w, h = z.size
        if w <= min(sehne(mitte_y - h / 2), sehne(mitte_y + h / 2)) * anteil:
            return g
        g -= 10
    return g


# Zeilenmitten im Motiv (0..4000); oben und unten zur Mitte gerückt, dort ist der Kreis breiter
Y1, Y2, Y3 = 930, 2000, 3000
g = min(passend(Z1, Y1, 900), passend(Z3, Y3, 900))
g2 = min(passend(Z2, Y2, 1100), round(g * 1.25))

flagge = Image.new('RGB', (F, F), ROT)
d = ImageDraw.Draw(flagge)
d.rectangle([0, 0, F, RAND + N / 3], fill=SCHWARZ)
d.rectangle([0, RAND + 2 * N / 3, F, F], fill=GOLD)
for text, gr, y, farbe in [(Z1, g, Y1, GOLD), (Z2, g2, Y2, SCHWARZ), (Z3, g, Y3, SCHWARZ)]:
    z = zeile(text, gr, farbe)
    flagge.paste(z, (round(RAND + R - z.size[0] / 2), round(RAND + y - z.size[1] / 2)), z)


def gewebe(groesse, teilung=7, staerke=26, seed=3):
    """Feines Webmuster (Leinwandbindung) als Graubild um 128."""
    rnd = random.Random(seed)
    kachel = Image.new('L', (teilung * 16, teilung * 16), 128)
    kp = kachel.load()
    for y in range(kachel.size[1]):
        for x in range(kachel.size[0]):
            kette = (x // teilung + y // teilung) % 2
            fx, fy = (x % teilung) / teilung, (y % teilung) / teilung
            faden = math.sin(math.pi * (fy if kette else fx))
            kp[x, y] = max(0, min(255, round(128 + staerke * (faden - 0.6) + rnd.uniform(-6, 6))))
    t = Image.new('L', (groesse, groesse))
    for y in range(0, groesse, kachel.size[1]):
        for x in range(0, groesse, kachel.size[0]):
            t.paste(kachel, (x, y))
    return t.filter(ImageFilter.GaussianBlur(0.6))


def hoehe(x, y, W, H, t):
    """Höhenfeld einer hängenden Flagge: weiche, fast senkrechte Falten, die sich langsam verschieben."""
    u, v = x / W, y / H
    h = 0.0
    h += 1.00 * math.sin(2 * math.pi * (1.6 * u + 0.25 * v - 0.35 * t) + 0.3)
    h += 0.60 * math.sin(2 * math.pi * (2.7 * u - 0.45 * v - 0.55 * t) + 1.9)
    h += 0.30 * math.sin(2 * math.pi * (4.3 * u + 0.9 * v - 0.8 * t) + 0.7)
    h += 0.18 * math.sin(2 * math.pi * (0.9 * u + 1.7 * v - 0.4 * t) + 2.4)
    return h


def falten(bild, t=0.0, staerke=1.0):
    W, H = bild.size
    A = 0.010 * H * staerke
    n = 56

    def quelle(x, y):
        e = 3.0
        dhx = (hoehe(x + e, y, W, H, t) - hoehe(x - e, y, W, H, t)) / (2 * e) * W
        return x + 0.05 * A * dhx, y + A * hoehe(x, y, W, H, t)

    netz = []
    for j in range(n):
        for i in range(n):
            x0, y0, x1, y1 = round(i * W / n), round(j * H / n), round((i + 1) * W / n), round((j + 1) * H / n)
            ecken = [quelle(x0, y0), quelle(x0, y1), quelle(x1, y1), quelle(x1, y0)]
            netz.append(((x0, y0, x1, y1), [c for p in ecken for c in p]))
    verzerrt = bild.transform((W, H), Image.MESH, netz, resample=Image.BICUBIC)
    gsz = 180
    licht = Image.new('L', (gsz, gsz)); lp = licht.load()
    lx, ly, lz = -0.50, -0.45, 0.74
    k = 0.55 * staerke
    for j in range(gsz):
        for i in range(gsz):
            x, y = (i + 0.5) * W / gsz, (j + 0.5) * H / gsz
            e = W / gsz
            nx = -(hoehe(x + e, y, W, H, t) - hoehe(x - e, y, W, H, t)) / (2 * e) * W * k / 6
            ny = -(hoehe(x, y + e, W, H, t) - hoehe(x, y - e, W, H, t)) / (2 * e) * H * k / 6
            l = math.sqrt(nx * nx + ny * ny + 1)
            diff = max(0.0, (nx * lx + ny * ly + lz) / l)
            lp[i, j] = max(0, min(255, round(255 * (0.58 + 0.48 * diff))))
    licht = licht.resize((W, H), Image.BICUBIC).filter(ImageFilter.GaussianBlur(6))
    erg = ImageChops.multiply(verzerrt, Image.merge('RGB', (licht,) * 3))
    schimmer = licht.point(lambda v: round(max(0, v - 232) * 1.0))
    return ImageChops.screen(erg, Image.merge('RGB', (schimmer,) * 3))


def stoff(bild):
    """Webmuster über die Farben legen: hell hebt, dunkel senkt."""
    w = gewebe(bild.size[0])
    hell = w.point(lambda v: max(0, v - 128) * 2)
    dunkel = w.point(lambda v: 255 - max(0, 128 - v) * 2)
    b = ImageChops.multiply(bild, Image.merge('RGB', (dunkel,) * 3))
    return ImageChops.screen(b, Image.merge('RGB', (hell,) * 3))


def rund(bild):
    m0 = (bild.size[0] - N) // 2
    a = bild.crop((m0, m0, m0 + N, m0 + N)).convert('RGBA')
    m = Image.new('L', (N * 2, N * 2), 0)
    ImageDraw.Draw(m).ellipse([0, 0, N * 2 - 1, N * 2 - 1], fill=255)
    a.putalpha(m.resize((N, N), Image.LANCZOS))
    return a


def adresse(bild):
    """d-wie-demokratie.de klein im Bogen ganz unten, auf die fertige Flagge gelegt."""
    uf = ImageFont.truetype(URL_SCHRIFT, 165)
    radius = R - 75
    breiten = [uf.getlength(c) for c in URL]
    gesamt = sum(breiten) + 6 * (len(URL) - 1)
    winkel = math.pi / 2 + (gesamt / 2) / radius
    for c, b in zip(URL, breiten):
        w = winkel - (b / 2) / radius
        cx, cy = R + radius * math.cos(w), R + radius * math.sin(w)
        z = Image.new('RGBA', (400, 400), (0, 0, 0, 0))
        ImageDraw.Draw(z).text((200, 200), c, font=uf, fill=SCHWARZ, anchor='ms')
        z = z.rotate(90 - math.degrees(w), resample=Image.BICUBIC, center=(200, 200))
        bild.alpha_composite(z, (round(cx - 200), round(cy - 200)))
        winkel -= (b + 6) / radius
    return bild


gekippt = flagge.rotate(KIPP, resample=Image.BICUBIC)
if not GLATT:
    gekippt = stoff(falten(gekippt, t=0.0, staerke=float(os.environ.get('FALTEN', '1.1'))))
motiv = adresse(rund(gekippt))
motiv.save(ZIEL)
print('fertig', ZIEL, 'Schrift', g, g2)
