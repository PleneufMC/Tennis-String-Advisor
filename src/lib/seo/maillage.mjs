/**
 * Maillage interne des fiches produit (tsa-acquisition, 18/12/2026).
 *
 * Constat mesuré sur le build du 18/12/2026 (parcours de toutes les pages) : chacune des 684 fiches
 * (FR et EN) ne recevait que deux liens internes (la liste du catalogue et sa jumelle dans l'autre
 * langue), aucune fiche ne citait une autre fiche ni un article, et les articles ne recevaient de
 * liens que du blog. Ce module choisit, pour une fiche, ses fiches voisines et ses guides.
 *
 * Module JavaScript pur, sans dépendance : il est lu par les fiches FR (routes Next) ET par le
 * générateur des fiches EN (scripts/en-products/), pour qu'une seule règle décide des deux côtés.
 *
 * Règle 3 : rien n'est inventé. Les voisines sont tirées d'un tri sur des champs de la base
 * (type et rigidité d'un cordage ; marque, tamis et poids d'une raquette) et le libellé d'un lien
 * ne porte que ces champs. Aucune fiche n'est dite « meilleure » ou « recommandée ».
 *
 * Ajouter ou retirer un article : modifier GUIDES. Le générateur EN vérifie à chaque build que
 * chaque adresse désigne un fichier présent dans public/ (un lien mort fait échouer le build).
 */

