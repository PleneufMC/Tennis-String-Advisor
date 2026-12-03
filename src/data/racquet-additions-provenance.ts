/**
 * Provenance des fiches raquettes AJOUTÉES (pas alignées : il n'y a pas de valeur « avant »). Premier lot : la gamme Wilson
 * Blade v10, demande de Pierre du 03/12/2026 (« Il faut évidemment d'urgence rajouter la gamme Wilson Blade V10 »).
 *
 * Chaque champ chiffré de la fiche a au moins une source : URL https lue le jour de l'ajout, niveau (convention du dépôt :
 * L0 constructeur, L1 laboratoire — « Tennis Warehouse University Lab Data » d'une page d'essai TW —, L2 fiche produit d'un
 * revendeur) et extrait de la page qui porte la valeur telle qu'écrite. Tennis Warehouse (US) et Tennis Warehouse Europe
 * appartiennent au même groupe : deux extraits L2 concordants des deux sites ne valent pas deux sources indépendantes.
 * Un champ absent de la fiche (RA `null`, swingweight ou longueur omis) est listé dans `absent` avec son motif : jamais une
 * valeur devinée. wilson.com (L0) n'est pas lu : hôte consigné depuis le 22/10/2026 (agents.md : Web Bot Auth), aucune requête.
 *
 * Conventions de la base : poids et équilibre NON cordés (équilibre en mm depuis le talon ; « 32cm » = 320), swingweight cordé.
 * NON AFFICHÉ : aucune surface ne lit ce fichier ; le contrôle 25 de `audit:ratings` le relit contre les fiches.
 */

export type AddedField = 'stiffness' | 'weight' | 'headSize' | 'balance' | 'length' | 'stringPattern' | 'swingWeight';
export interface Source { readonly level: 'L0' | 'L1' | 'L2'; readonly url: string; readonly extract: string }
export interface FieldProvenance { readonly value: number | string; readonly sources: readonly Source[] }
export interface Addition {
  readonly addedOn: string;
  readonly request: string;
  readonly fields: Partial<Record<AddedField, FieldProvenance>>;
  readonly absent: Partial<Record<AddedField, string>>;
}

const REQ = 'Pierre, 03/12/2026 : « Il faut évidemment d\'urgence rajouter la gamme Wilson Blade V10 »';
const TW = 'https://www.tennis-warehouse.com/';
const TWE = 'https://www.tenniswarehouse-europe.com/';
const twu = (page: string) => `${TW}learning_center/racquet_reviews/${page}.html`;

const P = {
  b9810: { us: `${TW}Wilson_Blade_98_16x19_v10/descpageRCWILSON-WB9810.html`, eu: `${TWE}Wilson_Blade_98_16x19_v10_Racket/descpageRCWILSON-WB9810-EN.html`, lab: twu('WB9810review') },
  b9818: { us: `${TW}Wilson_Blade_98_18x20_v10/descpageRCWILSON-WB9818.html`, eu: `${TWE}Wilson_Blade_98_18x20_v10_Racket/descpageRCWILSON-WB9818-EN.html`, lab: twu('WB9818review') },
  b100: { us: `${TW}Wilson_Blade_100_v10/descpageRCWILSON-WB1001.html`, eu: `${TWE}Wilson_Blade_100_v10_Racket/descpageRCWILSON-WB1001-EN.html` },
  b100l: { us: `${TW}Wilson_Blade_100L_v10/descpageRCWILSON-WB10L1.html`, eu: `${TWE}Wilson_Blade_100L_v10_Racket/descpageRCWILSON-WB10L1-EN.html` },
  b100ul: { us: `${TW}Wilson_Blade_100UL_v10/descpageRCWILSON-WB1UL1.html`, eu: `${TWE}Wilson_Blade_100UL_v10_Racket/descpageRCWILSON-WB1UL1-EN.html` },
  b104: { us: `${TW}descpageRCWILSON-WB104V.html`, eu: `${TWE}Wilson_Blade_104_v10_Racket/descpageRCWILSON-WB104V-EN.html` },
  b98s: { eu: `${TWE}Wilson_Blade_98S_v10_Racket/descpageRCWILSON-WB98S1-EN.html` },
  b101t: { eu: `${TWE}Wilson_Blade_101_Team_v10_Racket_Pre_Strung/descpageRCWILSON-WB101T-EN.html` },
  p9816: { us: `${TW}Wilson_Blade_Pro_98_16x19_v10/descpageRCWILSON-WB98P1.html`, eu: `${TWE}Wilson_Blade_Pro_98_16x19_v10_Racket/descpageRCWILSON-WB98P1-EN.html` },
  p9818: { us: `${TW}Wilson_Blade_Pro_98_18x20_v10/descpageRCWILSON-WB98P8.html`, eu: `${TWE}Wilson_Blade_Pro_98_18x20_v10_Racket/descpageRCWILSON-WB98P8-EN.html` },
  p100: { us: `${TW}Wilson_Blade_Pro_100_v10/descpageRCWILSON-WB100P.html`, eu: `${TWE}Wilson_Blade_100_Pro_v10_Racket/descpageRCWILSON-WB100P-EN.html`, lab: twu('WB100Preview') },
} as const;

