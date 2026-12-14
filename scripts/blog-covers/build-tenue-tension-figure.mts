/**
 * Graphique « rigidité mesurée × perte de tension » de l'article « meilleur cordage polyester 2026 » (FR + EN) — tiré du relevé TWU
 * versionné et de la base.
 *
 * POURQUOI. La mise à jour du 08/12/2026 ajoute la tenue de tension comme critère de choix entre les polyesters du classement.
 * Le graphique montre les 483 lignes « Polyester » du relevé TWU (rigidité mesurée en abscisse, perte de tension en ordonnée),
 * la médiane de la perte par tranche de rigidité, et les lignes des polyesters du classement aux jauges de leur fiche.
 * Dossier : docs/redaction/meilleur-cordage-polyester-2026-choix.md (faits F1 à F30, F39).
 *
 * D'OÙ VIENNENT LES CHIFFRES :
 *   - le relevé TWU complet versionné (`data/reference/twu-releve-complet.json`, 29/09/2026, 51 lb, « Fast ») : rigidité
 *     (`stiffnessLbIn`) et perte de tension (`tensionLossPct`) de chaque ligne ; la perte n'est pas un champ de la base ;
 *   - les lignes mises en avant sont celles que la BASE a déjà appariées à une jauge de la fiche (`stiffnessByGauge`, appariement
 *     strict de `scripts/scraper/c2-par-jauge.mts`, plus l'unique appariement manuel `MANUAL_PAIRINGS`) : la ligne du relevé est
 *     retrouvée par modèle, jauge nominale et rigidité, et doit être unique ;
 *   - les indices des deux raquettes nommées par l'article : `calculateRCS` et `getStringRecommendation` (src/data/).
 *   - le script ÉCHOUE si une perte, une statistique ou un indice n'est plus celui que l'article cite (EXPECTED_*), ou si l'un de
 *     ces nombres n'apparaît plus dans le texte de l'article (CITED) : la base ou le relevé a changé, il faut relire l'article.
 *
 * SORTIE. Un bloc `<figure class="tsa-fig">` (SVG en ligne, classe `tsa-schema`, variables `--tsa-*`) inséré entre deux repères :
 *     <!-- figure-tenue-tension:debut … --> … <!-- figure-tenue-tension:fin -->
 *
 *   npx --yes tsx scripts/blog-covers/build-tenue-tension-figure.mts            écrit les 2 blocs
 *   npx --yes tsx scripts/blog-covers/build-tenue-tension-figure.mts --check    exit 1 si un bloc ou un nombre cité diffère
 *   npx --yes tsx scripts/blog-covers/build-tenue-tension-figure.mts --preview <dossier>   aperçus clair/sombre
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { stringsDatabase, calculateRCS, getStringRecommendation } from '../../src/data/strings-database';
import { racquetsDatabase } from '../../src/data/racquets-database';
import { MANUAL_PAIRINGS } from '../../src/data/string-stiffness-provenance';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
type Lang = 'fr' | 'en';
const NB = '&nbsp;';

const TARGETS = [
  { lang: 'fr', file: 'public/blog/meilleur-cordage-polyester-2026.html' },
  { lang: 'en', file: 'public/en/blog/best-polyester-tennis-strings-2026.html' },
] as const;

interface Rec { name: string; model: string; material: string | null; gaugeNominalMm: number | null; stiffnessLbIn: number; tensionLossPct: number }
const survey = JSON.parse(readFileSync(join(ROOT, 'data/reference/twu-releve-complet.json'), 'utf8')) as {
  retrieved: string; conditions: { refTensionLbs: number; swingSpeed: string }; records: Rec[];
};

// Les 18 polyesters du classement, dans l'ordre du tableau de l'article.
const RANKED = [
  'head-lynx-tour', 'solinco-confidential', 'solinco-mach-10', 'toroline-o-toro', 'head-hawk-touch', 'restring-zero',
  'solinco-hyper-g', 'luxilon-4g', 'solinco-tour-bite', 'signum-pro-x-perience', 'babolat-rpm-rough', 'volkl-cyclone',
  'luxilon-alu-power', 'yonex-poly-tour-rev', 'babolat-rpm-blast', 'yonex-poly-tour-pro', 'babolat-rpm-team', 'weiss-cannon-ultra-cable',
] as const;

// Pertes TWU (%) aux jauges appariées par la base, telles que l'article les cite (dossier F2-F19). Absent = aucune ligne appariée.
const EXPECTED_LOSS: Record<string, Record<string, number>> = {
  'head-lynx-tour': { '1.25': 24.6, '1.30': 30.5 },
  'solinco-confidential': { '1.30': 22.2 },
  'solinco-mach-10': { '1.30': 26.3 },
  'toroline-o-toro': { '1.23': 44.4 },
  'head-hawk-touch': { '1.15': 32.8, '1.20': 31.9 },
  'solinco-hyper-g': { '1.15': 28.3, '1.20': 25.7, '1.25': 24.7 },
  'luxilon-4g': { '1.25': 21.3, '1.30': 23.5 },
  'solinco-tour-bite': { '1.15': 50.6, '1.20': 48.6, '1.25': 25.2, '1.30': 47.1 },
  'signum-pro-x-perience': { '1.24': 25.2 },
  'volkl-cyclone': { '1.20': 48.1, '1.25': 48.1, '1.30': 47.9 },
  'babolat-rpm-blast': { '1.20': 36.1, '1.25': 33.3, '1.30': 45.9, '1.35': 32.9 },
  'yonex-poly-tour-pro': { '1.20': 33.3 },
  'babolat-rpm-team': { '1.30': 22.0 },
  'weiss-cannon-ultra-cable': { '1.23': 47.7 },
};
// Statistiques des lignes « Polyester » (F1, F24 du dossier combien-de-temps-dure-un-cordage, F27, F29).
const EXPECTED_STATS = { n: 483, median: 41.2, r2: 0.32, bins: [[152, 49.1], [169, 40.4], [113, 36.8], [49, 32.9]] as [number, number][] };
const BIN_EDGES = [190, 210, 230]; // < 190 · 190-210 · 210-230 · ≥ 230 lb/in
// Indices des deux cadres nommés (F39), à 22 puis 24 kg : 4G, Confidential, Lynx Tour, Mach-10, O-Toro.
const RCS_STRINGS = ['luxilon-4g', 'solinco-confidential', 'head-lynx-tour', 'solinco-mach-10', 'toroline-o-toro'];
const EXPECTED_RCS: Record<string, Record<number, number[]>> = {
  'wilson-defyer-100-v1': { 22: [38, 33, 32, 31, 25], 24: [39, 34, 33, 32, 26] },
  'babolat-pure-drive-standard': { 22: [39, 34, 33, 32, 26], 24: [40, 35, 34, 33, 27] },
};
// Points nommés sur le graphique, avec la position de leur étiquette (dx, dy en px depuis le point ; ancre).
const LABELS: { id: string; gauge: string; short: string; dx: number; dy: number; anchor: 'start' | 'end' | 'middle' }[] = [
  { id: 'luxilon-4g', gauge: '1.25', short: '4G', dx: -14, dy: 22, anchor: 'end' },
  { id: 'luxilon-4g', gauge: '1.30', short: '4G', dx: 11, dy: 5, anchor: 'start' },
  { id: 'babolat-rpm-team', gauge: '1.30', short: 'RPM Team', dx: -6, dy: 30, anchor: 'middle' },
  { id: 'solinco-confidential', gauge: '1.30', short: 'Confidential', dx: -70, dy: 24, anchor: 'end' },
  { id: 'solinco-mach-10', gauge: '1.30', short: 'Mach-10', dx: -70, dy: -18, anchor: 'end' },
  { id: 'head-lynx-tour', gauge: '1.25', short: 'Lynx Tour', dx: -60, dy: 4, anchor: 'end' },
  { id: 'head-lynx-tour', gauge: '1.30', short: 'Lynx Tour', dx: -10, dy: -10, anchor: 'end' },
  { id: 'solinco-tour-bite', gauge: '1.25', short: 'Tour Bite', dx: 44, dy: -6, anchor: 'start' },
  { id: 'solinco-tour-bite', gauge: '1.30', short: 'Tour Bite', dx: 12, dy: -12, anchor: 'start' },
  { id: 'toroline-o-toro', gauge: '1.23', short: 'O-Toro', dx: -10, dy: 5, anchor: 'end' },
];

const fold = (x: string) => x.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/['’`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const median = (v: number[]) => { const s = [...v].sort((a, b) => a - b); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const r1 = (v: number) => Math.round(v * 10) / 10;

function facts() {
  const poly = survey.records.filter((r) => r.material === 'Polyester');
  const n = poly.length;
  const xs = poly.map((r) => r.stiffnessLbIn), ys = poly.map((r) => r.tensionLossPct);
  const mx = xs.reduce((a, b) => a + b) / n, my = ys.reduce((a, b) => a + b) / n;
  const sxy = xs.reduce((a, x, i) => a + (x - mx) * (ys[i] - my), 0);
  const sxx = xs.reduce((a, x) => a + (x - mx) ** 2, 0), syy = ys.reduce((a, y) => a + (y - my) ** 2, 0);
  const r = sxy / Math.sqrt(sxx * syy);
  const edges = [-Infinity, ...BIN_EDGES, Infinity];
  const bins = edges.slice(0, -1).map((lo, i) => {
    const sel = poly.filter((p) => p.stiffnessLbIn >= lo && p.stiffnessLbIn < edges[i + 1]);
    return { lo, hi: edges[i + 1], n: sel.length, med: r1(median(sel.map((p) => p.tensionLossPct))) };
  });
  const stats = { n, median: r1(median(ys)), r, r2: Math.round(r * r * 100) / 100, bins, xmin: Math.min(...xs), xmax: Math.max(...xs), ymin: Math.min(...ys), ymax: Math.max(...ys) };
  const problems: string[] = [];
  if (stats.n !== EXPECTED_STATS.n) problems.push(`effectif ${stats.n} au lieu de ${EXPECTED_STATS.n}`);
  if (stats.median !== EXPECTED_STATS.median) problems.push(`médiane ${stats.median} au lieu de ${EXPECTED_STATS.median}`);
  if (stats.r2 !== EXPECTED_STATS.r2) problems.push(`R² ${stats.r2} au lieu de ${EXPECTED_STATS.r2}`);
  if (!(stats.r < 0)) problems.push(`corrélation non négative (${stats.r})`);
  bins.forEach((b, i) => { if (b.n !== EXPECTED_STATS.bins[i][0] || b.med !== EXPECTED_STATS.bins[i][1]) problems.push(`tranche ${i} : n ${b.n}, médiane ${b.med} au lieu de ${EXPECTED_STATS.bins[i].join(', ')}`); });

  // Lignes des 18 aux jauges de la fiche, via l'appariement de la base.
  const marked: { id: string; name: string; gauge: string; x: number; y: number; manual: boolean }[] = [];
  for (const id of RANKED) {
    const s = stringsDatabase.find((x) => x.id === id);
    if (!s) { problems.push(`cordage absent : ${id}`); continue; }
    if (s.type !== 'Polyester') problems.push(`${id} n'est plus un polyester`);
    const table = (s as { stiffnessByGauge?: Record<string, number> }).stiffnessByGauge ?? {};
    const got: Record<string, number> = {};
    for (const [g, v] of Object.entries(table)) {
      const manualNames = MANUAL_PAIRINGS.filter((p) => p.id === id && p.gauge === g).map((p) => p.twu);
      const l = poly.filter((r) => r.gaugeNominalMm !== null && r.gaugeNominalMm.toFixed(2) === g && r.stiffnessLbIn === v
        && (fold(r.model) === fold(`${s.brand} ${s.model}`) || manualNames.includes(r.name)));
      if (l.length !== 1) { problems.push(`${id} ${g} : ${l.length} lignes du relevé pour ${v} lb/in`); continue; }
      got[g] = l[0].tensionLossPct;
      marked.push({ id, name: `${s.brand} ${s.model}`, gauge: g, x: l[0].stiffnessLbIn, y: l[0].tensionLossPct, manual: manualNames.length > 0 });
    }
    const exp = EXPECTED_LOSS[id] ?? {};
    if (JSON.stringify(Object.entries(got).sort()) !== JSON.stringify(Object.entries(exp).sort()))
      problems.push(`${id} : pertes ${JSON.stringify(got)} au lieu de ${JSON.stringify(exp)}`);
  }
  // Indices des deux cadres
  const rcs: Record<string, { name: string; ra: number; rows: Record<number, { v: number; level: string }[]> }> = {};
  for (const [rid, byT] of Object.entries(EXPECTED_RCS)) {
    const rq = racquetsDatabase.find((x) => x.id === rid);
    if (!rq) { problems.push(`raquette absente : ${rid}`); continue; }
    rcs[rid] = { name: `${rq.brand} ${rq.model} ${rq.variant}`, ra: rq.stiffness, rows: {} };
    for (const [t, exp] of Object.entries(byT)) {
      const vals = RCS_STRINGS.map((sid) => calculateRCS(rq.stiffness, stringsDatabase.find((x) => x.id === sid)!.stiffness, Number(t)));
      if (vals.join() !== exp.join()) problems.push(`${rid} à ${t} kg : ${vals.join('/')} au lieu de ${exp.join('/')}`);
      rcs[rid].rows[Number(t)] = vals.map((v) => ({ v, level: getStringRecommendation(v).level }));
    }
  }
  if (problems.length) throw new Error(`la base ou le relevé a changé, relire l'article :\n  - ${problems.join('\n  - ')}`);
  return { poly, stats, marked, rcs };
}
type Facts = ReturnType<typeof facts>;

const num = (v: number, lang: Lang, d = 1) => { const t = v.toFixed(d); return lang === 'fr' ? t.replace('.', ',') : t; };
const gaugeTxt = (g: string, lang: Lang) => (lang === 'fr' ? g.replace('.', ',') : g);
const esc = (t: string) => t.replace(/&(?!nbsp;|#\d+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const FONT = 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif';
const HALO = 'paint-order:stroke;stroke:var(--tsa-card);stroke-width:5px;stroke-linejoin:round';
const f1 = (v: number) => (Math.round(v * 10) / 10).toString();

/** Nombres que le texte de l'article doit citer, dans la langue de la page. */
function cited(fa: Facts, lang: Lang): string[] {
  const pct = (v: number) => (lang === 'fr' ? `${num(v, 'fr')}${NB}%` : `${num(v, 'en')}%`);
  const out = new Set<string>();
  for (const m of fa.marked) out.add(pct(m.y));
  out.add(pct(fa.stats.median));
  for (const b of fa.stats.bins) out.add(pct(b.med));
  out.add(String(fa.stats.n));
  return [...out];
}

