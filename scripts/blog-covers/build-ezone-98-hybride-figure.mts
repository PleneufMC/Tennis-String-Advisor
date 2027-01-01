/**
 * Tableau et graphique « EZONE 98 : polyester intégral ou hybride » de l'article des meilleures raquettes 2026
 * (FR + EN), section 6 — tirés de la base et du moteur de l'indice.
 *
 * POURQUOI. La section répond à « quel indice attendre d'une EZONE 98 en hybride multifilament / polyester ? ». Pour
 * quatre couples, elle montre l'indice du polyester intégral, des deux sens de l'hybride et du multifilament intégral.
 * Dossier : docs/redaction/meilleures-raquettes-tennis-2026-ezone-98-hybride.md (faits F5 à F11).
 *
 * D'OÙ VIENNENT LES CHIFFRES (aucun n'est saisi à la main dans les deux blocs) :
 *   - RA de la fiche et rigidités : `racquetsDatabase`, `stringsDatabase` (src/data/) ; le script ÉCHOUE si un cordage
 *     n'a pas le statut `appliquee` (rigidité alignée sur une mesure TWU, le † des articles) ;
 *   - indices : `setupFirmnessIndex`, la fonction du configurateur ; paliers : `getStringRecommendation` ;
 *     seuils d'alerte bras : `ARM_ALERT_RCS`.
 *   `--check` relit aussi les phrases de l'article qui citent ces chiffres (`expectations`). Le décompte des 665 couples
 *   (F8, F9) est recalculé par la même définition du † que build-hybride-figures.mts.
 *
 *   npx --yes tsx scripts/blog-covers/build-ezone-98-hybride-figure.mts            écrit les blocs des 2 articles
 *   npx --yes tsx scripts/blog-covers/build-ezone-98-hybride-figure.mts --check    exit 1 si un bloc ou une phrase diffère
 *
 * Changer AS_OF quand on relance le script après un changement de la base.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { stringsDatabase, getStringRecommendation, type TennisString } from '../../src/data/strings-database';
import { STRING_STIFFNESS_PROVENANCE } from '../../src/data/string-stiffness-provenance';
import { racquetsDatabase } from '../../src/data/racquets-database';
import { setupFirmnessIndex, ARM_ALERT_RCS } from '../../src/lib/advanced-rcs';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
type Lang = 'fr' | 'en';
const AS_OF = { fr: '1<sup>er</sup> janvier 2027', en: 'January 1, 2027' };
const KG = 24;
const RACQUET_ID = 'yonex-ezone-98';
/** [polyester, multifilament], du plus grand au plus petit écart de rigidité */
const PAIRS = [
  ['luxilon-4g', 'wilson-nxt'],
  ['tecnifibre-razor-code', 'tecnifibre-x-one-biphase'],
  ['tecnifibre-ice-code', 'tecnifibre-nrg2'],
  ['luxilon-alu-power-soft', 'tecnifibre-x-one-biphase'],
] as const;
const TARGETS = [
  { lang: 'fr', file: 'public/blog/meilleures-raquettes-tennis-2026.html' },
  { lang: 'en', file: 'public/en/blog/best-tennis-racquets-2026.html' },
] as const;
const BLOCKS = ['tableau', 'graphique'] as const;

const DB = stringsDatabase as TennisString[];
const get = (id: string) => {
  const s = DB.find((x) => x.id === id);
  if (!s) throw new Error(`cordage absent : ${id}`);
  return s;
};
const racquet = racquetsDatabase.find((r) => r.id === RACQUET_ID);
if (!racquet || typeof racquet.stiffness !== 'number') throw new Error(`fiche ou RA absent : ${RACQUET_ID}`);
const RA = racquet.stiffness;
const index = (m: TennisString, c?: TennisString, tm = KG, tc = KG) =>
  setupFirmnessIndex({
    racquetStiffness: RA,
    mainStringStiffness: m.stiffness,
    mainTension: tm,
    ...(c ? { crossStringStiffness: c.stiffness, crossTension: tc } : {}),
  }).rcs;

const rows = PAIRS.map(([p, m]) => {
  const poly = get(p), multi = get(m);
  for (const s of [poly, multi]) {
    if (STRING_STIFFNESS_PROVENANCE[s.id]?.status !== 'appliquee') throw new Error(`${s.id} : rigidité non alignée sur TWU`);
  }
  if (poly.type !== 'Polyester' || multi.type !== 'Multifilament') throw new Error(`types inattendus : ${p} / ${m}`);
  return { poly, multi, full: index(poly), polyMains: index(poly, multi), multiMains: index(multi, poly), soft: index(multi) };
});
type Row = (typeof rows)[number];

