/**
 * Figure G1 « Du court au commerce » du bilan matériel 2026 (FR + EN) — tirée de la base et du moteur de l'indice.
 *
 * POURQUOI. Le bilan de la saison 2026 met en regard ce que jouent quelques pros (cordage et tension relevés à une date,
 * dossier docs/redaction/bilan-materiel-tennis-2026.md, faits FA13-FA29) et la VERSION DU COMMERCE de leur cadre présente
 * dans la base (§2a, rubrique 6, Q15). Le cadre d'un pro n'est pas celui du commerce (charte F4) : on ne calcule jamais
 * « l'indice du joueur », seulement celui du montage transposé sur la raquette que le lecteur peut acheter, à la tension
 * relevée du joueur puis à 24 kg (tension de référence du site, charte F7). Les seuils d'alerte 32 et 35 sont tracés comme
 * un constat (F7), sans effet de santé.
 *
 * SORTIES (rien n'est retouché à la main) :
 *   1. public/blog/images/figure-bilan-2026-court-commerce-fr.svg et -en.svg : le dessin, dans un <symbol id="schema">,
 *      appelé par <use> depuis l'article ; couleurs par currentColor et variables --tsa-* (public/blog/blog-figures.css),
 *      donc thème clair et sombre ;
 *   2. dans chaque article présent, entre des repères posés une fois à la main :
 *        <!-- figure-bilan-2026:<figure|tableau>:debut … --> … <!-- figure-bilan-2026:<figure|tableau>:fin -->
 *      `figure` : la <figure> (titre accessible, <use>, légende) ; `tableau` : le tableau des montages transposés et sa note.
 *   L'article EN (adaptation à venir, seconde passe) est ignoré tant qu'il n'existe pas ; dès qu'il existe, ses repères
 *   sont exigés.
 *
 * D'OÙ VIENNENT LES CHIFFRES (aucun n'est saisi à la main) :
 *   - RA, rigidités, noms : `racquetsDatabase`, `stringsDatabase` (src/data/) ;
 *   - indice d'un montage, hybride compris, et ses bornes : `setupFirmnessIndex` (src/lib/advanced-rcs.ts), la fonction du
 *     configurateur ; tensions différentes en montants et en travers : le moteur prend leur moyenne ;
 *   - paliers : `getStringRecommendation`, sondée ; seuils d'alerte : `ARM_ALERT_RCS` ;
 *   - « alignée sur une mesure TWU » (†) : statut `appliquee` de STRING_STIFFNESS_PROVENANCE ;
 *   - décisions éditoriales (pas des données de la base) : la liste PLAYERS (joueur, cadre du commerce, cordage, tension
 *     relevée, source datée du dossier). Les joueurs dont le cordage, la tension ou la version du commerce manquent à la
 *     base ou au dossier sont tus (Zverev : moule 100 contre fiche 98 ; Cobolli : cordage absent ; joueuses : cordage et
 *     tension non publiés).
 *   Le script ÉCHOUE si un indice que le texte de l'article cite (EXPECTED) ne sort plus de la base : relire l'article.
 *
 * USAGE (depuis la racine du dépôt) :
 *   npx --yes tsx scripts/blog-covers/build-bilan-2026-figures.mts            écrit les SVG et les blocs des articles présents
 *   npx --yes tsx scripts/blog-covers/build-bilan-2026-figures.mts --check    exit 1 si un SVG, un bloc ou un chiffre attendu
 *                                                                              ne colle plus à la base
 *   npx --yes tsx scripts/blog-covers/build-bilan-2026-figures.mts --facts    les chiffres, pour le dossier
 *   npx --yes tsx scripts/blog-covers/build-bilan-2026-figures.mts --preview <dossier>   pages d'essai clair/sombre
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { stringsDatabase, getStringRecommendation } from '../../src/data/strings-database';
import { racquetsDatabase } from '../../src/data/racquets-database';
import { STRING_STIFFNESS_PROVENANCE } from '../../src/data/string-stiffness-provenance';
import { setupFirmnessIndex, ARM_ALERT_RCS } from '../../src/lib/advanced-rcs';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
type Lang = 'fr' | 'en';

// ---------------------------------------------------------------------------------------------
// Décisions éditoriales (pas des données de la base)
// ---------------------------------------------------------------------------------------------
/** Date d'état de la base affichée (F11) : à mettre à jour quand on relance le script après un changement de la base. */
const AS_OF = { fr: '3 décembre 2026', en: 'December 3, 2026' };
const REF_KG = 24;
const LB = 0.45359237; // kg par livre

