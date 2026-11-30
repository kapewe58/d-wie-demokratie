# Text-Motiv auf echter Flagge: Falten und Streifenverlauf aus einem Video (z. B. imageBROKER ibxdvm13110560,
# 1920 × 1080, Mast links), Farben exakt (#000000, #DD0000, #FFCE00), Text in Knewave, unten d-wie-demokratie.de.
#
#   python3 scripts/flagge-aus-video.py bild  <einzelbild.jpg> "Z1" "Z2" "Z3" <ziel.png>
#       rundes Motiv 4000 × 4000 px aus einem Einzelbild (Standbild, Druck)
#   python3 scripts/flagge-aus-video.py reel  <ordner mit einzelbildern> <bezugsbild.jpg> "Z1" "Z2" "Z3" <zielordner>
#       Einzelbilder 1080 × 1920 für ein Reel (dunkle Vorlage); Textlage aus dem Bezugsbild, damit nichts springt
#
# Das Videobild wird gespiegelt (Streifen steigen nach rechts an), leicht gedreht und ein Quadrat aus dem Stoff
# ausgeschnitten; oben und unten darf etwas Himmel zu sehen sein.
import math, sys
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont

SCHWARZ, ROT, GOLD, WEISS = (0, 0, 0), (221, 0, 0), (255, 206, 0), (255, 255, 255)
SCHRIFT = str(Path(__file__).parent / 'schriften' / 'Knewave-Regular.ttf')
URL_SCHRIFT = '/System/Library/Fonts/Supplemental/Arial Rounded Bold.ttf'
URL = 'd-wie-demokratie.de'
DREH = -2.0                    # Grad; gespiegelt steigen die Streifen stark an, das nimmt nur einen Teil heraus
DECKKRAFT = 0.85               # Schrift nicht ganz deckend: Stoff scheint leicht durch, wirkt aufgedruckt
DECKKRAFT_MITTE = 0.85
Z3_DREH = 14.0                 # Grad: die unterste Zeile steigt schräg nach rechts an (darf bis ins Rot reichen)
URL_MITTE = 30                 # Grad: Mitte der Adresse im Bogen (90 = ganz unten, kleiner = weiter rechts)
QX, QY, QS = 660, 150, 850     # Ausschnitt (Pixel im gespiegelten, gedrehten 1920er Bild); oben und unten ab und zu Himmel


def ausschnitt(datei, mit=None, anteil=0.0):
    """Ausschnitt aus einem Videobild; mit/anteil: weich mit einem zweiten Bild überblenden (Zeitlupe)."""
    b = Image.open(datei).convert('RGB')
    if mit is not None and anteil > 0:
        b = Image.blend(b, Image.open(mit).convert('RGB'), anteil)
    b = b.transpose(Image.FLIP_LEFT_RIGHT)
    b = b.rotate(DREH, resample=Image.BICUBIC, fillcolor=(40, 110, 200))
    return b.crop((QX, QY, QX + QS, QY + QS))


def klasse(p):
    r, g, b = p
    if b > r + 30 and b > g:
        return 'himmel'
    if max(r, g, b) < 95:
        return 'schwarz'
    if r > 150 and g > 120 and b < 120:
        return 'gold'
    if r > 110 and g < 120:
        return 'rot'
    return None


def hell(p):
    r, g, b = p
    return 0.3 * r + 0.59 * g + 0.11 * b


def glatt(werte, breite=9):
    v = list(werte)
    letzte = next((w for w in v if w is not None), 0)
    for i in range(len(v)):
        if v[i] is None:
            v[i] = letzte
        letzte = v[i]
    erg = []
    for i in range(len(v)):
        a = v[max(0, i - breite):i + breite + 1]
        erg.append(sum(a) / len(a))
    return erg