/** Tous les couples polyester / multifilament mesurés où le polyester est le plus rigide (F8, F9). */
function grid() {
  const src = readFileSync(join(ROOT, 'src/data/strings-database.ts'), 'utf8').replace(/\r\n/g, '\n');
  const esc = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const measured = DB.filter((s) =>
    STRING_STIFFNESS_PROVENANCE[s.id]?.status === 'appliquee' ||
    (s.id !== 'toroline-absolute' && new RegExp(`Rigidité : TWU « ${esc(`${s.brand} ${s.model}`)} \\d`, 'i').test(src)));
  const g = { pairs: 0, dropMin: 99, dropMax: -99, invMin: 99, invMax: -99 };
  for (const p of measured.filter((s) => s.type === 'Polyester')) for (const m of measured.filter((s) => s.type === 'Multifilament')) {
    if (p.stiffness <= m.stiffness) continue;
    const h = index(p, m), drop = index(p) - h, inv = h - index(m, p);
    g.pairs++;
    g.dropMin = Math.min(g.dropMin, drop); g.dropMax = Math.max(g.dropMax, drop);
    g.invMin = Math.min(g.invMin, inv); g.invMax = Math.max(g.invMax, inv);
  }
  return g;
}

const NB = '&nbsp;';
const LEVEL: Record<string, [string, string]> = {
  'Très Confortable': ['très confortable', 'very comfortable'], Confortable: ['confortable', 'comfortable'],
  Standard: ['standard', 'standard'], Ferme: ['ferme', 'firm'], 'Très Ferme': ['très ferme', 'very firm'],
};
const level = (i: number, lang: Lang) => {
  const l = LEVEL[getStringRecommendation(i).level];
  if (!l) throw new Error(`palier inconnu : ${getStringRecommendation(i).level}`);
  return l[lang === 'fr' ? 0 : 1];
};
const num = (v: number, lang: Lang) => (lang === 'fr' ? String(v).replace('.', ',') : String(v));
const f1 = (v: number) => (Math.round(v * 10) / 10).toString();
const name = (s: TennisString) => `${s.brand} ${s.model}`;
const LB = (KG / 0.45359237).toFixed(1); // 52.9
const tension = (lang: Lang, nb = NB) => (lang === 'fr' ? `${KG}${nb}kg` : `${LB}${nb}lb (${KG}${nb}kg)`);

function table(lang: Lang): string {
  const T = (fr: string, en: string) => (lang === 'fr' ? fr : en);
  const link = (s: TennisString) => `<a href="${T(`/tennis-strings/${s.id}`, `/en/strings/${s.id}.html`)}">${name(s)}</a>${NB}† (${num(s.stiffness, lang)})`;
  const cell = (i: number, strong = false) => `<td>${strong ? `<strong>${i}</strong>` : i}, ${level(i, lang)}</td>`;
  const head = T(
    '<tr><th>Polyester / multifilament (lb/in)</th><th>Polyester intégral</th><th>Hybride, polyester en montants</th><th>Hybride, multifilament en montants</th><th>Multifilament intégral</th></tr>',
    '<tr><th>Polyester / multifilament (lb/in)</th><th>Full polyester</th><th>Hybrid, polyester mains</th><th>Hybrid, multifilament mains</th><th>Full multifilament</th></tr>');
  const body = rows.map((r) => `<tr><td>${link(r.poly)} / ${link(r.multi)}</td>${cell(r.full)}${cell(r.polyMains, true)}${cell(r.multiMains, true)}${cell(r.soft)}</tr>`).join('\n');
  const note = T(
    `Fiche Yonex EZONE 98 (RA${NB}${RA}), ${tension('fr')} en montants et en travers${NB}; base au ${AS_OF.fr}. Hybrides${NB}: estimations. †${NB}Rigidité alignée sur une mesure du laboratoire TWU, celle de la jauge la plus rigide mesurée.`,
    `Yonex EZONE 98 product page (RA${NB}${RA}), ${tension('en')} in mains and crosses; database as of ${AS_OF.en}. Hybrids are estimates. †${NB}Stiffness aligned on a TWU lab measurement, that of the stiffest gauge measured.`);
  return `<div class="overflow-x-auto">\n<table>\n<thead>${head}</thead>\n<tbody>\n${body}\n</tbody>\n</table>\n</div>\n<p class="text-sm text-gray-600 dark:text-gray-300">${note}</p>`;
}

