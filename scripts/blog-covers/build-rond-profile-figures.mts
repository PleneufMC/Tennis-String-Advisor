/**
 * Figures de l'article « cordage rond ou profilé » (FR + EN) — tirées du relevé TWU versionné et de la base.
 *
 * POURQUOI. L'article compare six paires rond / profilé sur l'indice « spin potential » de Tennis Warehouse
 * University (faits F19 à F24 de docs/redaction/quel-cordage-tennis-choisir.md). Les six se publient ENSEMBLE ou pas du
 * tout : deux d'entre elles vont dans l'autre sens. Les paires sont donc fixées ici, et le script échoue si l'une manque.
 *
 * TROIS BLOCS, entre des repères HTML posés une fois à la main dans chaque article :
 *     <!-- figure-rond-profile:<bloc>:debut … --> … <!-- figure-rond-profile:<bloc>:fin -->
 *   1. `comparaisons` : tableau des six paires (jauge, forme, indice TWU, écart) ;
 *   2. `graphique`    : les mêmes six paires et les deux premiers du classement, sur une seule échelle ;
 *   3. `fermete`      : indice RCS de six cordages sur deux raquettes, à 24 kg, seuils d'alerte dits.
 * Un bloc n'est jamais retouché à la main. Aucune rigidité dans 1 et 2 : celles de TWU, jauge par jauge, diffèrent de
 * plusieurs de nos fiches (Q-5 du dossier).
 *
 * D'OÙ VIENNENT LES CHIFFRES (aucun n'est saisi à la main) :
 *   - indice TWU, jauge : data/reference/twu-releve-complet.json (51 lb, Fast, relevé du 29/09/2026) ;
 *   - RA, rigidité, indice RCS, palier : src/data/, `calculateRCS`, `getStringRecommendation` ;
 *   - seuils d'alerte bras : `ARM_ALERT_RCS` (src/lib/advanced-rcs.ts).
 *   Décisions éditoriales : la liste des paires, des six cordages et des deux raquettes ; les formes viennent du dossier.
 *
 * USAGE (depuis la racine du dépôt) :
 *   npx tsx scripts/blog-covers/build-rond-profile-figures.mts           écrit les blocs des deux articles
 *   npx tsx scripts/blog-covers/build-rond-profile-figures.mts --check   exit 1 si un bloc, ou un chiffre du texte
 *                                                                        (voir `expectations`), ne colle plus aux sources
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { stringsDatabase, calculateRCS, getStringRecommendation } from '../../src/data/strings-database';
import { racquetsDatabase } from '../../src/data/racquets-database';
import { STRING_STIFFNESS_PROVENANCE } from '../../src/data/string-stiffness-provenance';
import { ARM_ALERT_RCS } from '../../src/lib/advanced-rcs';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
type Lang = 'fr' | 'en';
const TARGETS = [
  { lang: 'fr', file: 'public/blog/cordage-rond-ou-profile.html' },
  { lang: 'en', file: 'public/en/blog/shaped-vs-round-polyester-strings.html' },
] as const;

// ------------------------------------------------------------------ relevé TWU
type Twu = { name: string; material: string | null; gaugeNominalMm: number; spinPotential: number | null; model: string; suffix: string | null };
const survey = JSON.parse(readFileSync(join(ROOT, 'data/reference/twu-releve-complet.json'), 'utf8')) as {
  retrieved: string; conditions: { refTensionLbs: number; swingSpeed: string }; records: Twu[];
};
if (survey.retrieved !== '2026-09-29' || survey.conditions.refTensionLbs !== 51 || survey.conditions.swingSpeed !== 'Fast')
  throw new Error('relevé TWU changé : relire la date et les conditions citées dans les articles');
const twu = (name: string): number => {
  const hits = survey.records.filter((r) => r.name === name);
  if (hits.length !== 1 || hits[0].spinPotential === null) throw new Error(`ligne TWU absente ou ambiguë : ${name}`);
  return hits[0].spinPotential;
};

type Shape = 'round' | 'plain' | 'square' | 'pentagon' | 'hexagon';
const SHAPES: Record<Shape, Record<Lang, string>> = {
  round: { fr: 'rond', en: 'round' },
  plain: { fr: 'version non profilée', en: 'unshaped version' },
  square: { fr: 'carré', en: 'square' },
  pentagon: { fr: 'cinq arêtes', en: 'five-sided' },
  hexagon: { fr: 'six arêtes', en: 'six-sided' },
};
type Side = { label: string; twu: string; mm: number; shape: Shape };
/** Les six paires F19 à F24, dans l'ordre du dossier. La jauge de « Hyper-G 16 » est mal lue dans le relevé (16) : 1,30, fait F19. */
const PAIRS: { brand: string; round: Side; shaped: Side }[] = [
  { brand: 'Solinco', round: { label: 'Hyper-G Round', twu: 'Solinco Hyper-G 16 Round (1.30)', mm: 1.3, shape: 'round' }, shaped: { label: 'Hyper-G', twu: 'Solinco Hyper-G 16', mm: 1.3, shape: 'square' } },
  { brand: 'Toroline', round: { label: 'O-Toro Snap', twu: 'Toroline O-TORO Snap 16L (1.25)', mm: 1.25, shape: 'round' }, shaped: { label: 'O-Toro', twu: 'Toroline O-Toro 17 (1.23)', mm: 1.23, shape: 'hexagon' } },
  { brand: 'Toroline', round: { label: 'O-Toro Snap', twu: 'Toroline O-TORO Snap 16L (1.25)', mm: 1.25, shape: 'round' }, shaped: { label: 'O-Toro Spin', twu: 'Toroline O-Toro Spin 17 (1.23)', mm: 1.23, shape: 'pentagon' } },
  { brand: 'Luxilon', round: { label: 'ALU Power', twu: 'Luxilon ALU Power 125/16L', mm: 1.25, shape: 'round' }, shaped: { label: 'ALU Power Spin', twu: 'Luxilon Big Banger ALU Power Spin 127/16', mm: 1.27, shape: 'pentagon' } },
  { brand: 'Wilson', round: { label: 'Revolve', twu: 'Wilson Revolve 16 (1.30)', mm: 1.3, shape: 'plain' }, shaped: { label: 'Revolve Spin', twu: 'Wilson Revolve Spin 16', mm: 1.3, shape: 'pentagon' } },
  { brand: 'Head', round: { label: 'Sonic Pro', twu: 'Head Sonic Pro 16', mm: 1.3, shape: 'round' }, shaped: { label: 'Sonic Pro Edge', twu: 'Head Sonic Pro Edge 16', mm: 1.3, shape: 'pentagon' } },
];
const TOPS = [
  { label: 'Weiss Cannon Ultra Cable', twu: 'Weiss Cannon Ultra Cable 17 (1.23)', shape: 'square' as Shape },
  { label: 'Völkl V-Square', twu: 'Volkl V-Square 16 (1.30)', shape: 'square' as Shape },
];