/** Guides du blog. `en: null` : article sans version anglaise. */
export const GUIDES = {
  tension: {
    fr: { href: '/blog/guide-tension-cordage-tennis.html', label: 'Quelle tension de cordage pour votre raquette' },
    en: { href: '/en/blog/tennis-string-tension-guide.html', label: 'String tension: where to start for your racquet' },
  },
  duree: {
    fr: { href: '/blog/combien-de-temps-dure-un-cordage.html', label: 'Quand changer son cordage' },
    en: { href: '/en/blog/how-long-do-tennis-strings-last.html', label: 'How long tennis strings last and when to restring' },
  },
  jauge: {
    fr: { href: '/blog/jauge-cordage-tennis.html', label: 'Jauge de cordage : fine ou épaisse' },
    en: { href: '/en/blog/tennis-string-gauge.html', label: 'String gauge explained: 16 vs 17 vs 18' },
  },
  types: {
    fr: { href: '/blog/cordage-mono-vs-multifilament.html', label: 'Monofilament, multifilament ou synthétique : quel cordage choisir' },
    en: { href: '/en/blog/polyester-vs-multifilament-strings.html', label: 'Polyester vs multifilament vs synthetic gut' },
  },
  polyester: {
    fr: { href: '/blog/meilleur-cordage-polyester-2026.html', label: 'Choisir un cordage polyester en 2026' },
    en: { href: '/en/blog/best-polyester-tennis-strings-2026.html', label: 'Polyester strings in 2026: which one to pick' },
  },
  polyesterBras: {
    fr: { href: '/blog/cordage-polyester-tennis-elbow.html', label: 'Polyester et tennis elbow : les polyesters les moins rigides' },
    en: { href: '/en/blog/polyester-strings-tennis-elbow.html', label: 'Polyester strings and tennis elbow: the least stiff polys' },
  },
  bras: {
    fr: { href: '/blog/cordage-tennis-elbow.html', label: 'Tennis elbow et cordage' },
    en: { href: '/en/blog/best-tennis-strings-for-tennis-elbow.html', label: 'Tennis elbow and strings' },
  },
  hybride: {
    fr: { href: '/blog/montage-hybride-cordage-tennis.html', label: 'Montage hybride : montants, travers et fermeté' },
    en: { href: '/en/blog/hybrid-tennis-string-setup.html', label: 'Hybrid string setup: mains, crosses and firmness' },
  },
  terreBattue: {
    fr: { href: '/blog/cordage-terre-battue.html', label: 'Cordage sur terre battue' },
    en: { href: '/en/blog/tennis-strings-for-clay-courts.html', label: 'Tennis strings for clay courts' },
  },
  chaleur: {
    fr: { href: '/blog/cordage-tennis-chaleur.html', label: 'Cordage et chaleur : de combien monter sa tension' },
    en: { href: '/en/blog/tennis-strings-heat-tension.html', label: 'Strings and heat: how much tighter to string' },
  },
  hiver: {
    fr: { href: '/blog/tension-cordage-hiver.html', label: 'Tension de cordage en hiver' },
    en: { href: '/en/blog/tennis-string-tension-cold-weather.html', label: 'String tension in cold weather' },
  },
  comparer: {
    fr: { href: '/blog/comparer-deux-montages-cordage-tension.html', label: 'Tension et taille de tamis : comparer deux montages' },
    en: { href: '/en/blog/compare-two-string-setups-same-tension.html', label: 'String tension and head size: comparing two setups' },
  },
  materiel: {
    fr: { href: '/blog/guide-materiel-tennis.html', label: 'Choisir raquette, cordage et tension : le guide du matériel' },
    en: { href: '/en/blog/how-to-choose-tennis-equipment.html', label: 'How to choose racquet, string and tension' },
  },
  raquettes: {
    fr: { href: '/blog/meilleures-raquettes-tennis-2026.html', label: 'Raquettes 2026 selon le profil de joueur' },
    en: { href: '/en/blog/best-tennis-racquets-2026.html', label: 'Tennis racquets 2026 by player type' },
  },
  plan: {
    fr: { href: '/blog/plan-de-cordage-tennis.html', label: 'Plan de cordage 16×19 ou 18×20' },
    en: { href: '/en/blog/tennis-string-pattern.html', label: '16x19 vs 18x20 string pattern' },
  },
  pointFort: {
    fr: { href: '/blog/raquette-point-fort-ou-point-faible.html', label: 'Raquette : choisir pour son point fort ou son point faible' },
    en: { href: '/en/blog/racquet-strengths-or-weaknesses.html', label: 'Racquet: buy for your strengths or your weaknesses' },
  },
  bilan: {
    fr: { href: '/blog/bilan-materiel-tennis-2026.html', label: 'Bilan matériel 2026 : les choix des pros' },
    en: { href: '/en/blog/pro-tennis-equipment-2026-review.html', label: 'Pro racquets and strings 2026: review' },
  },
  challengers: {
    fr: { href: '/blog/challengers-sinner-alcaraz-2026.html', label: 'Le matériel des challengers de Sinner et Alcaraz' },
    en: { href: '/en/blog/challengers-sinner-alcaraz-2026.html', label: 'The gear of the challengers to Sinner and Alcaraz' },
  },
  nextGen: {
    fr: { href: '/blog/materiel-next-gen-fonseca-mensik-cobolli-jodar.html', label: 'Fonseca, Mensík, Cobolli, Jódar : quel matériel' },
    en: { href: '/en/blog/next-gen-tennis-racquets-fonseca-mensik-cobolli-jodar.html', label: 'What Fonseca, Mensík, Cobolli and Jódar play with' },
  },
  top20: {
    fr: { href: '/blog/analyse-setups-atp-top-20.html', label: 'Les montages du top 20 ATP (2024-2025)' },
    en: null,
  },
  nouveautes: {
    fr: { href: '/blog/nouveautes-equipement-tennis-2025-2026.html', label: 'Nouveautés équipement 2025-2026' },
    en: null,
  },
  spin: {
    fr: { href: '/blog/actualite-materiel-tennis-2026-guerre-du-spin.html', label: 'Matériel 2026 : la guerre du spin' },
    en: null,
  },
};

// Consigne de Pierre du 18/12/2026 : « juste le nécessaire sur chaque page ». Une fiche porte donc
// trois fiches voisines et trois guides (deux fixes, un tournant), pas davantage.
const NEIGHBOURS = 3;
// Guides fixes d'une fiche cordage, selon son type.
const STRING_FIXED = {
  Polyester: ['polyester', 'polyesterBras'],
  Multifilament: ['types', 'bras'],
  Synthetic: ['types', 'bras'],
  'Natural Gut': ['hybride', 'bras'],
  Hybrid: ['hybride', 'bras'],
};
// Guide tournant : un par fiche, pris à tour de rôle, pour que chaque article reçoive des liens.
const STRING_POOL = ['tension', 'duree', 'jauge', 'terreBattue', 'chaleur', 'hiver', 'comparer', 'types', 'hybride'];
const RACQUET_FIXED = ['materiel', 'plan'];
const RACQUET_POOL = ['raquettes', 'tension', 'pointFort', 'comparer', 'bilan', 'challengers', 'nextGen', 'top20', 'nouveautes', 'spin'];
const ROTATING = 1;

