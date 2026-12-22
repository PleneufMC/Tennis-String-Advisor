/**
 * Indices de fermeté (RCS) de la Yonex VCORE 100 et de la Wilson Defyer 100, avec le cordage de l'exemple de
 * `meilleures-raquettes-tennis-2026` (Head Lynx Tour), de 18 à 28 kg, par le moteur réel du site
 * (`setupFirmnessIndex`, `calculateAdvancedRcs`, `getStringRecommendation`). Lecture seule : aucune donnée écrite.
 * Dossier : docs/redaction/meilleures-raquettes-tennis-2026-vcore-defyer.md (§2, faits F13 à F17).
 *
 * Usage : npx tsx scripts/redaction/indices-vcore-defyer.mts
 */
import { racquetsDatabase } from '../../src/data/racquets-database';
import { stringsDatabase, getStringRecommendation, calculateRCS } from '../../src/data/strings-database';
import {
  setupFirmnessIndex,
  calculateAdvancedRcs,
  ARM_ALERT_RCS,
  stringTypeToFamily,
} from '../../src/lib/advanced-rcs';

const RACQUETS = ['yonex-vcore-100', 'wilson-defyer-100-v1'];
const STRING_ID = 'head-lynx-tour';
const TENSIONS = [18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28];

const s = stringsDatabase.find((x) => x.id === STRING_ID);
if (!s) throw new Error(`cordage absent : ${STRING_ID}`);
console.log(`Cordage : ${s.brand} ${s.model} (${s.id}), rigidité ${s.stiffness} lb/in, type ${s.type}`);
console.log(`Seuils d'alerte (ARM_ALERT_RCS) : bras sensible ${ARM_ALERT_RCS.sensitive}, standard ${ARM_ALERT_RCS.standard}`);

for (const id of RACQUETS) {
  const r = racquetsDatabase.find((x) => x.id === id);
  if (!r) throw new Error(`raquette absente : ${id}`);
  console.log(`\n${r.brand} ${r.model} ${r.variant} (${r.id}) : RA ${r.stiffness}, ${r.weight} g, ${r.headSize} in², ${r.stringPattern}, équilibre ${r.balance ?? 'non publié'}, swingweight ${r.swingWeight ?? 'non publié'}`);
  console.log('kg | indice | calculateRCS | palier | alerte standard | alerte bras sensible');
  for (const t of TENSIONS) {
    const { rcs } = setupFirmnessIndex({ racquetStiffness: r.stiffness as number, mainStringStiffness: s.stiffness, mainTension: t });
    const base = {
      racquetStiffness: r.stiffness as number,
      racquetWeight: r.weight,
      racquetHeadSize: r.headSize,
      mainStringStiffness: s.stiffness,
      mainStringFamily: stringTypeToFamily(s.type),
      mainRatings: { control: s.control, comfort: s.comfort, spin: s.spin, power: s.power, durability: s.durability },
      mainTension: t,
    };
    const std = calculateAdvancedRcs({ ...base, profile: { armSensitive: false } });
    const sen = calculateAdvancedRcs({ ...base, profile: { armSensitive: true } });
    const armStd = std.warnings.some((w) => /bras|elbow/i.test(w));
    const armSen = sen.warnings.some((w) => /bras|elbow/i.test(w));
    console.log(`${t} | ${rcs} | ${calculateRCS(r.stiffness as number, s.stiffness, t)} | ${getStringRecommendation(rcs).level} | ${armStd ? 'oui' : 'non'} | ${armSen ? 'oui' : 'non'}`);
  }
}

// Échelle RA -> indice au même montage (Lynx Tour, 22 kg), pour situer un cadre hors base par son seul RA.
console.log('\nRA | indice (Head Lynx Tour, 22 kg) | indice (24 kg)');
for (let ra = 60; ra <= 72; ra++) {
  console.log(`${ra} | ${calculateRCS(ra, s.stiffness, 22)} | ${calculateRCS(ra, s.stiffness, 24)}`);
}
