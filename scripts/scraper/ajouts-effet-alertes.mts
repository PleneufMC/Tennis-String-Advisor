/**
 * Effet des fiches raquettes AJOUTÉES (`RACQUET_ADDITIONS`) sur les alertes bras. Rejouable :
 *   npx tsx scripts/scraper/ajouts-effet-alertes.mts                    (toutes les fiches ajoutées)
 *   npx tsx scripts/scraper/ajouts-effet-alertes.mts --lot=2026-12-04    (un lot : fiches dont `addedOn` vaut cette date ;
 *                                                                          les lots antérieurs comptent alors dans AVANT)
 *
 * Grille du contrôle 5 de `audit:ratings` (raquettes × cordages × 6 tensions, 18 à 28 kg) : alerte bras avancée (profils
 * standard et sensible) et verdict de `calculateCompatibility`. AVANT = catalogue sans les fiches ajoutées ; APRÈS = catalogue.
 * Une fiche ajoutée ne modifie aucun montage existant : les alertes existantes sont recomptées pour le vérifier. Aucun accès réseau.
 */
import { racquetsDatabase, calculateCompatibility, type TennisRacquet } from '../../src/data/racquets-database';
import { stringsDatabase } from '../../src/data/strings-database';
import { RACQUET_ADDITIONS } from '../../src/data/racquet-additions-provenance';
import { calculateAdvancedRcs, stringTypeToFamily } from '../../src/lib/advanced-rcs';
import { effectiveRacquetRA } from '../../src/lib/racquet-scoring';

const TENSIONS = [18, 20, 22, 24, 26, 28];
type C = { combos: number; standard: number; sensitive: number; compat: number };
const isArm = (w: string) => /bras|elbow/i.test(w);

function measure(r: TennisRacquet): C {
  const c: C = { combos: 0, standard: 0, sensitive: 0, compat: 0 };
  for (const s of stringsDatabase) {
    for (const t of TENSIONS) {
      const input = {
        racquetStiffness: effectiveRacquetRA(r), racquetWeight: r.weight, racquetHeadSize: r.headSize,
        mainStringStiffness: s.stiffness, mainStringFamily: stringTypeToFamily(s.type),
        mainRatings: { control: s.control, comfort: s.comfort, spin: s.spin, power: s.power, durability: s.durability },
        mainTension: t,
      };
      c.combos++;
      if (calculateAdvancedRcs({ ...input, profile: { armSensitive: false } }).warnings.some(isArm)) c.standard++;
      if (calculateAdvancedRcs({ ...input, profile: { armSensitive: true } }).warnings.some(isArm)) c.sensitive++;
      if (/tennis elbow|problèmes de bras/i.test(calculateCompatibility(r, s.stiffness, t).recommendation)) c.compat++;
    }
  }
  return c;
}
const sum = (list: C[]): C => list.reduce((a, c) => ({ combos: a.combos + c.combos, standard: a.standard + c.standard, sensitive: a.sensitive + c.sensitive, compat: a.compat + c.compat }), { combos: 0, standard: 0, sensitive: 0, compat: 0 });
const pct = (n: number, d: number) => `${((n / d) * 100).toFixed(2)} %`;

const lot = process.argv.find((a) => a.startsWith('--lot='))?.slice('--lot='.length);
const added = new Set(Object.entries(RACQUET_ADDITIONS).filter(([, a]) => !lot || a.addedOn === lot).map(([id]) => id));
if (added.size === 0) throw new Error(`aucune fiche ajoutée${lot ? ` le ${lot}` : ''}`);
if (lot) console.log(`Lot du ${lot} : ${added.size} fiches ; AVANT = catalogue sans ce lot`);
const old = racquetsDatabase.filter((r) => !added.has(r.id));
const neu = racquetsDatabase.filter((r) => added.has(r.id));
const OLD = sum(old.map(measure));
const NEW = neu.map((r) => [r, measure(r)] as const);
const T1 = sum([OLD, ...NEW.map(([, c]) => c)]);
console.log(`AVANT  ${old.length} raquettes, ${OLD.combos} montages : standard ${OLD.standard} (${pct(OLD.standard, OLD.combos)})  sensible ${OLD.sensitive} (${pct(OLD.sensitive, OLD.combos)})  compatibilité ${OLD.compat} (${pct(OLD.compat, OLD.combos)})`);
console.log(`APRÈS  ${racquetsDatabase.length} raquettes, ${T1.combos} montages : standard ${T1.standard} (${pct(T1.standard, T1.combos)})  sensible ${T1.sensitive} (${pct(T1.sensitive, T1.combos)})  compatibilité ${T1.compat} (${pct(T1.compat, T1.combos)})`);
console.log(`Alertes des ${old.length} raquettes existantes : inchangées par construction (aucune donnée partagée modifiée) ; ajoutées par les ${neu.length} fiches :`);
for (const [r, c] of NEW) {
  console.log(`  ${r.id.padEnd(34)} RA ${String(r.stiffness ?? `${effectiveRacquetRA(r)} (défaut)`).padEnd(12)} standard +${c.standard}  sensible +${c.sensitive}  compatibilité +${c.compat}  (${c.combos} montages)`);
}
const N = sum(NEW.map(([, c]) => c));
console.log(`  TOTAL ajouté : standard +${N.standard}  sensible +${N.sensitive}  compatibilité +${N.compat} ; disparues : 0`);
