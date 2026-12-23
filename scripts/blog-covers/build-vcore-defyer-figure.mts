/**
 * Graphique « VCORE 100 ou Defyer 100 : même cordage, même tension » de l'article des meilleures raquettes 2026
 * (FR + EN), section 5 — tiré de la base.
 *
 * POURQUOI. La section compare deux cadres que nos fiches ne séparent que d'un point de RA. Le graphique montre,
 * pour le cordage de l'exemple de l'article (Head Lynx Tour), l'indice RCS des deux fiches de 18 à 28 kg : les
 * deux marches restent à un point au plus l'une de l'autre, et c'est la tension qui fait monter l'indice.
 * Dossier : docs/redaction/meilleures-raquettes-tennis-2026-vcore-defyer.md (faits F13 à F15).
 *
 * D'OÙ VIENNENT LES CHIFFRES :
 *   - RA des deux fiches, rigidité du cordage : `racquetsDatabase`, `stringsDatabase` (src/data/) ;
 *   - indice : `calculateRCS`, la fonction du site ; paliers : `getStringRecommendation` (sondée) ;
 *     seuils d'alerte bras : `ARM_ALERT_RCS` (src/lib/advanced-rcs.ts) ;
 *   - aucun chiffre saisi à la main : le script ÉCHOUE si les indices aux tensions entières de 18 à 28 kg ne sont
 *     plus ceux que le texte de l'article cite (EXPECTED) : la base a changé, il faut relire l'article.
 *
 * SORTIE. Un bloc `<figure class="tsa-fig">` (SVG en ligne, classe `tsa-schema`, variables `--tsa-*`)
 * inséré entre deux repères posés une fois à la main :
 *     <!-- figure-vcore-defyer:debut … --> … <!-- figure-vcore-defyer:fin -->
 *
 *   npx --yes tsx scripts/blog-covers/build-vcore-defyer-figure.mts            écrit les 2 blocs
 *   npx --yes tsx scripts/blog-covers/build-vcore-defyer-figure.mts --check    exit 1 si un bloc diffère
 *   npx --yes tsx scripts/blog-covers/build-vcore-defyer-figure.mts --preview <dossier>   aperçus clair/sombre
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
const AS_OF = { fr: '22 décembre 2026', en: 'December 22, 2026' };

const TARGETS = [
  { lang: 'fr', file: 'public/blog/meilleures-raquettes-tennis-2026.html' },
  { lang: 'en', file: 'public/en/blog/best-tennis-racquets-2026.html' },
] as const;

const STRING_ID = 'head-lynx-tour';
const KG = [18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28];
// nom affiché : celui du tableau de l'article
const FRAMES = [
  { id: 'wilson-defyer-100-v1', label: 'Wilson Defyer 100', color: 'var(--tsa-a2)', side: -1 },
  { id: 'yonex-vcore-100', label: 'Yonex VCORE 100', color: 'var(--tsa-a3)', side: 1 },
] as const;
// indices aux tensions entières de 18 à 28 kg, tels que l'article les cite (faits F13 et F14 du dossier)
const EXPECTED: Record<string, number[]> = {
  'yonex-vcore-100': [29, 30, 30, 31, 31, 32, 32, 33, 33, 34, 34],
  'wilson-defyer-100-v1': [30, 30, 31, 31, 32, 32, 33, 33, 34, 34, 35],
};
const LABELLED_KG = [18, 22, 28]; // indices écrits sur le graphique

function facts() {
  const s = stringsDatabase.find((x) => x.id === STRING_ID);
  if (!s) throw new Error(`cordage absent : ${STRING_ID}`);
  const frames = FRAMES.map((f) => {
    const r = racquetsDatabase.find((x) => x.id === f.id);
    if (!r) throw new Error(`raquette absente : ${f.id}`);
    if (typeof r.stiffness !== 'number') throw new Error(`RA absent : ${f.id}`);
    const idx = KG.map((t) => calculateRCS(r.stiffness as number, s.stiffness, t));
    if (idx.join() !== EXPECTED[f.id].join()) {
      throw new Error(`${f.id} : indices ${idx.join('/')} au lieu de ${EXPECTED[f.id].join('/')} — la base a changé, relire l'article`);
    }
    return { ...f, ra: r.stiffness as number, idx };
  });
  return { s, frames };
}
type Facts = ReturnType<typeof facts>;

const f1 = (v: number) => (Math.round(v * 10) / 10).toString();
const num = (v: number, lang: Lang) => (lang === 'fr' ? f1(v).replace('.', ',') : f1(v));
const esc = (t: string) => t.replace(/&(?!nbsp;|#\d+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const FONT = 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif';
const HALO = 'paint-order:stroke;stroke:var(--tsa-card);stroke-width:5px;stroke-linejoin:round';
const LEVEL_EN: Record<string, string> = { 'Très confortable': 'Very comfortable', Confortable: 'Comfortable', Standard: 'Standard', Ferme: 'Firm', 'Très ferme': 'Very firm' };
const levelName = (i: number, lang: Lang) => {
  const name = getStringRecommendation(i).level;
  const fr = name.charAt(0) + name.slice(1).toLowerCase(); // « Très Ferme » → « Très ferme » (charte F7)
  if (!LEVEL_EN[fr]) throw new Error(`palier inconnu : ${name}`);
  return lang === 'fr' ? fr : LEVEL_EN[fr];
};

function render(fa: Facts, lang: Lang): string {
  const T = (fr: string, en: string) => (lang === 'fr' ? fr : en);
  const W = 640, X0 = 64, X1 = 612, Y0 = 70, Y1 = 330;
  // axe des tensions : kg en FR, lb en EN
  const [D0, D1] = lang === 'fr' ? [17.5, 28.5] : [38.5, 62.9];
  const toAxis = (kg: number) => (lang === 'fr' ? kg : kg / LB);
  const X = (kg: number) => X0 + ((toAxis(kg) - D0) / (D1 - D0)) * (X1 - X0);
  const I0 = 27.6, I1 = 35.8;
  const Y = (i: number) => Y1 - ((i - I0) / (I1 - I0)) * (Y1 - Y0);
  const id = `fig-vcore-defyer-${lang}`;
  const o: string[] = [];
  const [dy, vc] = fa.frames;
  const sens = ARM_ALERT_RCS.sensitive, std = ARM_ALERT_RCS.standard;
  const firstAt = (f: Facts['frames'][number], v: number) => KG.find((_, k) => f.idx[k] >= v);
  const kgTxt = (kg: number) => (lang === 'fr' ? `${kg}${NB}kg` : `${num(kg / LB, 'en')}${NB}lb (${kg}${NB}kg)`);

  const title = T(
    `Indice RCS du cordage ${fa.s.brand} ${fa.s.model} (${num(fa.s.stiffness, 'fr')} lb/in) de 18 à 28 kg, sur deux fiches du site. ${vc.label} (RA ${vc.ra}) : de ${vc.idx[0]} à ${vc.idx[vc.idx.length - 1]}, ${vc.idx[4]} à 22 kg. ${dy.label} (RA ${dy.ra}) : de ${dy.idx[0]} à ${dy.idx[dy.idx.length - 1]}, ${dy.idx[4]} à 22 kg. Seuil d'alerte bras sensible (${sens}) atteint dès ${firstAt(dy, sens)} kg par la Defyer 100 et dès ${firstAt(vc, sens)} kg par la VCORE 100 ; seuil de ${std}, pour tous les profils, atteint à ${firstAt(dy, std)} kg par la seule Defyer 100.`,
    `RCS index of ${fa.s.brand} ${fa.s.model} string (${num(fa.s.stiffness, 'en')} lb/in) from 39.7 to 61.7 lb (18 to 28 kg), on two of the site's product pages. ${vc.label} (RA ${vc.ra}): from ${vc.idx[0]} to ${vc.idx[vc.idx.length - 1]}, ${vc.idx[4]} at 48.5 lb (22 kg). ${dy.label} (RA ${dy.ra}): from ${dy.idx[0]} to ${dy.idx[dy.idx.length - 1]}, ${dy.idx[4]} at 48.5 lb. Sensitive-arm alert threshold (${sens}) reached from ${num(firstAt(dy, sens)! / LB, 'en')} lb by the Defyer 100 and from ${num(firstAt(vc, sens)! / LB, 'en')} lb by the VCORE 100; the ${std} threshold, for every profile, reached at ${num(firstAt(dy, std)! / LB, 'en')} lb by the Defyer 100 only.`,
  );
  o.push(`<svg class="tsa-schema" viewBox="0 0 ${W} 560" width="${W}" height="560" role="img" aria-labelledby="${id}"><title id="${id}">${esc(title)}</title>`);
  o.push(`<g font-family="${FONT}">`);
  o.push(`<text x="8" y="28" font-size="20" font-weight="600" fill="currentColor">${T('VCORE 100 ou Defyer 100 : même cordage', 'VCORE 100 or Defyer 100: same string')}</text>`);
  o.push(`<text x="8" y="54" font-size="17" style="fill:var(--tsa-muted)">${esc(T(`Indice RCS avec un ${fa.s.brand} ${fa.s.model}, selon la tension`, `RCS index with ${fa.s.brand} ${fa.s.model}, by tension`))}</text>`);

  // fonds des paliers (bornes sondées dans getStringRecommendation)
  const bands: { from: number; to: number; at: number }[] = [];
  let start = I0;
  for (let i = Math.ceil(I0) + 1; i <= Math.floor(I1); i++) {
    if (getStringRecommendation(i).level !== getStringRecommendation(i - 1).level) { bands.push({ from: start, to: i - 0.5, at: i - 1 }); start = i - 0.5; }
  }
  bands.push({ from: start, to: I1, at: Math.floor(I1) });
  const tints = ['var(--tsa-a1-soft)', 'var(--tsa-a2-soft)', 'var(--tsa-a4-soft)'];
  bands.forEach((b, k) => {
    o.push(`<rect x="${X0}" y="${f1(Y(b.to))}" width="${X1 - X0}" height="${f1(Y(b.from) - Y(b.to))}" style="fill:${tints[Math.min(k, 2)]}"/>`);
    // nom du palier : en bas à droite de sa bande (libre de courbes), sauf la bande du haut, à gauche
    const top = k === bands.length - 1;
    o.push(`<text x="${top ? X0 + 8 : X1 - 8}" y="${f1(top ? Y(b.to) + 18 : Y(b.from) - 8)}" font-size="15" text-anchor="${top ? 'start' : 'end'}" style="fill:var(--tsa-muted)">${esc(levelName(b.at, lang))}</text>`);
  });
  // seuils d'alerte
  o.push(`<line x1="${X0}" y1="${f1(Y(sens))}" x2="${X1}" y2="${f1(Y(sens))}" style="stroke:var(--tsa-a4);stroke-width:2;stroke-dasharray:7 5;fill:none"/>`);
  o.push(`<line x1="${X0}" y1="${f1(Y(std))}" x2="${X1}" y2="${f1(Y(std))}" style="stroke:var(--tsa-a4);stroke-width:2;fill:none"/>`);

  // axe des indices
  for (let i = Math.ceil(I0); i <= Math.floor(I1); i++) {
    o.push(`<text x="${X0 - 10}" y="${f1(Y(i) + 6)}" font-size="16" text-anchor="end" style="fill:var(--tsa-muted)">${i}</text>`);
  }
  // axe des tensions
  o.push(`<line x1="${X0}" y1="${Y1}" x2="${X1}" y2="${Y1}" style="stroke:var(--tsa-muted);stroke-width:1.5;fill:none"/>`);
  const ticks = lang === 'fr' ? [18, 20, 22, 24, 26, 28] : [40, 45, 50, 55, 60];
  for (const t of ticks) {
    const x = X0 + ((t - D0) / (D1 - D0)) * (X1 - X0);
    o.push(`<line x1="${f1(x)}" y1="${Y1}" x2="${f1(x)}" y2="${Y1 + 6}" style="stroke:var(--tsa-muted);stroke-width:1.5;fill:none"/>`);
    o.push(`<text x="${f1(x)}" y="${Y1 + 26}" font-size="16" text-anchor="middle" style="fill:var(--tsa-muted)">${t}</text>`);
  }
  o.push(`<text x="${f1((X0 + X1) / 2)}" y="${Y1 + 52}" font-size="16" text-anchor="middle" style="fill:var(--tsa-muted)">${T('Tension (kg)', 'Tension (lb)')}</text>`);

  // courbes en escalier, calculées pas à pas de 18 à 28 kg
  for (const f of fa.frames) {
    const off = f.side * 2.5; // léger décalage vertical : deux marches au même indice restent lisibles
    const d: string[] = [];
    let prev: number | null = null;
    const N = 800;
    for (let k = 0; k <= N; k++) {
      const t = KG[0] + ((KG[KG.length - 1] - KG[0]) * k) / N;
      const i = calculateRCS(f.ra, fa.s.stiffness, t);
      const x = f1(X(t)), y = f1(Y(i) + off);
      if (prev === null) d.push(`M${x} ${y}`);
      else if (i !== prev) d.push(`L${x} ${f1(Y(prev) + off)} L${x} ${y}`);
      prev = i;
    }
    d.push(`L${f1(X(KG[KG.length - 1]))} ${f1(Y(prev!) + off)}`);
    o.push(`<path d="${d.join(' ')}" style="stroke:${f.color};stroke-width:4;fill:none;stroke-linejoin:round"/>`);
    for (const kg of LABELLED_KG) {
      const i = f.idx[KG.indexOf(kg)];
      const x = X(kg), y = Y(i) + off;
      o.push(`<circle cx="${f1(x)}" cy="${f1(y)}" r="6.5" style="fill:${f.color};stroke:var(--tsa-card);stroke-width:2"/>`);
      const ty = f.side > 0 ? y + 28 : y - 14;
      const anchor = kg === KG[0] ? 'start' : kg === KG[KG.length - 1] ? 'end' : 'middle';
      const tx = anchor === 'start' ? x - 6 : anchor === 'end' ? x + 6 : x;
      o.push(`<text x="${f1(tx)}" y="${f1(ty)}" font-size="17" font-weight="700" text-anchor="${anchor}" style="fill:${f.color};${HALO}">${i}</text>`);
    }
  }

  // légende
  let ly = Y1 + 90;
  for (const f of fa.frames) {
    o.push(`<line x1="8" y1="${ly - 6}" x2="40" y2="${ly - 6}" style="stroke:${f.color};stroke-width:4"/>`);
    o.push(`<text x="50" y="${ly}" font-size="17" font-weight="600" fill="currentColor">${esc(T(`Fiche du site${NB}: ${f.label}, RA${NB}${f.ra}`, `Site product page: ${f.label}, RA${NB}${f.ra}`))}</text>`);
    o.push(`<text x="50" y="${ly + 22}" font-size="16" style="fill:var(--tsa-muted)">${esc(T(`indice ${f.idx[4]} à ${kgTxt(22)}, seuil ${sens} dès ${kgTxt(firstAt(f, sens)!)}`, `index ${f.idx[4]} at ${kgTxt(22)}, ${sens} from ${kgTxt(firstAt(f, sens)!)}`))}</text>`);
    ly += 56;
  }
  o.push(`<line x1="8" y1="${ly - 6}" x2="40" y2="${ly - 6}" style="stroke:var(--tsa-a4);stroke-width:2;stroke-dasharray:7 5"/>`);
  o.push(`<text x="50" y="${ly}" font-size="16" fill="currentColor">${T(`${sens}${NB}: seuil d'alerte bras sensible`, `${sens}: sensitive-arm alert`)}</text>`);
  o.push(`<line x1="322" y1="${ly - 6}" x2="354" y2="${ly - 6}" style="stroke:var(--tsa-a4);stroke-width:2"/>`);
  o.push(`<text x="364" y="${ly}" font-size="16" fill="currentColor">${T(`${std}${NB}: seuil d'alerte pour tous`, `${std}: alert for every profile`)}</text>`);
  o.push(`</g>`);
  o.push(`</svg>`);

  const caption = T(
    `Indice RCS du cordage ${fa.s.brand} ${fa.s.model} (${num(fa.s.stiffness, 'fr')}${NB}lb/in, rigidité alignée sur une mesure du laboratoire TWU) de 18 à 28${NB}kg, sur les fiches ${vc.label} (RA${NB}${vc.ra}) et ${dy.label} (RA${NB}${dy.ra}). Aux tensions entières, la Defyer 100 atteint chaque indice un kilo avant la VCORE 100. Schéma Tennis String Advisor, indices calculés avec la formule du configurateur, état de la base au ${AS_OF.fr}.`,
    `RCS index of ${fa.s.brand} ${fa.s.model} string (${num(fa.s.stiffness, 'en')}${NB}lb/in, stiffness aligned on a TWU lab measurement) from 39.7 to 61.7${NB}lb (18 to 28${NB}kg), on the ${vc.label} (RA${NB}${vc.ra}) and ${dy.label} (RA${NB}${dy.ra}) product pages. At whole kilograms, the Defyer 100 reaches each index 1${NB}kg (2.2${NB}lb) before the VCORE 100. Chart by Tennis String Advisor, indices calculated with the configurator's formula, database as of ${AS_OF.en}.`,
  );
  return `<figure class="tsa-fig">\n${o.join('\n')}\n<figcaption>${caption}</figcaption>\n</figure>`;
}

const START = '<!-- figure-vcore-defyer:debut';
const END = '<!-- figure-vcore-defyer:fin -->';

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