const L1 = (url: string, extract: string): Source => ({ level: 'L1', url, extract });
const L2 = (url: string, extract: string): Source => ({ level: 'L2', url, extract });
const f = (value: number | string, ...sources: Source[]): FieldProvenance => ({ value, sources });
const NO_SW = 'swingweight non publié sur la seule page trouvée (TWE) ; absente de Tennis Warehouse US';
const NO_LEN = 'longueur publiée en cm seulement (« 68,5cm ») : la base l\'écrit en pouces, aucune conversion saisie (27 par défaut)';

export const RACQUET_ADDITIONS: Readonly<Record<string, Addition>> = {
  'wilson-blade-98-16x19-v10': {
    addedOn: '2026-12-03', request: REQ, absent: {},
    fields: {
      stiffness: f(61, L1(P.b9810.lab, 'Flex Rating 61'), L2(P.b9810.us, 'Stiffness: 61'), L2(P.b9810.eu, 'Stiffness: 61')),
      weight: f(305, L2(P.b9810.eu, 'Unstrung Weight: 305g/10,8oz')),
      headSize: f(98, L2(P.b9810.us, 'Head Size: 98 in² / 632.26 cm²'), L2(P.b9810.eu, 'Head Size: 98 in² / 632 cm²')),
      balance: f(320, L2(P.b9810.eu, 'Unstrung Balance: 32cm/7 pts HL')),
      length: f(27, L2(P.b9810.us, 'Length: 27in / 68.58cm')),
      stringPattern: f('16x19', L2(P.b9810.us, 'String Pattern: 16 Mains / 19 Crosses')),
      swingWeight: f(322, L1(P.b9810.lab, 'Swing Weight 322'), L2(P.b9810.us, 'Swingweight: 322')),
    },
  },
  'wilson-blade-98-18x20-v10': {
    addedOn: '2026-12-03', request: REQ, absent: {},
    fields: {
      stiffness: f(61, L1(P.b9818.lab, 'Flex Rating 61'), L2(P.b9818.us, 'Stiffness: 61'), L2(P.b9818.eu, 'Stiffness: 61')),
      weight: f(305, L2(P.b9818.eu, 'Unstrung Weight: 305g/10,8oz')),
      headSize: f(98, L2(P.b9818.us, 'Head Size: 98 in² / 632.26 cm²')),
      balance: f(320, L2(P.b9818.eu, 'Unstrung Balance: 32cm/7 pts HL')),
      length: f(27, L2(P.b9818.us, 'Length: 27in / 68.58cm')),
      stringPattern: f('18x20', L2(P.b9818.us, 'String Pattern: 18 Mains / 20 Crosses')),
      swingWeight: f(325, L1(P.b9818.lab, 'Swing Weight 325'), L2(P.b9818.us, 'Swingweight: 325')),
    },
  },
  'wilson-blade-100-v10': {
    addedOn: '2026-12-03', request: REQ, absent: {},
    fields: {
      stiffness: f(61, L2(P.b100.us, 'Stiffness: 61'), L2(P.b100.eu, 'Stiffness: 61')),
      weight: f(300, L2(P.b100.eu, 'Unstrung Weight: 300g/10,6oz')),
      headSize: f(100, L2(P.b100.us, 'Head Size: 100 in² / 645.16 cm²')),
      balance: f(320, L2(P.b100.eu, 'Unstrung Balance: 32cm/7 pt HL')),
      length: f(27, L2(P.b100.us, 'Length: 27in / 68.58cm')),
      stringPattern: f('16x19', L2(P.b100.us, 'String Pattern: 16 Mains / 19 Crosses')),
      swingWeight: f(319, L2(P.b100.us, 'Swingweight: 319'), L2(P.b100.eu, 'Swingweight: 319')),
    },
  },
  'wilson-blade-100l-v10': {
    addedOn: '2026-12-03', request: REQ, absent: {},
    fields: {
      stiffness: f(67, L2(P.b100l.us, 'Stiffness: 67'), L2(P.b100l.eu, 'Stiffness: 67')),
      weight: f(284, L2(P.b100l.eu, 'Unstrung Weight: 284g/10,1oz')),
      headSize: f(100, L2(P.b100l.us, 'Head Size: 100 in² / 645.16 cm²')),
      balance: f(330, L2(P.b100l.eu, 'Unstrung Balance: 33cm/4 pt HL')),
      length: f(27, L2(P.b100l.us, 'Length: 27in / 68.58cm')),
      stringPattern: f('16x19', L2(P.b100l.us, 'String Pattern: 16 Mains / 19 Crosses')),
      swingWeight: f(313, L2(P.b100l.us, 'Swingweight: 313')),
    },
  },
  'wilson-blade-100ul-v10': {
    addedOn: '2026-12-03', request: REQ, absent: {},
    fields: {
      stiffness: f(65, L2(P.b100ul.us, 'Stiffness: 65'), L2(P.b100ul.eu, 'Stiffness: 65')),
      weight: f(265, L2(P.b100ul.eu, 'Unstrung Weight: 265g/9,4oz')),
      headSize: f(100, L2(P.b100ul.us, 'Head Size: 100 in² / 645.16 cm²')),
      balance: f(335, L2(P.b100ul.eu, 'Unstrung Balance: 33,5cm/3 pts HL')),
      length: f(27, L2(P.b100ul.us, 'Length: 27in / 68.58cm')),
      stringPattern: f('16x19', L2(P.b100ul.us, 'String Pattern: 16 Mains / 19 Crosses')),
      swingWeight: f(306, L2(P.b100ul.us, 'Swingweight: 306')),
    },
  },
  'wilson-blade-104-v10': {
    addedOn: '2026-12-03', request: REQ, absent: {},
    fields: {
      stiffness: f(64, L2(P.b104.us, 'Stiffness: 64'), L2(P.b104.eu, 'Stiffness: 64')),
      weight: f(290, L2(P.b104.eu, 'Unstrung Weight: 290g/10,2oz')),
      headSize: f(104, L2(P.b104.us, 'Head Size: 104 in² / 670.97 cm²')),
      balance: f(320, L2(P.b104.eu, 'Unstrung Balance: 32cm /9 pts HL')),
      length: f(27.5, L2(P.b104.us, 'Length: 27.5in / 69.85cm')),
      stringPattern: f('16x19', L2(P.b104.us, 'String Pattern: 16 Mains / 19 Crosses')),
      swingWeight: f(315, L2(P.b104.us, 'Swingweight: 315')),
    },
  },
  'wilson-blade-98s-v10': {
    addedOn: '2026-12-03', request: REQ,
    absent: { stiffness: 'RA non publié sur la seule page trouvée (TWE) ; absente de Tennis Warehouse US', swingWeight: NO_SW, length: NO_LEN },
    fields: {
      weight: f(295, L2(P.b98s.eu, 'Unstrung weight: 295g')),
      headSize: f(98, L2(P.b98s.eu, 'Head size: 98 in / 632 cm')),
      balance: f(325, L2(P.b98s.eu, 'Unstrung balance: 32,5 cm / 6 pts')),
      stringPattern: f('18x16', L2(P.b98s.eu, 'String pattern: 18 Mains / 16 Crosses')),
    },
  },
  'wilson-blade-101-team-v10': {
    addedOn: '2026-12-03', request: REQ,
    absent: { stiffness: 'RA non publié sur la seule page trouvée (TWE) ; absente de Tennis Warehouse US', swingWeight: NO_SW, length: NO_LEN },
    fields: {
      weight: f(275, L2(P.b101t.eu, 'Unstrung Weight: 275g')),
      // La page donne « Head Size: 652 cm² » (= 101,06 in²) ; le 101 est celui du nom du produit.
      headSize: f(101, L2(P.b101t.eu, 'Wilson Blade 101 Team v10 Racket (Pre Strung)')),
      balance: f(330, L2(P.b101t.eu, 'Unstrung Balance: 33 cm / 4 pts HL')),
      stringPattern: f('16x20', L2(P.b101t.eu, 'String Pattern: 16x20')),
    },
  },
  'wilson-blade-pro-98-16x19-v10': {
    addedOn: '2026-12-03', request: REQ, absent: {},
    fields: {
      stiffness: f(61, L2(P.p9816.us, 'Stiffness: 61'), L2(P.p9816.eu, 'Stiffness: 61')),
      weight: f(305, L2(P.p9816.eu, 'Unstrung Weight: 305g/10,8oz')),
      headSize: f(98, L2(P.p9816.us, 'Head Size: 98 in² / 632.26 cm²')),
      balance: f(325, L2(P.p9816.eu, 'Unstrung Balance: 32,5cm/6 pts HL')),
      length: f(27, L2(P.p9816.us, 'Length: 27in / 68.58cm')),
      stringPattern: f('16x19', L2(P.p9816.us, 'String Pattern: 16 Mains / 19 Crosses')),
      swingWeight: f(337, L2(P.p9816.us, 'Swingweight: 337'), L2(P.p9816.eu, 'Swingweight: 337')),
    },
  },
  'wilson-blade-pro-98-18x20-v10': {
    addedOn: '2026-12-03', request: REQ, absent: {},
    fields: {
      stiffness: f(60, L2(P.p9818.us, 'Stiffness: 60'), L2(P.p9818.eu, 'Stiffness: 60')),
      weight: f(305, L2(P.p9818.eu, 'Unstrung Weight: 305g/10,8oz')),
      headSize: f(98, L2(P.p9818.us, 'Head Size: 98 in² / 632.26 cm²')),
      balance: f(325, L2(P.p9818.eu, 'Unstrung Balance: 32,5cm/6 pts HL')),
      length: f(27, L2(P.p9818.us, 'Length: 27in / 68.58cm')),
      stringPattern: f('18x20', L2(P.p9818.us, 'String Pattern: 18 Mains / 20 Crosses')),
      swingWeight: f(341, L2(P.p9818.us, 'Swingweight: 341'), L2(P.p9818.eu, 'Swingweight: 341')),
    },
  },
  'wilson-blade-pro-100-v10': {
    addedOn: '2026-12-03', request: REQ, absent: {},
    fields: {
      stiffness: f(68, L1(P.p100.lab, 'Flex Rating 68'), L2(P.p100.us, 'Stiffness: 68'), L2(P.p100.eu, 'Stiffness: 68')),
      weight: f(295, L2(P.p100.eu, 'Unstrung Weight: 295g/10,4oz')),
      headSize: f(100, L2(P.p100.us, 'Head Size: 100 in² / 645.16 cm²')),
      balance: f(320, L2(P.p100.eu, 'Unstrung Balance: 32cm/8 pts HL')),
      length: f(27.25, L2(P.p100.us, 'Length: 27.25in / 69.22cm')),
      stringPattern: f('16x20', L2(P.p100.us, 'String Pattern: 16 Mains / 20 Crosses')),
      swingWeight: f(318, L1(P.p100.lab, 'Swing Weight 318'), L2(P.p100.us, 'Swingweight: 318')),
    },
  },
};