function chart(lang: Lang): string {
  const T = (fr: string, en: string) => (lang === 'fr' ? fr : en);
  const W = 560, X0 = 12, X1 = 548, S0 = 21, S1 = 39.5;
  const X = (v: number) => X0 + ((v - S0) / (S1 - S0)) * (X1 - X0);
  for (const r of rows) if (Math.min(r.soft, r.multiMains) < S0 + 1 || r.full > S1 - 1) throw new Error("indice hors de l'échelle");
  const TOP = 64, PITCH = 88, Y_AXIS = TOP + 28 + PITCH * rows.length;
  const H = Y_AXIS + 146;
  const id = `fig-ezone-98-hybride-${lang}`;
  const esc = (t: string) => t.replace(/&(?!nbsp;)/g, '&amp;');
  const { sensitive, standard } = ARM_ALERT_RCS;
  const title = T(
    `Indice RCS d'une Yonex EZONE 98 (RA ${RA}) à ${tension('fr', ' ')} dans les deux sens. ` + rows.map((r) => `${name(r.poly)} et ${name(r.multi)} : multifilament intégral ${r.soft}, hybride multifilament en montants ${r.multiMains}, hybride polyester en montants ${r.polyMains}, polyester intégral ${r.full}`).join(' ; ') + `. Seuils d'alerte bras : ${sensitive} (bras sensible déclaré) et ${standard} (tous les profils).`,
    `RCS index of a Yonex EZONE 98 (RA ${RA}) at ${tension('en', ' ')} both ways. ` + rows.map((r) => `${name(r.poly)} and ${name(r.multi)}: full multifilament ${r.soft}, hybrid with multifilament mains ${r.multiMains}, hybrid with polyester mains ${r.polyMains}, full polyester ${r.full}`).join('; ') + `. Arm-alert thresholds: ${sensitive} (declared sensitive arm) and ${standard} (every profile).`);
  const o: string[] = [];
  const text = (x: number, y: number, t: string, size: number, extra = 'fill="currentColor"') => o.push(`<text x="${f1(x)}" y="${f1(y)}" font-size="${size}" ${extra}>${esc(t)}</text>`);
  const MUTED = 'style="fill:var(--tsa-muted)"';
  o.push(`<svg class="tsa-schema" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="${id}"><title id="${id}">${esc(title)}</title>`);
  o.push('<g font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif">');
  text(X0, 24, T(`EZONE 98 à ${tension('fr')}${NB}: l'hybride entre ses deux cordages`, `EZONE 98 at ${tension('en')}: hybrid vs full bed`), 18, 'font-weight="600" fill="currentColor"');
  text(X0, 48, T('Indice RCS, du plus souple au plus ferme', 'RCS index, from softest to firmest'), 16, MUTED);
  // bandes des paliers
  const tint: Record<string, string> = { Confortable: 'var(--tsa-a1-soft)', Standard: 'var(--tsa-a3-soft)', Ferme: 'var(--tsa-a2-soft)', 'Très Ferme': 'var(--tsa-a4-soft)' };
  let from = S0;
  for (let i = Math.ceil(S0); i <= Math.floor(S1); i++) {
    const lv = getStringRecommendation(i).level;
    const last = i === Math.floor(S1);
    if (!last && getStringRecommendation(i + 1).level === lv) continue;
    const to = last ? S1 : i + 0.5;
    if (!tint[lv]) throw new Error(`palier sans couleur : ${lv}`);
    o.push(`<rect x="${f1(X(from))}" y="${TOP}" width="${f1(X(to) - X(from))}" height="${Y_AXIS - TOP}" style="fill:${tint[lv]}"/>`);
    const l = level(i, lang);
    text((X(from) + X(to)) / 2, TOP + 20, l.charAt(0).toUpperCase() + l.slice(1), 15, 'text-anchor="middle" fill="currentColor"');
    from = to;
  }
  const A4 = 'stroke:var(--tsa-a4);stroke-width:2;fill:none';
  const up = (x: number, y: number) => o.push(`<path d="M${f1(x - 9)} ${f1(y - 1)} A9 9 0 0 1 ${f1(x + 9)} ${f1(y - 1)} Z" style="fill:var(--tsa-a1)"/>`);
  const down = (x: number, y: number) => o.push(`<path d="M${f1(x - 9)} ${f1(y + 1)} A9 9 0 0 0 ${f1(x + 9)} ${f1(y + 1)} Z" style="fill:var(--tsa-a3)"/>`);
  const disc = (x: number, y: number, full: boolean) => o.push(`<circle cx="${f1(x)}" cy="${f1(y)}" r="7" style="fill:${full ? 'currentColor' : 'var(--tsa-card)'};stroke:currentColor;stroke-width:2.5"/>`);
  rows.forEach((r, k) => {
    const y = TOP + 28 + k * PITCH;
    text(X0 + 6, y + 18, `${name(r.poly)} / ${name(r.multi)}`, 16, 'font-weight="600" fill="currentColor"');
    const ly = y + 54;
    // seuils : un segment par couple, pour ne traverser aucun texte
    for (const [v, dash] of [[sensitive, ';stroke-dasharray:6 5'], [standard, '']] as const) o.push(`<line x1="${f1(X(v))}" y1="${f1(y + 25)}" x2="${f1(X(v))}" y2="${f1(ly + 10)}" style="${A4}${dash}"/>`);
    o.push(`<line x1="${f1(X(r.soft))}" y1="${f1(ly)}" x2="${f1(X(r.full))}" y2="${f1(ly)}" style="stroke:var(--tsa-muted);stroke-width:3"/>`);
    disc(X(r.soft), ly, false); disc(X(r.full), ly, true);
    up(X(r.polyMains), ly); down(X(r.multiMains), ly);
    const bold = (fill: string, anchor: string) => `font-weight="700" text-anchor="${anchor}" ${fill}`;
    text(X(r.soft), ly - 14, String(r.soft), 17, bold('fill="currentColor"', 'middle'));
    text(X(r.full), ly - 14, String(r.full), 17, bold('fill="currentColor"', 'middle'));
    text(X(r.polyMains), ly - 14, String(r.polyMains), 17, bold('fill="currentColor"', 'middle'));
    text(X(r.multiMains), ly + 26, String(r.multiMains), 17, bold('fill="currentColor"', 'middle'));
  });
  for (const v of [22, 24, 26, 28, 30, 32, 35, 38]) text(X(v), Y_AXIS + 20, String(v), 15, 'text-anchor="middle" style="fill:var(--tsa-muted)"');
  let y = Y_AXIS + 52;
  const item = (draw: (x: number, y: number) => void, t: string) => { draw(24, y - 5); text(44, y, t, 16); y += 27; };
  item((x, yy) => up(x, yy + 4), T('Hybride, polyester en montants', 'Hybrid, polyester mains'));
  item((x, yy) => down(x, yy - 4), T('Hybride, multifilament en montants', 'Hybrid, multifilament mains'));
  disc(330, y - 54 - 5, true); text(346, y - 54, T('Polyester intégral', 'Full polyester'), 16);
  disc(330, y - 27 - 5, false); text(346, y - 27, T('Multifilament intégral', 'Full multifilament'), 16);
  item((x, yy) => o.push(`<line x1="${x - 12}" y1="${yy}" x2="${x + 12}" y2="${yy}" style="${A4};stroke-dasharray:6 5"/>`), T(`${sensitive}${NB}: seuil d'alerte, bras sensible déclaré`, `${sensitive}: alert threshold, declared sensitive arm`));
  item((x, yy) => o.push(`<line x1="${x - 12}" y1="${yy}" x2="${x + 12}" y2="${yy}" style="${A4}"/>`), T(`${standard}${NB}: seuil d'alerte, tous les profils`, `${standard}: alert threshold, every profile`));
  o.push('</g>', '</svg>');
  const caption = T(
    `Yonex EZONE 98 (RA${NB}${RA}), ${tension('fr')} dans les deux sens. Les indices d'hybride sont des estimations tirées de deux rigidités mesurées séparément. Graphique Tennis String Advisor, d'après la base et le moteur du configurateur, état au ${AS_OF.fr}.`,
    `Yonex EZONE 98 (RA${NB}${RA}), ${tension('en')} both ways. Hybrid index values are estimates derived from two stiffnesses measured separately. Chart by Tennis String Advisor, based on the site's database and the configurator's engine, as of ${AS_OF.en}.`);
  return `<figure class="tsa-fig">\n${o.join('\n')}\n<figcaption>${caption}</figcaption>\n</figure>`;
}

