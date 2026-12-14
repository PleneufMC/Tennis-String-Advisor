/**
 * Graphique « même cadre, deux plans » de l'article sur le plan de cordage (FR + EN), section 3 — tiré de la base.
 *
 * POURQUOI. La question « 16×19 ou 18×20 » se pose le plus souvent entre deux versions d'un même cadre. Le
 * graphique montre, pour les trois paires de la base dont RA ET swingweight sont publiés, ce que les fiches disent
 * des deux versions : le RA cordé ne monte pas avec le 18×20, le swingweight gagne quelques points. Dossier :
 * docs/redaction/plan-de-cordage-tennis-16x19-18x20.md (faits F1 à F6).
 *
 * D'OÙ VIENNENT LES CHIFFRES :
 *   - RA (`stiffness`) et swingweight cordé (`swingWeight`) : `racquetsDatabase` (src/data/), lus à chaque exécution ;
 *   - le NIVEAU de chaque paire vient du dossier, pas de la base : Blade 98 v10 mesurée par TWU (L1, F3-F4) ;
 *     Blade Pro 98 v10 et CX 200 (2027) déclarées par le revendeur (L2, F5-F6). Marqueur plein = mesuré,
 *     marqueur creux = déclaré : les deux natures ne se confondent pas (charte F2) ;
 *   - aucune valeur absente n'est comblée : le script ÉCHOUE si un champ manque ;
 *   - le script ÉCHOUE si une valeur n'est plus celle que le texte de l'article cite (EXPECTED) : relire l'article.
 *   - l'indice RCS n'est PAS tracé : le plan de cordage n'est pas un argument de `calculateRCS` (F9).
 *
 * SORTIE. Un bloc `<figure class="tsa-fig">` (SVG en ligne, classe `tsa-schema`, variables `--tsa-*`) inséré entre
 *     <!-- figure-plan-cordage:debut … --> … <!-- figure-plan-cordage:fin -->
 *
 *   npx --yes tsx scripts/blog-covers/build-plan-cordage-figure.mts            écrit les 2 blocs
 *   npx --yes tsx scripts/blog-covers/build-plan-cordage-figure.mts --check    exit 1 si un bloc diffère
 *   npx --yes tsx scripts/blog-covers/build-plan-cordage-figure.mts --preview <dossier>   aperçus clair/sombre
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { racquetsDatabase } from '../../src/data/racquets-database';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
type Lang = 'fr' | 'en';
const NB = '&nbsp;';
// charte §5 : plan écrit « 16 × 19 » (espaces insécables) dans le texte français
const P16 = `16${NB}×${NB}19`, P18 = `18${NB}×${NB}20`;
const AS_OF = { fr: '11 décembre 2026', en: 'December 11, 2026' };

const TARGETS = [
  { lang: 'fr', file: 'public/blog/plan-de-cordage-tennis.html' },
  { lang: 'en', file: 'public/en/blog/tennis-string-pattern.html' },
] as const;

// `measured` : niveau établi par le dossier (L1 TWU) ; sinon déclaré par le revendeur (L2)
const PAIRS = [
  { label: 'Wilson Blade 98 v10', a: 'wilson-blade-98-16x19-v10', b: 'wilson-blade-98-18x20-v10', measured: true },
  { label: 'Wilson Blade Pro 98 v10', a: 'wilson-blade-pro-98-16x19-v10', b: 'wilson-blade-pro-98-18x20-v10', measured: false },
  { label: 'Dunlop CX 200 (2027)', a: 'dunlop-cx-200-16x19-2027', b: 'dunlop-cx-200-18x20-2027', measured: false },
] as const;
// [RA 16x19, RA 18x20, SW 16x19, SW 18x20], tels que l'article les cite
const EXPECTED: Record<string, number[]> = {
  'wilson-blade-98-16x19-v10': [61, 61, 322, 325],
  'wilson-blade-pro-98-16x19-v10': [61, 60, 337, 341],
  'dunlop-cx-200-16x19-2027': [66, 66, 316, 320],
};

function facts() {
  return PAIRS.map((p) => {
    const get = (id: string) => {
      const r = racquetsDatabase.find((x) => x.id === id);
      if (!r) throw new Error(`raquette absente : ${id}`);
      if (typeof r.stiffness !== 'number' || typeof r.swingWeight !== 'number') throw new Error(`${id} : RA ou swingweight absent, aucune valeur comblée`);
      if (!['16x19', '18x20'].includes(r.stringPattern)) throw new Error(`${id} : plan inattendu ${r.stringPattern}`);
      return r;
    };
    const ra = get(p.a), rb = get(p.b);
    if (ra.stringPattern !== '16x19' || rb.stringPattern !== '18x20') throw new Error(`${p.label} : plans inversés`);
    const v = [ra.stiffness, rb.stiffness, ra.swingWeight!, rb.swingWeight!];
    if (v.join() !== EXPECTED[p.a].join()) throw new Error(`${p.label} : ${v.join('/')} au lieu de ${EXPECTED[p.a].join('/')} — la base a changé, relire l'article`);
    return { ...p, v };
  });
}
type Facts = ReturnType<typeof facts>;

const esc = (t: string) => t.replace(/&(?!nbsp;|#\d+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const f1 = (v: number) => (Math.round(v * 10) / 10).toString();
const FONT = 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif';

function render(fa: Facts, lang: Lang): string {
  const T = (fr: string, en: string) => (lang === 'fr' ? fr : en);
  const W = 640, XL = 8, X0 = 236, X1 = 520, XV = 632;
  const C16 = 'var(--tsa-a2)', C18 = 'var(--tsa-a3)';
  const id = `fig-plan-cordage-${lang}`;
  const o: string[] = [];
  const nat = (m: boolean) => (m ? T('mesuré par TWU', 'measured by TWU') : T('déclaré par le revendeur', 'listed by the retailer'));
  const title = T(
    `Même cadre, deux plans : RA et swingweight cordé des versions ${P16} et ${P18} de trois cadres, fiches du site. ` +
      fa.map((p) => `${p.label} (${nat(p.measured)}) : RA ${p.v[0]} et ${p.v[1]}, swingweight ${p.v[2]} et ${p.v[3]}.`).join(' ') +
      ` Sur ces trois cadres, le RA ne monte pas avec le ${P18} ; le swingweight gagne 3 à 4 points.`,
    `Same frame, two patterns: RA and strung swingweight of the 16×19 and 18×20 versions of three frames, site product pages. ` +
      fa.map((p) => `${p.label} (${nat(p.measured)}): RA ${p.v[0]} and ${p.v[1]}, swingweight ${p.v[2]} and ${p.v[3]}.`).join(' ') +
      ` On these three frames, RA does not go up with the 18×20; swingweight gains 3 to 4 points.`,
  );
  const H = 540;
  o.push(`<svg class="tsa-schema" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="${id}"><title id="${id}">${esc(title)}</title>`);
  o.push(`<g font-family="${FONT}">`);
  o.push(`<text x="${XL}" y="28" font-size="20" font-weight="600" fill="currentColor">${T('Même cadre, deux plans', 'Same frame, two patterns')}</text>`);
  o.push(`<text x="${XL}" y="54" font-size="17" style="fill:var(--tsa-muted)">${T(`${P16} contre ${P18}, fiches du site`, '16×19 against 18×20, site product pages')}</text>`);

  const panels = [
    { name: T('RA (rigidité du cadre)', 'RA (frame stiffness)'), k: [0, 1], d: [58, 68], ticks: [58, 60, 62, 64, 66, 68], top: 84 },
    { name: T('Swingweight cordé', 'Strung swingweight'), k: [2, 3], d: [310, 345], ticks: [310, 315, 320, 325, 330, 335, 340, 345], top: 274 },
  ];
  const ROW = 40;
  for (const pn of panels) {
    const X = (v: number) => X0 + ((v - pn.d[0]) / (pn.d[1] - pn.d[0])) * (X1 - X0);
    o.push(`<text x="${XL}" y="${pn.top + 16}" font-size="17" font-weight="600" fill="currentColor">${esc(pn.name)}</text>`);
    o.push(`<text x="${XV}" y="${pn.top + 16}" font-size="15" text-anchor="end" style="fill:var(--tsa-muted)">${T(`${P16} / ${P18}`, '16×19 / 18×20')}</text>`);
    const y0 = pn.top + 30, yAxis = y0 + ROW * fa.length + 6;
    for (const t of pn.ticks) {
      o.push(`<line x1="${f1(X(t))}" y1="${y0}" x2="${f1(X(t))}" y2="${yAxis}" style="stroke:var(--tsa-grid);stroke-width:1;fill:none"/>`);
      o.push(`<text x="${f1(X(t))}" y="${yAxis + 20}" font-size="15" text-anchor="middle" style="fill:var(--tsa-muted)">${t}</text>`);
    }
    o.push(`<line x1="${X0}" y1="${yAxis}" x2="${X1}" y2="${yAxis}" style="stroke:var(--tsa-muted);stroke-width:1.5;fill:none"/>`);
    fa.forEach((p, i) => {
      const yc = y0 + ROW * i + ROW / 2;
      o.push(`<text x="${XL}" y="${yc + 6}" font-size="16" fill="currentColor">${esc(p.label)}</text>`);
      const va = p.v[pn.k[0]], vb = p.v[pn.k[1]];
      o.push(`<line x1="${f1(X(va))}" y1="${yc - 7}" x2="${f1(X(vb))}" y2="${yc + 7}" style="stroke:var(--tsa-muted);stroke-width:1.5;fill:none"/>`);
      const fill = (c: string) => (p.measured ? `fill:${c};stroke:${c}` : `fill:var(--tsa-card);stroke:${c}`);
      o.push(`<circle cx="${f1(X(va))}" cy="${yc - 7}" r="7" style="${fill(C16)};stroke-width:3"/>`);
      o.push(`<rect x="${f1(X(vb) - 6.5)}" y="${yc + 0.5}" width="13" height="13" style="${fill(C18)};stroke-width:3"/>`);
      o.push(`<text x="${XV}" y="${yc + 6}" font-size="17" font-weight="700" text-anchor="end" fill="currentColor">${va} / ${vb}</text>`);
    });
  }
  // légende
  let ly = 470;
  o.push(`<circle cx="20" cy="${ly - 6}" r="7" style="fill:${C16};stroke:${C16};stroke-width:3"/>`);
  o.push(`<text x="34" y="${ly}" font-size="16" fill="currentColor">${T(P16, '16×19')}</text>`);
  o.push(`<rect x="100" y="${ly - 12.5}" width="13" height="13" style="fill:${C18};stroke:${C18};stroke-width:3"/>`);
  o.push(`<text x="122" y="${ly}" font-size="16" fill="currentColor">${T(P18, '18×20')}</text>`);
  ly += 30;
  o.push(`<circle cx="20" cy="${ly - 6}" r="7" style="fill:var(--tsa-muted);stroke:var(--tsa-muted);stroke-width:3"/>`);
  o.push(`<text x="34" y="${ly}" font-size="16" fill="currentColor">${T('plein : mesuré par TWU (juin 2026)', 'filled: measured by TWU (June 2026)')}</text>`);
  ly += 28;
  o.push(`<circle cx="20" cy="${ly - 6}" r="7" style="fill:var(--tsa-card);stroke:var(--tsa-muted);stroke-width:3"/>`);
  o.push(`<text x="34" y="${ly}" font-size="16" fill="currentColor">${T('creux : déclaré par le revendeur, non mesuré', 'hollow: listed by the retailer, not measured')}</text>`);
  o.push(`</g>`);
  o.push(`</svg>`);

  const caption = T(
    `RA et swingweight cordé des versions ${P16} et ${P18} de trois cadres, tels que les fiches du site les portent. Seule la paire Blade 98 v10 est mesurée par le laboratoire de Tennis Warehouse University (TWU, juin 2026)${NB}; les deux autres sont déclarées par Tennis Warehouse (fiches produit), sans mesure publiée. Le plan n'entre pas dans l'indice RCS, qui n'est donc pas tracé. Graphique Tennis String Advisor, d'après la base du site au ${AS_OF.fr}.`,
    `RA and strung swingweight of the 16×19 and 18×20 versions of three frames, as the site's product pages carry them. Only the Blade 98 v10 pair is measured by the Tennis Warehouse University lab (TWU, June 2026); the other two are listed by Tennis Warehouse on its product pages, with no published measurement. The pattern does not enter the RCS index, so the index is not plotted. Chart by Tennis String Advisor, from the site's database as of ${AS_OF.en}.`,
  );
  return `<figure class="tsa-fig">\n${o.join('\n')}\n<figcaption>${caption}</figcaption>\n</figure>`;
}

const START = '<!-- figure-plan-cordage:debut';
const END = '<!-- figure-plan-cordage:fin -->';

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
