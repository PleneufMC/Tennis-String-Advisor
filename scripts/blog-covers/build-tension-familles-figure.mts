/**
 * Graphique « changer de famille de cordage sur le même cadre » du guide des tensions (FR + EN), section 5.4 — tiré de la base.
 *
 * POURQUOI. Sur un même cadre, changer de famille de cordage déplace l'indice RCS davantage que la tension :
 * un polyester monté bas et un synthétique monté au milieu de la plage peuvent tomber dans le même palier. Le
 * graphique trace, sur deux fiches du site, l'indice de quatre cordages de 18 à 26 kg, avec les paliers publiés,
 * les seuils d'alerte et la plage de tension publiée pour chaque cadre.
 * Dossier : docs/redaction/guide-tension-cordage-tennis-familles.md (faits G1-G9, G11 ; iconographie I2).
 *
 * D'OÙ VIENNENT LES CHIFFRES :
 *   - RA des fiches, rigidités : `racquetsDatabase`, `stringsDatabase` (src/data/) ;
 *   - « médian » : la rigidité médiane de la famille (type de la fiche), recalculée ici ; le script ÉCHOUE si la
 *     fiche retenue ne porte plus exactement cette rigidité (une médiane doit rester celle d'une fiche réelle) ;
 *   - indice : `setupFirmnessIndex` (src/lib/advanced-rcs.ts), le moteur du configurateur, sans travers ;
 *     paliers : `getStringRecommendation` (sondée) ; seuils : `ARM_ALERT_RCS` ;
 *   - seules données saisies ici, les plages de tension (dossier -depart, faits T1 et T7) :
 *       Blade 100 v10 : 47-57 lb selon Tennis Warehouse ; Pure Drive Gen11 : 21-25 kg / 46-55 lb selon Babolat.
 *   - le script ÉCHOUE si un indice ou une équivalence que le texte cite (EXPECTED) a changé : relire l'article.
 *
 * SORTIE. Un bloc `<figure class="tsa-fig">` (SVG en ligne, classe `tsa-schema`, variables `--tsa-*`) entre deux repères :
 *     <!-- figure-tension-familles:debut … --> … <!-- figure-tension-familles:fin -->
 *
 *   npx --yes tsx scripts/blog-covers/build-tension-familles-figure.mts            écrit les 2 blocs
 *   npx --yes tsx scripts/blog-covers/build-tension-familles-figure.mts --check    exit 1 si un bloc ou un chiffre diffère
 *   npx --yes tsx scripts/blog-covers/build-tension-familles-figure.mts --preview <dossier>   aperçus clair/sombre
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { stringsDatabase, getStringRecommendation } from '../../src/data/strings-database';
import { racquetsDatabase } from '../../src/data/racquets-database';
import { ARM_ALERT_RCS, setupFirmnessIndex } from '../../src/lib/advanced-rcs';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
type Lang = 'fr' | 'en';
const LB = 0.45359237;
const NB = '&nbsp;';
const AS_OF = { fr: '15 décembre 2026', en: 'December 15, 2026' };
const TARGETS = [
  { lang: 'fr', file: 'public/blog/guide-tension-cordage-tennis.html' },
  { lang: 'en', file: 'public/en/blog/tennis-string-tension-guide.html' },
] as const;

const KG0 = 18, KG1 = 26;
const FRAMES = [
  { id: 'wilson-blade-100-v10', rangeKg: [47 * LB, 57 * LB], src: { fr: `plage selon Tennis Warehouse${NB}: 47-57${NB}lb`, en: `range per Tennis Warehouse: 47-57${NB}lb` } },
  { id: 'babolat-pure-drive-standard', rangeKg: [21, 25], src: { fr: `plage Babolat${NB}: 21-25${NB}kg`, en: `Babolat range: 46-55${NB}lb` } },
] as const;
// role : 'median' = fiche qui porte la rigidité médiane de sa famille ; 'min' = polyester le moins rigide
const STRINGS = [
  { id: 'toroline-o-toro-tour', type: 'Polyester', role: 'median', color: 'var(--tsa-a4)', dash: '', off: -3, fr: 'Polyester médian', en: 'Median polyester' },
  { id: 'babolat-sg-spiraltek', type: 'Synthetic', role: 'median', color: 'var(--tsa-a2)', dash: '9 5', off: -1, fr: 'Synthétique médian', en: 'Median synthetic gut' },
  { id: 'tecnifibre-triax', type: 'Multifilament', role: 'median', color: 'var(--tsa-a3)', dash: '3 4', off: 1, fr: 'Multifilament médian', en: 'Median multifilament' },
  { id: 'yonex-poly-tour-air', type: 'Polyester', role: 'min', color: 'var(--tsa-a1)', dash: '14 4 3 4', off: 3, fr: 'Polyester le moins rigide (Yonex Poly Tour Air)', en: 'Least stiff polyester (Yonex Poly Tour Air)' },
] as const;

// Chiffres que le texte de l'article cite (FR et EN) : le script échoue s'ils changent.
const EXPECTED = {
  // indice à 18, 20, 22, 24, 26 kg, par cadre et par cordage (dossier G4 ; Pure Drive : calcul du rédacteur, même moteur)
  'wilson-blade-100-v10': { 'toroline-o-toro-tour': [27, 28, 29, 30, 31], 'babolat-sg-spiraltek': [23, 24, 25, 26, 27], 'tecnifibre-triax': [21, 22, 23, 24, 25], 'yonex-poly-tour-air': [20, 21, 22, 23, 24] },
  'babolat-pure-drive-standard': { 'toroline-o-toro-tour': [29, 30, 31, 32, 33], 'babolat-sg-spiraltek': [25, 26, 27, 28, 29], 'tecnifibre-triax': [23, 24, 25, 26, 27], 'yonex-poly-tour-air': [23, 24, 25, 26, 27] },
  // points cités un à un par le texte : [cadre, cordage, kg, indice]
  cited: [
    ['wilson-blade-100-v10', 'toroline-o-toro-tour', 47 * LB, 28], ['wilson-blade-100-v10', 'babolat-sg-spiraltek', 52 * LB, 25],
    ['babolat-pure-drive-standard', 'toroline-o-toro-tour', 21, 31], ['babolat-pure-drive-standard', 'toroline-o-toro-tour', 23, 32],
    ['babolat-pure-drive-standard', 'babolat-sg-spiraltek', 23, 28], ['babolat-pure-drive-standard', 'yonex-poly-tour-air', 21, 24],
    // version EN (livres)
    ['babolat-pure-drive-standard', 'toroline-o-toro-tour', 46 * LB, 31], ['babolat-pure-drive-standard', 'toroline-o-toro-tour', 50.5 * LB, 32],
    ['babolat-pure-drive-standard', 'babolat-sg-spiraltek', 50.5 * LB, 28], ['wilson-blade-100-v10', 'yonex-poly-tour-air', 40 * LB, 20],
    ['wilson-blade-100-v10', 'toroline-o-toro-tour', 40 * LB, 27],
  ] as [string, string, number, number][],
  // Yonex Percept 100 (fiche RA 66) + polyester médian : 32 « dès 24,5 kg » (FR) / « from 54 lb (24.5 kg) » (EN), G5, G22 ;
  // [kg, indice attendu] : le seuil est atteint au point écrit et pas avant (24,4 kg, 53 lb)
  percept: [[25, 32], [24.5, 32], [24.4, 31], [55 * LB, 32], [54 * LB, 32], [53 * LB, 31]] as [number, number][],
  kgEquiv: { synth: 8.0, multi: 11.9, air: 13.5 }, // points d'écart avec le polyester médian / 0,5 point par kg (G8)
  medians: { Polyester: 216.6, Synthetic: 180, Multifilament: 162 },
};

const rcs = (ra: number, st: number, kg: number) => setupFirmnessIndex({ racquetStiffness: ra, mainStringStiffness: st, mainTension: kg }).rcs;
const median = (xs: number[]) => { const s = [...xs].sort((a, b) => a - b); const n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };

function facts() {
  const errs: string[] = [];
  const frames = FRAMES.map((f) => {
    const r = racquetsDatabase.find((x) => x.id === f.id);
    if (!r || typeof r.stiffness !== 'number') throw new Error(`raquette absente ou sans RA : ${f.id}`);
    return { ...f, ra: r.stiffness, name: `${r.brand} ${r.model}${r.variant ? ' ' + r.variant : ''}`.trim() };
  });
  const strings = STRINGS.map((s) => {
    const x = stringsDatabase.find((y) => y.id === s.id);
    if (!x) throw new Error(`cordage absent : ${s.id}`);
    const fam = stringsDatabase.filter((y) => y.type === s.type).map((y) => y.stiffness);
    if (s.role === 'median') {
      const m = median(fam);
      if (m !== x.stiffness) errs.push(`${s.id} : rigidité ${x.stiffness} ≠ médiane ${s.type} ${m}`);
      if (m !== (EXPECTED.medians as Record<string, number>)[s.type]) errs.push(`médiane ${s.type} ${m} ≠ ${(EXPECTED.medians as Record<string, number>)[s.type]} citée`);
    } else if (Math.min(...fam) !== x.stiffness) errs.push(`${s.id} n'est plus le polyester le moins rigide`);
    return { ...s, st: x.stiffness, n: fam.length };
  });
  for (const f of frames) for (const s of strings) {
    const got = [18, 20, 22, 24, 26].map((kg) => rcs(f.ra, s.st, kg));
    const exp = (EXPECTED as any)[f.id][s.id] as number[];
    if (got.join() !== exp.join()) errs.push(`${f.id} + ${s.id} : ${got.join('/')} au lieu de ${exp.join('/')}`);
  }
  for (const [fid, sid, kg, v] of EXPECTED.cited) {
    const f = frames.find((x) => x.id === fid)!, st = strings.find((x) => x.id === sid)!.st;
    if (rcs(f.ra, st, kg) !== v) errs.push(`${fid} + ${sid} à ${kg.toFixed(1)} kg : ${rcs(f.ra, st, kg)} au lieu de ${v}`);
  }
  const percept = racquetsDatabase.find((x) => x.id === 'yonex-percept-100');
  const pm = strings[0].st;
  if (!percept || typeof percept.stiffness !== 'number') errs.push('Percept 100 absente ou sans RA');
  else for (const [kg, v] of EXPECTED.percept) {
    const got = rcs(percept.stiffness, pm, kg);
    if (got !== v) errs.push(`Percept 100 + polyester médian à ${kg.toFixed(3)} kg (${(kg / LB).toFixed(1)} lb) : ${got} au lieu de ${v} (texte : 32 « dès 24,5 kg » / « from 54 lb »)`);
  }
  // équivalence en kg : pentes mesurées sur le moteur (formule linéaire ; grands écarts pour rendre l'arrondi négligeable)
  const SPAN = 100000;
  const slopeT = (rcs(61, pm, 24 + SPAN) - rcs(61, pm, 24)) / SPAN; // points par kg
  const slopeS = (rcs(61, pm + SPAN, 24) - rcs(61, pm, 24)) / SPAN; // points par lb/in
  const eqKg = (st: number) => Math.round(((slopeS * (pm - st)) / slopeT) * 10) / 10;
  const got = { synth: eqKg(strings[1].st), multi: eqKg(strings[2].st), air: eqKg(strings[3].st) };
  for (const k of Object.keys(got) as (keyof typeof got)[]) if (got[k] !== EXPECTED.kgEquiv[k]) errs.push(`équivalence ${k} : ${got[k]} kg au lieu de ${EXPECTED.kgEquiv[k]}`);
  if (errs.length) throw new Error('la base a changé, relire l\'article :\n  ' + errs.join('\n  '));
  return { frames, strings };
}
type Facts = ReturnType<typeof facts>;

const f1 = (v: number) => (Math.round(v * 10) / 10).toString();
const esc = (t: string) => t.replace(/&(?!nbsp;|#\d+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const FONT = 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif';
const HALO = 'paint-order:stroke;stroke:var(--tsa-card);stroke-width:4px;stroke-linejoin:round';
const nameEn: Record<string, string> = { 'Très confortable': 'Very comfortable', Confortable: 'Comfortable', Standard: 'Standard', Ferme: 'Firm', 'Très ferme': 'Very firm' };
const levelFr = (i: number) => { const n = getStringRecommendation(i).level; return n.charAt(0) + n.slice(1).toLowerCase(); };

function render(fa: Facts, lang: Lang): string {
  const T = (fr: string, en: string) => (lang === 'fr' ? fr : en);
  const W = 640, X0 = 56, X1 = 596, PH = 210, I0 = 18.5, I1 = 35.5;
  const X = (kg: number) => X0 + ((kg - KG0) / (KG1 - KG0)) * (X1 - X0);
  const id = `fig-tension-familles-${lang}`;
  const o: string[] = [];
  const top = [92, 92 + PH + 92];
  const H = top[1] + PH + 70 + STRINGS.length * 26 + 40;
  const sens = ARM_ALERT_RCS.sensitive, std = ARM_ALERT_RCS.standard;

  const KGS = [18, 22, 26];
  // Livres écrites dans le texte alternatif EN : conversion au dixième ; chaque indice écrit doit valoir aussi à la
  // tension écrite en livres (fact-check C-1 du 15/12/2026 : « 57 lb » portait des indices calculés à 26 kg).
  const lbs = KGS.map((kg) => (kg / LB).toFixed(1));
  const at = (ra: number, st: number) => KGS.map((kg, n) => {
    const v = rcs(ra, st, kg), vLb = rcs(ra, st, Number(lbs[n]) * LB);
    if (v !== vLb) throw new Error(`texte alternatif : RA ${ra}, ${st} lb/in, ${kg} kg → ${v}, mais ${lbs[n]} lb → ${vLb}`);
    return v;
  });
  const desc = fa.frames.map((f) => {
    const parts = fa.strings.map((s) => `${T(s.fr, s.en)} ${at(f.ra, s.st).join(', ')}`);
    return T(`Fiche ${f.name} (RA ${f.ra}), à 18, 22 et 26 kg : ${parts.join(' ; ')}.`, `${f.name} product page (RA ${f.ra}), at 18, 22 and 26 kg (${lbs[0]}, ${lbs[1]} and ${lbs[2]} lb): ${parts.join('; ')}.`);
  });
  const title = T(
    `Indice RCS de quatre cordages selon la tension, de 18 à 26 kg, sur deux fiches du site. ${desc.join(' ')} Paliers : moins de 20 très confortable, 20 à 24 confortable, 25 à 29 standard, 30 à 34 ferme, dès 35 très ferme ; seuils d'alerte bras ${sens} (bras sensible déclaré) et ${std}.`,
    `RCS index of four strings by tension, from 18 to 26 kg (${lbs[0]} to ${lbs[2]} lb), on two of the site's product pages. ${desc.join(' ')} Tiers: under 20 very comfortable, 20 to 24 comfortable, 25 to 29 standard, 30 to 34 firm, 35 and up very firm; arm alert thresholds ${sens} (sensitive arm declared) and ${std}.`,
  );
  o.push(`<svg class="tsa-schema" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="${id}"><title id="${id}">${esc(title)}</title>`);
  o.push(`<g font-family="${FONT}">`);
  o.push(`<text x="8" y="28" font-size="20" font-weight="600" fill="currentColor">${esc(T('Même cadre, autre famille de cordage', 'Same frame, different string type'))}</text>`);
  o.push(`<text x="8" y="54" font-size="16" style="fill:var(--tsa-muted)">${esc(T('Indice RCS selon la tension demandée (calcul du configurateur)', 'RCS index by requested tension (configurator calculation)'))}</text>`);

  fa.frames.forEach((f, p) => {
    const Y0 = top[p], Y1 = Y0 + PH;
    const Y = (i: number) => Y1 - ((i - I0) / (I1 - I0)) * PH;
    o.push(`<text x="8" y="${Y0 - 14}" font-size="17" font-weight="600" fill="currentColor">${esc(`${f.name}, RA${NB}${f.ra}`)}</text>`);
    const late: string[] = [];
    // paliers (bornes sondées)
    let from = I0, k = 0;
    const bands: [number, number, string][] = [];
    for (let i = Math.ceil(I0) + 1; i <= Math.floor(I1); i++) if (levelFr(i) !== levelFr(i - 1)) { bands.push([from, i - 0.5, levelFr(i - 1)]); from = i - 0.5; }
    bands.push([from, I1, levelFr(Math.floor(I1))]);
    for (const [a, b, name] of bands) {
      if (!nameEn[name]) throw new Error(`palier inconnu : ${name}`);
      o.push(`<rect x="${X0}" y="${f1(Y(b))}" width="${X1 - X0}" height="${f1(Y(a) - Y(b))}" style="fill:${k++ % 2 ? 'var(--tsa-grid)' : 'transparent'};opacity:.55"/>`);
      if (Y(a) - Y(b) >= 16) late.push(`<text x="${X0 + 6}" y="${f1(Y(b) + 15)}" font-size="14" style="fill:var(--tsa-muted);${HALO}">${esc(lang === 'fr' ? name : nameEn[name])}</text>`);
    }
    // plage publiée du cadre
    const [lo, hi] = f.rangeKg;
    o.push(`<rect x="${f1(X(lo))}" y="${Y0}" width="${f1(X(hi) - X(lo))}" height="${PH}" style="fill:none;stroke:var(--tsa-muted);stroke-width:1.5;stroke-dasharray:2 3"/>`);
    late.push(`<text x="${f1((X(lo) + X(hi)) / 2)}" y="${Y1 - 6}" font-size="14" text-anchor="middle" style="fill:var(--tsa-muted);${HALO}">${esc(f.src[lang])}</text>`);
    // seuils
    o.push(`<line x1="${X0}" y1="${f1(Y(sens))}" x2="${X1}" y2="${f1(Y(sens))}" style="stroke:currentColor;stroke-width:1.5;stroke-dasharray:6 4;fill:none"/>`);
    o.push(`<line x1="${X0}" y1="${f1(Y(std))}" x2="${X1}" y2="${f1(Y(std))}" style="stroke:currentColor;stroke-width:1.5;fill:none"/>`);
    // axe des indices
    for (let i = 20; i <= 30; i += 2) o.push(`<text x="${X0 - 8}" y="${f1(Y(i) + 5)}" font-size="15" text-anchor="end" style="fill:var(--tsa-muted)">${i}</text>`);
    o.push(`<text x="${X0 - 8}" y="${f1(Y(sens) + 5)}" font-size="15" font-weight="700" text-anchor="end" fill="currentColor">${sens}</text>`);
    o.push(`<text x="${X0 - 8}" y="${f1(Y(std) + 5)}" font-size="15" font-weight="700" text-anchor="end" fill="currentColor">${std}</text>`);
    // axe des tensions
    o.push(`<line x1="${X0}" y1="${Y1}" x2="${X1}" y2="${Y1}" style="stroke:var(--tsa-muted);stroke-width:1.5;fill:none"/>`);
    const ticks = lang === 'fr' ? [18, 20, 22, 24, 26].map((v) => [v, v]) : [40, 44, 48, 52, 56].map((v) => [v * LB, v]);
    for (const [kg, lab] of ticks) {
      o.push(`<line x1="${f1(X(kg))}" y1="${Y1}" x2="${f1(X(kg))}" y2="${Y1 + 5}" style="stroke:var(--tsa-muted);stroke-width:1.5"/>`);
      o.push(`<text x="${f1(X(kg))}" y="${Y1 + 22}" font-size="15" text-anchor="middle" style="fill:var(--tsa-muted)">${lab}</text>`);
    }
    o.push(`<text x="${X1}" y="${Y1 + 42}" font-size="15" text-anchor="end" style="fill:var(--tsa-muted)">${T('Tension demandée (kg)', 'Requested tension (lb)')}</text>`);
    // courbes en escalier
    for (const s of fa.strings) {
      const d: string[] = [];
      let prev: number | null = null;
      for (let n = 0; n <= 800; n++) {
        const t = KG0 + ((KG1 - KG0) * n) / 800;
        const i = rcs(f.ra, s.st, t);
        const x = f1(X(t));
        if (prev === null) d.push(`M${x} ${f1(Y(i) + s.off)}`);
        else if (i !== prev) d.push(`L${x} ${f1(Y(prev) + s.off)} L${x} ${f1(Y(i) + s.off)}`);
        prev = i;
      }
      d.push(`L${X1} ${f1(Y(prev!) + s.off)}`);
      o.push(`<path d="${d.join(' ')}" style="stroke:${s.color};stroke-width:3.5;fill:none;stroke-linejoin:round${s.dash ? `;stroke-dasharray:${s.dash}` : ''}"/>`);
      o.push(`<text x="${X1 + 6}" y="${f1(Y(prev!) + s.off + 5)}" font-size="15" font-weight="700" style="fill:${s.color};${HALO}">${prev}</text>`);
    }
    o.push(...late);
  });

  // légende
  let ly = top[1] + PH + 72;
  for (const s of fa.strings) {
    o.push(`<line x1="8" y1="${ly - 5}" x2="44" y2="${ly - 5}" style="stroke:${s.color};stroke-width:3.5${s.dash ? `;stroke-dasharray:${s.dash}` : ''}"/>`);
    o.push(`<text x="54" y="${ly}" font-size="16" fill="currentColor">${esc(`${T(s.fr, s.en)}, ${lang === 'fr' ? String(s.st).replace('.', ',') : s.st}${NB}lb/in`)}</text>`);
    ly += 26;
  }
  o.push(`<line x1="8" y1="${ly - 5}" x2="44" y2="${ly - 5}" style="stroke:currentColor;stroke-width:1.5;stroke-dasharray:6 4"/>`);
  o.push(`<text x="54" y="${ly}" font-size="16" fill="currentColor">${esc(T(`${sens}${NB}: alerte bras sensible`, `${sens}: sensitive-arm alert`))}</text>`);
  o.push(`<line x1="300" y1="${ly - 5}" x2="336" y2="${ly - 5}" style="stroke:currentColor;stroke-width:1.5"/>`);
  o.push(`<text x="346" y="${ly}" font-size="16" fill="currentColor">${esc(T(`${std}${NB}: alerte pour tous`, `${std}: alert for every profile`))}</text>`);
  o.push(`</g>`, `</svg>`);

  const [pf, sy, mu] = fa.strings;
  const caption = T(
    `Indice RCS de quatre cordages de la base selon la tension demandée, sans travers, sur deux fiches du site&nbsp;: ${fa.frames[0].name} (RA${NB}${fa.frames[0].ra}) et ${fa.frames[1].name} (RA${NB}${fa.frames[1].ra}). Cadre pointillé&nbsp;: plage de tension publiée pour le cadre. «&nbsp;Médian&nbsp;» = rigidité médiane de la famille dans la base, portée par des fiches réelles (polyester ${String(pf.st).replace('.', ',')}${NB}lb/in sur ${pf.n} fiches, synthétique ${sy.st} sur ${sy.n}, multifilament ${mu.st} sur ${mu.n}). Valeurs de calcul de l'indice, pas des mesures de tamis. Schéma Tennis String Advisor, d'après la base du site et la formule du configurateur, état au ${AS_OF.fr}.`,
    `RCS index of four strings from the database by requested tension, no crosses, on two of the site's product pages: ${fa.frames[0].name} (RA${NB}${fa.frames[0].ra}) and ${fa.frames[1].name} (RA${NB}${fa.frames[1].ra}). Dotted box: tension range published for the frame. "Median" = the family's median stiffness in the database, carried by real product pages (polyester ${pf.st}${NB}lb/in across ${pf.n} pages, synthetic gut ${sy.st} across ${sy.n}, multifilament ${mu.st} across ${mu.n}). Index values are calculations, not stringbed measurements. Chart by Tennis String Advisor, from the site's database and the configurator's formula, as of ${AS_OF.en}.`,
  );
  return `<figure class="tsa-fig">\n${o.join('\n')}\n<figcaption>${caption}</figcaption>\n</figure>`;
}

// Phrases de l'article dont ce script vérifie les chiffres (EXPECTED.cited, EXPECTED.percept) : si le texte change,
// le --check échoue, pour qu'on revérifie les valeurs à la tension écrite (kg, demi-kilo ou livre).
const TEXT_CITED: Record<Lang, string[]> = {
  fr: [
    `le polyester médian atteint 32, le seuil d'alerte bras sensible, dès 24,5${NB}kg`,
    `le Poly Tour Air à 18${NB}kg donne 20 (19,81 avant l'arrondi)`,
    `le polyester médian à la même tension donne 27`,
  ],
  en: [
    'the median polyester reaches 32, the sensitive-arm alert threshold, from 54 lb (24.5 kg)',
    'Poly Tour Air at 18 kg (40 lb) gives 20 (19.81 before rounding)',
    'the median polyester at the same tension gives 27',
    'at 40 lb (18 kg) gives an RCS index of 20',
  ],
};

const START = '<!-- figure-tension-familles:debut';
const END = '<!-- figure-tension-familles:fin -->';

function main() {
  const args = process.argv.slice(2);
  const fa = facts();
  const pv = args.indexOf('--preview');
  if (pv !== -1) {
    const dir = args[pv + 1];
    if (!dir) throw new Error('--preview <dossier>');
    mkdirSync(dir, { recursive: true });
    const css = readFileSync(join(ROOT, 'public/blog/blog-figures.css'), 'utf8');
    for (const theme of ['clair', 'sombre'] as const) for (const w of [800, 358]) {
      const body = TARGETS.map((t) => `<div style="max-width:${w}px">${render(fa, t.lang)}</div>`).join('\n');
      writeFileSync(join(dir, `apercu-${theme}-${w}.html`), `<!doctype html><html class="${theme === 'sombre' ? 'dark' : ''}"><head><meta charset="utf-8"><style>${css}\nbody{margin:16px;font-family:system-ui;background:${theme === 'sombre' ? '#111827' : '#f9fafb'};color:${theme === 'sombre' ? '#f3f4f6' : '#1f2937'}}</style></head><body>${body}</body></html>`);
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
      for (const p of TEXT_CITED[t.lang]) if (!html.includes(p)) { console.log(`  ECHEC ${t.file} : phrase vérifiée introuvable, revérifier ses valeurs : « ${p} »`); problems++; }
      if (html.slice(aEnd, b) !== block) { console.log(`  ECHEC ${t.file} : le graphique ne correspond plus à la base`); problems++; }
      else console.log(`  OK    ${t.file} : graphique et chiffres cités conformes à la base`);
    } else {
      const out = html.slice(0, aEnd) + block + html.slice(b);
      writeFileSync(path, crlf ? out.replace(/\n/g, '\r\n') : out);
      console.log(`  écrit ${t.file}`);
    }
  }
  process.exit(problems === 0 ? 0 : 1);
}

main();
