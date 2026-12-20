// Vorschaubilder für die Google-Tabelle „Aufkleber-Bestellungen (Intranet)“ (seit 2026-12-20):
// /tabelle/motiv-<nr>.jpg = erste Fassung des Motivs, 240 × 240 px auf weißem Grund (Google Sheets zeigt
// durchsichtige Bereiche schwarz). Entsteht beim Bauen für jedes fertige Motiv, feste Adresse ohne Hash.
import type { APIRoute, GetStaticPaths } from 'astro';
import sharp from 'sharp';
import { motive } from '../../data/motive';

export const getStaticPaths = (() =>
	motive
		.filter((m) => !m.bald)
		.map((m) => ({
			params: { nr: m.kennung },
			props: { datei: `src/assets/motive/d-wie-demokratie-motiv-${m.kennung}${m.fassungen[0].endung}.png` },
		}))) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
	const jpg = await sharp(props.datei as string)
		.resize(240, 240, { fit: 'contain', background: '#ffffff' })
		.flatten({ background: '#ffffff' })
		.jpeg({ quality: 85 })
		.toBuffer();
	return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
};
