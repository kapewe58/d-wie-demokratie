# Druck-PDF für runde Aufkleber Ø 9,5 cm bei Flyeralarm (seit 2026-12-12; abgeleitet vom WENZEL-9-cm-Skript):
# 99 × 99 mm Datenformat (2 mm Beschnitt), Endformat rund 95 mm, Ring 88,5 mm, weißer Grund, CMYK FOGRA39,
# 600 dpi, Farbauftrag ≤ 300 %. Aufruf: python3 scripts/aufkleber-flyeralarm.py <Zielordner> <nr> [<nr> …]
import sys, zlib, io, os
from PIL import Image, ImageCms

SRC = '/Users/klauswolf/d-wie-demokratie/src/assets/motive/d-wie-demokratie-motiv-{}.png'
ICC = '/Applications/Affinity.app/Contents/Resources/CoatedFOGRA39.icc'
MM = 72/25.4
# Seit 2026-12-22 einstellbar: Flyeralarm-Auftrag zeigte „Datenformat 101 mm“ (3 mm Beschnitt), Klaus wollte das Bild größer.
# Motiv 5 (Testdruck) mit SEITE=101 RING=91 gebaut; ohne Angaben bleibt es bei 99 / 88,5 wie bisher.
SEITE = float(os.environ.get('SEITE', '99'))   # mm Datenformat inkl. Beschnitt
SCHNITT = 95.0     # mm Endformat (rund gestanzt)
RING = float(os.environ.get('RING', '88.5'))   # mm Außenkante Ring (88,5: gut 3 mm weißer Rand bis zum Schnitt, 91: 2 mm)
DPI = 600