// ------------------------------------------------------------------ base et moteur
const RACQUETS = ['yonex-vcore-100', 'head-extreme-mp-2026'] as const;
const STRINGS = ['toroline-o-toro-snap', 'toroline-o-toro-spin', 'head-lynx', 'solinco-hyper-g', 'head-lynx-tour', 'solinco-tour-bite'] as const;
const STRING_SHAPE: Record<string, Shape> = {
  'toroline-o-toro-snap': 'round', 'toroline-o-toro-spin': 'pentagon', 'head-lynx': 'round',
  'solinco-hyper-g': 'square', 'head-lynx-tour': 'hexagon', 'solinco-tour-bite': 'square',
};
/** Fiches Toroline : alignées sur TWU, source en commentaire de la base (réponse de tsa-core à Q-4 du dossier). */
const TWU_BY_COMMENT = new Set(['toroline-o-toro-snap', 'toroline-o-toro-spin']);
const KG = 24;
const str = (id: string) => { const s = stringsDatabase.find((x) => x.id === id); if (!s) throw new Error(`cordage absent : ${id}`); return s; };
const rac = (id: string) => { const r = racquetsDatabase.find((x) => x.id === id); if (!r || r.stiffness == null) throw new Error(`raquette absente ou sans RA : ${id}`); return r; };
const aligned = (id: string) => STRING_STIFFNESS_PROVENANCE[id]?.status === 'appliquee' || TWU_BY_COMMENT.has(id);
const rcs = (stringId: string, racquetId: string) => Math.round(calculateRCS(rac(racquetId).stiffness as number, str(stringId).stiffness, KG));
const LEVEL: Record<string, Record<Lang, string>> = {
  'Très Confortable': { fr: 'Très confortable', en: 'Very Comfortable' }, Confortable: { fr: 'Confortable', en: 'Comfortable' },
  Standard: { fr: 'Standard', en: 'Standard' }, Ferme: { fr: 'Ferme', en: 'Firm' }, 'Très Ferme': { fr: 'Très ferme', en: 'Very Firm' },
};
const level = (n: number, l: Lang) => LEVEL[getStringRecommendation(n).level][l];

