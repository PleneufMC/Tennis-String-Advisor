/**
 * Graphique « même cordage, deux cadres » du guide des tensions (FR + EN), section 5.2 — tiré de la base.
 *
 * POURQUOI. La section « Votre tension de départ, raquette par raquette » part de la plage de tension
 * d'un cadre et lit la fermeté du montage avec l'indice RCS. Le graphique montre, pour un même polyester
 * (Luxilon 4G Soft, rigidité alignée sur une mesure TWU, proche de la médiane des polyesters proposés en
 * 1,25 mm), l'indice sur toute la plage de deux fiches du site : il passe d'un palier ou d'un seuil à
 * l'autre à des tensions différentes selon le cadre. Dossier : docs/redaction/guide-tension-cordage-tennis-depart.md.
 *
 * D'OÙ VIENNENT LES CHIFFRES :
 *   - RA des deux fiches, rigidité du cordage : `racquetsDatabase`, `stringsDatabase` (src/data/) ;
 *   - indice : `calculateRCS`, la fonction du site ; paliers : `getStringRecommendation` (sondée) ;
 *     seuils d'alerte bras : `ARM_ALERT_RCS` (src/lib/advanced-rcs.ts) ;
 *   - seules données saisies ici, les plages de tension, viennent du dossier :
 *       Blade 100 v10 : 47-57 lb selon Tennis Warehouse (fait T1) — la base n'a que la v9 : la courbe porte
 *       la fiche v9 et le dit (T11) ; Pure Drive Gen11 : 21-25 kg / 46-55 lb selon Babolat (T7).
 *   - le script ÉCHOUE si les indices aux bornes et au milieu ne sont plus ceux que le texte de l'article
 *     cite (EXPECTED) : la base a changé, il faut relire l'article.
 *
 * SORTIE. Un bloc `<figure class="tsa-fig">` (SVG en ligne, classe `tsa-schema`, variables `--tsa-*`)
 * inséré entre deux repères posés une fois à la main :
 *     <!-- figure-tension-depart:debut … --> … <!-- figure-tension-depart:fin -->
 *
 *   npx --yes tsx scripts/blog-covers/build-tension-depart-figure.mts            écrit les 2 blocs
 *   npx --yes tsx scripts/blog-covers/build-tension-depart-figure.mts --check    exit 1 si un bloc diffère
 *   npx --yes tsx scripts/blog-covers/build-tension-depart-figure.mts --preview <dossier>   aperçus clair/sombre
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { stringsDatabase, calculateRCS, getStringRecommendation } from '../../src/data/strings-database';
import { racquetsDatabase } from '../../src/data/racquets-database';
import { ARM_ALERT_RCS } from '../../src/lib/advanced-rcs';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
type Lang = 'fr' | 'en';
const LB = 0.45359237; // kg par livre
const NB = '&nbsp;';
const AS_OF = { fr: '3 décembre 2026', en: 'December 3, 2026' };

const TARGETS = [
  { lang: 'fr', file: 'public/blog/guide-tension-cordage-tennis.html' },
  { lang: 'en', file: 'public/en/blog/tennis-string-tension-guide.html' },
] as const;

const STRING_ID = 'luxilon-4g-soft';
// Plages du dossier ; `unit` = unité dans laquelle la source les publie (affichage FR en kg, EN en lb)
const FRAMES = [
  { id: 'wilson-blade-100-v9', lb: [47, 57], kg: null, color: 'var(--tsa-a3)', side: 1 },
  { id: 'babolat-pure-drive-standard', lb: [46, 55], kg: [21, 25], color: 'var(--tsa-a2)', side: -1 },
] as const;
// indices aux bornes et au milieu, tels que l'article les cite (FR en kg, EN en lb : mêmes valeurs)
const EXPECTED: Record<string, number[]> = { 'wilson-blade-100-v9': [30, 31, 33], 'babolat-pure-drive-standard': [31, 32, 33] };

function facts() {
  const s = stringsDatabase.find((x) => x.id === STRING_ID);
  if (!s) throw new Error(`cordage absent : ${STRING_ID}`);
  const frames = FRAMES.map((f) => {
    const r = racquetsDatabase.find((x) => x.id === f.id);
    if (!r) throw new Error(`raquette absente : ${f.id}`);
    return { ...f, ra: r.stiffness, name: `${r.brand} ${r.model} ${r.variant}` };
  });
  return { s, frames };
}
type Facts = ReturnType<typeof facts>;

/** plage en kg pour une langue : FR suit l'unité de la source en kg quand elle existe, EN les livres */
const rangeKg = (f: Facts['frames'][number], lang: Lang): [number, number] =>
  lang === 'fr' && f.kg ? [f.kg[0], f.kg[1]] : [f.lb[0] * LB, f.lb[1] * LB];