/** Phrases de l'article qui citent un chiffre calculé : motif attendu, recalculé depuis la base. */
function expectations(lang: Lang): string[] {
  const [g4, razor, ice, alu] = rows;
  const d = (r: Row) => r.full - r.polyMains;
  const di = (r: Row) => r.full - r.multiMains;
  const drops = rows.flatMap((r) => [d(r), di(r)]);
  const hyb = rows.flatMap((r) => [r.polyMains, r.multiMains]);
  const inv = rows.map((r) => r.polyMains - r.multiMains);
  const at = (r: Row, tm: number, tc: number) => [index(r.poly, r.multi, tm, tc), index(r.multi, r.poly, tm, tc)];
  const [lo, hi] = [Math.min(...drops), Math.max(...drops)];
  const g = grid();
  if (Math.min(...inv) !== 0 || Math.max(...inv) !== 1) throw new Error("inversion : le texte dit « 0 ou 1 point » pour les quatre couples");
  if (new Set([ice, alu].flatMap((r) => [level(r.polyMains, 'fr'), level(r.multiMains, 'fr')])).size !== 1) throw new Error('paliers Ice Code / ALU Power Soft à relire');
  const r2422 = at(razor, 24, 22);
  const q = (i: number) => (lang === 'fr' ? `« ${level(i, 'fr')} »` : `"${level(i, 'en')}"`);
  return lang === 'fr'
    ? [
        `un indice de ${razor.polyMains}, palier ${q(razor.polyMains)}, pour une Yonex EZONE 98`,
        `contre ${razor.full} avec le Razor Code seul`,
        `de ${lo} à ${hi} points sous le polyester intégral`,
        `${d(g4)} points avec le Luxilon 4G et le NXT, un seul avec l'ALU Power Soft`,
        `reste à ${g4.polyMains} ou ${g4.multiMains} selon le sens`,
        `L'ALU Power Soft intégral donne ${alu.full}, moins que le Razor Code en hybride (${razor.polyMains} ou ${razor.multiMains})`,
        `Sur les ${g.pairs} couples`, `de ${g.dropMin} à ${g.dropMax} points sous`, `jamais plus de ${g.invMax}`,
        `affiche ${r2422[0]} au lieu de ${razor.polyMains}`,
        `passe de ${razor.polyMains} (${q(razor.polyMains)}) à ${razor.multiMains} (${q(razor.multiMains)})`,
        `vont de ${Math.min(...hyb)} à ${Math.max(...hyb)}`,
      ]
    : [
        `an index of ${razor.polyMains}, ${q(razor.polyMains)} tier, from a Yonex EZONE 98`,
        `versus ${razor.full} with Razor Code alone`,
        `${lo} to ${hi} points below full polyester`,
        `${d(g4)} points with Luxilon 4G and NXT, only one with ALU Power Soft`,
        `stays at ${g4.polyMains} or ${g4.multiMains} depending on the direction`,
        `full ALU Power Soft gives ${alu.full}, less than Razor Code in a hybrid (${razor.polyMains} or ${razor.multiMains})`,
        `Across the ${g.pairs} pairs`, `${g.dropMin} to ${g.dropMax} points below`, `never by more than ${g.invMax}`,
        `shows ${r2422[0]} instead of ${razor.polyMains}`,
        `goes from ${razor.polyMains} (${q(razor.polyMains)}) to ${razor.multiMains} (${q(razor.multiMains)})`,
        `range from ${Math.min(...hyb)} to ${Math.max(...hyb)}`,
      ];
}