// ------------------------------------------------------------------ rendu
const num = (n: number, l: Lang, d = 1) => (l === 'fr' ? n.toFixed(d).replace('.', ',') : n.toFixed(d));
const stiff = (n: number, l: Lang) => (l === 'fr' ? String(n).replace('.', ',') : String(n));
const gap = (n: number, l: Lang) => `${n > 0 ? '+' : '−'}${num(Math.abs(n), l)}`;
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const diff = (p: (typeof PAIRS)[number]) => Math.round((twu(p.shaped.twu) - twu(p.round.twu)) * 10) / 10;

function comparisons(l: Lang): string {
  const h = l === 'fr' ? ['Rond', 'Indice', 'Profilé', 'Indice', 'Écart'] : ['Round', 'Index', 'Shaped', 'Index', 'Gap'];
  const cell = (brand: string, s: Side) => `${brand} ${esc(s.label)} ${num(s.mm, l, 2)}${s.shape === 'round' ? '' : ` (${SHAPES[s.shape][l]})`}`;
  const rows = PAIRS.map((p) => `            <tr><td>${cell(p.brand, p.round)}</td><td>${num(twu(p.round.twu), l)}</td><td>${cell(p.brand, p.shaped)}</td><td>${num(twu(p.shaped.twu), l)}</td><td><strong>${gap(diff(p), l)}</strong></td></tr>`);
  const note = l === 'fr'
    ? 'Indice de potentiel d\'effet mesuré par le laboratoire TWU (Tennis Warehouse University) sur la jauge indiquée, en mm, à 51&nbsp;lb&nbsp;; relevé du 29&nbsp;septembre 2026. Écart&nbsp;: profilé moins rond. Formes d\'après les pages de deux revendeurs, Tennis Warehouse et Holabird Sports&nbsp;; pour l\'O-Toro, Tennis Warehouse écrit «&nbsp;hexagonale&nbsp;» dans son guide et «&nbsp;pentagonale&nbsp;» dans un essai.'
    : 'Spin potential index measured by the TWU lab (Tennis Warehouse University) on the gauge shown, in mm, at 51&nbsp;lb; data retrieved September 29, 2026. Gap: shaped minus round. Shapes come from two retailers\' pages, Tennis Warehouse and Holabird Sports; for O-Toro, Tennis Warehouse says hexagonal in its guide and pentagonal in a playtest.';
  return `      <div class="overflow-x-auto">
        <table>
          <thead>
            <tr>${h.map((x) => `<th scope="col">${x}</th>`).join('')}</tr>
          </thead>
          <tbody>
${rows.join('\n')}
          </tbody>
        </table>
      </div>
      <p class="table-note">${note}</p>`;
}