/**
 * @param {string[]} fixed @param {string[]} pool @param {number} rank @param {'fr'|'en'} lang
 * @returns {{ href: string, label: string }[]}
 */
function pickGuides(fixed, pool, rank, lang) {
  const rest = pool.filter((k) => !fixed.includes(k) && GUIDES[k][lang]);
  const turn = Array.from({ length: Math.min(ROTATING, rest.length) }, (_, i) => rest[(rank * ROTATING + i) % rest.length]);
  return [...fixed, ...turn].map((k) => GUIDES[k][lang]).filter(Boolean);
}

/**
 * Fenêtre de `size` voisines autour de `id` dans une liste DÉJÀ triée, sans rebouclage : la plus
 * souple n'est jamais donnée pour voisine de la plus rigide. Chaque élément figure dans la fenêtre
 * d'au moins une autre dès que la liste compte deux éléments.
 * @template {{ id: string }} T
 * @param {T[]} sorted @param {string} id @param {number} [size]
 * @returns {{ rank: number, items: T[] }}
 */
export function neighbours(sorted, id, size = NEIGHBOURS) {
  const rank = sorted.findIndex((x) => x.id === id);
  if (rank < 0) return { rank: 0, items: [] };
  const start = Math.max(0, Math.min(rank - Math.floor(size / 2), sorted.length - size - 1));
  return { rank, items: sorted.slice(start, start + size + 1).filter((x) => x.id !== id) };
}

const byId = (a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);

/**
 * Cordages du même type, de rigidité voisine (lb/in, champ `stiffness` de la base), et guides.
 * @template {{ id: string, type: string, stiffness: number }} S
 * @param {S[]} strings @param {string} id @param {'fr'|'en'} lang
 * @returns {{ items: S[], guides: { href: string, label: string }[] }}
 */
export function stringLinks(strings, id, lang) {
  const self = strings.find((s) => s.id === id);
  if (!self) return { items: [], guides: [] };
  const sorted = strings.filter((s) => s.type === self.type).sort((a, b) => a.stiffness - b.stiffness || byId(a, b));
  const { rank, items } = neighbours(sorted, id);
  return { items, guides: pickGuides(STRING_FIXED[self.type] ?? ['types', 'materiel'], STRING_POOL, rank, lang) };
}

/**
 * Raquettes de la même marque, triées par tamis puis poids ; une marque de moins de trois
 * modèles renvoie les raquettes de poids voisin, toutes marques (`sameBrand: false`).
 * @template {{ id: string, brand: string, weight: number }} R
 * @param {R[]} racquets @param {string} id @param {(r: R) => number} headSize @param {'fr'|'en'} lang
 * @returns {{ items: R[], sameBrand: boolean, guides: { href: string, label: string }[] }}
 */
export function racquetLinks(racquets, id, headSize, lang) {
  const self = racquets.find((r) => r.id === id);
  if (!self) return { items: [], sameBrand: true, guides: [] };
  const brand = racquets.filter((r) => r.brand === self.brand);
  const sameBrand = brand.length >= 3;
  const sorted = sameBrand
    ? brand.sort((a, b) => headSize(a) - headSize(b) || a.weight - b.weight || byId(a, b))
    : [...racquets].sort((a, b) => a.weight - b.weight || byId(a, b));
  const { items } = neighbours(sorted, id);
  // Rang pris dans le catalogue entier : la rotation des guides ne dépend pas de la marque.
  const rank = racquets.findIndex((r) => r.id === id);
  return { items, sameBrand, guides: pickGuides(RACQUET_FIXED, RACQUET_POOL, rank, lang) };
}
