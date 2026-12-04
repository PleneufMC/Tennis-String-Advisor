/**
 * Provenance des fiches raquettes AJOUTÉES (pas alignées : il n'y a pas de valeur « avant »). Premier lot : la gamme Wilson
 * Blade v10, demande de Pierre du 03/12/2026 (« Il faut évidemment d'urgence rajouter la gamme Wilson Blade V10 »). Second lot
 * (04/12/2026) : les raquettes que l'article bilan de la saison 2026 (PR #183) a trouvées absentes de la base, Yonex MUSE,
 * Prince Tour 2026, HEAD Extreme 2026 et Dunlop CX 2027 ; pages lues le 04/12/2026 (une requête par page, robot nommé,
 * agents.md, llms.txt et robots.txt de chaque hôte lus avant ; us.yonex.com exige Web Bot Auth : aucune page lue).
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
  /** Nature des valeurs quand l'extrait seul ne la dit pas (RA mesuré ou de revendeur, poids cordé ou non cordé). */
  readonly notes?: readonly string[];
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

const L0 = (url: string, extract: string): Source => ({ level: 'L0', url, extract });
const L1 = (url: string, extract: string): Source => ({ level: 'L1', url, extract });
const L2 = (url: string, extract: string): Source => ({ level: 'L2', url, extract });
const f = (value: number | string, ...sources: Source[]): FieldProvenance => ({ value, sources });
const NO_SW = 'swingweight non publié sur la seule page trouvée (TWE) ; absente de Tennis Warehouse US';
const NO_LEN = 'longueur publiée en cm seulement (« 68,5cm ») : la base l\'écrit en pouces, aucune conversion saisie (27 par défaut)';