interface Player {
  key: string;
  name: string;
  racquet: string;
  mains: string;
  cross?: string;
  /** tension relevée : en kg, ou en lb quand la source la donne en livres */
  tension: { kg: [number, number] } | { lb: [number, number] };
  source: { fr: string; en: string };
  fact: string;
}
const PLAYERS: readonly Player[] = [
  { key: 'alcaraz', name: 'Carlos Alcaraz', racquet: 'babolat-pure-aero-98', mains: 'babolat-rpm-team', tension: { kg: [25, 23] }, source: { fr: 'Tennisnerd, 12/11/2026', en: 'Tennisnerd, Nov. 12, 2026' }, fact: 'FA13, FA14' },
  { key: 'fils', name: 'Arthur Fils', racquet: 'babolat-pure-aero-98', mains: 'babolat-rpm-blast', tension: { kg: [24, 22] }, source: { fr: 'Tennisnerd, 12/11/2026', en: 'Tennisnerd, Nov. 12, 2026' }, fact: 'FA27' },
  { key: 'sinner', name: 'Jannik Sinner', racquet: 'head-speed-mp', mains: 'head-hawk-touch', tension: { kg: [28, 28] }, source: { fr: 'Tennisnerd, 25/08/2026', en: 'Tennisnerd, Aug. 25, 2026' }, fact: 'FA15, FA16' },
  { key: 'jodar', name: 'Rafael Jódar', racquet: 'head-speed-mp', mains: 'head-lynx-tour', tension: { kg: [23, 23] }, source: { fr: 'Tennisnerd, 12/11/2026', en: 'Tennisnerd, Nov. 12, 2026' }, fact: 'FA29' },
  { key: 'shelton', name: 'Ben Shelton', racquet: 'yonex-ezone-98', mains: 'yonex-poly-tour-rev', cross: 'yonex-poly-tour-pro', tension: { lb: [54, 57] }, source: { fr: 'Tennisnerd, 12/11/2026', en: 'Tennisnerd, Nov. 12, 2026' }, fact: 'FA24' },
  { key: 'medvedev', name: 'Daniil Medvedev', racquet: 'tecnifibre-tfight-305s-id', mains: 'tecnifibre-razor-soft', tension: { kg: [21, 21] }, source: { fr: 'Tennisnerd, 12/11/2026', en: 'Tennisnerd, Nov. 12, 2026' }, fact: 'FA25' },
  { key: 'tiafoe', name: 'Frances Tiafoe', racquet: 'yonex-percept-97', mains: 'yonex-poly-tour-pro', tension: { kg: [19, 19] }, source: { fr: 'Tennisnerd, 12/11/2026', en: 'Tennisnerd, Nov. 12, 2026' }, fact: 'FA28' },
];
/** Indices que le texte de l'article cite : [à la tension du joueur, à 24 kg]. */
const EXPECTED: Record<string, [number, number]> = {
  alcaraz: [38, 38], fils: [33, 34], sinner: [31, 29], jodar: [30, 31], shelton: [30, 30], medvedev: [28, 30], tiafoe: [27, 30],
};

const TARGETS = [
  { lang: 'fr', file: 'public/blog/bilan-materiel-tennis-2026.html' },
  { lang: 'en', file: 'public/en/blog/pro-tennis-equipment-2026-review.html' },
] as const;
const SVG_FILE = (lang: Lang) => `public/blog/images/figure-bilan-2026-court-commerce-${lang}.svg`;
const SVG_URL = (lang: Lang) => `/blog/images/figure-bilan-2026-court-commerce-${lang}.svg`;
const BLOCKS = ['figure', 'tableau'] as const;
type Block = (typeof BLOCKS)[number];

// ---------------------------------------------------------------------------------------------
// Faits tirés de la base
// ---------------------------------------------------------------------------------------------
const racquet = (id: string) => {
  const r = racquetsDatabase.find((x) => x.id === id);
  if (!r) throw new Error(`raquette absente de la base : ${id}`);
  if (r.stiffness == null) throw new Error(`${id} : RA non publié, montage non transposable`);
  return r;
};
const string = (id: string) => {
  const s = stringsDatabase.find((x) => x.id === id);
  if (!s) throw new Error(`cordage absent de la base : ${id}`);
  return s;
};
const twu = (id: string) => (STRING_STIFFNESS_PROVENANCE as Record<string, { status?: string }>)[id]?.status === 'appliquee';