function chart(l: Lang): string {
  const W = 560, X0 = 40, X1 = 530, MIN = 4, MAX = 12;
  const x = (v: number) => X0 + ((v - MIN) / (MAX - MIN)) * (X1 - X0);
  const Y0 = 78, PITCH = 62, rowsN = PAIRS.length + TOPS.length;
  const yAxis = Y0 + rowsN * PITCH - 6, H = yAxis + 58;
  const values = [...PAIRS.flatMap((p) => [twu(p.round.twu), twu(p.shaped.twu)]), ...TOPS.map((t) => twu(t.twu))];
  if (Math.min(...values) < MIN || Math.max(...values) > MAX) throw new Error('une valeur sort de l\'échelle du graphique');
  const f = (n: number) => n.toFixed(1);
  const dot = (v: number, y: number) => `<circle cx="${f(x(v))}" cy="${y}" r="8" style="fill:var(--tsa-card);stroke:var(--tsa-a3);stroke-width:4"/>`;
  const sq = (v: number, y: number) => `<rect x="${f(x(v) - 8)}" y="${y - 8}" width="16" height="16" style="fill:var(--tsa-a1)"/>`;
  const val = (v: number, y: number, side: -1 | 1) => `<text x="${f(x(v) + side * 14)}" y="${y + 6}" font-size="17" font-weight="700" text-anchor="${side < 0 ? 'end' : 'start'}" fill="currentColor">${num(v, l)}</text>`;
  const o: string[] = [];
  const L = l === 'fr'
    ? { round: 'rond', shaped: 'profilé', axis: 'Indice TWU de potentiel d\'effet', top: 'les deux premiers du relevé, sans version ronde' }
    : { round: 'round', shaped: 'shaped', axis: 'TWU spin potential index', top: 'the top two in the data, no round version' };
  o.push(`<circle cx="${X0}" cy="24" r="8" style="fill:var(--tsa-card);stroke:var(--tsa-a3);stroke-width:4"/><text x="${X0 + 16}" y="30" font-size="17" fill="currentColor">${L.round}</text>`);
  o.push(`<rect x="${X0 + 92}" y="16" width="16" height="16" style="fill:var(--tsa-a1)"/><text x="${X0 + 116}" y="30" font-size="17" fill="currentColor">${L.shaped}</text>`);
  for (let v = MIN; v <= MAX; v += 2) {
    o.push(`<line x1="${f(x(v))}" y1="46" x2="${f(x(v))}" y2="${yAxis}" style="stroke:var(--tsa-grid);stroke-width:1;fill:none"/>`);
    o.push(`<text x="${f(x(v))}" y="${yAxis + 20}" font-size="16" text-anchor="middle" style="fill:var(--tsa-muted)">${v}</text>`);
  }
  o.push(`<text x="${(X0 + X1) / 2}" y="${yAxis + 46}" font-size="16" text-anchor="middle" style="fill:var(--tsa-muted)">${L.axis}</text>`);
  const name = (t: string, y: number) => `<text x="${X0 - 28}" y="${y - 18}" font-size="16" font-weight="600" fill="currentColor" style="paint-order:stroke;stroke:var(--tsa-card);stroke-width:5px">${esc(t)}</text>`;
  PAIRS.forEach((p, i) => {
    const y = Y0 + i * PITCH + 8, a = twu(p.round.twu), b = twu(p.shaped.twu);
    o.push(name(`${p.brand} : ${p.round.label} / ${p.shaped.label}`.replace(' : ', l === 'fr' ? ' : ' : ': '), y));
    o.push(`<line x1="${f(x(a))}" y1="${y}" x2="${f(x(b))}" y2="${y}" style="stroke:var(--tsa-muted);stroke-width:3;fill:none"/>`);
    o.push(dot(a, y), sq(b, y), val(a, y, a < b ? -1 : 1), val(b, y, a < b ? 1 : -1));
  });
  TOPS.forEach((t, i) => {
    const y = Y0 + (PAIRS.length + i) * PITCH + 20, v = twu(t.twu);
    if (i === 0) o.push(`<line x1="${X0 - 28}" y1="${y - 42}" x2="${X1 + 14}" y2="${y - 42}" style="stroke:var(--tsa-muted);stroke-width:1;fill:none;stroke-dasharray:4 4"/>`);
    o.push(name(`${t.label} (${SHAPES[t.shape][l]})`, y), sq(v, y), val(v, y, -1));
  });
  const desc = PAIRS.map((p) => `${p.round.label} ${num(twu(p.round.twu), l)}, ${p.shaped.label} ${num(twu(p.shaped.twu), l)}`).join(' ; ') + ' ; ' + TOPS.map((t) => `${t.label} ${num(twu(t.twu), l)}`).join(', ');
  const title = l === 'fr' ? `Indice TWU de potentiel d'effet, rond puis profilé : ${desc}` : `TWU spin potential index, round then shaped: ${desc.replace(/ ; /g, '; ')}`;
  const cap = l === 'fr'
    ? 'Six comparaisons, dans cinq marques, puis, sous le trait, les deux premiers du relevé, tous deux carrés. Le profilé est tantôt devant, tantôt derrière. Wilson Revolve&nbsp;: version non profilée. Graphique Tennis String Advisor, d\'après les mesures de Tennis Warehouse University (51&nbsp;lb, relevé du 29&nbsp;septembre 2026).'
    : 'Six sibling pairs and, below the line, the top two strings in the data, both square. The shaped string is sometimes ahead, sometimes behind. Wilson Revolve: unshaped version. Chart by Tennis String Advisor, from Tennis Warehouse University measurements (51&nbsp;lb, retrieved September 29, 2026).';
  const id = `fig-rond-profile-indices-${l}`;
  return `      <figure class="tsa-fig">
        <svg class="tsa-schema" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="${id}" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif"><title id="${id}">${esc(title)}</title>
${o.join('\n')}
        </svg>
        <figcaption>${cap}</figcaption>
      </figure>`;
}