const f1 = (v: number) => (Math.round(v * 10) / 10).toString();
const num = (v: number, lang: Lang) => (lang === 'fr' ? f1(v).replace('.', ',') : f1(v));
const esc = (t: string) => t.replace(/&(?!nbsp;|#\d+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const FONT = 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif';
const HALO = 'paint-order:stroke;stroke:var(--tsa-card);stroke-width:5px;stroke-linejoin:round';

function render(fa: Facts, lang: Lang): string {
  const T = (fr: string, en: string) => (lang === 'fr' ? fr : en);
  const W = 640, X0 = 64, X1 = 612, Y0 = 70, Y1 = 330;
  // axe des tensions : kg en FR, lb en EN
  const [D0, D1] = lang === 'fr' ? [20.5, 26.5] : [45, 58];
  const toAxis = (kg: number) => (lang === 'fr' ? kg : kg / LB);
  const X = (kg: number) => X0 + ((toAxis(kg) - D0) / (D1 - D0)) * (X1 - X0);
  const I0 = 28.5, I1 = 35.8;
  const Y = (i: number) => Y1 - ((i - I0) / (I1 - I0)) * (Y1 - Y0);
  const id = `fig-tension-depart-${lang}`;
  const o: string[] = [];

  // paliers publiés, sondés
  const level = (i: number) => getStringRecommendation(i).level;
  const pts = fa.frames.map((f) => {
    const [lo, hi] = rangeKg(f, lang);
    const mid = (lo + hi) / 2;
    const idx = [lo, mid, hi].map((t) => calculateRCS(f.ra, fa.s.stiffness, t));
    if (idx.join() !== EXPECTED[f.id].join()) throw new Error(`${f.id} (${lang}) : indices ${idx.join('/')} au lieu de ${EXPECTED[f.id].join('/')} — la base a changé, relire l'article`);
    return { f, lo, mid, hi, idx };
  });
  const [bl, pd] = pts;
  const lbl = (p: typeof pts[number]) =>
    lang === 'fr'
      ? `${num(p.lo, 'fr')}, ${num(p.mid, 'fr')} et ${num(p.hi, 'fr')} kg`
      : `${num(toAxis(p.lo), 'en')}, ${num(toAxis(p.mid), 'en')} and ${num(toAxis(p.hi), 'en')} lb`;
  const title = T(
    `Même cordage, deux cadres : indice RCS du ${fa.s.brand} ${fa.s.model} (${num(fa.s.stiffness, 'fr')} lb/in) selon la tension. Fiche ${bl.f.name} (RA ${bl.f.ra}) sur la plage que Tennis Warehouse donne pour la Blade 100 v10 : ${bl.idx.join(', ')} à ${lbl(bl)}. Fiche ${pd.f.name} (RA ${pd.f.ra}) sur la plage Babolat : ${pd.idx.join(', ')} à ${lbl(pd)}. Seuils d'alerte bras du configurateur : ${ARM_ALERT_RCS.sensitive} (bras sensible) et ${ARM_ALERT_RCS.standard}.`,
    `Same string, two frames: RCS index of ${fa.s.brand} ${fa.s.model} (${num(fa.s.stiffness, 'en')} lb/in) by tension. ${bl.f.name} product page (RA ${bl.f.ra}) over the range Tennis Warehouse gives for the Blade 100 v10: ${bl.idx.join(', ')} at ${lbl(bl)}. ${pd.f.name} product page (RA ${pd.f.ra}) over Babolat's range: ${pd.idx.join(', ')} at ${lbl(pd)}. Configurator arm alert thresholds: ${ARM_ALERT_RCS.sensitive} (sensitive arm) and ${ARM_ALERT_RCS.standard}.`,
  );
  o.push(`<svg class="tsa-schema" viewBox="0 0 ${W} 590" width="${W}" height="590" role="img" aria-labelledby="${id}"><title id="${id}">${esc(title)}</title>`);
  o.push(`<g font-family="${FONT}">`);
  o.push(`<text x="8" y="28" font-size="20" font-weight="600" fill="currentColor">${T('Même cordage, deux cadres', 'Same string, two frames')}</text>`);
  o.push(`<text x="8" y="54" font-size="17" style="fill:var(--tsa-muted)">${esc(T(`Indice RCS du ${fa.s.brand} ${fa.s.model} selon la tension demandée`, `RCS index of ${fa.s.brand} ${fa.s.model} by requested tension`))}</text>`);

  // fonds des paliers (bornes sondées)
  const bands: { from: number; to: number; tint: string }[] = [];
  let start = I0;
  for (let i = Math.ceil(I0); i <= Math.floor(I1); i++) {
    if (i > Math.ceil(I0) && level(i) !== level(i - 1)) { bands.push({ from: start, to: i - 0.5, tint: level(i - 1) }); start = i - 0.5; }
  }
  bands.push({ from: start, to: I1, tint: level(Math.floor(I1)) });
  const tints = ['var(--tsa-a1-soft)', 'var(--tsa-a2-soft)', 'var(--tsa-a4-soft)'];
  bands.forEach((b, k) => {
    o.push(`<rect x="${X0}" y="${f1(Y(b.to))}" width="${X1 - X0}" height="${f1(Y(b.from) - Y(b.to))}" style="fill:${tints[Math.min(k, 2)]}"/>`);
    const name = getStringRecommendation(Math.round((b.from + b.to) / 2)).level;
    const fr = name.charAt(0) + name.slice(1).toLowerCase(); // « Très Ferme » → « Très ferme » (charte F7)
    const nameEn: Record<string, string> = { 'Très confortable': 'Very comfortable', Confortable: 'Comfortable', Standard: 'Standard', Ferme: 'Firm', 'Très ferme': 'Very firm' };
    if (!nameEn[fr]) throw new Error(`palier inconnu : ${name}`);
    o.push(`<text x="${X1 - 6}" y="${f1(Y(b.to) + 16)}" font-size="15" text-anchor="end" style="fill:var(--tsa-muted)">${esc(lang === 'fr' ? fr : nameEn[fr])}</text>`);
  });
  // seuils d'alerte
  const sens = ARM_ALERT_RCS.sensitive, std = ARM_ALERT_RCS.standard;
  o.push(`<line x1="${X0}" y1="${f1(Y(sens))}" x2="${X1}" y2="${f1(Y(sens))}" style="stroke:var(--tsa-a4);stroke-width:2;stroke-dasharray:7 5;fill:none"/>`);
  o.push(`<line x1="${X0}" y1="${f1(Y(std))}" x2="${X1}" y2="${f1(Y(std))}" style="stroke:var(--tsa-a4);stroke-width:2;fill:none"/>`);

  // axe des indices
  for (let i = Math.ceil(I0); i <= Math.floor(I1); i++) {
    o.push(`<text x="${X0 - 10}" y="${f1(Y(i) + 6)}" font-size="16" text-anchor="end" style="fill:var(--tsa-muted)">${i}</text>`);
  }
  // axe des tensions
  o.push(`<line x1="${X0}" y1="${Y1}" x2="${X1}" y2="${Y1}" style="stroke:var(--tsa-muted);stroke-width:1.5;fill:none"/>`);
  const ticks = lang === 'fr' ? [21, 22, 23, 24, 25, 26] : [46, 48, 50, 52, 54, 56, 58];
  for (const t of ticks) {
    const x = X0 + ((t - D0) / (D1 - D0)) * (X1 - X0);
    o.push(`<line x1="${f1(x)}" y1="${Y1}" x2="${f1(x)}" y2="${Y1 + 6}" style="stroke:var(--tsa-muted);stroke-width:1.5;fill:none"/>`);
    o.push(`<text x="${f1(x)}" y="${Y1 + 26}" font-size="16" text-anchor="middle" style="fill:var(--tsa-muted)">${t}</text>`);
  }
  o.push(`<text x="${f1((X0 + X1) / 2)}" y="${Y1 + 52}" font-size="16" text-anchor="middle" style="fill:var(--tsa-muted)">${T('Tension demandée (kg)', 'Requested tension (lb)')}</text>`);

  // courbes en escalier, calculées pas à pas sur la plage de chaque cadre
  for (const p of pts) {
    const off = p.f.side * 2.5; // léger décalage vertical pour que deux paliers égaux restent lisibles
    const d: string[] = [];
    let prev: number | null = null;
    const N = 600;
    for (let k = 0; k <= N; k++) {
      const t = p.lo + ((p.hi - p.lo) * k) / N;
      const i = calculateRCS(p.f.ra, fa.s.stiffness, t);
      const x = f1(X(t)), y = f1(Y(i) + off);
      if (prev === null) d.push(`M${x} ${y}`);
      else if (i !== prev) d.push(`L${x} ${f1(Y(prev) + off)} L${x} ${y}`);
      prev = i;
    }
    d.push(`L${f1(X(p.hi))} ${f1(Y(prev!) + off)}`);
    o.push(`<path d="${d.join(' ')}" style="stroke:${p.f.color};stroke-width:4;fill:none;stroke-linejoin:round"/>`);
    [p.lo, p.mid, p.hi].forEach((t, k) => {
      const x = X(t), y = Y(p.idx[k]) + off;
      if (k === 1) o.push(`<path d="M${f1(x)} ${f1(y - 9)} l9 9 l-9 9 l-9 -9 z" style="fill:${p.f.color};stroke:var(--tsa-card);stroke-width:2"/>`);
      else o.push(`<circle cx="${f1(x)}" cy="${f1(y)}" r="6.5" style="fill:${p.f.color};stroke:var(--tsa-card);stroke-width:2"/>`);
      const ty = p.f.side > 0 ? y + 28 : y - 14;
      o.push(`<text x="${f1(x)}" y="${f1(ty)}" font-size="17" font-weight="700" text-anchor="middle" style="fill:${p.f.color};${HALO}">${p.idx[k]}</text>`);
    });
  }

  // légende
  let ly = Y1 + 90;
  for (const p of pts) {
    const range = p.f.id === 'wilson-blade-100-v9'
      ? T(`plage de la Blade 100 v10 selon Tennis Warehouse${NB}: 47-57${NB}lb (${num(p.lo, 'fr')}-${num(p.hi, 'fr')}${NB}kg)`, `Blade 100 v10 range per Tennis Warehouse: 47-57${NB}lb`)
      : T(`plage Babolat${NB}: 21-25${NB}kg`, `Babolat range: 46-55${NB}lb`);
    o.push(`<line x1="8" y1="${ly - 6}" x2="40" y2="${ly - 6}" style="stroke:${p.f.color};stroke-width:4"/>`);
    o.push(`<text x="50" y="${ly}" font-size="17" font-weight="600" fill="currentColor">${esc(T(`Fiche du site${NB}: ${p.f.name}, RA${NB}${p.f.ra}`, `Site product page: ${p.f.name}, RA${NB}${p.f.ra}`))}</text>`);
    o.push(`<text x="50" y="${ly + 22}" font-size="16" style="fill:var(--tsa-muted)">${esc(range)}</text>`);
    ly += 56;
  }
  o.push(`<circle cx="24" cy="${ly - 6}" r="6.5" style="fill:var(--tsa-muted)"/>`);
  o.push(`<text x="50" y="${ly}" font-size="16" fill="currentColor">${T('bornes de la plage', 'ends of the range')}</text>`);
  o.push(`<path d="M${330} ${ly - 15} l9 9 l-9 9 l-9 -9 z" style="fill:var(--tsa-muted)"/>`);
  o.push(`<text x="${350}" y="${ly}" font-size="16" fill="currentColor">${T('milieu de la plage', 'middle of the range')}</text>`);
  ly += 32;
  o.push(`<line x1="8" y1="${ly - 6}" x2="40" y2="${ly - 6}" style="stroke:var(--tsa-a4);stroke-width:2;stroke-dasharray:7 5"/>`);
  o.push(`<text x="50" y="${ly}" font-size="16" fill="currentColor">${T(`${sens}${NB}: seuil d'alerte bras sensible`, `${sens}: sensitive-arm alert`)}</text>`);
  o.push(`<line x1="322" y1="${ly - 6}" x2="354" y2="${ly - 6}" style="stroke:var(--tsa-a4);stroke-width:2"/>`);
  o.push(`<text x="364" y="${ly}" font-size="16" fill="currentColor">${T(`${std}${NB}: seuil d'alerte pour tous`, `${std}: alert for every profile`)}</text>`);
  o.push(`</g>`);
  o.push(`</svg>`);

  const caption = T(
    `Indice RCS du ${fa.s.brand} ${fa.s.model}${NB}† (${num(fa.s.stiffness, 'fr')}${NB}lb/in) selon la tension demandée, sur deux fiches du site${NB}: ${bl.f.name}, RA${NB}${bl.f.ra}, sur la plage de 47 à 57${NB}lb que Tennis Warehouse donne pour la Blade 100 v10, qui n'a pas encore de fiche chez nous${NB}; ${pd.f.name}, RA${NB}${pd.f.ra}, sur la plage de 21 à 25${NB}kg publiée par Babolat. À 23${NB}kg, le même cordage donne ${calculateRCS(bl.f.ra, fa.s.stiffness, 23)} sur la première et ${calculateRCS(pd.f.ra, fa.s.stiffness, 23)} sur la seconde. Schéma Tennis String Advisor, indices calculés avec la formule du configurateur, état au ${AS_OF.fr}.`,
    `RCS index of ${fa.s.brand} ${fa.s.model}${NB}† (${num(fa.s.stiffness, 'en')}${NB}lb/in) by requested tension, on two of the site's product pages: ${bl.f.name}, RA${NB}${bl.f.ra}, over the 47-57${NB}lb range Tennis Warehouse gives for the Blade 100 v10, which has no product page on our site yet; ${pd.f.name}, RA${NB}${pd.f.ra}, over the 46-55${NB}lb range published by Babolat. At 50.7${NB}lb (23${NB}kg), the same string gives ${calculateRCS(bl.f.ra, fa.s.stiffness, 23)} on the first and ${calculateRCS(pd.f.ra, fa.s.stiffness, 23)} on the second. Chart by Tennis String Advisor, indices calculated with the configurator's formula, as of ${AS_OF.en}.`,
  );
  return `<figure class="tsa-fig">\n${o.join('\n')}\n<figcaption>${caption}</figcaption>\n</figure>`;
}

const START = '<!-- figure-tension-depart:debut';
const END = '<!-- figure-tension-depart:fin -->';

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
    if (check) {
      if (html.slice(aEnd, b) !== block) { console.log(`  ECHEC ${t.file} : le graphique ne correspond plus à la base`); problems++; }
      else console.log(`  OK    ${t.file} : graphique conforme à la base`);
    } else {
      const out = html.slice(0, aEnd) + block + html.slice(b);
      writeFileSync(path, crlf ? out.replace(/\n/g, '\r\n') : out);
      console.log(`  écrit ${t.file}`);
    }
  }
  process.exit(problems === 0 ? 0 : 1);
}

main();