function render(fa: Facts, lang: Lang): string {
  const T = (fr: string, en: string) => (lang === 'fr' ? fr : en);
  const W = 640, X0 = 62, X1 = 620, Y0 = 78, Y1 = 452;
  const D0 = 130, D1 = 320, L0 = 15, L1 = 70;
  if (fa.stats.xmin < D0 || fa.stats.xmax > D1 || fa.stats.ymin < L0 || fa.stats.ymax > L1) throw new Error('une ligne sort des axes : élargir les axes');
  const X = (v: number) => X0 + ((v - D0) / (D1 - D0)) * (X1 - X0);
  const Y = (v: number) => Y1 - ((v - L0) / (L1 - L0)) * (Y1 - Y0);
  const id = `fig-tenue-tension-${lang}`;
  const o: string[] = [];
  const pct = (v: number) => (lang === 'fr' ? `${num(v, 'fr')}${NB}%` : `${num(v, 'en')}%`);
  const b = fa.stats.bins;
  const named = LABELS.map((l) => fa.marked.find((m) => m.id === l.id && m.gauge === l.gauge)!);
  const title = T(
    `Rigidité mesurée et perte de tension des ${fa.stats.n} lignes « Polyester » du relevé de Tennis Warehouse University du 29 septembre 2026 (51 lb, balayage « Fast »). La perte médiane passe de ${pct(b[0].med)} sous 190 lb/in à ${pct(b[3].med)} à 230 lb/in et plus : les plus rigides tendent à perdre moins, avec de nombreuses exceptions. Polyesters du classement mis en avant à la jauge de leur fiche, par exemple ${named.map((m) => `${m.name.replace(/^\S+ /, '')} ${gaugeTxt(m.gauge, 'fr')} mm : ${f1(m.x).replace('.', ',')} lb/in, ${pct(m.y)}`).join(' ; ')}.`,
    `Measured stiffness and tension loss of the ${fa.stats.n} "Polyester" lines in Tennis Warehouse University's survey of September 29, 2026 (51 lb, "Fast" swing). The median loss goes from ${pct(b[0].med)} below 190 lb/in to ${pct(b[3].med)} at 230 lb/in and above: stiffer lines tend to lose less, with many exceptions. Ranked polyesters highlighted at the gauges of their product page, for example ${named.map((m) => `${m.name.replace(/^\S+ /, '')} ${m.gauge} mm: ${f1(m.x)} lb/in, ${pct(m.y)}`).join('; ')}.`,
  );
  o.push(`<svg class="tsa-schema" viewBox="0 0 ${W} 600" width="${W}" height="600" role="img" aria-labelledby="${id}"><title id="${id}">${esc(title)}</title>`);
  o.push(`<g font-family="${FONT}">`);
  o.push(`<text x="8" y="28" font-size="20" font-weight="600" fill="currentColor">${T('Plus rigide, moins de perte : une tendance', 'Stiffer, less loss: a tendency')}</text>`);
  o.push(`<text x="8" y="54" font-size="16" style="fill:var(--tsa-muted)">${esc(T(`${fa.stats.n} polyesters mesurés par TWU (51${NB}lb, «${NB}Fast${NB}»)`, `${fa.stats.n} polyester lines measured by TWU (51${NB}lb, "Fast")`))}</text>`);

  // grille et axes
  for (let v = 20; v <= 70; v += 10) {
    o.push(`<line x1="${X0}" y1="${f1(Y(v))}" x2="${X1}" y2="${f1(Y(v))}" style="stroke:var(--tsa-grid);stroke-width:1;fill:none"/>`);
    o.push(`<text x="${X0 - 8}" y="${f1(Y(v) + 5)}" font-size="15" text-anchor="end" style="fill:var(--tsa-muted)">${v}</text>`);
  }
  o.push(`<line x1="${X0}" y1="${Y1}" x2="${X1}" y2="${Y1}" style="stroke:var(--tsa-muted);stroke-width:1.5;fill:none"/>`);
  for (let v = 150; v <= 300; v += 50) {
    o.push(`<line x1="${f1(X(v))}" y1="${Y1}" x2="${f1(X(v))}" y2="${Y1 + 6}" style="stroke:var(--tsa-muted);stroke-width:1.5;fill:none"/>`);
    o.push(`<text x="${f1(X(v))}" y="${Y1 + 24}" font-size="15" text-anchor="middle" style="fill:var(--tsa-muted)">${v}</text>`);
  }
  o.push(`<text x="${f1((X0 + X1) / 2)}" y="${Y1 + 48}" font-size="15" text-anchor="middle" style="fill:var(--tsa-muted)">${T('Rigidité mesurée par TWU (lb/in), jauge par jauge', 'Stiffness measured by TWU (lb/in), gauge by gauge')}</text>`);
  o.push(`<text x="${X0 - 44}" y="${f1((Y0 + Y1) / 2)}" font-size="15" text-anchor="middle" transform="rotate(-90 ${X0 - 44} ${f1((Y0 + Y1) / 2)})" style="fill:var(--tsa-muted)">${T('Perte de tension TWU (%)', 'TWU tension loss (%)')}</text>`);

  // nuage
  const isMarked = (r: Rec) => fa.marked.some((m) => m.x === r.stiffnessLbIn && m.y === r.tensionLossPct);
  for (const r of fa.poly) if (!isMarked(r)) o.push(`<circle cx="${f1(X(r.stiffnessLbIn))}" cy="${f1(Y(r.tensionLossPct))}" r="2.6" style="fill:var(--tsa-grid)"/>`);
  // médianes par tranche
  b.forEach((bin) => {
    const lo = Math.max(bin.lo, D0), hi = Math.min(bin.hi, D1);
    o.push(`<line x1="${f1(X(lo))}" y1="${f1(Y(bin.med))}" x2="${f1(X(hi))}" y2="${f1(Y(bin.med))}" style="stroke:var(--tsa-a2);stroke-width:4;fill:none"/>`);
  });
  // points du classement
  for (const m of fa.marked) {
    o.push(m.manual
      ? `<circle cx="${f1(X(m.x))}" cy="${f1(Y(m.y))}" r="5.5" style="fill:var(--tsa-card);stroke:var(--tsa-a1);stroke-width:2.5"/>`
      : `<circle cx="${f1(X(m.x))}" cy="${f1(Y(m.y))}" r="5.5" style="fill:var(--tsa-a1);stroke:var(--tsa-card);stroke-width:1.5"/>`);
  }
  // étiquettes
  LABELS.forEach((l, k) => {
    const m = named[k];
    const px = X(m.x), py = Y(m.y), tx = px + l.dx, ty = py + l.dy;
    if (Math.hypot(l.dx, l.dy) > 26) {
      const ex = l.anchor === 'end' ? tx + 4 : l.anchor === 'start' ? tx - 4 : tx;
      o.push(`<line x1="${f1(px)}" y1="${f1(py)}" x2="${f1(ex)}" y2="${f1(ty - 5)}" style="stroke:var(--tsa-a1);stroke-width:1.2;fill:none"/>`);
    }
    o.push(`<text x="${f1(tx)}" y="${f1(ty)}" font-size="14" font-weight="600" text-anchor="${l.anchor}" style="fill:var(--tsa-a1-text);${HALO}">${esc(`${l.short} ${gaugeTxt(m.gauge, lang)}`)}${m.manual ? '*' : ''}</text>`);
  });

  // légende
  let ly = Y1 + 82;
  o.push(`<circle cx="18" cy="${ly - 5}" r="2.6" style="fill:var(--tsa-grid)"/>`);
  o.push(`<text x="32" y="${ly}" font-size="15" fill="currentColor">${T('une ligne du relevé (un cordage, une jauge)', 'one survey line (one string, one gauge)')}</text>`);
  ly += 24;
  o.push(`<circle cx="18" cy="${ly - 5}" r="5.5" style="fill:var(--tsa-a1)"/>`);
  o.push(`<text x="32" y="${ly}" font-size="15" fill="currentColor">${esc(T(`polyester du classement, jauge de sa fiche (en mm)${NB}; * appariement manuel`, `ranked polyester, gauge of its product page (mm); * manual pairing`))}</text>`);
  ly += 24;
  o.push(`<line x1="6" y1="${ly - 5}" x2="30" y2="${ly - 5}" style="stroke:var(--tsa-a2);stroke-width:4"/>`);
  o.push(`<text x="40" y="${ly}" font-size="15" fill="currentColor">${esc(T(`perte médiane par tranche${NB}: ${b.map((x) => pct(x.med)).join(', ')}`, `median loss by band: ${b.map((x) => pct(x.med)).join(', ')}`))}</text>`);
  o.push(`</g>`);
  o.push(`</svg>`);

  const caption = T(
    `Chaque point gris est une ligne «${NB}Polyester${NB}» du relevé de la base de Tennis Warehouse University (TWU)${NB}: un cordage à une jauge, tendu à 51${NB}lb, balayage «${NB}Fast${NB}». Les points verts sont les polyesters du classement, aux jauges de leur fiche que TWU a mesurées. La rigidité tracée est celle que TWU a mesurée pour cette jauge, pas celle du tableau (valeur de nos fiches, qui peut en différer). Traits orange${NB}: perte médiane sous 190, de 190 à 210, de 210 à 230 et à partir de 230${NB}lb/in. Schéma Tennis String Advisor, d'après le relevé TWU du 29 septembre 2026.`,
    `Each grey dot is a "Polyester" line in the Tennis Warehouse University (TWU) database survey: one string at one gauge, tensioned at 51${NB}lb, "Fast" swing. Green dots are the ranked polyesters, at the gauges of their product page that TWU measured. The stiffness plotted is TWU's measurement for that gauge, not the one in the table (our product-page value, which may differ). Orange segments: median loss below 190, from 190 to 210, from 210 to 230 and from 230${NB}lb/in. Chart by Tennis String Advisor, from the TWU survey of September 29, 2026.`,
  );
  return `<figure class="tsa-fig">\n${o.join('\n')}\n<figcaption>${caption}</figcaption>\n</figure>`;
}