const check = process.argv.includes('--check');
let problems = 0;
for (const t of TARGETS) {
  const path = join(ROOT, t.file);
  const raw = readFileSync(path, 'utf8');
  let html = raw.replace(/\r\n/g, '\n');
  for (const b of BLOCKS) {
    const a = html.indexOf(`<!-- figure-ezone-98-hybride:${b}:debut`), e = html.indexOf(`<!-- figure-ezone-98-hybride:${b}:fin -->`);
    if (a < 0 || e < a) { console.log(`  ECHEC ${t.file} : repères « ${b} » absents`); problems++; continue; }
    const s = html.indexOf('-->', a) + 3;
    const block = `\n${b === 'tableau' ? table(t.lang) : chart(t.lang)}\n      `;
    if (!check) html = html.slice(0, s) + block + html.slice(e);
    else if (html.slice(s, e) === block) console.log(`  OK    ${t.file} : bloc « ${b} » conforme à la base`);
    else { console.log(`  ECHEC ${t.file} : bloc « ${b} » différent de la base`); problems++; }
  }
  if (!check) { writeFileSync(path, raw.includes('\r\n') ? html.replace(/\n/g, '\r\n') : html); console.log(`  écrit ${t.file}`); }
  const plain = html.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '').replace(/&nbsp;|\u00a0/g, ' ').replace(/\s+/g, ' ');
  for (const x of expectations(t.lang)) if (!plain.includes(x)) { console.log(`  ECHEC ${t.file} : phrase attendue absente : ${x}`); problems++; }
}
console.log(problems ? `\n${problems} écart(s)` : '\nblocs et phrases conformes à la base');
process.exit(problems ? 1 : 0);
