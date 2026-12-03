/**
 * Graphiques du guide du matériel (FR + EN) — tirés de la base.
 *
 * POURQUOI. Le guide « Comment choisir son matériel de tennis » remplace deux affirmations sans source
 * (des étoiles de confort par famille de cordage, un seuil « cadre rigide = RA 68+ ») par ce que dit la
 * base. Deux graphiques le montrent :
 *   1. `familles` : l'indice RCS du cordage médian de chaque famille au montage de référence (RA 64,
 *      24 kg), avec la plage de la fiche la plus souple à la plus rigide, sur le fond des cinq paliers
 *      publiés et les deux seuils d'alerte bras du configurateur ;
 *   2. `ra` : la répartition du RA des raquettes dont le RA est publié, médiane marquée.
 * Dossier : docs/redaction/guide-materiel-tennis-bras.md (faits FA9, FA11, FA34-FA37).
 *
 * D'OÙ VIENNENT LES CHIFFRES (aucun n'est saisi à la main) :
 *   - rigidités et familles : `stringsDatabase` ; RA : `racquetsDatabase` (src/data/) ;
 *   - indice : `calculateRCS`, la fonction du site ; paliers : `getStringRecommendation` (sondée) ;
 *     seuils d'alerte bras : `ARM_ALERT_RCS` (src/lib/advanced-rcs.ts) ; RA de référence :
 *     `DEFAULT_RACQUET_RA` (src/lib/racquet-scoring.ts) ; tension de référence : 24 kg (charte F7) ;
 *   - le script ÉCHOUE si un chiffre que le texte de l'article cite ne sort plus de la base (EXPECTED) :
 *     la base a changé, il faut relire les deux articles.
 *
 * SORTIE. Un bloc `<figure class="tsa-fig">` (SVG en ligne, classe `tsa-schema`, variables `--tsa-*`)
 * inséré entre deux repères posés une fois à la main dans chaque article :
 *     <!-- figure-guide-materiel:<familles|ra>:debut … --> … <!-- figure-guide-materiel:<familles|ra>:fin -->
 *
 *   npx --yes tsx scripts/blog-covers/build-guide-materiel-figures.mts            écrit les 4 blocs
 *   npx --yes tsx scripts/blog-covers/build-guide-materiel-figures.mts --check    exit 1 si un bloc diffère
 *   npx --yes tsx scripts/blog-covers/build-guide-materiel-figures.mts --preview <dossier>   aperçus clair/sombre
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { stringsDatabase, calculateRCS, getStringRecommendation } from '../../src/data/strings-database';
import { racquetsDatabase } from '../../src/data/racquets-database';
import { ARM_ALERT_RCS } from '../../src/lib/advanced-rcs';
import { DEFAULT_RACQUET_RA } from '../../src/lib/racquet-scoring';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
type Lang = 'fr' | 'en';
type Kind = 'familles' | 'ra';
const NB = '&nbsp;';
const AS_OF = { fr: '3 décembre 2026', en: 'December 3, 2026' };
const REF_KG = 24;

const TARGETS = [
  { lang: 'fr', file: 'public/blog/guide-materiel-tennis.html' },
  { lang: 'en', file: 'public/en/blog/how-to-choose-tennis-equipment.html' },
] as const;

const FAMILIES = [
  { type: 'Natural Gut', fr: ['Boyau', 'naturel'], en: ['Natural', 'gut'] },
  { type: 'Multifilament', fr: ['Multi-', 'filament'], en: ['Multi-', 'filament'] },
  { type: 'Synthetic', fr: ['Synthétique', '(nylon)'], en: ['Synthetic', 'gut (nylon)'] },
  { type: 'Polyester', fr: ['Polyester', ''], en: ['Polyester', ''] },
] as const;

// Chiffres que le texte des deux articles cite (FR et EN) : n, médiane, indice médian, indice min, indice max
const EXPECTED_FAMILIES: Record<string, [number, number, number, number, number]> = {
  'Natural Gut': [7, 95, 17, 17, 18],
  Multifilament: [45, 162, 25, 22, 26],
  Synthetic: [16, 180, 27, 25, 27],
  Polyester: [103, 216.6, 31, 24, 38],
};
// total, RA publiés, min, max, médiane ; puis indices du polyester médian à 24 kg selon le RA (texte, partie 2)
const EXPECTED_RA = { total: 140, n: 109, min: 57, max: 72, median: 64 };
const EXPECTED_RA_INDEX: Record<number, number> = { 57: 28, 58: 29, 64: 31, 69: 32, 72: 33 };

const median = (v: number[]) => {
  const s = [...v].sort((a, b) => a - b);
  const n = s.length;
  return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
};
const r1 = (v: number) => Math.round(v * 10) / 10;

function facts() {
  if (DEFAULT_RACQUET_RA !== 64) throw new Error(`DEFAULT_RACQUET_RA = ${DEFAULT_RACQUET_RA}, l'article dit 64`);
  const families = FAMILIES.map((f) => {
    const v = stringsDatabase.filter((s) => s.type === f.type).map((s) => s.stiffness);
    const med = r1(median(v));
    const out = {
      ...f,
      n: v.length,
      med,
      rcs: calculateRCS(DEFAULT_RACQUET_RA, med, REF_KG),
      rcsMin: calculateRCS(DEFAULT_RACQUET_RA, Math.min(...v), REF_KG),
      rcsMax: calculateRCS(DEFAULT_RACQUET_RA, Math.max(...v), REF_KG),
    };
    const got = [out.n, out.med, out.rcs, out.rcsMin, out.rcsMax];
    if (got.join() !== EXPECTED_FAMILIES[f.type].join()) {
      throw new Error(`${f.type} : ${got.join('/')} au lieu de ${EXPECTED_FAMILIES[f.type].join('/')} — la base a changé, relire les articles`);
    }
    return out;
  });
  const ras = racquetsDatabase.filter((r) => r.stiffness !== null && r.stiffness !== undefined).map((r) => r.stiffness as number);
  const ra = { total: racquetsDatabase.length, n: ras.length, min: Math.min(...ras), max: Math.max(...ras), median: median(ras) };
  if (JSON.stringify(ra) !== JSON.stringify(EXPECTED_RA)) throw new Error(`RA : ${JSON.stringify(ra)} au lieu de ${JSON.stringify(EXPECTED_RA)}`);
  const hist = new Map<number, number>();
  for (const v of ras) hist.set(v, (hist.get(v) ?? 0) + 1);
  const poly = families.find((f) => f.type === 'Polyester')!;
  for (const [k, want] of Object.entries(EXPECTED_RA_INDEX)) {
    const got = calculateRCS(Number(k), poly.med, REF_KG);
    if (got !== want) throw new Error(`polyester médian, RA ${k}, ${REF_KG} kg : ${got} au lieu de ${want}`);
  }
  return { families, ra, hist };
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
  const fr = raw.charAt(0) + raw.slice(1).toLowerCase(); // « Très Ferme » → « Très ferme » (charte F7)
  if (!TIER_EN[fr]) throw new Error(`palier inconnu : ${raw}`);
  return lang === 'fr' ? fr : TIER_EN[fr];
};

function renderFamilies(fa: Facts, lang: Lang): string {
  const T = (fr: string, en: string) => (lang === 'fr' ? fr : en);
  const W = 640, H = 600, X0 = 56, XP = 470, X1 = 632, Y0 = 84, Y1 = 380;
  const I0 = 12, I1 = 40;
  const Y = (i: number) => Y1 - ((i - I0) / (I1 - I0)) * (Y1 - Y0);
  const id = `fig-guide-materiel-familles-${lang}`;
  const o: string[] = [];
  const parts = fa.families.map((f) => T(
    `${f.fr.join(' ').replace('Multi- filament', 'multifilament').toLowerCase()} : ${f.n} fiches, médiane ${num(f.med, 'fr')} lb/in, indice ${f.rcs} (${tierName(f.rcs, 'fr').toLowerCase()}), de ${f.rcsMin} à ${f.rcsMax}`,
    `${f.en.join(' ').replace('Multi- filament', 'multifilament').toLowerCase()}: ${f.n} product pages, median ${num(f.med, 'en')} lb/in, index ${f.rcs} (${tierName(f.rcs, 'en').toLowerCase()}), from ${f.rcsMin} to ${f.rcsMax}`,
  ));
  const title = T(
    `Indice RCS par famille de cordage au montage de référence (raquette de RA ${DEFAULT_RACQUET_RA}, ${REF_KG} kg). ${parts.join(' ; ')}. Seuils d'alerte bras du configurateur : ${ARM_ALERT_RCS.sensitive} (bras sensible) et ${ARM_ALERT_RCS.standard}.`,
    `RCS index by string family in the reference setup (racquet with an RA of ${DEFAULT_RACQUET_RA}, ${REF_KG} kg, 52.9 lb). ${parts.join('; ')}. Configurator arm alert thresholds: ${ARM_ALERT_RCS.sensitive} (sensitive arm) and ${ARM_ALERT_RCS.standard}.`,
  );
  o.push(`<svg class="tsa-schema" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="${id}"><title id="${id}">${esc(title)}</title>`);
  o.push(`<g font-family="${FONT}">`);
  o.push(`<text x="8" y="28" font-size="20" font-weight="600" fill="currentColor">${T('Quelle fermeté donne chaque famille ?', 'How firm is each string family?')}</text>`);
  o.push(`<text x="8" y="54" font-size="17" style="fill:var(--tsa-muted)">${esc(T(`Indice RCS, raquette de RA${NB}${DEFAULT_RACQUET_RA} cordée à ${REF_KG}${NB}kg`, `RCS index, RA${NB}${DEFAULT_RACQUET_RA} racquet strung at 52.9${NB}lb (${REF_KG}${NB}kg)`))}</text>`);

  // fonds des paliers (bornes sondées)
  const bands: { from: number; to: number; i: number }[] = [];
  let start = I0;
  for (let i = I0 + 1; i <= I1; i++) {
    if (tierName(i, 'fr') !== tierName(i - 1, 'fr')) { bands.push({ from: start, to: i - 0.5, i: i - 1 }); start = i - 0.5; }
  }
  bands.push({ from: start, to: I1, i: I1 });
  const tints = ['fill:var(--tsa-a1-soft)', 'fill:var(--tsa-a1-soft);fill-opacity:.45', 'fill:var(--tsa-a3-soft)', 'fill:var(--tsa-a2-soft)', 'fill:var(--tsa-a4-soft)'];
  if (bands.length !== 5) throw new Error(`${bands.length} paliers au lieu de 5`);
  bands.forEach((b, k) => {
    o.push(`<rect x="${X0}" y="${f1(Y(b.to))}" width="${X1 - X0}" height="${f1(Y(b.from) - Y(b.to))}" style="${tints[k]}"/>`);
    o.push(`<text x="${X1 - 6}" y="${f1((Y(b.to) + Y(b.from)) / 2 + 5)}" font-size="15" text-anchor="end" style="fill:var(--tsa-muted)">${esc(tierName(b.i, lang))}</text>`);
  });
  // axe des indices
  for (let i = 15; i <= I1; i += 5) {
    o.push(`<line x1="${X0}" y1="${f1(Y(i))}" x2="${XP}" y2="${f1(Y(i))}" style="stroke:var(--tsa-grid);stroke-width:1;fill:none"/>`);
    o.push(`<text x="${X0 - 8}" y="${f1(Y(i) + 5)}" font-size="15" text-anchor="end" style="fill:var(--tsa-muted)">${i}</text>`);
  }
  o.push(`<line x1="${X0}" y1="${Y1}" x2="${XP}" y2="${Y1}" style="stroke:var(--tsa-muted);stroke-width:1.5;fill:none"/>`);
  // seuils d'alerte
  const sens = ARM_ALERT_RCS.sensitive, std = ARM_ALERT_RCS.standard;
  o.push(`<line x1="${X0}" y1="${f1(Y(sens))}" x2="${XP}" y2="${f1(Y(sens))}" style="stroke:var(--tsa-a4);stroke-width:2;stroke-dasharray:7 5;fill:none"/>`);
  o.push(`<line x1="${X0}" y1="${f1(Y(std))}" x2="${XP}" y2="${f1(Y(std))}" style="stroke:var(--tsa-a4);stroke-width:2;fill:none"/>`);

  // barres
  const slot = (XP - X0) / fa.families.length;
  fa.families.forEach((f, k) => {
    const cx = X0 + slot * (k + 0.5), bw = 46;
    o.push(`<rect x="${f1(cx - bw / 2)}" y="${f1(Y(f.rcs))}" width="${bw}" height="${f1(Y1 - Y(f.rcs))}" style="fill:var(--tsa-a1)"/>`);
    // de la fiche la plus souple à la plus rigide
    const yMin = Y(f.rcsMin), yMax = Y(f.rcsMax);
    o.push(`<line x1="${f1(cx + bw / 2 + 10)}" y1="${f1(yMin)}" x2="${f1(cx + bw / 2 + 10)}" y2="${f1(yMax)}" style="stroke:currentColor;stroke-width:2.5;fill:none"/>`);
    for (const y of [yMin, yMax]) o.push(`<line x1="${f1(cx + bw / 2 + 4)}" y1="${f1(y)}" x2="${f1(cx + bw / 2 + 16)}" y2="${f1(y)}" style="stroke:currentColor;stroke-width:2.5;fill:none"/>`);
    o.push(`<text x="${f1(cx)}" y="${f1(Y(f.rcs) - 9)}" font-size="18" font-weight="700" text-anchor="middle" style="fill:currentColor;${HALO}">${f.rcs}</text>`);
    const name = lang === 'fr' ? f.fr : f.en;
    o.push(`<text x="${f1(cx)}" y="${Y1 + 22}" font-size="15" font-weight="600" text-anchor="middle" fill="currentColor">${esc(name[0])}</text>`);
    if (name[1]) o.push(`<text x="${f1(cx)}" y="${Y1 + 40}" font-size="15" font-weight="600" text-anchor="middle" fill="currentColor">${esc(name[1])}</text>`);
    o.push(`<text x="${f1(cx)}" y="${Y1 + 60}" font-size="14" text-anchor="middle" style="fill:var(--tsa-muted)">${esc(T(`${f.n} fiches`, `${f.n} listed`))}</text>`);
    o.push(`<text x="${f1(cx)}" y="${Y1 + 78}" font-size="14" text-anchor="middle" style="fill:var(--tsa-muted)">${esc(`${num(f.med, lang)}${NB}lb/in`)}</text>`);
  });

  // légende
  let ly = Y1 + 116;
  o.push(`<rect x="8" y="${ly - 14}" width="32" height="16" style="fill:var(--tsa-a1)"/>`);
  o.push(`<text x="50" y="${ly}" font-size="16" fill="currentColor">${esc(T('indice du cordage médian de la famille', 'index of the family\'s median string'))}</text>`);
  ly += 28;
  o.push(`<line x1="24" y1="${ly - 18}" x2="24" y2="${ly + 2}" style="stroke:currentColor;stroke-width:2.5"/>`);
  o.push(`<line x1="18" y1="${ly - 18}" x2="30" y2="${ly - 18}" style="stroke:currentColor;stroke-width:2.5"/><line x1="18" y1="${ly + 2}" x2="30" y2="${ly + 2}" style="stroke:currentColor;stroke-width:2.5"/>`);
  o.push(`<text x="50" y="${ly}" font-size="16" fill="currentColor">${esc(T('de la fiche la plus souple à la plus rigide', 'from the softest to the stiffest string'))}</text>`);
  ly += 28;
  o.push(`<line x1="8" y1="${ly - 6}" x2="40" y2="${ly - 6}" style="stroke:var(--tsa-a4);stroke-width:2;stroke-dasharray:7 5"/>`);
  o.push(`<text x="50" y="${ly}" font-size="16" fill="currentColor">${T(`${sens}${NB}: seuil d'alerte bras sensible`, `${sens}: sensitive-arm alert`)}</text>`);
  o.push(`<line x1="330" y1="${ly - 6}" x2="362" y2="${ly - 6}" style="stroke:var(--tsa-a4);stroke-width:2"/>`);
  o.push(`<text x="372" y="${ly}" font-size="16" fill="currentColor">${T(`${std}${NB}: alerte pour tous`, `${std}: alert for everyone`)}</text>`);
  o.push(`</g>`);
  o.push(`</svg>`);

  const caption = T(
    `Indice RCS du cordage médian de chaque famille au montage de référence (raquette de RA${NB}${DEFAULT_RACQUET_RA}, ${REF_KG}${NB}kg), avec la plage de la fiche la plus souple à la plus rigide. Les rigidités sont celles de nos fiches, pas toutes des mesures de laboratoire (aucune pour le boyau). Graphique Tennis String Advisor, d'après notre base au ${AS_OF.fr}, indices calculés avec la formule du configurateur.`,
    `RCS index of each family's median string in the reference setup (racquet with an RA of${NB}${DEFAULT_RACQUET_RA}, 52.9${NB}lb, ${REF_KG}${NB}kg), with the range from the softest to the stiffest string. Stiffness values are those of our product pages, not all lab measurements (none for natural gut). Chart by Tennis String Advisor, based on our database as of ${AS_OF.en}, indices calculated with the configurator's formula.`,
  );
  return `<figure class="tsa-fig">\n${o.join('\n')}\n<figcaption>${caption}</figcaption>\n</figure>`;
}

function renderRa(fa: Facts, lang: Lang): string {
  const T = (fr: string, en: string) => (lang === 'fr' ? fr : en);
  const W = 640, H = 420, X0 = 48, X1 = 632, Y0 = 92, Y1 = 340;
  const C1 = 18;
  const Y = (c: number) => Y1 - (c / C1) * (Y1 - Y0);
  const { min, max, median: med, n, total } = fa.ra;
  const slot = (X1 - X0) / (max - min + 1);
  const id = `fig-guide-materiel-ra-${lang}`;
  const counts: string[] = [];
  for (let r = min; r <= max; r++) counts.push(`${r}${T(' : ', ': ')}${fa.hist.get(r) ?? 0}`);
  const title = T(
    `Répartition du RA dans notre base, publié pour ${n} des ${total} raquettes : de ${min} à ${max}, médiane ${med}. Nombre de raquettes par RA, ${counts.join(' ; ')}.`,
    `RA distribution in our database, published for ${n} of the ${total} racquets: from ${min} to ${max}, median ${med}. Number of racquets per RA, ${counts.join('; ')}.`,
  );
  const o: string[] = [];
  o.push(`<svg class="tsa-schema" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="${id}"><title id="${id}">${esc(title)}</title>`);
  o.push(`<g font-family="${FONT}">`);
  o.push(`<text x="8" y="28" font-size="20" font-weight="600" fill="currentColor">${esc(T('Le RA des raquettes de notre base', 'Frame RA in our database'))}</text>`);
  o.push(`<text x="8" y="54" font-size="17" style="fill:var(--tsa-muted)">${esc(T(`Nombre de raquettes par RA (RA publié pour ${n} sur ${total})`, `Number of racquets per RA (RA published for ${n} of ${total})`))}</text>`);
  for (const c of [5, 10, 15]) {
    o.push(`<line x1="${X0}" y1="${f1(Y(c))}" x2="${X1}" y2="${f1(Y(c))}" style="stroke:var(--tsa-grid);stroke-width:1;fill:none"/>`);
    o.push(`<text x="${X0 - 8}" y="${f1(Y(c) + 5)}" font-size="15" text-anchor="end" style="fill:var(--tsa-muted)">${c}</text>`);
  }
  for (let r = min; r <= max; r++) {
    const c = fa.hist.get(r) ?? 0;
    const x = X0 + slot * (r - min);
    const isMed = r === med;
    if (c > 0) o.push(`<rect x="${f1(x + 3)}" y="${f1(Y(c))}" width="${f1(slot - 6)}" height="${f1(Y1 - Y(c))}" style="fill:${isMed ? 'var(--tsa-a1)' : 'var(--tsa-a3)'}"/>`);
    o.push(`<text x="${f1(x + slot / 2)}" y="${f1(Y(c) - 7)}" font-size="14" text-anchor="middle" style="fill:var(--tsa-muted)">${c}</text>`);
    o.push(`<text x="${f1(x + slot / 2)}" y="${Y1 + 22}" font-size="14" text-anchor="middle" fill="currentColor">${r}</text>`);
  }
  o.push(`<line x1="${X0}" y1="${Y1}" x2="${X1}" y2="${Y1}" style="stroke:var(--tsa-muted);stroke-width:1.5;fill:none"/>`);
  const xm = X0 + slot * (med - min) + slot / 2;
  o.push(`<text x="${f1(xm)}" y="${f1(Y(fa.hist.get(med) ?? 0) - 28)}" font-size="16" font-weight="700" text-anchor="middle" style="fill:var(--tsa-a1-text);${HALO}">${esc(T(`médiane${NB}${med}`, `median${NB}${med}`))}</text>`);
  o.push(`<text x="${f1((X0 + X1) / 2)}" y="${Y1 + 50}" font-size="16" text-anchor="middle" style="fill:var(--tsa-muted)">${esc(T('RA du cadre (plus haut = plus rigide)', 'Frame RA (higher = stiffer)'))}</text>`);
  o.push(`</g>`);
  o.push(`</svg>`);
  const caption = T(
    `RA publié pour ${n} des ${total} raquettes de notre base${NB}: de ${min} à ${max}, médiane ${med}. Le configurateur calcule avec un RA de ${DEFAULT_RACQUET_RA} quand il n'est pas publié. Graphique Tennis String Advisor, d'après notre base au ${AS_OF.fr}.`,
    `RA published for ${n} of the ${total} racquets in our database: from ${min} to ${max}, median ${med}. When the RA is not published, the configurator uses ${DEFAULT_RACQUET_RA}. Chart by Tennis String Advisor, based on our database as of ${AS_OF.en}.`,
  );
  return `<figure class="tsa-fig">\n${o.join('\n')}\n<figcaption>${caption}</figcaption>\n</figure>`;
}

const render = (fa: Facts, kind: Kind, lang: Lang) => (kind === 'familles' ? renderFamilies(fa, lang) : renderRa(fa, lang));
const KINDS: Kind[] = ['ra', 'familles'];
const START = (k: Kind) => `<!-- figure-guide-materiel:${k}:debut`;
const END = (k: Kind) => `<!-- figure-guide-materiel:${k}:fin -->`;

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
    for (const k of KINDS) {
      const a = html.indexOf(START(k)), b = html.indexOf(END(k));
      if (a < 0 || b < a) { console.log(`  ECHEC ${t.file} : repères « ${k} » absents`); problems++; continue; }
      const aEnd = html.indexOf('-->', a) + 3;
      const indent = (html.slice(aEnd, b).match(/\n([ \t]*)$/) ?? ['', ''])[1];
      const block = `\n${render(fa, k, t.lang)}\n${indent}`;
      if (check) {
        if (html.slice(aEnd, b) !== block) { console.log(`  ECHEC ${t.file} : graphique « ${k} » ne correspond plus à la base`); problems++; }
        else console.log(`  OK    ${t.file} : graphique « ${k} » conforme à la base`);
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