function firmness(l: Lang): string {
  const [a, b] = RACQUETS.map(rac);
  const rl = (r: typeof a) => `${r.brand} ${r.model} ${r.variant} (RA&nbsp;${r.stiffness})`;
  const rUrl = (id: string) => (l === 'fr' ? `/racquets/${id}` : `/en/racquets/${id}.html`);
  const sUrl = (id: string) => (l === 'fr' ? `/tennis-strings/${id}` : `/en/strings/${id}.html`);
  const cellR = (n: number) => `<strong>${n}</strong> ${level(n, l)}`;
  const rows = STRINGS.map((id) => {
    const s = str(id);
    return `            <tr><td><a href="${sUrl(id)}">${esc(s.brand)} ${esc(s.model)}</a> (${SHAPES[STRING_SHAPE[id]][l]})</td><td>${stiff(s.stiffness, l)}${aligned(id) ? '&nbsp;†' : ''}</td><td>${cellR(rcs(id, a.id))}</td><td>${cellR(rcs(id, b.id))}</td></tr>`;
  });
  const h1 = l === 'fr' ? ['Cordage', 'Rigidité (lb/in)'] : ['String', 'Stiffness (lb/in)'];
  const T = ARM_ALERT_RCS;
  const note = l === 'fr'
    ? `Indice RCS à ${KG}&nbsp;kg, plein tamis, calculé sur nos fiches au 29&nbsp;décembre 2026. <strong>Dès ${T.sensitive}</strong>, le configurateur affiche une alerte si le bras est déclaré sensible&nbsp;; <strong>dès ${T.standard}</strong>, pour tous les profils. †&nbsp;Rigidité alignée sur une mesure du laboratoire TWU&nbsp;; quand la fiche regroupe plusieurs jauges, c'est celle de la jauge la plus rigide mesurée. Celle du Tour Bite n'est pas alignée sur une mesure TWU.`
    : `RCS index at 53&nbsp;lb (${KG}&nbsp;kg), full bed, computed from our product pages as of December 29, 2026. <strong>From ${T.sensitive}</strong>, the configurator shows an alert if the arm is declared sensitive; <strong>from ${T.standard}</strong>, for every profile. †&nbsp;Stiffness aligned with a TWU lab measurement; when a product page covers several gauges, it is the stiffest gauge measured. Tour Bite's is not aligned with a TWU measurement.`;
  return `      <div class="overflow-x-auto">
        <table>
          <thead>
            <tr><th scope="col">${h1[0]}</th><th scope="col">${h1[1]}</th><th scope="col"><a href="${rUrl(a.id)}" style="color:inherit">${rl(a)}</a></th><th scope="col"><a href="${rUrl(b.id)}" style="color:inherit">${rl(b)}</a></th></tr>
          </thead>
          <tbody>
${rows.join('\n')}
          </tbody>
        </table>
      </div>
      <p class="table-note">${note}</p>`;
}

