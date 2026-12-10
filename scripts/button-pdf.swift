// Zeichnet die Button-Druckvorlagen als PDF (A4). Aufgerufen von scripts/button-vorlagen.py
// mit einer JSON-Datei: {groesse: {name, button, schnitt, motiv}, seiten: [{nr, name, bilder: {<name>: jpg}}], ausgabe}
import AppKit
import Foundation

let mm = 72.0 / 25.4
let breite = 210.0, hoehe = 297.0

let daten = try! JSONSerialization.jsonObject(with: Data(contentsOf: URL(fileURLWithPath: CommandLine.arguments[1]))) as! [String: Any]
let g = daten["groesse"] as! [String: Any]
let gName = g["name"] as! String
let button = (g["button"] as! NSNumber).doubleValue
let schnitt = (g["schnitt"] as! NSNumber).doubleValue
let motiv = (g["motiv"] as! NSNumber).doubleValue
let seiten = daten["seiten"] as! [[String: Any]]

// Mittelpunkte der Buttons (mm, von oben links) und Textfelder für Kopf und Fuß
var punkte: [(Double, Double)] = []
var kopf = CGRect.zero, fuss = CGRect.zero
let abstand = schnitt + 1
if button >= 50 {
	// 58 mm: zwei Spalten mit 4, dazwischen versetzt eine mit 3 (= 11)
	let oben = 6.5 + abstand / 2
	for k in 0..<4 { punkte.append((105 - 64.5, oben + Double(k) * abstand)); punkte.append((105 + 64.5, oben + Double(k) * abstand)) }
	for k in 0..<3 { punkte.append((105, oben + abstand / 2 + Double(k) * abstand)) }
	kopf = CGRect(x: 77, y: 7, width: 56, height: 32)
	fuss = CGRect(x: 77, y: 262, width: 56, height: 26)
} else {
	// 38 mm: 4 × 5 (= 20)
	let oben = 36 + abstand / 2
	for z in 0..<5 { for s in 0..<4 { punkte.append((105 + (Double(s) - 1.5) * abstand, oben + Double(z) * abstand)) } }
	kopf = CGRect(x: 15, y: 8, width: 180, height: 24)
	fuss = CGRect(x: 15, y: 284, width: 180, height: 10)
}

func rechteck(_ r: CGRect) -> CGRect { // mm von oben → pt von unten
	CGRect(x: r.minX * mm, y: (hoehe - r.maxY) * mm, width: r.width * mm, height: r.height * mm)
}

let fett = NSFont(name: "Helvetica-Bold", size: button >= 50 ? 9 : 10)!
let normal = NSFont(name: "Helvetica", size: 7)!
let grau = NSColor(white: 0.35, alpha: 1)

var box = CGRect(x: 0, y: 0, width: breite * mm, height: hoehe * mm)
let ziel = URL(fileURLWithPath: daten["ausgabe"] as! String)
let info: [CFString: Any] = [kCGPDFContextTitle: "D wie Demokratie – Buttons \(Int(button)) mm", kCGPDFContextCreator: "d-wie-demokratie.de"]
let ctx = CGContext(ziel as CFURL, mediaBox: &box, info as CFDictionary)!
NSGraphicsContext.current = NSGraphicsContext(cgContext: ctx, flipped: false)
func text(_ teile: [(String, NSFont, NSColor)], in r: CGRect) {
	let absatz = NSMutableParagraphStyle(); absatz.alignment = .center; absatz.lineSpacing = 1
	let s = NSMutableAttributedString()
	for (t, f, c) in teile { s.append(NSAttributedString(string: t, attributes: [.font: f, .foregroundColor: c, .paragraphStyle: absatz])) }
	let rahmen = CTFramesetterCreateFrame(CTFramesetterCreateWithAttributedString(s), CFRange(location: 0, length: 0), CGPath(rect: rechteck(r), transform: nil), nil)
	CTFrameDraw(rahmen, ctx)
}


for seite in seiten {
	let nr = (seite["nr"] as! NSNumber).intValue
	let name = seite["name"] as! String
	let pfad = (seite["bilder"] as! [String: String])[gName]!
	let quelle = CGImageSourceCreateWithURL(URL(fileURLWithPath: pfad) as CFURL, nil)!
	let bild = CGImageSourceCreateImageAtIndex(quelle, 0, nil)!
	ctx.beginPDFPage(nil)
	ctx.setFillColor(gray: 1, alpha: 1); ctx.fill(box)
	for (x, y) in punkte {
		let r = rechteck(CGRect(x: x - motiv / 2, y: y - motiv / 2, width: motiv, height: motiv))
		ctx.saveGState(); ctx.addEllipse(in: r); ctx.clip(); ctx.draw(bild, in: r); ctx.restoreGState()
		ctx.setStrokeColor(gray: 0.6, alpha: 1); ctx.setLineWidth(0.25 * mm)
		ctx.strokeEllipse(in: rechteck(CGRect(x: x - schnitt / 2, y: y - schnitt / 2, width: schnitt, height: schnitt)))
	}
	let anleitung = "Button \(Int(button)) mm · Papierkreis \(Int(schnitt)) mm\nIn Originalgröße (100 %) drucken, an der grauen Linie ausschneiden. Erst einen Probebutton machen."
	text([("Motiv \(nr) – \(name)\n", fett, .black), (anleitung, normal, grau)], in: kopf)
	let rechte = button >= 50 ? "d-wie-demokratie.de\nFrei drucken und teilen,\nnicht verändern." : "d-wie-demokratie.de · Frei drucken und teilen, nicht verändern."
	text([(rechte, normal, grau)], in: fuss)
	ctx.endPDFPage()
}
ctx.closePDF()