function facts() {
  if (ARM_ALERT_RCS.sensitive !== 32 || ARM_ALERT_RCS.standard !== 35) {
    throw new Error(`seuils d'alerte ${ARM_ALERT_RCS.sensitive}/${ARM_ALERT_RCS.standard} : l'article dit 32 et 35`);
  }
  const rows = PLAYERS.map((p) => {
    const r = racquet(p.racquet);
    const m = string(p.mains);
    const c = p.cross ? string(p.cross) : undefined;
    const kg: [number, number] = 'kg' in p.tension ? p.tension.kg : [p.tension.lb[0] * LB, p.tension.lb[1] * LB];
    const at = setupFirmnessIndex({ racquetStiffness: r.stiffness as number, mainStringStiffness: m.stiffness, crossStringStiffness: c?.stiffness, mainTension: kg[0], crossTension: kg[1] });
    const ref = setupFirmnessIndex({ racquetStiffness: r.stiffness as number, mainStringStiffness: m.stiffness, crossStringStiffness: c?.stiffness, mainTension: REF_KG, crossTension: REF_KG });
    const got: [number, number] = [at.rcs, ref.rcs];
    if (got.join() !== EXPECTED[p.key].join()) {
      throw new Error(`${p.name} : indices ${got.join('/')} au lieu de ${EXPECTED[p.key].join('/')} — la base a changé, relire l'article`);
    }
    return { ...p, r, m, c, kg, at, ref };
  });
  rows.sort((a, b) => b.at.rcs - a.at.rcs || b.ref.rcs - a.ref.rcs);
  return { rows };
}
type Facts = ReturnType<typeof facts>;
type Row = Facts['rows'][number];