def analyse(q):
    """Streifengrenzen je Spalte (Himmel/oben, schwarz→rot, rot→gold, gold→Himmel unten) und Lichtbild."""
    W = H = q.size[0]
    px = q.load()

    def grenzen(x):
        ks = [klasse(px[x, y]) for y in range(H)]

        def erste(von, art):
            for y in range(von, H):
                if ks[y] == art and all(k == art for k in ks[y:y + 6]):
                    return y
            return None
        o = erste(0, 'schwarz')
        r = erste(o or 0, 'rot')
        g = erste(r or 0, 'gold')
        u = None
        if g is not None:
            for y in range(H - 1, g, -1):
                if ks[y] == 'gold':
                    u = y + 1
                    break
        return o, r, g, u
    sp = [grenzen(x) for x in range(W)]
    oben, g1, g2, unten = (glatt([s[i] for s in sp]) for i in range(4))
    ref = {}
    for art in ['schwarz', 'rot', 'gold']:
        werte = sorted(hell(px[x, y]) for x in range(0, W, 3) for y in range(0, H, 3) if klasse(px[x, y]) == art)
        ref[art] = werte[len(werte) // 2] if werte else 1
    licht = Image.new('L', (W, H), 128)
    lp = licht.load()
    druck = Image.new('L', (W, H), 128)       # Licht für den aufgedruckten Text: volle Falten auch im Schwarz
    dp = druck.load()
    for y in range(H):
        for x in range(W):
            if y < oben[x] or y >= unten[x]:
                continue
            art = 'schwarz' if y < g1[x] else 'rot' if y < g2[x] else 'gold'
            v = hell(px[x, y]) / ref[art]
            dv = min(1.45, max(0.55, 1 + (v - 1) * (0.45 if art == 'schwarz' else 0.9)))
            if art == 'schwarz':
                v = 1 + min(1.5, v - 1) * 0.10      # schwarzer Stoff bleibt tiefschwarz, nur leichter Glanz
            lp[x, y] = max(0, min(255, round(128 * v)))
            dp[x, y] = max(0, min(255, round(128 * dv)))
    return dict(oben=oben, g1=g1, g2=g2, unten=unten, licht=licht.filter(ImageFilter.GaussianBlur(1.2)),
                druck=druck.filter(ImageFilter.GaussianBlur(3)), quelle=q)


def font(g):
    return ImageFont.truetype(SCHRIFT, g)


def zeile(text, g, farbe):
    f = font(g)
    l, o, r, u = f.getbbox(text)
    z = Image.new('RGBA', (r - l + 80, u - o + 80), (0, 0, 0, 0))
    ImageDraw.Draw(z).text((40 - l, 40 - o), text, font=f, fill=farbe)
    return z.crop(z.getbbox())


def anordnung(a, z1, z2, z3, N=4000):
    """Lage und Größe der drei Zeilen (in Bruchteilen von N), aus dem Bezugsbild bestimmt."""
    W = len(a['g1'])
    R = N / 2
    k = N / W

    def sehne(y):
        d = abs(R - y)
        return 2 * math.sqrt(max(0, R * R - d * d))

    def passend(text, y, gmax):
        g = gmax
        while g > 40:
            w, h = zeile(text, g, SCHWARZ).size
            if w <= min(sehne(y - h / 2), sehne(y + h / 2)) * 0.88:
                return g
            g -= 10
        return g
    m1 = sum(a['g1']) / W * k
    m2 = sum(a['g2']) / W * k
    mo = sum(a['oben']) / W * k
    mu = min(sum(a['unten']) / W * k, N - 380)
    mu_echt = sum(a['unten']) / W * k
    y1 = (max(mo, 300) + m1) / 2 + 60
    y2 = (m1 + m2) / 2
    y3 = (m2 + mu) / 2 - 40
    g = min(passend(z1, y1, 900), passend(z3, y3, 900))
    g2 = min(passend(z2, y2, 1100), round(g * 1.25))
    # unterste Zeile groß und schräg: so groß, wie die gedrehte Zeile ganz in den Kreis passt
    y3 = m2 + 220                 # höher setzen: dort ist der Kreis breiter, das Wort reicht schräg ins Rot
    g3 = round(g * 2.2)
    while g3 > g:
        z = zeile(z3, g3, SCHWARZ).rotate(Z3_DREH, expand=True)
        w, h = z.size
        ecken_ok = True
        for dx, dy in [(-w / 2, -h / 2), (w / 2, -h / 2), (-w / 2, h / 2), (w / 2, h / 2)]:
            if math.hypot(dx, y3 + dy - R) > R * 0.91:
                ecken_ok = False
        # Ecken der gedrehten Fläche sind leer; genauer: Textkontur prüfen
        if not ecken_ok:
            a_ = z.getchannel('A').resize((w // 8 or 1, h // 8 or 1))
            ap = a_.load()
            ecken_ok = all(math.hypot(-w / 2 + (i + 0.5) * 8, y3 - h / 2 + (j + 0.5) * 8 - R) <= R * 0.91
                           for j in range(a_.size[1]) for i in range(a_.size[0]) if ap[i, j] > 40)
        if ecken_ok:
            break
        g3 -= 20
    print('Zeile 3: Schrift', g3, 'statt', g)
    return dict(texte=(z1, z2, z3), y=(y1 / N, y2 / N, y3 / N), g=(g / N, g2 / N, g3 / N), m1=m1 / N, m2=m2 / N,
                mo=mo / N, mu=mu_echt / N)


def motiv(a, lay, N, nur_flagge=False):
    """Rundes Motiv (RGBA, N × N) aus Analyse a und fester Anordnung lay."""
    W = len(a['g1'])
    k = N / W
    R = N / 2
    flagge = Image.new('RGB', (N, N), ROT)
    d = ImageDraw.Draw(flagge)
    himmel = Image.new('L', (N, N), 0)
    hm = ImageDraw.Draw(himmel)
    s = max(1, N // 1000)
    for X in range(0, N, s):
        i = int(min(W - 1, X / k))
        d.rectangle([X, 0, X + s, a['g1'][i] * k], fill=SCHWARZ)
        d.rectangle([X, a['g2'][i] * k, X + s, N], fill=GOLD)
        hm.rectangle([X, 0, X + s, a['oben'][i] * k], fill=255)
        hm.rectangle([X, a['unten'][i] * k, X + s, N], fill=255)
    flagge = flagge.filter(ImageFilter.GaussianBlur(N / 2700))
    z1, z2, z3 = lay['texte']
    g, g2, g3 = (round(v * N) for v in lay['g'])
    m1, m2, mo, mu = lay['m1'] * N, lay['m2'] * N, lay['mo'] * N, lay['mu'] * N
    druck = a['druck'].resize((N, N), Image.BICUBIC)
    druck_dunkel = druck.point(lambda v: min(255, v * 2))
    druck_hell = druck.point(lambda v: round(max(0, (v - 128) * 1.2)))
    textlage = Image.new('RGBA', (N, N), (0, 0, 0, 0))
    for text, gr, y, farbe, linie in [] if nur_flagge else [(z1, g, lay['y'][0], GOLD, 'g1'), (z2, g2, lay['y'][1], SCHWARZ, 'mitte'),
                                     (z3, g3, lay['y'][2], SCHWARZ, 'g2')]:
        z = zeile(text, gr, farbe)
        if linie == 'g2' and Z3_DREH:
            z = z.rotate(Z3_DREH, expand=True, resample=Image.BICUBIC)
        lage = Image.new('RGBA', (N, N), (0, 0, 0, 0))
        lage.paste(z, (round(R - z.size[0] / 2), round(y * N - z.size[1] / 2)), z)
        neu = Image.new('RGBA', (N, N), (0, 0, 0, 0))
        for X in range(0, N, s):
            i = int(min(W - 1, X / k))
            # mit beiden Kanten des eigenen Streifens mitgehen (Mittel), so folgt der Text dem Stoff
            if linie == 'g1':
                dy = ((a['oben'][i] + a['g1'][i]) * k - (mo + m1)) / 2
            elif linie == 'g2':
                dy = ((a['g2'][i] + a['unten'][i]) * k - (m2 + mu)) / 2
            else:
                dy = ((a['g1'][i] + a['g2'][i]) * k - (m1 + m2)) / 2
            st = lage.crop((X, 0, X + s, N))
            neu.paste(st, (X, round(dy)), st)
        faktor = DECKKRAFT_MITTE if linie == 'mitte' else DECKKRAFT
        neu.putalpha(neu.getchannel('A').point(lambda v, f=faktor: round(v * f)))
        textlage.alpha_composite(neu)
    # Text bekommt die Falten-Schatten des Stoffs (wirkt aufgedruckt), dann auf die Flagge
    tf = textlage.convert('RGB')
    tf = ImageChops.multiply(tf, Image.merge('RGB', (druck_dunkel,) * 3))
    tf = ImageChops.screen(tf, Image.merge('RGB', (druck_hell,) * 3))
    flagge.paste(tf, (0, 0), textlage.getchannel('A'))
    textmaske = textlage.getchannel('A')
    licht = a['licht'].resize((N, N), Image.BICUBIC)
    dunkel = licht.point(lambda v: min(255, v * 2))
    heller = licht.point(lambda v: max(0, (v - 128) * 2))
    ohne_text = ImageChops.invert(textmaske)
    stoff = ImageChops.multiply(flagge, Image.merge('RGB', (dunkel,) * 3))
    stoff = ImageChops.screen(stoff, Image.merge('RGB', (heller,) * 3))
    flagge.paste(stoff, (0, 0), ohne_text)
    flagge.paste(a['quelle'].resize((N, N), Image.BICUBIC), (0, 0), himmel.filter(ImageFilter.GaussianBlur(N / 2000)))
    m = flagge.convert('RGBA')
    maske = Image.new('L', (N * 2, N * 2), 0)
    ImageDraw.Draw(maske).ellipse([0, 0, N * 2 - 1, N * 2 - 1], fill=255)
    m.putalpha(maske.resize((N, N), Image.LANCZOS))
    if nur_flagge:
        return m
    # Adresse im Bogen
    uf = ImageFont.truetype(URL_SCHRIFT, max(8, round(165 * N / 4000)))
    radius = R - 75 * N / 4000
    sp = 6 * N / 4000
    breiten = [uf.getlength(c) for c in URL]
    winkel = math.radians(URL_MITTE) + (sum(breiten) + sp * (len(URL) - 1)) / 2 / radius
    box = round(400 * N / 4000) + 20
    for c, b in zip(URL, breiten):
        w = winkel - (b / 2) / radius
        cx, cy = R + radius * math.cos(w), R + radius * math.sin(w)
        z = Image.new('RGBA', (box, box), (0, 0, 0, 0))
        ImageDraw.Draw(z).text((box / 2, box / 2), c, font=uf, fill=SCHWARZ + (round(255 * DECKKRAFT),), anchor='ms')
        z = z.rotate(90 - math.degrees(w), resample=Image.BICUBIC, center=(box / 2, box / 2))
        m.alpha_composite(z, (round(cx - box / 2), round(cy - box / 2)))
        winkel -= (b + sp) / radius
    return m


def reel_grund():
    """Dunkle Reel-Vorlage 1080 × 1920 wie beim Hahn und bei den Vögeln."""
    W, H = 1080, 1920
    g = Image.new('RGB', (W, H), (28, 28, 30))
    d = ImageDraw.Draw(g)
    for i, f in enumerate([SCHWARZ, ROT, GOLD]):
        d.rectangle([0, i * 14, W, (i + 1) * 14], fill=f)
        d.rectangle([0, H - 42 + i * 14, W, H - 42 + (i + 1) * 14], fill=f)

    def mitte(y, t, f, farbe):
        d.text(((W - d.textlength(t, font=f)) / 2, y), t, font=f, fill=farbe)
    hf = '/System/Library/Fonts/Helvetica.ttc'
    y = 460 + 840 + 22
    mitte(y, 'Zeig Flagge für unsere Demokratie!', ImageFont.truetype(hf, 42, index=1), WEISS)
    mitte(y + 56, 'Motive kostenlos downloaden · T-Shirts bestellen', ImageFont.truetype(hf, 36, index=0), (205, 205, 205))
    mitte(y + 106, 'd-wie-demokratie.de', ImageFont.truetype(hf, 40, index=1), GOLD)
    return g


if __name__ == '__main__':
    art = sys.argv[1]
    if art == 'bild':
        quelle, z1, z2, z3, ziel = sys.argv[2:7]
        a = analyse(ausschnitt(quelle))
        lay = anordnung(a, z1, z2, z3)
        motiv(a, lay, 4000).save(ziel)
        print('fertig', ziel)
    elif art == 'grund':
        # nur die Flagge (rund, ohne Text und Adresse) als Unterlage für die Gestaltung in Affinity
        quelle, ziel = sys.argv[2:4]
        a = analyse(ausschnitt(quelle))
        lay = anordnung(a, 'A', 'B', 'C')
        motiv(a, lay, 4000, nur_flagge=True).save(ziel)
        print('fertig', ziel)
    elif art == 'reel':
        ordner, bezug, z1, z2, z3, ziel = sys.argv[2:8]
        tempo = float(sys.argv[8]) if len(sys.argv) > 8 else 1.0      # 0.4 = Zeitlupe auf 40 %
        anzahl = int(sys.argv[9]) if len(sys.argv) > 9 else 0          # Bilder im Reel (24/s)
        Path(ziel).mkdir(exist_ok=True)
        lay = anordnung(analyse(ausschnitt(bezug)), z1, z2, z3)
        grund = reel_grund()
        quellen = sorted(Path(ordner).glob('*.jpg'))                    # Einzelbilder mit 29,97/s
        anzahl = anzahl or len(quellen)
        bilder = []
        for n in range(anzahl):
            f = n / 24 * tempo * 29.97
            i = min(int(f), len(quellen) - 2)
            bilder.append((quellen[i], quellen[i + 1], f - i))
        for n, (b0, b1, w) in enumerate(bilder):
            m = motiv(analyse(ausschnitt(b0, b1, w)), lay, 840)
            im = grund.copy()
            im.paste(m.convert('RGB'), (120, 460), m)
            im.save(Path(ziel) / f'r{n:04d}.jpg', quality=93)
            if n % 20 == 0:
                print(n, '/', len(bilder), flush=True)
        print('fertig', len(bilder), 'Bilder')