def baue(nr, ziel):
    px = round(SEITE/25.4*DPI)
    seite = Image.new('RGB', (px, px), 'white')
    m = Image.open(SRC.format(nr)).convert('RGBA')
    # Ring-Außenkante = 3800 px von 4000 -> ganzes Bild entsprechend größer
    bb = m.getchannel('A').getbbox(); ring_px = bb[2]-bb[0]
    bild_mm = RING * m.size[0]/ring_px
    b = round(bild_mm/25.4*DPI)
    m = m.resize((b, b), Image.LANCZOS)
    o = (px-b)//2
    seite.paste(m, (o, o), m)
    srgb = ImageCms.createProfile('sRGB')
    cmyk = ImageCms.getOpenProfile(ICC)
    t = ImageCms.buildTransform(srgb, cmyk, 'RGB', 'CMYK', renderingIntent=ImageCms.Intent.RELATIVE_COLORIMETRIC,
                                flags=ImageCms.Flags.BLACKPOINTCOMPENSATION)
    c = ImageCms.applyTransform(seite, t)
    # Farbauftrag auf höchstens 300 % begrenzen (WENZEL: max. 320 %): CMY anteilig kürzen, K bleibt
    ba = bytearray(c.tobytes()); LIM = 765
    for i in range(0, len(ba), 4):
        cc, mm, yy, kk = ba[i], ba[i+1], ba[i+2], ba[i+3]
        sm_ = cc+mm+yy+kk
        if sm_ > LIM:
            f = (LIM-kk)/(cc+mm+yy)
            ba[i]=int(cc*f); ba[i+1]=int(mm*f); ba[i+2]=int(yy*f)
    c = Image.frombytes('CMYK', c.size, bytes(ba))
    from PIL import ImageMath
    ch=[x.convert('I') for x in c.split()]
    sm=ImageMath.lambda_eval(lambda e: e['a']+e['b']+e['c']+e['d'], a=ch[0],b=ch[1],c=ch[2],d=ch[3])
    tac = sm.getextrema()[1]*100/255
    raw = c.tobytes()
    icc = open(ICC,'rb').read()
    W = SEITE*MM; r = SCHNITT/2*MM; cx = cy = W/2; k = 0.5523*r
    kreis = (f"{cx+r:.3f} {cy:.3f} m "
             f"{cx+r:.3f} {cy+k:.3f} {cx+k:.3f} {cy+r:.3f} {cx:.3f} {cy+r:.3f} c "
             f"{cx-k:.3f} {cy+r:.3f} {cx-r:.3f} {cy+k:.3f} {cx-r:.3f} {cy:.3f} c "
             f"{cx-r:.3f} {cy-k:.3f} {cx-k:.3f} {cy-r:.3f} {cx:.3f} {cy-r:.3f} c "
             f"{cx+k:.3f} {cy-r:.3f} {cx+r:.3f} {cy-k:.3f} {cx+r:.3f} {cy:.3f} c h")
    inhalt = (f"q {W:.3f} 0 0 {W:.3f} 0 0 cm /Im0 Do Q\n"
              "").encode()  # keine Schnittlinie: Flyeralarm stanzt rund, Kontur nicht ins Druckbild
    b5 = (SEITE-SCHNITT)/2*MM
    objs = []
    objs.append(b"<< /Type /Catalog /Pages 2 0 R /OutputIntents [8 0 R] >>")
    objs.append(b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>")
    objs.append(f"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 {W:.3f} {W:.3f}] /BleedBox [0 0 {W:.3f} {W:.3f}] "
                f"/TrimBox [{b5:.3f} {b5:.3f} {W-b5:.3f} {W-b5:.3f}] "
                f"/Resources << /XObject << /Im0 4 0 R >> >> "
                f"/Contents 5 0 R >>".encode())
    zi = zlib.compress(raw, 9)
    objs.append((f"<< /Type /XObject /Subtype /Image /Width {px} /Height {px} /ColorSpace /DeviceCMYK /BitsPerComponent 8 /Filter /FlateDecode /Length {len(zi)} >>\nstream\n").encode()+zi+b"\nendstream")
    objs.append(f"<< /Length {len(inhalt)} >>\nstream\n".encode()+inhalt+b"endstream")
    objs.append(b"<< /FunctionType 2 /Domain [0 1] /C0 [0 0 0 0] /C1 [0 1 0 0] /N 1 >>")
    objs.append(b"<< /Type /ExtGState /OP true /op true /OPM 1 >>")
    objs.append(b"<< /Type /OutputIntent /S /GTS_PDFX /OutputConditionIdentifier (FOGRA39) /Info (Coated FOGRA39 \\(ISO 12647-2:2004\\)) /RegistryName (http://www.color.org) /DestOutputProfile 9 0 R >>")
    zc = zlib.compress(icc)
    objs.append(f"<< /N 4 /Filter /FlateDecode /Length {len(zc)} >>\nstream\n".encode()+zc+b"\nendstream")
    out = io.BytesIO(); out.write(b"%PDF-1.4\n%\xe2\xe3\xcf\xd3\n"); offs=[]
    for i,o_ in enumerate(objs,1):
        offs.append(out.tell()); out.write(f"{i} 0 obj\n".encode()+o_+b"\nendobj\n")
    x = out.tell()
    out.write(f"xref\n0 {len(objs)+1}\n0000000000 65535 f \n".encode())
    for o_ in offs: out.write(f"{o_:010d} 00000 n \n".encode())
    out.write(f"trailer\n<< /Size {len(objs)+1} /Root 1 0 R >>\nstartxref\n{x}\n%%EOF\n".encode())
    open(ziel,'wb').write(out.getvalue())
    # Vorschau mit Schnittlinie
    from PIL import ImageDraw
    v = seite.copy(); d = ImageDraw.Draw(v); rp = SCHNITT/2/25.4*DPI; ce = px/2
    d.ellipse([ce-rp, ce-rp, ce+rp, ce+rp], outline=(255,0,255), width=4)
    return tac, v, c

if __name__ == '__main__':
    out = sys.argv[1]
    for nr in sys.argv[2:]:
        tac, v, c = baue(nr, f"{out}/d-wie-demokratie-motiv-{nr}-aufkleber-flyeralarm-9,5cm.pdf")
        import os; os.makedirs(f"{out}/vorschau", exist_ok=True); v.resize((800,800)).save(f"{out}/vorschau/vorschau-{nr}.png")
        print(nr, 'TAC max %.0f%%' % tac, 'Ecke', c.getpixel((5,5)))