// ---------------------------------------------------------------------------------------------
// Mise en forme
// ---------------------------------------------------------------------------------------------
const NB = '&nbsp;';
const FONT = 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif';
const f1 = (v: number) => (Math.round(v * 10) / 10).toString();
const num = (v: number, lang: Lang) => (lang === 'fr' ? f1(v).replace('.', ',') : f1(v));
const esc = (t: string) => t.replace(/&(?!nbsp;|#\d+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const nb = (t: string) => t.replace(/&nbsp;/g, '\u00a0'); // dans un <title>, une entité nommée n'est pas du XML valide
const TIER_EN: Record<string, string> = { 'Très confortable': 'Very comfortable', Confortable: 'Comfortable', Standard: 'Standard', Ferme: 'Firm', 'Très ferme': 'Very firm' };
const tierName = (i: number, lang: Lang) => {
  const raw = getStringRecommendation(i).level;
  const fr = raw.charAt(0) + raw.slice(1).toLowerCase(); // « Très Ferme » → « Très ferme » (charte F7)
  if (!TIER_EN[fr]) throw new Error(`palier inconnu : ${raw}`);
  return lang === 'fr' ? fr : TIER_EN[fr];
};
const rName = (r: Row['r']) => `${r.brand === 'Head' ? 'HEAD' : r.brand} ${r.model} ${r.variant ?? ''}`.trim();
const rShort = (r: Row['r']) => `${r.model} ${r.variant ?? ''}`.trim();
const sName = (s: Row['m']) => `${s.brand === 'Head' ? 'HEAD' : s.brand} ${s.model}`;
/** Tension relevée, telle que la source la donne, avec la conversion (EN : lb puis kg, charte §5). */
function tensionText(p: Row, lang: Lang): string {
  const same = (a: number, b: number) => Math.abs(a - b) < 1e-9;
  if ('lb' in p.tension) {
    const [a, b] = p.tension.lb;
    const lb = same(a, b) ? `${a}` : `${a}/${b}`;
    const kg = same(a, b) ? num(p.kg[0], lang) : `${num(p.kg[0], lang)}/${num(p.kg[1], lang)}`;
    return `${lb}${NB}lb (${kg}${NB}kg)`;
  }
  const [a, b] = p.tension.kg;
  const kg = same(a, b) ? `${a}` : `${a}/${b}`;
  if (lang === 'fr') return `${kg}${NB}kg`;
  const lb = same(a, b) ? num(a / LB, lang) : `${num(a / LB, lang)}/${num(b / LB, lang)}`;
  return `${lb}${NB}lb (${kg}${NB}kg)`;
}
/** Typographie FR (charte §5) : espace insécable avant « : ; ? ! » dans les textes HTML générés. */
const frTypo = (t: string, lang: Lang) => (lang === 'fr' ? t.replace(/ ([:;?!])/g, '&nbsp;$1') : t);
const refText = (lang: Lang) => (lang === 'fr' ? `${REF_KG}${NB}kg` : `52.9${NB}lb (${REF_KG}${NB}kg)`);
const stringsText = (p: Row, lang: Lang, short = false) => {
  const n = (s: Row['m']) => (short ? s.model : sName(s));
  if (!p.c) return n(p.m);
  return lang === 'fr' ? `${n(p.m)} / ${n(p.c)}` : `${n(p.m)} / ${n(p.c)}`;
};

// ---------------------------------------------------------------------------------------------
// Le dessin (fichier SVG, appelé par <use>)
// ---------------------------------------------------------------------------------------------
const W = 540;
const H = 672;
const X0 = 16, X1 = 516, I0 = 20, I1 = 40;
const X = (i: number) => X0 + ((i - I0) / (I1 - I0)) * (X1 - X0);
/** En-tête des paliers, puis une ligne par joueur : libellé sur fond neutre, couloir des paliers dessous. */
const HEAD_TOP = 66, HEAD_H = 26, ROW0 = 118, ROW_H = 54, LANE_H = 24;

function altText(fa: Facts, lang: Lang): string {
  const parts = fa.rows.map((p) => (lang === 'fr'
    ? `${p.name} : ${rName(p.r)} (RA ${p.r.stiffness}) et ${stringsText(p, lang)}, indice ${p.at.rcs} à ${nb(tensionText(p, lang))} (${tierName(p.at.rcs, 'fr').toLowerCase()}), ${p.ref.rcs} à ${REF_KG} kg`
    : `${p.name}: ${rName(p.r)} (RA ${p.r.stiffness}) with ${stringsText(p, lang)}, index ${p.at.rcs} at ${nb(tensionText(p, lang))} (${tierName(p.at.rcs, 'en').toLowerCase()}), ${p.ref.rcs} at 52.9 lb (${REF_KG} kg)`));
  return lang === 'fr'
    ? `Indice RCS de sept montages de joueurs transposés sur la version du commerce de leur cadre présente dans notre base, à la tension relevée du joueur et à ${REF_KG} kg. ${parts.join(' ; ')}. Seuils d'alerte du configurateur : ${ARM_ALERT_RCS.sensitive} (bras sensible) et ${ARM_ALERT_RCS.standard}.`
    : `RCS index of seven players' setups transposed onto the retail version of their frame in our database, at the player's reported tension and at 52.9 lb (${REF_KG} kg). ${parts.join('; ')}. Configurator alert thresholds: ${ARM_ALERT_RCS.sensitive} (sensitive arm) and ${ARM_ALERT_RCS.standard}.`;
}

/** Tension affichée dans le libellé du graphique : kg en FR ; lb en EN (le tableau donne aussi les kg). */
function chartTension(p: Row, lang: Lang): string {
  const same = (a: number, b: number) => Math.abs(a - b) < 1e-9;
  if (lang === 'fr') {
    const [a, b] = p.kg;
    return same(a, b) ? `${num(a, 'fr')}${NB}kg` : `${num(a, 'fr')}/${num(b, 'fr')}${NB}kg`;
  }
  const [a, b] = 'lb' in p.tension ? p.tension.lb : [p.kg[0] / LB, p.kg[1] / LB];
  return same(a, b) ? `${num(a, 'en')}${NB}lb` : `${num(a, 'en')}/${num(b, 'en')}${NB}lb`;
}

function renderSvg(fa: Facts, lang: Lang): string {
  const T = (fr: string, en: string) => (lang === 'fr' ? fr : en);
  const muted = 'fill:var(--tsa-muted,#4b5563)';
  const halo = 'paint-order:stroke;stroke:var(--tsa-card,#ffffff);stroke-width:4px;stroke-linejoin:round';
  const lastLane = ROW0 + (fa.rows.length - 1) * ROW_H + 8 + LANE_H;
  const yAxis = lastLane + 8;
  const o: string[] = [];
  o.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`);
  o.push(`<title>${esc(altText(fa, lang))}</title>`);
  o.push(`<symbol id="schema" viewBox="0 0 ${W} ${H}">`);
  o.push(`<g font-family="${FONT}">`);
  o.push(`<text x="${X0}" y="24" font-size="19" font-weight="600" fill="currentColor">${esc(T('Du court au commerce', 'From court to shop'))}</text>`);
  o.push(`<text x="${X0}" y="48" font-size="15" style="${muted}">${esc(nb(T('Indice RCS du montage du joueur sur la version du commerce', "RCS index of the player's setup on the retail version")))}</text>`);

  // paliers (bornes sondées)
  const bands: { from: number; to: number; i: number }[] = [];
  let start = I0;
  for (let i = I0 + 1; i <= I1; i++) {
    if (tierName(i, 'fr') !== tierName(i - 1, 'fr')) { bands.push({ from: start, to: i - 0.5, i: i - 1 }); start = i - 0.5; }
  }
  bands.push({ from: start, to: I1, i: I1 });
  const TINT: Record<string, string> = {
    Confortable: 'fill:var(--tsa-a1-soft,#d1fae5);fill-opacity:.45',
    Standard: 'fill:var(--tsa-a3-soft,#dbeafe)',
    Ferme: 'fill:var(--tsa-a2-soft,#fef3c7)',
    'Très ferme': 'fill:var(--tsa-a4-soft,#fee2e2)',
  };
  const lanes = (y: number, h: number) => bands.map((b) => {
    const fr = tierName(b.i, 'fr');
    if (!TINT[fr]) throw new Error(`palier hors échelle du graphique : ${fr}`);
    return `<rect x="${f1(X(b.from))}" y="${y}" width="${f1(X(b.to) - X(b.from))}" height="${h}" style="${TINT[fr]}"/>`;
  });
  o.push(...lanes(HEAD_TOP, HEAD_H));
  for (const b of bands) {
    o.push(`<text x="${f1((X(b.from) + X(b.to)) / 2)}" y="${HEAD_TOP + 18}" font-size="14" font-weight="600" text-anchor="middle" style="${muted}">${esc(tierName(b.i, lang))}</text>`);
  }
  // couloirs des joueurs, sous les seuils
  fa.rows.forEach((_, k) => o.push(...lanes(ROW0 + k * ROW_H + 8, LANE_H)));

  // seuils d'alerte (constat, charte F7), de l'en-tête à l'axe
  const sens = ARM_ALERT_RCS.sensitive, std = ARM_ALERT_RCS.standard;
  o.push(`<line x1="${f1(X(sens))}" y1="${HEAD_TOP + HEAD_H}" x2="${f1(X(sens))}" y2="${yAxis}" style="stroke:var(--tsa-a4,#b91c1c);stroke-width:2;stroke-dasharray:6 4;fill:none"/>`);
  o.push(`<line x1="${f1(X(std))}" y1="${HEAD_TOP + HEAD_H}" x2="${f1(X(std))}" y2="${yAxis}" style="stroke:var(--tsa-a4,#b91c1c);stroke-width:2;fill:none"/>`);

  // une ligne par joueur
  fa.rows.forEach((p, k) => {
    const y = ROW0 + k * ROW_H;
    const ty = y + 8 + LANE_H / 2;
    const label = p.name.split(' ').slice(-1)[0];
    const setup = `${rShort(p.r)} + ${stringsText(p, lang, true)}, ${chartTension(p, lang)}`;
    o.push(`<text x="${X0}" y="${y}" font-size="15" fill="currentColor" style="${halo}"><tspan font-weight="700">${esc(label)}</tspan><tspan style="${muted}"> · ${esc(setup)}</tspan></text>`);
    const a = p.at.rcs, b = p.ref.rcs;
    const lo = Math.min(a, b), hi = Math.max(a, b);
    if (a !== b) o.push(`<line x1="${f1(X(lo))}" y1="${ty}" x2="${f1(X(hi))}" y2="${ty}" style="stroke:currentColor;stroke-width:2;fill:none"/>`);
    // à 24 kg : rond creux ; à la tension du joueur : rond plein (dessiné par-dessus)
    o.push(`<circle cx="${f1(X(b))}" cy="${ty}" r="${a === b ? 9.5 : 6.5}" style="fill:var(--tsa-card,#ffffff);stroke:var(--tsa-a1,#047857);stroke-width:2.5"/>`);
    o.push(`<circle cx="${f1(X(a))}" cy="${ty}" r="5.5" style="fill:var(--tsa-a1,#047857)"/>`);
    o.push(`<text x="${f1(X(hi) + (a === b ? 14 : 11))}" y="${ty + 5}" font-size="15" font-weight="700" text-anchor="start" style="fill:currentColor;${halo}">${hi}</text>`);
    if (lo !== hi) o.push(`<text x="${f1(X(lo) - 11)}" y="${ty + 5}" font-size="15" font-weight="700" text-anchor="end" style="fill:currentColor;${halo}">${lo}</text>`);
  });

  // axe
  o.push(`<line x1="${X0}" y1="${yAxis}" x2="${X1}" y2="${yAxis}" style="stroke:var(--tsa-muted,#4b5563);stroke-width:1.5;fill:none"/>`);
  for (let i = I0; i <= I1; i += 5) {
    o.push(`<line x1="${f1(X(i))}" y1="${yAxis}" x2="${f1(X(i))}" y2="${yAxis + 6}" style="stroke:var(--tsa-muted,#4b5563);stroke-width:1.5"/>`);
    o.push(`<text x="${f1(X(i))}" y="${yAxis + 23}" font-size="15" text-anchor="${i === I0 ? 'start' : i === I1 ? 'end' : 'middle'}" style="${muted}">${i}</text>`);
  }
  o.push(`<text x="${f1(X(sens))}" y="${yAxis + 23}" font-size="15" font-weight="700" text-anchor="middle" style="fill:var(--tsa-a4-text,#b91c1c)">${sens}</text>`);
  o.push(`<text x="${f1((X0 + X1) / 2)}" y="${yAxis + 46}" font-size="15" text-anchor="middle" style="${muted}">${esc(T('Indice RCS (plus haut = montage plus ferme)', 'RCS index (higher = firmer setup)'))}</text>`);

  // légende, un élément par ligne
  let ly = yAxis + 76;
  o.push(`<circle cx="${X0 + 12}" cy="${ly - 5}" r="5.5" style="fill:var(--tsa-a1,#047857)"/>`);
  o.push(`<text x="${X0 + 32}" y="${ly}" font-size="15" fill="currentColor">${esc(T('à la tension relevée du joueur', "at the player's reported tension"))}</text>`);
  ly += 24;
  o.push(`<circle cx="${X0 + 12}" cy="${ly - 5}" r="6.5" style="fill:var(--tsa-card,#ffffff);stroke:var(--tsa-a1,#047857);stroke-width:2.5"/>`);
  o.push(`<text x="${X0 + 32}" y="${ly}" font-size="15" fill="currentColor">${esc(nb(T(`à ${REF_KG}${NB}kg, tension de référence du site`, `at 52.9${NB}lb (${REF_KG}${NB}kg), the site's reference tension`)))}</text>`);
  ly += 24;
  o.push(`<line x1="${X0}" y1="${ly - 5}" x2="${X0 + 24}" y2="${ly - 5}" style="stroke:var(--tsa-a4,#b91c1c);stroke-width:2;stroke-dasharray:6 4"/>`);
  o.push(`<text x="${X0 + 32}" y="${ly}" font-size="15" fill="currentColor">${esc(nb(T(`${sens}${NB}: seuil d'alerte « bras sensible » du configurateur`, `${sens}: the configurator's sensitive-arm alert threshold`)))}</text>`);
  ly += 24;
  o.push(`<line x1="${X0}" y1="${ly - 5}" x2="${X0 + 24}" y2="${ly - 5}" style="stroke:var(--tsa-a4,#b91c1c);stroke-width:2"/>`);
  o.push(`<text x="${X0 + 32}" y="${ly}" font-size="15" fill="currentColor">${esc(nb(T(`${std}${NB}: seuil d'alerte pour tous`, `${std}: alert threshold for everyone`)))}</text>`);
  o.push(`</g>`);
  o.push(`</symbol>`);
  o.push(`<use href="#schema" width="${W}" height="${H}"/>`);
  o.push(`</svg>`);
  if (ly + 10 > H) throw new Error(`le dessin déborde (${ly + 10} > ${H})`);
  // un fichier SVG est du XML : aucune entité HTML nommée
  return (o.join('\n') + '\n').replace(/&nbsp;/g, '\u00a0');
}

// ---------------------------------------------------------------------------------------------
// Les blocs de l'article
// ---------------------------------------------------------------------------------------------
function renderFigure(fa: Facts, lang: Lang): string {
  const id = `fig-bilan-2026-court-commerce-${lang}`;
  const caption = lang === 'fr'
    ? `Cordage et tension relevés du joueur (sources datées dans le tableau), transposés sur la version du commerce de son cadre : ce n'est pas l'indice de sa propre raquette. Graphique Tennis String Advisor, d'après notre base au ${AS_OF.fr}, formule du configurateur.`
    : `The player's reported string and tension (dated sources in the table), transposed onto the retail version of his frame: this is not the index of his own racquet. Chart by Tennis String Advisor, based on our database as of ${AS_OF.en}, configurator formula.`;
  return [
    `<figure class="tsa-fig">`,
    `<svg class="tsa-schema" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="${id}"><title id="${id}">${esc(altText(fa, lang))}</title><use href="${SVG_URL(lang)}#schema"></use></svg>`,
    `<figcaption>${frTypo(caption, lang)}</figcaption>`,
    `</figure>`,
  ].join('\n');
}

function renderTable(fa: Facts, lang: Lang): string {
  const T = (fr: string, en: string) => (lang === 'fr' ? fr : en);
  const racquetHref = (id: string) => (lang === 'fr' ? `/racquets/${id}` : `/en/racquets/${id}.html`);
  const stringHref = (id: string) => (lang === 'fr' ? `/tennis-strings/${id}` : `/en/strings/${id}.html`);
  const stiff = (s: Row['m']) => `${num(s.stiffness, lang)}${twu(s.id) ? '&nbsp;†' : ''}`;
  const td = (v: string, extra = '') => `<td class="border px-3 py-2${extra}">${v}</td>`;
  const o: string[] = [];
  o.push(`<div class="overflow-x-auto">`);
  o.push(`<table class="min-w-full border border-gray-200 text-sm">`);
  o.push(`<caption class="text-left text-gray-500 text-xs mb-2">${T(`Montages de joueurs transposés sur la version du commerce de notre base (état au ${AS_OF.fr})`, `Players' setups transposed onto the retail version in our database (as of ${AS_OF.en})`)}</caption>`);
  o.push(`<thead class="bg-gray-50"><tr>`);
  for (const h of [
    T('Joueur (relevé du montage)', 'Player (setup reported by)'),
    T('Version du commerce (RA)', 'Retail version (RA)'),
    T('Cordage du joueur (rigidité, lb/in)', "Player's string (stiffness, lb/in)"),
    T('Tension relevée', 'Reported tension'),
    T('Indice à sa tension', 'Index at his tension'),
    T(`Indice à ${REF_KG}${NB}kg`, `Index at 52.9${NB}lb`),
  ]) o.push(`<th class="border px-3 py-2 text-left">${h}</th>`);
  o.push(`</tr></thead>`);
  o.push(`<tbody>`);
  for (const p of fa.rows) {
    const strings = p.c
      ? T(`<a href="${stringHref(p.m.id)}">${sName(p.m)}</a> (${stiff(p.m)}) en montants, <a href="${stringHref(p.c.id)}">${sName(p.c)}</a> (${stiff(p.c)}) en travers`,
          `<a href="${stringHref(p.m.id)}">${sName(p.m)}</a> (${stiff(p.m)}) mains, <a href="${stringHref(p.c.id)}">${sName(p.c)}</a> (${stiff(p.c)}) crosses`)
      : `<a href="${stringHref(p.m.id)}">${sName(p.m)}</a> (${stiff(p.m)})`;
    const idx = (res: Row['at']) => `<strong>${res.rcs}</strong> (${tierName(res.rcs, lang).toLowerCase()})${res.hybrid ? '&nbsp;*' : ''}`;
    o.push(`<tr>`);
    o.push(td(`<strong>${p.name}</strong><br><span class="text-gray-500">${p.source[lang]}</span>`));
    o.push(td(`<a href="${racquetHref(p.r.id)}">${rName(p.r)}</a> (${p.r.stiffness})`));
    o.push(td(strings));
    o.push(td(tensionText(p, lang)));
    o.push(td(idx(p.at)));
    o.push(td(idx(p.ref)));
    o.push(`</tr>`);
  }
  o.push(`</tbody>`);
  o.push(`</table>`);
  o.push(`</div>`);
  const hybrids = fa.rows.filter((p) => p.at.hybrid);
  const hybridNote = hybrids.map((p) => T(
    `* Hybride de ${p.name.split(' ').slice(-1)[0]} : estimation, entre ${p.at.hybrid!.mains} (montants seuls) et ${p.at.hybrid!.crosses} (travers seuls).`,
    `* ${p.name.split(' ').slice(-1)[0]}'s hybrid: an estimate, between ${p.at.hybrid!.mains} (mains alone) and ${p.at.hybrid!.crosses} (crosses alone).`,
  ));
  o.push(`<p class="text-sm text-gray-500">${frTypo(T(
    `RA et rigidités de nos fiches ; † rigidité alignée sur une mesure du laboratoire TWU. Tensions différentes en montants et en travers : le configurateur prend leur moyenne.`,
    `RA and stiffness from our product pages; † stiffness aligned on a TWU lab measurement. Where mains and crosses differ, the configurator uses the average tension.`,
  ) + (hybridNote.length ? ' ' + hybridNote.join(' ') : ''), lang)}</p>`);
  return o.join('\n');
}

const renderBlock = (fa: Facts, b: Block, lang: Lang) => (b === 'figure' ? renderFigure(fa, lang) : renderTable(fa, lang));
const START = (b: Block) => `<!-- figure-bilan-2026:${b}:debut`;
const END = (b: Block) => `<!-- figure-bilan-2026:${b}:fin -->`;

// ---------------------------------------------------------------------------------------------
function main() {
  const args = process.argv.slice(2);
  const fa = facts();

  if (args.includes('--facts')) {
    for (const p of fa.rows) {
      console.log(`${p.name} | ${rName(p.r)} RA ${p.r.stiffness} | ${p.c ? `${sName(p.m)} ${p.m.stiffness} / ${sName(p.c)} ${p.c.stiffness}` : `${sName(p.m)} ${p.m.stiffness}${twu(p.m.id) ? ' (TWU)' : ''}`} | ${tensionText(p, 'fr').replace(/&nbsp;/g, ' ')} -> ${p.at.rcs} ${tierName(p.at.rcs, 'fr')}${p.at.hybrid ? ` (${p.at.hybrid.note})` : ''} | ${REF_KG} kg -> ${p.ref.rcs} ${tierName(p.ref.rcs, 'fr')} | ${p.fact}`);
    }
    return;
  }

  const pv = args.indexOf('--preview');
  if (pv !== -1) {
    const dir = args[pv + 1];
    if (!dir) throw new Error('--preview <dossier>');
    mkdirSync(dir, { recursive: true });
    const css = readFileSync(join(ROOT, 'public/blog/blog-figures.css'), 'utf8');
    for (const theme of ['clair', 'sombre'] as const) {
      for (const w of [800, 358]) {
        const body = (['fr', 'en'] as const).map((lang) => {
          const inline = renderSvg(fa, lang).replace(/^<svg[^>]*>/, '').replace(/<use href="#schema"[^>]*\/>\n<\/svg>\n$/, '');
          return `<div style="max-width:${w}px"><figure class="tsa-fig"><svg class="tsa-schema" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${inline}<use href="#schema"></use></svg></figure>${renderTable(fa, lang)}</div>`;
        }).join('\n');
        const page = `<!doctype html><html class="${theme === 'sombre' ? 'dark' : ''}"><head><meta charset="utf-8"><style>${css}\nbody{margin:16px;font-family:system-ui;background:${theme === 'sombre' ? '#111827' : '#f9fafb'};color:${theme === 'sombre' ? '#f3f4f6' : '#1f2937'}}</style></head><body>${body}</body></html>`;
        writeFileSync(join(dir, `apercu-${theme}-${w}.html`), page);
      }
    }
    console.log(`aperçus écrits dans ${dir}`);
    return;
  }

  const check = args.includes('--check');
  let problems = 0;
  for (const lang of ['fr', 'en'] as const) {
    const path = join(ROOT, SVG_FILE(lang));
    const want = renderSvg(fa, lang);
    if (check) {
      const have = existsSync(path) ? readFileSync(path, 'utf8').replace(/\r\n/g, '\n') : null;
      if (have !== want) { console.log(`  ECHEC ${SVG_FILE(lang)} : absent ou différent de la base`); problems++; }
      else console.log(`  OK    ${SVG_FILE(lang)} : conforme à la base`);
    } else {
      writeFileSync(path, want);
      console.log(`  écrit ${SVG_FILE(lang)}`);
    }
  }
  for (const t of TARGETS) {
    const path = join(ROOT, t.file);
    if (!existsSync(path)) { console.log(`  AVERT ${t.file} : absent (adaptation à venir) — repères à poser quand il existera`); continue; }
    const raw = readFileSync(path, 'utf8');
    const crlf = raw.includes('\r\n');
    let html = raw.replace(/\r\n/g, '\n');
    for (const b of BLOCKS) {
      const a = html.indexOf(START(b)), e = html.indexOf(END(b));
      if (a < 0 || e < a) { console.log(`  ECHEC ${t.file} : repères « ${b} » absents`); problems++; continue; }
      const aEnd = html.indexOf('-->', a) + 3;
      const indent = (html.slice(aEnd, e).match(/\n([ \t]*)$/) ?? ['', ''])[1];
      const block = `\n${renderBlock(fa, b, t.lang)}\n${indent}`;
      if (check) {
        if (html.slice(aEnd, e) !== block) { console.log(`  ECHEC ${t.file} : bloc « ${b} » ne correspond plus à la base`); problems++; }
        else console.log(`  OK    ${t.file} : bloc « ${b} » conforme à la base`);
      } else {
        html = html.slice(0, aEnd) + block + html.slice(e);
      }
    }
    if (!check) {
      writeFileSync(path, crlf ? html.replace(/\n/g, '\r\n') : html);
      console.log(`  écrit ${t.file}`);
    }
  }
  process.exit(problems === 0 ? 0 : 1);
}

main();
