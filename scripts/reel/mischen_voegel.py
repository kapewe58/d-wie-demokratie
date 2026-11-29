# Mischt den Ton für das Vögel-Video (Motiv 17) aus drei echten Aufnahmen von xeno-canto (CC BY-NC-SA 4.0):
# Pirol (Walter Wallner, XC1139998), Amsel (Manuel Grosselet, XC1005323), Gimpel (Stanislas Wroza, XC1168160).
# Ergebnis: 10,0 s, 44,1 kHz, Stereo, 16 bit. Das Bild läuft vorwärts (0–5 s) und rückwärts (5–10 s) und endet im
# Ausgangsbild; der Ton ist ohne Ausblenden gebaut, damit er auf Instagram nahtlos in die Schleife übergeht.
# Aufruf: python3 mischen_voegel.py <ordner mit den wav-dateien> <ziel.wav>
import array, math, sys, wave

ORDNER, ZIEL = sys.argv[1], sys.argv[2]
SR = 44100
LAENGE = 10.0
N = int(SR * LAENGE)


def lade(datei):
    """WAV (16 bit oder 32 bit float) als Mono-Liste in -1..1, auf 44,1 kHz umgerechnet."""
    roh = open(datei, 'rb').read()
    # Format aus dem fmt-Block
    i = roh.find(b'fmt ')
    fmt = int.from_bytes(roh[i + 8:i + 10], 'little')
    ch = int.from_bytes(roh[i + 10:i + 12], 'little')
    sr = int.from_bytes(roh[i + 12:i + 16], 'little')
    bits = int.from_bytes(roh[i + 22:i + 24], 'little')
    j = roh.find(b'data')
    n = int.from_bytes(roh[j + 4:j + 8], 'little')
    daten = roh[j + 8:j + 8 + n]
    if fmt == 3 and bits == 32:
        a = array.array('f'); a.frombytes(daten); werte = a
    elif bits == 16:
        a = array.array('h'); a.frombytes(daten); werte = [v / 32768 for v in a]
    else:
        raise SystemExit(f'{datei}: Format {fmt}/{bits} bit nicht unterstützt')
    mono = [sum(werte[k:k + ch]) / ch for k in range(0, len(werte) - ch + 1, ch)]
    if sr == SR:
        return mono
    # lineare Umrechnung der Abtastrate
    f = sr / SR
    return [mono[int(k * f)] + (mono[min(int(k * f) + 1, len(mono) - 1)] - mono[int(k * f)]) * (k * f - int(k * f))
            for k in range(int(len(mono) / f))]


def spitze(x):
    return max(abs(v) for v in x) or 1


pirol = lade(f'{ORDNER}/17-pirol-XC1139998.wav')
amsel = lade(f'{ORDNER}/17-amsel-XC1005323.wav')
gimpel = lade(f'{ORDNER}/17-gimpel-XC1168160.wav')

mix = [0.0] * N


def setze(quelle, von, bis, ziel_t, lautstaerke, rand=0.04):
    """Ausschnitt von..bis (s) der Quelle bei ziel_t (s) einmischen, mit kurzem Ein-/Ausblenden gegen Knackser.
    Die Lautstärke bezieht sich auf die Spitze dieses Ausschnitts (1.0 = Vollaussteuerung)."""
    a, b = int(von * SR), int(bis * SR)
    stueck = quelle[a:b]
    g = lautstaerke / spitze(stueck)
    r = int(rand * SR)
    for k, v in enumerate(stueck):
        h = 1.0
        if k < r:
            h = k / r
        elif k > len(stueck) - r:
            h = (len(stueck) - k) / r
        z = int(ziel_t * SR) + k
        if 0 <= z < N:
            mix[z] += v * g * h


# Pirol: zusammenhängender Abschnitt 65,4–75,4 s mit drei kräftigen Strophen (bei 0,5 / 4,3 / 8,3 s);
# Lautstärke auf die lauteste Strophe im Abschnitt bezogen
setze(pirol, 65.4, 65.4 + LAENGE, 0.0, 0.80, rand=0.01)
# Amsel: zwei Strophen in die Lücken zwischen den Pirol-Strophen
setze(amsel, 0.5, 3.1, 1.6, 0.50)
setze(amsel, 6.6, 9.6, 5.3, 0.50)
# Gimpel: einzelne „düh“-Rufe auf seine Schnabelöffnungen im Bild (vorwärts 1,1 / 3,0 / 4,6 s,
# rückwärts gespiegelt 7,0 / 8,4 s)
for von, bis, t in [(0.55, 0.95, 1.1), (2.65, 3.05, 3.0), (5.15, 5.45, 4.6), (7.25, 7.95, 7.0), (8.75, 9.15, 8.4)]:
    setze(gimpel, von, bis, t, 0.32, rand=0.02)

# Übersteuerung vermeiden
s = spitze(mix)
if s > 0.95:
    mix = [v * 0.95 / s for v in mix]

out = array.array('h', [int(max(-1, min(1, v)) * 32767) for v in mix for _ in (0, 1)])
w = wave.open(ZIEL, 'wb')
w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes(out.tobytes()); w.close()
print('fertig', ZIEL, f'{LAENGE} s, Spitze {s:.2f}')