const START = '<!-- figure-tenue-tension:debut';
const END = '<!-- figure-tenue-tension:fin -->';

function main() {
  const args = process.argv.slice(2);
  const fa = facts();
  if (args.includes('--stats')) {
    console.log(JSON.stringify({ ...fa.stats, marked: fa.marked.length }, null, 1));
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
        const body = TARGETS.map((t) => `<div style="max-width:${w}px">${render(fa, t.lang)}</div>`).join('\n');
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
    const html = raw.replace(/\r\n/g, '\n');
    const a = html.indexOf(START), b = html.indexOf(END);
    if (a < 0 || b < a) { console.log(`  ECHEC ${t.file} : repères absents`); problems++; continue; }
    const aEnd = html.indexOf('-->', a) + 3;
    const indent = (html.slice(aEnd, b).match(/\n([ \t]*)$/) ?? ['', ''])[1];
    const block = `\n${render(fa, t.lang)}\n${indent}`;
    // les nombres cités hors du graphique
    const text = html.slice(0, a) + html.slice(b);
    const missing = cited(fa, t.lang).filter((c) => !text.includes(c));
    if (missing.length) { console.log(`  ECHEC ${t.file} : le texte ne cite plus ${missing.join(' · ')}`); problems++; }
    if (check) {
      if (html.slice(aEnd, b) !== block) { console.log(`  ECHEC ${t.file} : le graphique ne correspond plus au relevé ou à la base`); problems++; }
      else console.log(`  OK    ${t.file} : graphique conforme au relevé et à la base${missing.length ? '' : ', nombres cités présents'}`);
    } else {
      const out = html.slice(0, aEnd) + block + html.slice(b);
      writeFileSync(path, crlf ? out.replace(/\n/g, '\r\n') : out);
      console.log(`  écrit ${t.file}`);
    }
  }
  process.exit(problems === 0 ? 0 : 1);
}

main();