// ------------------------------------------------------------------ chiffres du texte
/** Phrases des articles qui portent un chiffre calculable : cherchées telles quelles (espaces insécables ramenées à l'espace). */
function expectations(l: Lang): string[] {
  const byModel = new Map<string, Twu[]>();
  for (const r of survey.records) if (r.material === 'Polyester' && r.spinPotential !== null) byModel.set(r.model, [...(byModel.get(r.model) ?? []), r]);
  const spreads = [...byModel.values()].filter((v) => new Set(v.map((r) => r.gaugeNominalMm)).size >= 2)
    .map((v) => Math.max(...v.map((r) => r.spinPotential as number)) - Math.min(...v.map((r) => r.spinPotential as number))).sort((p, q) => p - q);
  const med = spreads.length % 2 ? spreads[(spreads.length - 1) / 2] : (spreads[spreads.length / 2 - 1] + spreads[spreads.length / 2]) / 2;
  const hg = ['Solinco Hyper-G 16', 'Solinco Hyper-G 16L (1.25)', 'Solinco Hyper-G 17 (1.20)', 'Solinco Hyper-G 18 (1.15)'].map(twu);
  if (hg[1] !== hg[2]) throw new Error('Hyper-G 1,25 et 1,20 : le texte les donne égales');
  const top = [...survey.records].filter((r) => r.spinPotential !== null).sort((p, q) => (q.spinPotential as number) - (p.spinPotential as number));
  if (top[0].name !== TOPS[0].twu || top[1].name !== TOPS[1].twu) throw new Error('les deux premiers du relevé ont changé');
  const ahead = PAIRS.filter((p) => diff(p) > 0).length;
  if (ahead !== 2) throw new Error(`profilé devant ${ahead} fois sur 6 : relire le texte`);
  const n = (v: number) => num(v, l);
  const [vc, ex] = RACQUETS;
  return l === 'fr'
    ? [
        `${n(hg[0])} en 1,30, ${n(hg[1])} en 1,25 et en 1,20, ${n(hg[3])} en 1,15`,
        `${spreads.length} polyesters mesurés en au moins deux jauges, l'écart médian est de ${n(med)}`,
        `Weiss Cannon Ultra Cable (${n(twu(TOPS[0].twu))})`, `Völkl V-Square (${n(twu(TOPS[1].twu))})`,
        `O-Toro Snap, à ${n(twu(PAIRS[1].round.twu))}`,
        `le Revolve Spin est à ${n(twu(PAIRS[4].shaped.twu))} et l'ALU Power Spin à ${n(twu(PAIRS[3].shaped.twu))}`,
        ...['head-lynx', 'head-lynx-tour', 'toroline-o-toro-spin'].map((id) => `(${stiff(str(id).stiffness, l)} lb/in), donne ${rcs(id, vc)}`),
        `le Hyper-G y est à ${rcs('solinco-hyper-g', vc)}`,
        `indice ${rcs('babolat-rpm-team', vc)} sur la VCORE 100 et ${rcs('babolat-rpm-team', ex)} sur l'Extreme MP`,
        `(${rcs('head-lynx', vc)})`, `(${rcs('toroline-o-toro-snap', vc)})`, `(${rcs('toroline-o-toro-spin', vc)})`,
        `passe à ${rcs('head-lynx-tour', vc)}`, `à ${rcs('solinco-tour-bite', vc)}`,
      ]
    : [
        `${n(hg[0])} in 1.30, ${n(hg[1])} in 1.25 and 1.20, ${n(hg[3])} in 1.15`,
        `${spreads.length} polys measured in at least two gauges, the median spread is ${n(med)}`,
        `Weiss Cannon Ultra Cable (${n(twu(TOPS[0].twu))})`, `Völkl V-Square (${n(twu(TOPS[1].twu))})`,
        `O-Toro Snap, at ${n(twu(PAIRS[1].round.twu))}`,
        `Revolve Spin sits at ${n(twu(PAIRS[4].shaped.twu))} and ALU Power Spin at ${n(twu(PAIRS[3].shaped.twu))}`,
        ...['head-lynx', 'head-lynx-tour', 'toroline-o-toro-spin'].map((id) => `(${stiff(str(id).stiffness, l)} lb/in) gives ${rcs(id, vc)}`),
        `Hyper-G sits at ${rcs('solinco-hyper-g', vc)}`,
        `index of ${rcs('babolat-rpm-team', vc)} on the VCORE 100 and ${rcs('babolat-rpm-team', ex)} on the Extreme MP`,
        `(${rcs('head-lynx', vc)})`, `(${rcs('toroline-o-toro-snap', vc)})`, `(${rcs('toroline-o-toro-spin', vc)})`,
        `moves up to ${rcs('head-lynx-tour', vc)}`, `to ${rcs('solinco-tour-bite', vc)}`,
      ];
}

