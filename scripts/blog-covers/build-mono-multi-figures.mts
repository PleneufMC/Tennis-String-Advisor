/**
 * Graphiques de l'article « Mono, multifilament ou synthétique » (FR + EN) — tirés de la base et du relevé TWU versionné.
 *
 * POURQUOI. L'article compare les familles de cordage par l'indice de fermeté (RCS) qu'elles donnent sur un même montage.
 * Deux graphiques :
 *   1. `synthetique` : synthétique contre multifilament, en ne comparant que des valeurs de même nature (charte F2) :
 *      d'un côté les médianes des fiches de la base (180 contre 162 lb/in), de l'autre les médianes des mesures TWU du
 *      même protocole (51 lbs, « Fast ») : lignes dont l'intitulé contient « Synthetic » contre lignes des multifilaments
 *      dont la fiche est alignée sur une mesure TWU. Indices au montage de référence (RA 64, 24 kg) ;
 *   2. `passage` : ce que retire un changement de famille, comparé à une baisse de tension du polyester médian.
 * Dossier : docs/redaction/cordage-mono-vs-multifilament-bras.md (faits M1-M13, Q-1 au §4).
 *
 * D'OÙ VIENNENT LES CHIFFRES (aucun n'est saisi à la main) :
 *   - rigidités et familles : `stringsDatabase` (src/data/) ; alignement TWU : statut `appliquee` de
 *     src/data/string-stiffness-provenance.ts ou commentaire « Rigidité : TWU « … » » de la base (même définition que le †
 *     de build-rigidite-figures.mts) ; mesures TWU : data/reference/twu-releve-complet.json (relevé du 29/09/2026) ;
 *   - indice : `setupFirmnessIndex` (src/lib/advanced-rcs.ts), celui du configurateur ; paliers : `getStringRecommendation` ;
 *     seuils d'alerte bras : `ARM_ALERT_RCS` ; RA de référence : `DEFAULT_RACQUET_RA` ;
 *   - le script ÉCHOUE si un chiffre que le texte des deux articles cite ne sort plus des données (EXPECTED).
 *
 * SORTIE. Un bloc `<figure class="tsa-fig">` (SVG en ligne, classe `tsa-schema`, variables `--tsa-*`) entre deux repères :
 *     <!-- figure-mono-multi:<synthetique|passage>:debut --> … <!-- figure-mono-multi:<synthetique|passage>:fin -->
 *
 *   npx --yes tsx scripts/blog-covers/build-mono-multi-figures.mts            écrit les 4 blocs
 *   npx --yes tsx scripts/blog-covers/build-mono-multi-figures.mts --check    exit 1 si un bloc diffère
 *   npx --yes tsx scripts/blog-covers/build-mono-multi-figures.mts --preview <dossier>   aperçus clair/sombre
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { stringsDatabase, getStringRecommendation, type TennisString } from '../../src/data/strings-database';
import { STRING_STIFFNESS_PROVENANCE } from '../../src/data/string-stiffness-provenance';
import { ARM_ALERT_RCS, setupFirmnessIndex } from '../../src/lib/advanced-rcs';
import { DEFAULT_RACQUET_RA } from '../../src/lib/racquet-scoring';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
type Lang = 'fr' | 'en';
type Kind = 'synthetique' | 'passage';
const NB = '&nbsp;';
const AS_OF = { fr: '4 décembre 2026', en: 'December 4, 2026' };
const REF_KG = 24;
const KG_TO_LB = 2.20462;

const TARGETS = [
  { lang: 'fr', file: 'public/blog/cordage-mono-vs-multifilament.html' },
  { lang: 'en', file: 'public/en/blog/polyester-vs-multifilament-strings.html' },
] as const;

// Chiffres cités par le texte des deux articles
const EXPECTED = {
  median: { Polyester: 216.6, Synthetic: 180, Multifilament: 162, 'Natural Gut': 95 } as Record<string, number>,
  count: { Polyester: 103, Synthetic: 16, Multifilament: 45, 'Natural Gut': 7 } as Record<string, number>,
  aligned: { Synthetic: 1, Multifilament: 15 } as Record<string, number>,
  // indice au RA 64 : famille -> { kg: indice }
  index: {
    Polyester: { 20: 29, 22: 30, 24: 31, 26: 32 },
    Synthetic: { 20: 25, 22: 26, 24: 27 },
    Multifilament: { 20: 23, 22: 24, 24: 25 },
    'Natural Gut': { 24: 17 },
  } as Record<string, Record<number, number>>,
  twu: { synN: 33, synMed: 169.2, synIdx: 25, multiLines: 26, multiMed: 160.6, multiIdx: 24 },
  // indices extrêmes des polyesters au RA 64 et 24 kg (partie 07, « L'ordre des essais »), et leur phrase dans chaque article
  polyRange: { min: 24, max: 38 },
};
const POLY_RANGE_TEXT = { fr: "nos polyesters vont de l'indice 24 à 38 au même montage", en: 'our polyesters run from index 24 to 38 on the same setup' };

const DB_SOURCE = readFileSync(join(ROOT, 'src/data/strings-database.ts'), 'utf8').replace(/\r\n/g, '\n');
const reEscape = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const label = (s: TennisString) => `${s.brand} ${s.model}`;
const alignedOnTwu = (s: TennisString): boolean =>
  STRING_STIFFNESS_PROVENANCE[s.id]?.status === 'appliquee' ||
  new RegExp(`Rigidité : TWU « ${reEscape(label(s))} \\d`, 'i').test(DB_SOURCE);

const median = (v: number[]) => {
  const s = [...v].sort((a, b) => a - b);
  const n = s.length;
  return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
};
const r1 = (v: number) => Math.round(v * 10) / 10;
const idx = (stiffness: number, kg: number) =>
  setupFirmnessIndex({ racquetStiffness: DEFAULT_RACQUET_RA, mainStringStiffness: stiffness, mainTension: kg }).rcs;

function facts() {
  if (DEFAULT_RACQUET_RA !== 64) throw new Error(`DEFAULT_RACQUET_RA = ${DEFAULT_RACQUET_RA}, l'article dit 64`);
  if (ARM_ALERT_RCS.sensitive !== 32 || ARM_ALERT_RCS.standard !== 35) throw new Error('seuils d\'alerte changés : relire les articles');
  const fam: Record<string, { n: number; med: number; aligned: number }> = {};
  for (const type of Object.keys(EXPECTED.median)) {
    const all = stringsDatabase.filter((s) => s.type === type);
    fam[type] = { n: all.length, med: r1(median(all.map((s) => s.stiffness))), aligned: all.filter(alignedOnTwu).length };
    if (fam[type].med !== EXPECTED.median[type] || fam[type].n !== EXPECTED.count[type])
      throw new Error(`${type} : ${fam[type].n} fiches, médiane ${fam[type].med} — la base a changé, relire les articles`);
    if (type in EXPECTED.aligned && fam[type].aligned !== EXPECTED.aligned[type])
      throw new Error(`${type} : ${fam[type].aligned} fiches alignées au lieu de ${EXPECTED.aligned[type]}`);
    for (const [kg, want] of Object.entries(EXPECTED.index[type])) {
      const got = idx(fam[type].med, Number(kg));
      if (got !== want) throw new Error(`${type} médian à ${kg} kg : indice ${got} au lieu de ${want}`);
    }
  }
  // mesures TWU de même protocole
  const rel = JSON.parse(readFileSync(join(ROOT, 'data/reference/twu-releve-complet.json'), 'utf8'));
  if (rel.conditions?.refTensionLbs !== 51 || rel.conditions?.swingSpeed !== 'Fast') throw new Error('protocole du relevé inattendu');
  const syn = (rel.records as { name: string; stiffnessLbIn: number }[]).filter((r) => /Synthetic/i.test(r.name)).map((r) => r.stiffnessLbIn);
  const multis = stringsDatabase.filter((s) => s.type === 'Multifilament' && alignedOnTwu(s));
  const multiLines = multis.flatMap((s) => Object.values(s.stiffnessByGauge ?? {}));
  const twu = {
    synN: syn.length, synMed: r1(median(syn)), synIdx: idx(median(syn), REF_KG),
    multiLines: multiLines.length, multiMed: r1(median(multiLines)), multiIdx: idx(median(multiLines), REF_KG),
  };
  if (JSON.stringify(twu) !== JSON.stringify(EXPECTED.twu)) throw new Error(`TWU : ${JSON.stringify(twu)} au lieu de ${JSON.stringify(EXPECTED.twu)}`);
  // écart d'indice à l'intérieur des polyesters, même montage
  const polyIdx = stringsDatabase.filter((s) => s.type === 'Polyester').map((s) => idx(s.stiffness, REF_KG));
  const polyRange = { min: Math.min(...polyIdx), max: Math.max(...polyIdx) };
  if (JSON.stringify(polyRange) !== JSON.stringify(EXPECTED.polyRange))
    throw new Error(`polyesters à ${REF_KG} kg : indices ${polyRange.min} à ${polyRange.max} au lieu de ${EXPECTED.polyRange.min} à ${EXPECTED.polyRange.max}`);
  return { fam, twu };
}
type Facts = ReturnType<typeof facts>;

const f1 = (v: number) => (Math.round(v * 10) / 10).toString();
const num = (v: number, lang: Lang) => (lang === 'fr' ? f1(v).replace('.', ',') : f1(v));
const esc = (t: string) => t.replace(/&(?!nbsp;|#\d+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const FONT = 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif';
const HALO = 'paint-order:stroke;stroke:var(--tsa-card);stroke-width:5px;stroke-linejoin:round';
const TIER_EN: Record<string, string> = { 'Très confortable': 'Very comfortable', Confortable: 'Comfortable', Standard: 'Standard', Ferme: 'Firm', 'Très ferme': 'Very firm' };
const tierName = (i: number, lang: Lang) => {
  const raw = getStringRecommendation(i).level;
  const fr = raw.charAt(0) + raw.slice(1).toLowerCase();
  if (!TIER_EN[fr]) throw new Error(`palier inconnu : ${raw}`);
  return lang === 'fr' ? fr : TIER_EN[fr];
};
const lb = (kg: number) => f1(kg * KG_TO_LB);

function renderSynthetic(fa: Facts, lang: Lang): string {
  const T = (fr: string, en: string) => (lang === 'fr' ? fr : en);
  const W = 640, H = 470, X0 = 56, X1 = 536, Y0 = 96, Y1 = 330;
  const I0 = 19.5, I1 = 29.5;
  const Y = (i: number) => Y1 - ((i - I0) / (I1 - I0)) * (Y1 - Y0);
  const { fam, twu } = fa;
  const groups = [
    {
      head: T('Fiches de notre base', 'Our product pages'),
      sub: T('médiane de toutes les fiches', 'median of all pages'),
      bars: [
        { name: T('Synthétique', 'Synthetic gut'), v: fam.Synthetic.med, i: idx(fam.Synthetic.med, REF_KG), n: T(`${fam.Synthetic.n}${NB}fiches`, `${fam.Synthetic.n}${NB}pages`) },
        { name: 'Multifilament', v: fam.Multifilament.med, i: idx(fam.Multifilament.med, REF_KG), n: T(`${fam.Multifilament.n}${NB}fiches`, `${fam.Multifilament.n}${NB}pages`) },
      ],
    },
    {
      head: T('Mesures TWU', 'TWU measurements'),
      sub: T('même protocole (51 lb, « Fast »)', 'same protocol (51 lb, “Fast”)'),
      bars: [
        { name: T('Synthétique', 'Synthetic gut'), v: twu.synMed, i: twu.synIdx, n: T(`${twu.synN}${NB}mesures`, `${twu.synN}${NB}readings`) },
        { name: 'Multifilament', v: twu.multiMed, i: twu.multiIdx, n: T(`${twu.multiLines}${NB}mesures`, `${twu.multiLines}${NB}readings`) },
      ],
    },
  ];
  const id = `fig-mono-multi-synthetique-${lang}`;
  const title = T(
    `Synthétique contre multifilament, indice RCS au montage de référence (raquette de RA ${DEFAULT_RACQUET_RA}, ${REF_KG} kg). Fiches de notre base : synthétique médian ${num(fam.Synthetic.med, 'fr')} lb/in, indice ${groups[0].bars[0].i} ; multifilament médian ${num(fam.Multifilament.med, 'fr')} lb/in, indice ${groups[0].bars[1].i}. Mesures TWU de même protocole : synthétique ${num(twu.synMed, 'fr')} lb/in, indice ${twu.synIdx} ; multifilament ${num(twu.multiMed, 'fr')} lb/in, indice ${twu.multiIdx}.`,
    `Synthetic gut versus multifilament, RCS index in the reference setup (racquet with an RA of ${DEFAULT_RACQUET_RA}, ${lb(REF_KG)} lb). Our product pages: median synthetic gut ${num(fam.Synthetic.med, 'en')} lb/in, index ${groups[0].bars[0].i}; median multifilament ${num(fam.Multifilament.med, 'en')} lb/in, index ${groups[0].bars[1].i}. TWU measurements, same protocol: synthetic gut ${num(twu.synMed, 'en')} lb/in, index ${twu.synIdx}; multifilament ${num(twu.multiMed, 'en')} lb/in, index ${twu.multiIdx}.`,
  );
  const o: string[] = [];
  o.push(`<svg class="tsa-schema" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="${id}"><title id="${id}">${esc(title)}</title>`);
  o.push(`<g font-family="${FONT}">`);
  o.push(`<text x="8" y="28" font-size="20" font-weight="600" fill="currentColor">${esc(T('Synthétique ou multifilament : lequel est plus ferme ?', 'Synthetic gut or multifilament: which is firmer?'))}</text>`);
  o.push(`<text x="8" y="54" font-size="17" style="fill:var(--tsa-muted)">${esc(T(`Indice RCS, raquette de RA${NB}${DEFAULT_RACQUET_RA} cordée à ${REF_KG}${NB}kg`, `RCS index, RA${NB}${DEFAULT_RACQUET_RA} racquet strung at ${lb(REF_KG)}${NB}lb (${REF_KG}${NB}kg)`))}</text>`);
  // paliers en fond (bornes sondées)
  const bands: { from: number; to: number; i: number }[] = [];
  for (let i = Math.ceil(I0); i <= Math.floor(I1); i++) {
    const last = bands[bands.length - 1];
    if (last && tierName(last.i, 'fr') === tierName(i, 'fr')) last.to = i + 0.5;
    else bands.push({ from: i - 0.5, to: i + 0.5, i });
  }
  const tint: Record<string, string> = { Confortable: 'fill:var(--tsa-a1-soft);fill-opacity:.45', Standard: 'fill:var(--tsa-a3-soft)', Ferme: 'fill:var(--tsa-a2-soft)' };
  for (const b of bands) {
    const nm = tierName(b.i, 'fr');
    o.push(`<rect x="${X0}" y="${f1(Y(b.to))}" width="${X1 - X0}" height="${f1(Y(b.from) - Y(b.to))}" style="${tint[nm] ?? 'fill:none'}"/>`);
    const yc = (Y(b.to) + Y(b.from)) / 2;
    o.push(`<text x="${X1 + 8}" y="${f1(yc - 3)}" font-size="13" style="fill:var(--tsa-muted)">${esc(T('palier', `${tierName(b.i, 'en')}`))}</text>`);
    o.push(`<text x="${X1 + 8}" y="${f1(yc + 14)}" font-size="13" style="fill:var(--tsa-muted)">${esc(T(nm, 'tier'))}</text>`);
  }
  for (let i = 20; i <= 28; i += 2) {
    o.push(`<line x1="${X0}" y1="${f1(Y(i))}" x2="${X1}" y2="${f1(Y(i))}" style="stroke:var(--tsa-grid);stroke-width:1;fill:none"/>`);
    o.push(`<text x="${X0 - 8}" y="${f1(Y(i) + 5)}" font-size="15" text-anchor="end" style="fill:var(--tsa-muted)">${i}</text>`);
  }
  o.push(`<line x1="${X0}" y1="${Y1}" x2="${X1}" y2="${Y1}" style="stroke:var(--tsa-muted);stroke-width:1.5;fill:none"/>`);
  const gw = (X1 - X0) / 2;
  groups.forEach((g, gi) => {
    const gx = X0 + gw * gi;
    g.bars.forEach((b, bi) => {
      const cx = gx + gw * (bi === 0 ? 0.27 : 0.73), bw = 60;
      o.push(`<rect x="${f1(cx - bw / 2)}" y="${f1(Y(b.i))}" width="${bw}" height="${f1(Y1 - Y(b.i))}" style="fill:${bi === 0 ? 'var(--tsa-a2)' : 'var(--tsa-a1)'}"/>`);
      o.push(`<text x="${f1(cx)}" y="${f1(Y(b.i) - 9)}" font-size="18" font-weight="700" text-anchor="middle" style="fill:currentColor;${HALO}">${b.i}</text>`);
      o.push(`<text x="${f1(cx)}" y="${Y1 + 22}" font-size="14" font-weight="600" text-anchor="middle" fill="currentColor">${esc(b.name)}</text>`);
      o.push(`<text x="${f1(cx)}" y="${Y1 + 41}" font-size="14" text-anchor="middle" style="fill:var(--tsa-muted)">${esc(`${num(b.v, lang)}${NB}lb/in`)}</text>`);
      o.push(`<text x="${f1(cx)}" y="${Y1 + 59}" font-size="14" text-anchor="middle" style="fill:var(--tsa-muted)">${esc(b.n)}</text>`);
    });
    o.push(`<text x="${f1(gx + gw / 2)}" y="${Y1 + 92}" font-size="16" font-weight="700" text-anchor="middle" fill="currentColor">${esc(g.head)}</text>`);
    o.push(`<text x="${f1(gx + gw / 2)}" y="${Y1 + 112}" font-size="14" text-anchor="middle" style="fill:var(--tsa-muted)">${esc(g.sub)}</text>`);
  });
  o.push(`<line x1="${f1(X0 + gw)}" y1="${Y0 - 6}" x2="${f1(X0 + gw)}" y2="${Y1 + 118}" style="stroke:var(--tsa-grid);stroke-width:1.5;stroke-dasharray:4 4;fill:none"/>`);
  o.push(`</g>`);
  o.push(`</svg>`);
  const caption = T(
    `À gauche, la médiane de toutes nos fiches de chaque famille${NB}: une seule fiche synthétique sur ${fam.Synthetic.n} est alignée sur une mesure du laboratoire TWU, ${fam.Multifilament.aligned} multifilaments sur ${fam.Multifilament.n}. À droite, des mesures TWU du même protocole (51${NB}lb, balayage «${NB}Fast${NB}»)${NB}: les ${twu.synN}${NB}lignes dont l'intitulé contient «${NB}Synthetic${NB}» et les ${twu.multiLines}${NB}lignes des ${fam.Multifilament.aligned}${NB}multifilaments alignés, toutes jauges mesurées. On ne compare que des valeurs de même nature, jamais une fiche à une mesure. Graphique Tennis String Advisor, d'après notre base au ${AS_OF.fr} et le relevé TWU du 29${NB}septembre 2026, indices calculés avec la formule du configurateur.`,
    `Left: the median of all our product pages in each family; only one of the ${fam.Synthetic.n} synthetic gut pages is aligned on a TWU lab measurement, ${fam.Multifilament.aligned} of the ${fam.Multifilament.n} multifilament pages. Right: TWU measurements taken under the same protocol (51${NB}lb, “Fast” swing): the ${twu.synN} entries whose name contains “Synthetic”, and the ${twu.multiLines} entries of the ${fam.Multifilament.aligned} aligned multifilaments, every gauge measured. Only values of the same kind are compared, never a product page against a measurement. Chart by Tennis String Advisor, based on our database as of ${AS_OF.en} and the TWU survey of September 29, 2026, indices calculated with the configurator's formula.`,
  );
  return `<figure class="tsa-fig">\n${o.join('\n')}\n<figcaption>${caption}</figcaption>\n</figure>`;
}

function renderPassage(fa: Facts, lang: Lang): string {
  const T = (fr: string, en: string) => (lang === 'fr' ? fr : en);
  const W = 640, X0 = 250, X1 = 610, Y0 = 92, ROW = 46;
  const I0 = 15, I1 = 36;
  const X = (i: number) => X0 + ((i - I0) / (I1 - I0)) * (X1 - X0);
  const { fam } = fa;
  const rows = [
    { fr: 'Polyester médian', en: 'Median polyester', type: 'Polyester', kg: 24, c: 'var(--tsa-a2)' },
    { fr: 'Polyester médian', en: 'Median polyester', type: 'Polyester', kg: 22, c: 'var(--tsa-a2)' },
    { fr: 'Polyester médian', en: 'Median polyester', type: 'Polyester', kg: 20, c: 'var(--tsa-a2)' },
    { fr: 'Synthétique médian', en: 'Median synthetic gut', type: 'Synthetic', kg: 24, c: 'var(--tsa-a3)' },
    { fr: 'Multifilament médian', en: 'Median multifilament', type: 'Multifilament', kg: 24, c: 'var(--tsa-a1)' },
  ].map((r) => ({ ...r, i: idx(fam[r.type].med, r.kg) }));
  const Y1 = Y0 + ROW * rows.length;
  const H = Y1 + 120;
  const id = `fig-mono-multi-passage-${lang}`;
  const desc = rows.map((r) => T(`${r.fr.toLowerCase()} à ${r.kg} kg : ${r.i} (${tierName(r.i, 'fr').toLowerCase()})`, `${r.en.toLowerCase()} at ${lb(r.kg)} lb: ${r.i} (${tierName(r.i, 'en').toLowerCase()})`));
  const sens = ARM_ALERT_RCS.sensitive, std = ARM_ALERT_RCS.standard;
  const title = T(
    `Indice RCS, raquette de RA ${DEFAULT_RACQUET_RA} : ${desc.join(' ; ')}. Seuils d'alerte bras du configurateur : ${sens} (bras sensible) et ${std}.`,
    `RCS index, racquet with an RA of ${DEFAULT_RACQUET_RA}: ${desc.join('; ')}. Configurator arm alert thresholds: ${sens} (sensitive arm) and ${std}.`,
  );
  const o: string[] = [];
  o.push(`<svg class="tsa-schema" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="${id}"><title id="${id}">${esc(title)}</title>`);
  o.push(`<g font-family="${FONT}">`);
  o.push(`<text x="8" y="28" font-size="20" font-weight="600" fill="currentColor">${esc(T('Baisser la tension ou changer de famille ?', 'Drop the tension or change family?'))}</text>`);
  o.push(`<text x="8" y="54" font-size="17" style="fill:var(--tsa-muted)">${esc(T(`Indice RCS, raquette de RA${NB}${DEFAULT_RACQUET_RA}`, `RCS index, RA${NB}${DEFAULT_RACQUET_RA} racquet`))}</text>`);
  for (let i = 15; i <= 35; i += 5) {
    o.push(`<line x1="${f1(X(i))}" y1="${Y0 - 8}" x2="${f1(X(i))}" y2="${Y1}" style="stroke:var(--tsa-grid);stroke-width:1;fill:none"/>`);
    o.push(`<text x="${f1(X(i))}" y="${Y1 + 20}" font-size="15" text-anchor="middle" style="fill:var(--tsa-muted)">${i}</text>`);
  }
  rows.forEach((r, k) => {
    const y = Y0 + ROW * k;
    o.push(`<text x="${X0 - 10}" y="${y + 17}" font-size="15" font-weight="600" text-anchor="end" fill="currentColor">${esc(T(r.fr, r.en))}</text>`);
    o.push(`<text x="${X0 - 10}" y="${y + 35}" font-size="14" text-anchor="end" style="fill:var(--tsa-muted)">${esc(T(`${num(fam[r.type].med, 'fr')}${NB}lb/in, ${r.kg}${NB}kg`, `${num(fam[r.type].med, 'en')}${NB}lb/in, ${lb(r.kg)}${NB}lb`))}</text>`);
    o.push(`<rect x="${X0}" y="${y + 6}" width="${f1(X(r.i) - X0)}" height="28" style="fill:${r.c}"/>`);
    o.push(`<text x="${f1(X(r.i) + 8)}" y="${y + 26}" font-size="17" font-weight="700" fill="currentColor" style="${HALO}">${r.i}</text>`);
  });
  o.push(`<line x1="${f1(X(sens))}" y1="${Y0 - 8}" x2="${f1(X(sens))}" y2="${Y1}" style="stroke:var(--tsa-a4);stroke-width:2;stroke-dasharray:7 5;fill:none"/>`);
  o.push(`<line x1="${f1(X(std))}" y1="${Y0 - 8}" x2="${f1(X(std))}" y2="${Y1}" style="stroke:var(--tsa-a4);stroke-width:2;fill:none"/>`);
  let ly = Y1 + 56;
  o.push(`<line x1="8" y1="${ly - 6}" x2="40" y2="${ly - 6}" style="stroke:var(--tsa-a4);stroke-width:2;stroke-dasharray:7 5"/>`);
  o.push(`<text x="50" y="${ly}" font-size="16" fill="currentColor">${T(`${sens}${NB}: seuil d'alerte bras sensible`, `${sens}: sensitive-arm alert`)}</text>`);
  o.push(`<line x1="340" y1="${ly - 6}" x2="372" y2="${ly - 6}" style="stroke:var(--tsa-a4);stroke-width:2"/>`);
  o.push(`<text x="382" y="${ly}" font-size="16" fill="currentColor">${T(`${std}${NB}: alerte pour tous`, `${std}: alert for everyone`)}</text>`);
  ly += 30;
  o.push(`<text x="8" y="${ly}" font-size="15" style="fill:var(--tsa-muted)">${esc(T('Plus l\'indice est bas, moins le montage est ferme.', 'The lower the index, the less firm the setup.'))}</text>`);
  o.push(`</g>`);
  o.push(`</svg>`);
  const dPoly = rows[0].i - rows[2].i, dMulti = rows[0].i - rows[4].i;
  const caption = T(
    `Sur une même raquette (RA${NB}${DEFAULT_RACQUET_RA}), baisser le polyester médian de 24 à 20${NB}kg retire ${dPoly}${NB}points d'indice ; passer au multifilament médian à 24${NB}kg en retire ${dMulti}. Rigidités médianes de nos fiches (toutes ne sont pas des mesures de laboratoire). Graphique Tennis String Advisor, d'après notre base au ${AS_OF.fr}, indices calculés avec la formule du configurateur.`,
    `On the same racquet (RA${NB}${DEFAULT_RACQUET_RA}), dropping the median polyester from ${lb(24)} to ${lb(20)}${NB}lb (24 to 20${NB}kg) takes ${dPoly}${NB}points off the index; switching to the median multifilament at ${lb(24)}${NB}lb takes off ${dMulti}. Median stiffness of our product pages (not all of them are lab measurements). Chart by Tennis String Advisor, based on our database as of ${AS_OF.en}, indices calculated with the configurator's formula.`,
  );
  return `<figure class="tsa-fig">\n${o.join('\n')}\n<figcaption>${caption}</figcaption>\n</figure>`;
}

const render = (fa: Facts, kind: Kind, lang: Lang) => (kind === 'synthetique' ? renderSynthetic(fa, lang) : renderPassage(fa, lang));
const KINDS: Kind[] = ['synthetique', 'passage'];
const START = (k: Kind) => `<!-- figure-mono-multi:${k}:debut`;
const END = (k: Kind) => `<!-- figure-mono-multi:${k}:fin -->`;

function main() {
  const args = process.argv.slice(2);
  const fa = facts();
  const pv = args.indexOf('--preview');
  if (pv !== -1) {
    const dir = args[pv + 1];
    if (!dir) throw new Error('--preview <dossier>');
    mkdirSync(dir, { recursive: true });
    const css = readFileSync(join(ROOT, 'public/blog/blog-figures.css'), 'utf8');
    for (const theme of ['clair', 'sombre'] as const) {
      for (const w of [800, 358]) {
        const body = TARGETS.flatMap((t) => KINDS.map((k) => `<div style="max-width:${w}px">${render(fa, k, t.lang)}</div>`)).join('\n');
        const page = `<!doctype html><html class="${theme === 'sombre' ? 'dark' : ''}"><head><meta charset="utf-8"><style>${css}\nbody{margin:16px;font-family:system-ui;background:${theme === 'sombre' ? '#111827' : '#f9fafb'};color:${theme === 'sombre' ? '#f3f4f6' : '#1f2937'}}</style></head><body>${body}</body></html>`;
        writeFileSync(join(dir, `apercu-${theme}-${w}.html`), page);
      }
    }
    console.log(`aperçus écrits dans ${dir}`);
    return;
  }
  const check = args.includes('--check');
  let problems = 0;
  for (const t of TARGETS) {
    const path = join(ROOT, t.file);
    const raw = readFileSync(path, 'utf8');
    const crlf = raw.includes('\r\n');
    let html = raw.replace(/\r\n/g, '\n');
    if (!html.includes(POLY_RANGE_TEXT[t.lang])) { console.log(`  ECHEC ${t.file} : phrase « ${POLY_RANGE_TEXT[t.lang]} » absente`); problems++; }
    else console.log(`  OK    ${t.file} : indices extrêmes des polyesters (${EXPECTED.polyRange.min} à ${EXPECTED.polyRange.max}) conformes aux données`);
    for (const k of KINDS) {
      const a = html.indexOf(START(k)), b = html.indexOf(END(k));
      if (a < 0 || b < a) { console.log(`  ECHEC ${t.file} : repères « ${k} » absents`); problems++; continue; }
      const aEnd = html.indexOf('-->', a) + 3;
      const indent = (html.slice(aEnd, b).match(/\n([ \t]*)$/) ?? ['', ''])[1];
      const block = `\n${render(fa, k, t.lang)}\n${indent}`;
      if (check) {
        if (html.slice(aEnd, b) !== block) { console.log(`  ECHEC ${t.file} : graphique « ${k} » ne correspond plus aux données`); problems++; }
        else console.log(`  OK    ${t.file} : graphique « ${k} » conforme aux données`);
      } else {
        html = html.slice(0, aEnd) + block + html.slice(b);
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