// Second lot (04/12/2026) : absents de l'article bilan 2026. Une page = une requête, lue le 04/12/2026.
const REQ2 = "Pierre, 04/12/2026 (transmis par l'orchestrateur) : « tu vas commencer par rajouter les raquettes manquantes à la base de donnée » (absents de l'article bilan 2026, PR #183)";
const YX = 'https://www.yonex.com/tennis/racquets/';
const N_MUSE = "poids et équilibre de Yonex écrits « Weight » et « Balance Point », sans dire cordé ou non cordé : sur les quatre MUSE que TWE vend, la même ligne « Weight » égale son « Unstrung Weight » (et « Balance Point » son « Unstrung Balance » sur la 98, la 100 et la 107) ; RA de revendeur (TW US, et TWE pour la 98 et la 100), aucune mesure TWU publiée";
const N_MUSE_SL = "absente de TWE : poids (265 g) et équilibre de Yonex seul, nature non cordée établie sur les quatre autres MUSE (même page, même ligne) ; TW US la donne à 278 g cordée, 13 g au-dessus (14 à 15 g pour les quatre autres)";
const N_LAB = "RA et swingweight mesurés par TWU (page d'essai, L1), concordants avec les fiches produit TW US et TWE";
const N_L2 = "RA de revendeur (TW US et TWE, même groupe), aucune page d'essai TWU de ce modèle";
const N_CX = "RA de revendeur (TW US et TWE, même groupe), aucune page d'essai TWU ; en stock chez TW US et TWE le 04/12/2026 (sortie mondiale annoncée pour début janvier 2027)";
const P2 = {
  yonexMuse98: { us: `${TW}Yonex_Muse_98/descpageRCYONEX-YMUS8.html`, y: `${YX}muse-98`, eu: `${TWE}Yonex_Muse_98_305g_Racket/descpageRCYONEX-YMUS8.html` },
  yonexMuse100: { us: `${TW}Yonex_Muse_100/descpageRCYONEX-YMUS10.html`, y: `${YX}muse-100`, eu: `${TWE}Yonex_Muse_100_295g_Racket/descpageRCYONEX-YMU100.html` },
  yonexMuse100l: { us: `${TW}Yonex_Muse_100L/descpageRCYONEX-YMU10L.html`, y: `${YX}muse-100l`, eu: `${TWE}Yonex_Muse_100L_280g_Racket/descpageRCYONEX-YMU10L.html` },
  yonexMuse100sl: { us: `${TW}Yonex_Muse_100SL/descpageRCYONEX-YMU1SL.html`, y: `${YX}muse-100sl` },
  yonexMuse107: { us: `${TW}Yonex_Muse_107/descpageRCYONEX-YMU107.html`, y: `${YX}muse-107`, eu: `${TWE}Yonex_Muse_107_280g_Racket/descpageRCYONEX-YMU107.html` },
  princeTour982026: { us: `${TW}Prince_Tour_98_2026/descpageRCTWABG-PTR698.html`, eu: `${TWE}Prince_Tour_98_Rackets_305g_2026/descpageRCPRINCEH-PTR698.html`, lab: twu('PTR698review') },
  princeTour100310g2026: { us: `${TW}Prince_Tour_100_310g_2026/descpageRCTWABG-PTR631.html`, eu: `${TWE}Prince_Tour_100_Rackets_310g_2026/descpageRCPRINCEH-PTR631.html`, lab: twu('PTR631review') },
  princeTour100290g2026: { us: `${TW}Prince_Tour_100_290g_2026/descpageRCTWABG-PTR629.html`, eu: `${TWE}Prince_Tour_100_Rackets_290g_2026/descpageRCPRINCEH-PTR629.html`, lab: twu('PTR629review') },
  princeTour100p2026: { us: `${TW}Prince_Tour_100P_2026/descpageRCTWABG-PTR61P.html`, eu: `${TWE}Prince_Tour_100P_Rackets_305g_2026/descpageRCPRINCEH-PTR61P.html`, lab: twu('PTR61Preview') },
  headExtremePro2026: { us: `${TW}Head_Extreme_Pro_Racquet/descpageRCHEAD-HEXP26.html`, eu: `${TWE}Head_Extreme_Pro_2026_Racket/descpageRCHEAD-HEXP26.html`, lab: twu('HEXP26review') },
  headExtremeMp2026: { us: `${TW}Head_Extreme_MP_Racquet/descpageRCHEAD-HREM26.html`, eu: `${TWE}Head_Extreme_MP_2026_Racket/descpageRCHEAD-HEMP26.html`, lab: twu('HREM26review') },
  headExtremeMpXl2026: { us: `${TW}Head_Extreme_MP_XL_Racquet/descpageRCHEAD-HEMPXL.html`, eu: `${TWE}Head_Extreme_MP_XL_2026_Racket/descpageRCHEAD-HEMPXL.html`, lab: twu('HEMPXLreview') },
  headExtremeMpL2026: { us: `${TW}Head_Extreme_MP_L_Racquet/descpageRCHEAD-HEMPL6.html`, eu: `${TWE}Head_Extreme_MP_L_2026_Racket/descpageRCHEAD-HEMPL6.html` },
  headExtremeMpUl2026: { us: `${TW}Head_Extreme_MP_UL_Racquet/descpageRCHEAD-HEMPUL.html`, eu: `${TWE}Head_Extreme_MP_UL_2026_Racket/descpageRCHEAD-HEMPUL.html` },
  headExtremeTeam2026: { us: `${TW}Head_Extreme_Team_Racquet/descpageRCHEAD-HEXT26.html`, eu: `${TWE}Head_Extreme_Team_2026_Racket/descpageRCHEAD-HEXT26.html` },
  headExtremeElite2026: { us: `${TW}Head_Extreme_Elite_2026_Racquet/descpageRCHEAD-HELT26.html`, eu: `${TWE}Head_Extreme_Elite_2026_Racket_/descpageRCHEAD-HELT26.html` },
  dunlopCx20016x192027: { us: `${TW}Dunlop_CX_200_16x19_2027_Racquet/descpageRCDUNLOP-DCX216.html`, eu: `${TWE}Dunlop_CX_200_2027_16X19_Racket/descpageRCDUNHGER-DCX216.html` },
  dunlopCx20018x202027: { us: `${TW}Dunlop_CX_200_18x20_2027_Racquet/descpageRCDUNLOP-DCX218.html`, eu: `${TWE}Dunlop_CX_200_2027_18X20_Racket/descpageRCDUNHGER-DCX218.html` },
  dunlopCx200Ls2027: { us: `${TW}Dunlop_CX_200_LS_2027_Racquet/descpageRCDUNLOP-DCXLS2.html`, eu: `${TWE}Dunlop_CX_200_LS_2027_16X19_Racket/descpageRCDUNHGER-DCXLS2.html` },
  dunlopCx200Tour2027: { us: `${TW}Dunlop_CX_200_Tour_2027_Racquet/descpageRCDUNLOP-DCX226.html`, eu: `${TWE}Dunlop_CX_200_Tour_2027_Racket/descpageRCDUNHGER-DCX226.html` },
  dunlopCx4002027: { us: `${TW}Dunlop_CX_400_2027_Racquet/descpageRCDUNLOP-DCX407.html`, eu: `${TWE}Dunlop_CX_400_2027_Racket/descpageRCDUNHGER-DCX407.html` },
  dunlopCx400Tour2027: { us: `${TW}Dunlop_CX_400_Tour_2027_Racquet/descpageRCDUNLOP-DCX427.html`, eu: `${TWE}Dunlop_CX_400_Tour_2027_Racket/descpageRCDUNHGER-DCX427.html` },
} as const;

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
  'yonex-muse-98': {
    addedOn: '2026-12-04', request: REQ2, absent: {},
    notes: [N_MUSE],
    fields: {
      stiffness: f(57, L2(P2.yonexMuse98.us, "Stiffness: 57"), L2(P2.yonexMuse98.eu, "Stiffness: 57")),
      weight: f(305, L0(P2.yonexMuse98.y, "Weight 305 g / 10.8 oz"), L2(P2.yonexMuse98.eu, "Unstrung Weight: 305g /10,8oz")),
      headSize: f(98, L0(P2.yonexMuse98.y, "Head Size 98 sq.in."), L2(P2.yonexMuse98.us, "Head Size: 98 in² / 632.26 cm²")),
      balance: f(315, L0(P2.yonexMuse98.y, "Balance Point 315 mm"), L2(P2.yonexMuse98.eu, "Unstrung Balance: 31,5cm/9 pts HL")),
      length: f(27, L0(P2.yonexMuse98.y, "Length 27 in."), L2(P2.yonexMuse98.us, "Length: 27in / 68.58cm")),
      stringPattern: f('16x18', L0(P2.yonexMuse98.y, "Stringing Pattern 16 x 18"), L2(P2.yonexMuse98.us, "String Pattern: 16 Mains / 18 Crosses")),
      swingWeight: f(314, L2(P2.yonexMuse98.us, "Swingweight: 314"), L2(P2.yonexMuse98.eu, "Swingweight: 314")),
    },
  },
  'yonex-muse-100': {
    addedOn: '2026-12-04', request: REQ2, absent: {},
    notes: [N_MUSE],
    fields: {
      stiffness: f(55, L2(P2.yonexMuse100.us, "Stiffness: 55"), L2(P2.yonexMuse100.eu, "Stiffness: 55")),
      weight: f(295, L0(P2.yonexMuse100.y, "Weight 295 g / 10.4 oz"), L2(P2.yonexMuse100.eu, "Unstrung Weight: 295g / 10,4oz")),
      headSize: f(100, L0(P2.yonexMuse100.y, "Head Size 100 sq.in."), L2(P2.yonexMuse100.us, "Head Size: 100 in² / 645.16 cm²")),
      balance: f(320, L0(P2.yonexMuse100.y, "Balance Point 320 mm"), L2(P2.yonexMuse100.eu, "Unstrung Balance: 32cm/7 pts HL")),
      length: f(27, L0(P2.yonexMuse100.y, "Length 27 in."), L2(P2.yonexMuse100.us, "Length: 27in / 68.58cm")),
      stringPattern: f('16x18', L0(P2.yonexMuse100.y, "Stringing Pattern 16 x 18"), L2(P2.yonexMuse100.us, "String Pattern: 16 Mains / 18 Crosses")),
      swingWeight: f(311, L2(P2.yonexMuse100.us, "Swingweight: 311"), L2(P2.yonexMuse100.eu, "Swingweight: 311")),
    },
  },
  'yonex-muse-100l': {
    addedOn: '2026-12-04', request: REQ2, absent: { swingWeight: "la page TW US écrit 310 au tableau des caractéristiques et 303 dans le texte (« ultra-maneuverable 303 swingweight ») : contradiction interne, aucune des deux saisie ; TWE et Yonex ne le publient pas" },
    notes: [N_MUSE],
    fields: {
      stiffness: f(56, L2(P2.yonexMuse100l.us, "Stiffness: 56")),
      weight: f(280, L0(P2.yonexMuse100l.y, "Weight 280 g / 9.9 oz"), L2(P2.yonexMuse100l.eu, "Unstrung Weight: 280 g")),
      headSize: f(100, L0(P2.yonexMuse100l.y, "Head Size 100 sq.in."), L2(P2.yonexMuse100l.us, "Head Size: 100 in² / 645.16 cm²")),
      balance: f(325, L0(P2.yonexMuse100l.y, "Balance Point 325 mm")),
      length: f(27, L0(P2.yonexMuse100l.y, "Length 27 in."), L2(P2.yonexMuse100l.us, "Length: 27in / 68.58cm")),
      stringPattern: f('16x18', L0(P2.yonexMuse100l.y, "Stringing Pattern 16 x 18"), L2(P2.yonexMuse100l.us, "String Pattern: 16 Mains / 18 Crosses")),
    },
  },
  'yonex-muse-100sl': {
    addedOn: '2026-12-04', request: REQ2, absent: {},
    notes: [N_MUSE, N_MUSE_SL],
    fields: {
      stiffness: f(56, L2(P2.yonexMuse100sl.us, "Stiffness: 56")),
      weight: f(265, L0(P2.yonexMuse100sl.y, "Weight 265 g / 9.3 oz")),
      headSize: f(100, L0(P2.yonexMuse100sl.y, "Head Size 100 sq.in."), L2(P2.yonexMuse100sl.us, "Head Size: 100 in² / 645.16 cm²")),
      balance: f(330, L0(P2.yonexMuse100sl.y, "Balance Point 330 mm")),
      length: f(27, L0(P2.yonexMuse100sl.y, "Length 27 in."), L2(P2.yonexMuse100sl.us, "Length: 27in / 68.58cm")),
      stringPattern: f('16x18', L0(P2.yonexMuse100sl.y, "Stringing Pattern 16 x 18"), L2(P2.yonexMuse100sl.us, "String Pattern: 16 Mains / 18 Crosses")),
      swingWeight: f(297, L2(P2.yonexMuse100sl.us, "Swingweight: 297")),
    },
  },
  'yonex-muse-107': {
    addedOn: '2026-12-04', request: REQ2, absent: {},
    notes: [N_MUSE],
    fields: {
      stiffness: f(56, L2(P2.yonexMuse107.us, "Stiffness: 56")),
      weight: f(280, L0(P2.yonexMuse107.y, "Weight 280 g / 9.9 oz"), L2(P2.yonexMuse107.eu, "Unstrung Weight: 280 g")),
      headSize: f(107, L0(P2.yonexMuse107.y, "Head Size 107 sq.in."), L2(P2.yonexMuse107.us, "Head Size: 107 in² / 690.32 cm²")),
      balance: f(335, L0(P2.yonexMuse107.y, "Balance Point 335 mm"), L2(P2.yonexMuse107.eu, "Unstrung Balance: 33.5 cm")),
      length: f(27, L0(P2.yonexMuse107.y, "Length 27 in."), L2(P2.yonexMuse107.us, "Length: 27in / 68.58cm")),
      stringPattern: f('16x18', L0(P2.yonexMuse107.y, "Stringing Pattern 16 x 18"), L2(P2.yonexMuse107.us, "String Pattern: 16 Mains / 18 Crosses")),
      swingWeight: f(312, L2(P2.yonexMuse107.us, "Swingweight: 312")),
    },
  },
  'prince-tour-98-2026': {
    addedOn: '2026-12-04', request: REQ2, absent: {},
    notes: [N_LAB],
    fields: {
      stiffness: f(64, L1(P2.princeTour982026.lab, "Flex Rating 64"), L2(P2.princeTour982026.us, "Stiffness: 64"), L2(P2.princeTour982026.eu, "Stiffness: 64")),
      weight: f(305, L2(P2.princeTour982026.eu, "Unstrung Weight: 305g/10,8oz")),
      headSize: f(98, L2(P2.princeTour982026.us, "Head Size: 98 in² / 632.26 cm²"), L2(P2.princeTour982026.eu, "Head Size: 98 in² / 632 cm²")),
      balance: f(315, L2(P2.princeTour982026.eu, "Unstrung Balance: 31,5cm/9 pts HL")),
      length: f(27, L2(P2.princeTour982026.us, "Length: 27in / 68.58cm")),
      stringPattern: f('16x19', L2(P2.princeTour982026.us, "String Pattern: 16 Mains / 19 Crosses")),
      swingWeight: f(323, L1(P2.princeTour982026.lab, "Swing Weight 323"), L2(P2.princeTour982026.us, "Swingweight: 323"), L2(P2.princeTour982026.eu, "Swingweight: 323")),
    },
  },
  'prince-tour-100-310g-2026': {
    addedOn: '2026-12-04', request: REQ2, absent: {},
    notes: [N_LAB],
    fields: {
      stiffness: f(63, L1(P2.princeTour100310g2026.lab, "Flex Rating 63"), L2(P2.princeTour100310g2026.us, "Stiffness: 63"), L2(P2.princeTour100310g2026.eu, "Stiffness: 63")),
      weight: f(310, L2(P2.princeTour100310g2026.eu, "Unstrung Weight: 310g/10,9oz")),
      headSize: f(100, L2(P2.princeTour100310g2026.us, "Head Size: 100 in² / 645.16 cm²"), L2(P2.princeTour100310g2026.eu, "Head Size: 100 in² / 645 cm²")),
      balance: f(310, L2(P2.princeTour100310g2026.eu, "Unstrung Balance: 31cm/10 pts HL")),
      length: f(27, L2(P2.princeTour100310g2026.us, "Length: 27in / 68.58cm")),
      stringPattern: f('16x18', L2(P2.princeTour100310g2026.us, "String Pattern: 16 Mains / 18 Crosses")),
      swingWeight: f(321, L1(P2.princeTour100310g2026.lab, "Swing Weight 321"), L2(P2.princeTour100310g2026.us, "Swingweight: 321"), L2(P2.princeTour100310g2026.eu, "Swingweight: 321")),
    },
  },
  'prince-tour-100-290g-2026': {
    addedOn: '2026-12-04', request: REQ2, absent: {},
    notes: [N_LAB],
    fields: {
      stiffness: f(64, L1(P2.princeTour100290g2026.lab, "Flex Rating 64"), L2(P2.princeTour100290g2026.us, "Stiffness: 64"), L2(P2.princeTour100290g2026.eu, "Stiffness: 64")),
      weight: f(290, L2(P2.princeTour100290g2026.eu, "Unstrung Weight: 290g/10,2oz")),
      headSize: f(100, L2(P2.princeTour100290g2026.us, "Head Size: 100 in² / 645.16 cm²"), L2(P2.princeTour100290g2026.eu, "Head Size: 100 in² / 645 cm²")),
      balance: f(325, L2(P2.princeTour100290g2026.eu, "Unstrung Balance: 32,5cm/6 pts HL")),
      length: f(27, L2(P2.princeTour100290g2026.us, "Length: 27in / 68.58cm")),
      stringPattern: f('16x18', L2(P2.princeTour100290g2026.us, "String Pattern: 16 Mains / 18 Crosses")),
      swingWeight: f(316, L1(P2.princeTour100290g2026.lab, "Swing Weight 316"), L2(P2.princeTour100290g2026.us, "Swingweight: 316"), L2(P2.princeTour100290g2026.eu, "Swingweight: 316")),
    },
  },
  'prince-tour-100p-2026': {
    addedOn: '2026-12-04', request: REQ2, absent: {},
    notes: [N_LAB],
    fields: {
      stiffness: f(61, L1(P2.princeTour100p2026.lab, "Flex Rating 61"), L2(P2.princeTour100p2026.us, "Stiffness: 61"), L2(P2.princeTour100p2026.eu, "Stiffness: 61")),
      weight: f(305, L2(P2.princeTour100p2026.eu, "Unstrung Weight: 305g/10,8oz")),
      headSize: f(100, L2(P2.princeTour100p2026.us, "Head Size: 100 in² / 645.16 cm²"), L2(P2.princeTour100p2026.eu, "Head Size: 100 in² / 645 cm²")),
      balance: f(310, L2(P2.princeTour100p2026.eu, "Unstrung Balance: 31cm/10 pts HL")),
      length: f(27, L2(P2.princeTour100p2026.us, "Length: 27in / 68.58cm")),
      stringPattern: f('18x20', L2(P2.princeTour100p2026.us, "String Pattern: 18 Mains / 20 Crosses")),
      swingWeight: f(325, L1(P2.princeTour100p2026.lab, "Swing Weight 325"), L2(P2.princeTour100p2026.us, "Swingweight: 325"), L2(P2.princeTour100p2026.eu, "Swingweight: 325")),
    },
  },
  'head-extreme-pro-2026': {
    addedOn: '2026-12-04', request: REQ2, absent: {},
    notes: [N_LAB],
    fields: {
      stiffness: f(64, L1(P2.headExtremePro2026.lab, "Flex Rating 64"), L2(P2.headExtremePro2026.us, "Stiffness: 64"), L2(P2.headExtremePro2026.eu, "Stiffness: 64")),
      weight: f(305, L2(P2.headExtremePro2026.eu, "Unstrung Weight: 305g /10,8oz")),
      headSize: f(98, L2(P2.headExtremePro2026.us, "Head Size: 98 in² / 632.26 cm²"), L2(P2.headExtremePro2026.eu, "Head Size: 98 in² / 632 cm²")),
      balance: f(315, L2(P2.headExtremePro2026.eu, "Unstrung Balance: 31,5cm/9 pts HL")),
      length: f(27, L2(P2.headExtremePro2026.us, "Length: 27in / 68.58cm")),
      stringPattern: f('16x19', L2(P2.headExtremePro2026.us, "String Pattern: 16 Mains / 19 Crosses")),
      swingWeight: f(319, L1(P2.headExtremePro2026.lab, "Swing Weight 319"), L2(P2.headExtremePro2026.us, "Swingweight: 319"), L2(P2.headExtremePro2026.eu, "Swingweight: 319")),
    },
  },
  'head-extreme-mp-2026': {
    addedOn: '2026-12-04', request: REQ2, absent: {},
    notes: [N_LAB],
    fields: {
      stiffness: f(67, L1(P2.headExtremeMp2026.lab, "Flex Rating 67"), L2(P2.headExtremeMp2026.us, "Stiffness: 67"), L2(P2.headExtremeMp2026.eu, "Stiffness: 67")),
      weight: f(300, L2(P2.headExtremeMp2026.eu, "Unstrung Weight: 300g /10,6oz")),
      headSize: f(100, L2(P2.headExtremeMp2026.us, "Head Size: 100 in² / 645.16 cm²"), L2(P2.headExtremeMp2026.eu, "Head Size: 100 in² / 645 cm²")),
      balance: f(320, L2(P2.headExtremeMp2026.eu, "Unstrung Balance: 32cm/9 pts HL")),
      length: f(27, L2(P2.headExtremeMp2026.us, "Length: 27in / 68.58cm")),
      stringPattern: f('16x19', L2(P2.headExtremeMp2026.us, "String Pattern: 16 Mains / 19 Crosses")),
      swingWeight: f(318, L1(P2.headExtremeMp2026.lab, "Swing Weight 318"), L2(P2.headExtremeMp2026.us, "Swingweight: 318"), L2(P2.headExtremeMp2026.eu, "Swingweight: 318")),
    },
  },
  'head-extreme-mp-xl-2026': {
    addedOn: '2026-12-04', request: REQ2, absent: {},
    notes: [N_LAB],
    fields: {
      stiffness: f(63, L1(P2.headExtremeMpXl2026.lab, "Flex Rating 63"), L2(P2.headExtremeMpXl2026.us, "Stiffness: 63"), L2(P2.headExtremeMpXl2026.eu, "Stiffness: 63")),
      weight: f(300, L2(P2.headExtremeMpXl2026.eu, "Unstrung Weight: 300g /10,6oz")),
      headSize: f(100, L2(P2.headExtremeMpXl2026.us, "Head Size: 100 in² / 645.16 cm²"), L2(P2.headExtremeMpXl2026.eu, "Head Size: 100 in² / 645 cm²")),
      balance: f(320, L2(P2.headExtremeMpXl2026.eu, "Unstrung Balance: 32cm/9 pts HL")),
      length: f(27.5, L2(P2.headExtremeMpXl2026.us, "Length: 27.5in / 69.85cm")),
      stringPattern: f('16x19', L2(P2.headExtremeMpXl2026.us, "String Pattern: 16 Mains / 19 Crosses")),
      swingWeight: f(326, L1(P2.headExtremeMpXl2026.lab, "Swing Weight 326"), L2(P2.headExtremeMpXl2026.us, "Swingweight: 326"), L2(P2.headExtremeMpXl2026.eu, "Swingweight: 326")),
    },
  },
  'head-extreme-mp-l-2026': {
    addedOn: '2026-12-04', request: REQ2, absent: {},
    notes: [N_L2],
    fields: {
      stiffness: f(64, L2(P2.headExtremeMpL2026.us, "Stiffness: 64"), L2(P2.headExtremeMpL2026.eu, "Stiffness: 64")),
      weight: f(280, L2(P2.headExtremeMpL2026.eu, "Unstrung Weight: 280g /9,9oz")),
      headSize: f(100, L2(P2.headExtremeMpL2026.us, "Head Size: 100 in² / 645.16 cm²"), L2(P2.headExtremeMpL2026.eu, "Head Size: 100 in² / 645 cm²")),
      balance: f(325, L2(P2.headExtremeMpL2026.eu, "Unstrung Balance: 32,5cm/6 pts HL")),
      length: f(27, L2(P2.headExtremeMpL2026.us, "Length: 27in / 68.58cm")),
      stringPattern: f('16x19', L2(P2.headExtremeMpL2026.us, "String Pattern: 16 Mains / 19 Crosses")),
      swingWeight: f(307, L2(P2.headExtremeMpL2026.us, "Swingweight: 307"), L2(P2.headExtremeMpL2026.eu, "Swingweight: 307")),
    },
  },
  'head-extreme-mp-ul-2026': {
    addedOn: '2026-12-04', request: REQ2, absent: {},
    notes: [N_L2],
    fields: {
      stiffness: f(65, L2(P2.headExtremeMpUl2026.us, "Stiffness: 65"), L2(P2.headExtremeMpUl2026.eu, "Stiffness: 65")),
      weight: f(260, L2(P2.headExtremeMpUl2026.eu, "Unstrung Weight: 260g /9,2oz")),
      headSize: f(100, L2(P2.headExtremeMpUl2026.us, "Head Size: 100 in² / 645.16 cm²"), L2(P2.headExtremeMpUl2026.eu, "Head Size: 100 in² / 645 cm²")),
      balance: f(340, L2(P2.headExtremeMpUl2026.eu, "Unstrung Balance: 34cm/1 pts HL")),
      length: f(27, L2(P2.headExtremeMpUl2026.us, "Length: 27in / 68.58cm")),
      stringPattern: f('16x19', L2(P2.headExtremeMpUl2026.us, "String Pattern: 16 Mains / 19 Crosses")),
      swingWeight: f(296, L2(P2.headExtremeMpUl2026.us, "Swingweight: 296"), L2(P2.headExtremeMpUl2026.eu, "Swingweight: 296")),
    },
  },
  'head-extreme-team-2026': {
    addedOn: '2026-12-04', request: REQ2, absent: {},
    notes: [N_L2],
    fields: {
      stiffness: f(62, L2(P2.headExtremeTeam2026.us, "Stiffness: 62"), L2(P2.headExtremeTeam2026.eu, "Stiffness: 62")),
      weight: f(265, L2(P2.headExtremeTeam2026.eu, "Unstrung Weight: 265 Grams / 9,3 ounces")),
      headSize: f(105, L2(P2.headExtremeTeam2026.us, "Head Size: 105 in² / 677.42 cm²"), L2(P2.headExtremeTeam2026.eu, "Head Size: 105 in² / 677 cm²")),
      balance: f(340, L2(P2.headExtremeTeam2026.eu, "Unstrung Balance: 34cm/1 pt HL")),
      length: f(27, L2(P2.headExtremeTeam2026.us, "Length: 27in / 68.58cm")),
      stringPattern: f('16x19', L2(P2.headExtremeTeam2026.us, "String Pattern: 16 Mains / 19 Crosses")),
      swingWeight: f(305, L2(P2.headExtremeTeam2026.us, "Swingweight: 305"), L2(P2.headExtremeTeam2026.eu, "Swingweight: 305")),
    },
  },
  'head-extreme-elite-2026': {
    addedOn: '2026-12-04', request: REQ2, absent: {},
    notes: [N_L2],
    fields: {
      stiffness: f(61, L2(P2.headExtremeElite2026.us, "Stiffness: 61"), L2(P2.headExtremeElite2026.eu, "Stiffness: 61")),
      weight: f(260, L2(P2.headExtremeElite2026.eu, "Unstrung Weight: 260g/9,2oz")),
      headSize: f(100, L2(P2.headExtremeElite2026.us, "Head Size: 100 in² / 645.16 cm²"), L2(P2.headExtremeElite2026.eu, "Head Size: 100 in² / 645 cm²")),
      balance: f(345, L2(P2.headExtremeElite2026.eu, "Unstrung Balance: 34,5cm/1 pts HH")),
      length: f(27, L2(P2.headExtremeElite2026.us, "Length: 27in / 68.58cm")),
      stringPattern: f('16x19', L2(P2.headExtremeElite2026.us, "String Pattern: 16 Mains / 19 Crosses")),
      swingWeight: f(303, L2(P2.headExtremeElite2026.us, "Swingweight: 303"), L2(P2.headExtremeElite2026.eu, "Swingweight: 303")),
    },
  },
  'dunlop-cx-200-16x19-2027': {
    addedOn: '2026-12-04', request: REQ2, absent: {},
    notes: [N_CX],
    fields: {
      stiffness: f(66, L2(P2.dunlopCx20016x192027.us, "Stiffness: 66"), L2(P2.dunlopCx20016x192027.eu, "Stiffness: 66")),
      weight: f(305, L2(P2.dunlopCx20016x192027.eu, "Unstrung Weight: 305g/10,8oz")),
      headSize: f(98, L2(P2.dunlopCx20016x192027.us, "Head Size: 98 in² / 632.26 cm²"), L2(P2.dunlopCx20016x192027.eu, "Head Size: 98 in² / 632 cm²")),
      balance: f(315, L2(P2.dunlopCx20016x192027.eu, "Unstrung Balance: 31,5cm/9 pts HL")),
      length: f(27, L2(P2.dunlopCx20016x192027.us, "Length: 27in / 68.58cm")),
      stringPattern: f('16x19', L2(P2.dunlopCx20016x192027.us, "String Pattern: 16 Mains / 19 Crosses")),
      swingWeight: f(316, L2(P2.dunlopCx20016x192027.us, "Swingweight: 316"), L2(P2.dunlopCx20016x192027.eu, "Swingweight: 316")),
    },
  },
  'dunlop-cx-200-18x20-2027': {
    addedOn: '2026-12-04', request: REQ2, absent: {},
    notes: [N_CX],
    fields: {
      stiffness: f(66, L2(P2.dunlopCx20018x202027.us, "Stiffness: 66"), L2(P2.dunlopCx20018x202027.eu, "Stiffness: 66")),
      weight: f(305, L2(P2.dunlopCx20018x202027.eu, "Unstrung Weight: 305g/10,8oz")),
      headSize: f(98, L2(P2.dunlopCx20018x202027.us, "Head Size: 98 in² / 632.26 cm²"), L2(P2.dunlopCx20018x202027.eu, "Head Size: 98 in² / 632 cm²")),
      balance: f(315, L2(P2.dunlopCx20018x202027.eu, "Unstrung Balance: 31,5cm/9 pts HL")),
      length: f(27, L2(P2.dunlopCx20018x202027.us, "Length: 27in / 68.58cm")),
      stringPattern: f('18x20', L2(P2.dunlopCx20018x202027.us, "String Pattern: 18 Mains / 20 Crosses")),
      swingWeight: f(320, L2(P2.dunlopCx20018x202027.us, "Swingweight: 320"), L2(P2.dunlopCx20018x202027.eu, "Swingweight: 320")),
    },
  },
  'dunlop-cx-200-ls-2027': {
    addedOn: '2026-12-04', request: REQ2, absent: {},
    notes: [N_CX],
    fields: {
      stiffness: f(67, L2(P2.dunlopCx200Ls2027.us, "Stiffness: 67"), L2(P2.dunlopCx200Ls2027.eu, "Stiffness: 67")),
      weight: f(290, L2(P2.dunlopCx200Ls2027.eu, "Unstrung Weight: 290g/10,2oz")),
      headSize: f(98, L2(P2.dunlopCx200Ls2027.us, "Head Size: 98 in² / 632.26 cm²"), L2(P2.dunlopCx200Ls2027.eu, "Head Size: 98 in² / 632 cm²")),
      balance: f(325, L2(P2.dunlopCx200Ls2027.eu, "Unstrung Balance: 32,5cm/6 pts HL")),
      length: f(27, L2(P2.dunlopCx200Ls2027.us, "Length: 27in / 68.58cm")),
      stringPattern: f('16x19', L2(P2.dunlopCx200Ls2027.us, "String Pattern: 16 Mains / 19 Crosses")),
      swingWeight: f(305, L2(P2.dunlopCx200Ls2027.us, "Swingweight: 305"), L2(P2.dunlopCx200Ls2027.eu, "Swingweight: 305")),
    },
  },
  'dunlop-cx-200-tour-2027': {
    addedOn: '2026-12-04', request: REQ2, absent: {},
    notes: [N_CX],
    fields: {
      stiffness: f(66, L2(P2.dunlopCx200Tour2027.us, "Stiffness: 66"), L2(P2.dunlopCx200Tour2027.eu, "Stiffness: 66")),
      weight: f(310, L2(P2.dunlopCx200Tour2027.eu, "Unstrung Weight: 310g/10,9oz")),
      headSize: f(95, L2(P2.dunlopCx200Tour2027.us, "Head Size: 95 in² / 612.9 cm²"), L2(P2.dunlopCx200Tour2027.eu, "Head Size: 95 in² / 613 cm²")),
      balance: f(310, L2(P2.dunlopCx200Tour2027.eu, "Unstrung Balance: 31cm/10 pts HL")),
      length: f(27, L2(P2.dunlopCx200Tour2027.us, "Length: 27in / 68.58cm")),
      stringPattern: f('16x19', L2(P2.dunlopCx200Tour2027.us, "String Pattern: 16 Mains / 19 Crosses")),
      swingWeight: f(324, L2(P2.dunlopCx200Tour2027.us, "Swingweight: 324"), L2(P2.dunlopCx200Tour2027.eu, "Swingweight: 324")),
    },
  },
  'dunlop-cx-400-2027': {
    addedOn: '2026-12-04', request: REQ2, absent: {},
    notes: [N_CX],
    fields: {
      stiffness: f(69, L2(P2.dunlopCx4002027.us, "Stiffness: 69"), L2(P2.dunlopCx4002027.eu, "Stiffness: 69")),
      weight: f(285, L2(P2.dunlopCx4002027.eu, "Unstrung Weight: 285g/10,1oz")),
      headSize: f(100, L2(P2.dunlopCx4002027.us, "Head Size: 100 in² / 645.16 cm²"), L2(P2.dunlopCx4002027.eu, "Head Size: 100 in² / 645 cm²")),
      balance: f(330, L2(P2.dunlopCx4002027.eu, "Unstrung Balance: 33cm/4 pts HL")),
      length: f(27, L2(P2.dunlopCx4002027.us, "Length: 27in / 68.58cm")),
      stringPattern: f('16x19', L2(P2.dunlopCx4002027.us, "String Pattern: 16 Mains / 19 Crosses")),
      swingWeight: f(314, L2(P2.dunlopCx4002027.us, "Swingweight: 314"), L2(P2.dunlopCx4002027.eu, "Swingweight: 314")),
    },
  },
  'dunlop-cx-400-tour-2027': {
    addedOn: '2026-12-04', request: REQ2, absent: {},
    notes: [N_CX],
    fields: {
      stiffness: f(67, L2(P2.dunlopCx400Tour2027.us, "Stiffness: 67"), L2(P2.dunlopCx400Tour2027.eu, "Stiffness: 67")),
      weight: f(300, L2(P2.dunlopCx400Tour2027.eu, "Unstrung Weight: 300g/10,6oz")),
      headSize: f(100, L2(P2.dunlopCx400Tour2027.us, "Head Size: 100 in² / 645.16 cm²"), L2(P2.dunlopCx400Tour2027.eu, "Head Size: 100 in² / 645 cm²")),
      balance: f(320, L2(P2.dunlopCx400Tour2027.eu, "Unstrung Balance: 32cm/7 pts HL")),
      length: f(27, L2(P2.dunlopCx400Tour2027.us, "Length: 27in / 68.58cm")),
      stringPattern: f('16x19', L2(P2.dunlopCx400Tour2027.us, "String Pattern: 16 Mains / 19 Crosses")),
      swingWeight: f(315, L2(P2.dunlopCx400Tour2027.us, "Swingweight: 315"), L2(P2.dunlopCx400Tour2027.eu, "Swingweight: 315")),
    },
  },
};