// ------------------------------------------------------------------ écriture ou contrôle
const BLOCKS = { comparaisons: comparisons, graphique: chart, fermete: firmness } as const;
const check = process.argv.includes('--check');
let errors = 0;
for (const { lang, file } of TARGETS) {
  const path = join(ROOT, file);
  let html = readFileSync(path, 'utf8').replace(/\r\n/g, '\n');
  const before = html;
  for (const [name, render] of Object.entries(BLOCKS)) {
    const re = new RegExp(`(<!-- figure-rond-profile:${name}:debut[^>]*-->\\n)[\\s\\S]*?(\\n[ ]*<!-- figure-rond-profile:${name}:fin -->)`, 'g');
    if ((html.match(re) ?? []).length !== 1) throw new Error(`${file} : repères du bloc « ${name} » absents ou doublés`);
    html = html.replace(re, (_m, a: string, b: string) => a + render(lang) + b);
  }
  if (check && html !== before) { errors++; console.error(`ECHEC ${file} : un bloc ne correspond plus aux sources`); }
  if (!check && html !== before) { writeFileSync(path, html); console.log(`écrit ${file}`); }
  const flat = html.replace(/<[^>]+>/g, '').replace(/&nbsp;|\u00a0/g, ' ').replace(/\s+/g, ' ');
  for (const e of expectations(lang)) if (!flat.includes(e)) { errors++; console.error(`ECHEC ${file} : texte attendu absent : « ${e} »`); }
}
if (errors) process.exit(1);
console.log(check ? 'conforme : blocs et chiffres du texte (FR et EN)' : 'blocs à jour');
