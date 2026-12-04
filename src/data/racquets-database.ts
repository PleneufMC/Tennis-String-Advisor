// Base de données complète des raquettes de tennis - Liste officielle

export interface TennisRacquet {
  id: string;
  brand: string;
  model: string;
  variant: string;
  stiffness: number | null; // RA rating (null si ND)
  weight: number; // grammes
  headSize: number; // sq in
  // Propriétés calculées/estimées
  balance?: number; // mm depuis le manche
  length?: number; // pouces (27 par défaut sauf juniors)
  stringPattern?: string; // ex: "16x19"
  swingWeight?: number; // kg·cm²
  category?: 'Control' | 'Power' | 'Tweener' | 'Modern Player' | 'Classic Player' | 'Junior' | 'Light';
  playerLevel?: ('Beginner' | 'Intermediate' | 'Advanced' | 'Pro')[];
  price?: {
    europe: number; // EUR
    usa: number; // USD
  };
  description?: string;
  proUsage?: string;
}

export const racquetsDatabase: TennisRacquet[] = [
  // BABOLAT
  {
    // Génération 2026 (09/10/2026) : RA 69 -> 66 ; 100/300 g/16x19 inchangés. Source : https://www.tenniswarehouse-europe.com/Babolat_Pure_Aero_2026_Racket/descpageRCQBA-BPAR26-EN.html
    id: 'babolat-pure-aero-standard',
    brand: 'Babolat',
    model: 'Pure Aero',
    variant: 'Standard (2026)',
    stiffness: 66,
    weight: 300,
    headSize: 100,
    stringPattern: '16x19',
    category: 'Modern Player',
    playerLevel: ['Intermediate', 'Advanced', 'Pro'],
    description: 'La raquette de Rafael Nadal. Optimisée pour le spin maximum.',
    proUsage: 'Rafael Nadal, Carlos Alcaraz',
    price: { europe: 280, usa: 280 }
  },
  {
    id: 'babolat-pure-aero-98',
    brand: 'Babolat',
    model: 'Pure Aero',
    variant: '98',
    stiffness: 66,
    weight: 305,
    headSize: 98,
    stringPattern: '16x20',
    category: 'Control',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Version contrôle de la Pure Aero avec tamis réduit.',
    price: { europe: 280, usa: 280 }
  },
  {
    // Édition nommée le 10/10/2026 (veille V15-V22), AUCUNE valeur changée : RA 67 = Team 2023 (V18, V19) ; tamis, poids et plan identiques en Gen9. RA de la Gen9/2026 : 66 chez TW US seul (V20), non établi (Q-1) ; le 70 ± 3 de Babolat est un RA NON cordé (V16), jamais saisi. Provenance : src/data/racquet-alignment-provenance.ts
    id: 'babolat-pure-aero-team',
    brand: 'Babolat',
    model: 'Pure Aero',
    variant: 'Team (2023)',
    stiffness: 67,
    weight: 285,
    headSize: 100,
    stringPattern: '16x19',
    category: 'Tweener',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'Version allégée de la Pure Aero. Plus maniable.',
    price: { europe: 260, usa: 260 }
  },
  {
    // Génération 2025 (09/10/2026) : RA 72 -> 69 (révisé par TWE le 02/04/2025) ; 100/300 g/16x19 inchangés. Source : https://www.tenniswarehouse-europe.com/Babolat_Pure_Drive_2025_Racket_/descpageRCQBA-BPD25R-EN.html
    id: 'babolat-pure-drive-standard',
    brand: 'Babolat',
    model: 'Pure Drive',
    variant: 'Standard (2025)',
    stiffness: 69,
    weight: 300,
    headSize: 100,
    stringPattern: '16x19',
    category: 'Power',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'La raquette la plus vendue au monde. Puissance et polyvalence.',
    proUsage: 'Fabio Fognini, Garbiñe Muguruza',
    price: { europe: 280, usa: 280 }
  },
  {
    id: 'babolat-pure-drive-98',
    brand: 'Babolat',
    model: 'Pure Drive',
    variant: '98',
    stiffness: 67,
    weight: 305,
    headSize: 98,
    stringPattern: '16x20',
    category: 'Control',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Pure Drive avec plus de contrôle et précision.',
    price: { europe: 280, usa: 280 }
  },
  {
    id: 'babolat-pure-drive-107',
    brand: 'Babolat',
    model: 'Pure Drive',
    variant: '107',
    stiffness: 69,
    weight: 285,
    headSize: 107,
    stringPattern: '16x19',
    category: 'Power',
    playerLevel: ['Beginner', 'Intermediate'],
    description: 'Grand tamis pour plus de puissance et tolérance.',
    price: { europe: 260, usa: 260 }
  },
  {
    id: 'babolat-pure-drive-team',
    brand: 'Babolat',
    model: 'Pure Drive',
    variant: 'Team',
    stiffness: 69,
    weight: 285,
    headSize: 100,
    stringPattern: '16x19',
    category: 'Tweener',
    playerLevel: ['Intermediate'],
    description: 'Version légère de la Pure Drive. Idéale pour progresser.',
    price: { europe: 260, usa: 260 }
  },
  {
    id: 'babolat-pure-drive-rg',
    brand: 'Babolat',
    model: 'Pure Drive',
    variant: 'Roland Garros Edition',
    stiffness: 72,
    weight: 300,
    headSize: 100,
    stringPattern: '16x19',
    category: 'Power',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'Édition spéciale Roland Garros. Design terre battue.',
    price: { europe: 290, usa: 290 }
  },

  // HEAD
  {
    id: 'head-extreme-standard',
    brand: 'Head',
    model: 'Extreme',
    variant: 'Standard',
    // 23/10/2026 (faits V40 (veille du 10/10) de docs/redaction/veille-2026-10-23-ecarts-de-fiche.md) : Extreme MP, RA de la fiche sous toutes les générations mesurées (2022 et 2024 : 66, TWU) ; RA 65 -> 66 (hausse, mesure L1).
    stiffness: 66,
    weight: 300,
    headSize: 100,
    stringPattern: '16x19',
    category: 'Modern Player',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'Pour joueurs cherchant spin et puissance contrôlée.',
    proUsage: 'Matteo Berrettini',
    price: { europe: 270, usa: 270 }
  },
  {
    id: 'head-extreme-tour-mp',
    brand: 'Head',
    model: 'Extreme',
    variant: 'Tour (MP)',
    stiffness: 64,
    weight: 305,
    headSize: 98,
    stringPattern: '16x19',
    category: 'Control',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Version tour avec plus de contrôle et stabilité.',
    price: { europe: 280, usa: 280 }
  },

  // HEAD - Extreme 2026 (sortie le 16/07/2026, Hy-Bor ajouté ; ajoutée le 04/12/2026, absents du bilan 2026). Les fiches sans
  // millésime ci-dessus restent. Chaque valeur a sa source (URL, niveau, extrait) dans src/data/racquet-additions-provenance.ts,
  // vérifiée par le contrôle 25 de `audit:ratings`. Poids et équilibre NON cordés (TWE), swingweight cordé. Aucun prix.
  {
    id: 'head-extreme-pro-2026',
    brand: 'Head',
    model: 'Extreme',
    variant: 'Pro (2026)',
    stiffness: 64,
    weight: 305,
    headSize: 98,
    balance: 315,
    length: 27,
    stringPattern: '16x19',
    swingWeight: 319,
    category: 'Modern Player',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Extreme Pro de 2026, matériau Hy-Bor ajouté : tamis 98, profil de 22 / 23 / 21 mm, le plus fin de la gamme Extreme.'
  },
  {
    id: 'head-extreme-mp-2026',
    brand: 'Head',
    model: 'Extreme',
    variant: 'MP (2026)',
    stiffness: 67,
    weight: 300,
    headSize: 100,
    balance: 320,
    length: 27,
    stringPattern: '16x19',
    swingWeight: 318,
    category: 'Modern Player',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'Extreme MP de 2026, matériau Hy-Bor ajouté (fibres de bore dans le manche) : tamis 100, plan 16x19, profil de 23 / 26 / 21 mm.'
  },
  {
    id: 'head-extreme-mp-xl-2026',
    brand: 'Head',
    model: 'Extreme',
    variant: 'MP XL (2026)',
    stiffness: 63,
    weight: 300,
    headSize: 100,
    balance: 320,
    length: 27.5,
    stringPattern: '16x19',
    swingWeight: 326,
    category: 'Modern Player',
    playerLevel: ['Advanced'],
    description: 'Version longue de l\'Extreme MP 2026 : cadre de 27,5 pouces, même tamis et même plan (100, 16x19).'
  },
  {
    id: 'head-extreme-mp-l-2026',
    brand: 'Head',
    model: 'Extreme',
    variant: 'MP L (2026)',
    stiffness: 64,
    weight: 280,
    headSize: 100,
    balance: 325,
    length: 27,
    stringPattern: '16x19',
    swingWeight: 307,
    category: 'Light',
    playerLevel: ['Intermediate'],
    description: 'Version allégée de l\'Extreme MP 2026 (280 g non cordée), profil de 23 / 26 / 21 mm.'
  },
  {
    id: 'head-extreme-mp-ul-2026',
    brand: 'Head',
    model: 'Extreme',
    variant: 'MP UL (2026)',
    stiffness: 65,
    weight: 260,
    headSize: 100,
    balance: 340,
    length: 27,
    stringPattern: '16x19',
    swingWeight: 296,
    category: 'Light',
    playerLevel: ['Beginner', 'Intermediate'],
    description: 'Version très légère de l\'Extreme MP 2026 (260 g non cordée).'
  },
  {
    id: 'head-extreme-team-2026',
    brand: 'Head',
    model: 'Extreme',
    variant: 'Team (2026)',
    stiffness: 62,
    weight: 265,
    headSize: 105,
    balance: 340,
    length: 27,
    stringPattern: '16x19',
    swingWeight: 305,
    category: 'Light',
    playerLevel: ['Beginner', 'Intermediate'],
    description: 'Extreme 2026 au tamis 105, 265 g non cordée.'
  },
  {
    id: 'head-extreme-elite-2026',
    brand: 'Head',
    model: 'Extreme',
    variant: 'Elite (2026)',
    stiffness: 61,
    weight: 260,
    headSize: 100,
    balance: 345,
    length: 27,
    stringPattern: '16x19',
    swingWeight: 303,
    category: 'Light',
    playerLevel: ['Beginner', 'Intermediate'],
    description: 'Extreme d\'entrée de gamme de 2026 : cadre en graphite, 260 g non cordée, équilibre en tête.'
  },
  {
    id: 'head-gravity-mp',
    brand: 'Head',
    model: 'Gravity',
    variant: 'MP',
    stiffness: 57,
    weight: 295,
    headSize: 100,
    stringPattern: '16x20',
    category: 'Control',
    playerLevel: ['Advanced'],
    description: 'Contrôle et confort avec un grand tamis. Plan 16x20 et profil très souple (Auxetic 2.0).',
    price: { europe: 270, usa: 270 }
  },
  {
    id: 'head-gravity-pro',
    brand: 'Head',
    model: 'Gravity',
    variant: 'Pro',
    stiffness: 59,
    weight: 315,
    headSize: 100,
    stringPattern: '18x20',
    category: 'Control',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Version pro lourde pour stabilité maximale.',
    proUsage: 'Alexander Zverev, Andrey Rublev',
    price: { europe: 280, usa: 280 }
  },
  {
    id: 'head-gravity-team',
    brand: 'Head',
    model: 'Gravity',
    variant: 'Team',
    stiffness: 60,
    weight: 285,
    headSize: 104,
    stringPattern: '16x20',
    category: 'Tweener',
    playerLevel: ['Intermediate'],
    description: 'Version légère et accessible de la Gravity.',
    price: { europe: 250, usa: 250 }
  },
  {
    id: 'head-gravity-tour',
    brand: 'Head',
    model: 'Gravity',
    variant: 'Tour',
    stiffness: 59,
    weight: 305,
    headSize: 98,
    stringPattern: '16x19',
    category: 'Control',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Nouveau tamis 98 et plan 16x19 (génération 2025) : contrôle précis avec un accès au spin.',
    price: { europe: 280, usa: 280 }
  },
  {
    id: 'head-gravity-mp-l',
    brand: 'Head',
    model: 'Gravity',
    variant: 'MP L',
    stiffness: 57,
    weight: 280,
    headSize: 100,
    stringPattern: '16x20',
    category: 'Light',
    playerLevel: ['Intermediate'],
    description: 'Version allégée de la Gravity MP (plan 16x20).',
    price: { europe: 260, usa: 260 }
  },
  {
    id: 'head-instinct-mp',
    brand: 'Head',
    model: 'Instinct',
    variant: 'MP',
    stiffness: 65,
    weight: 300,
    headSize: 100,
    stringPattern: '16x19',
    category: 'Tweener',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'Polyvalente avec bon équilibre puissance/contrôle.',
    price: { europe: 260, usa: 260 }
  },
  {
    id: 'head-instinct-team',
    brand: 'Head',
    model: 'Instinct',
    variant: 'Team',
    stiffness: 63,
    weight: 285,
    headSize: 102,
    stringPattern: '16x19',
    category: 'Tweener',
    playerLevel: ['Beginner', 'Intermediate'],
    description: 'Version légère et tolérante.',
    price: { europe: 240, usa: 240 }
  },
  {
    id: 'head-instinct-team-l',
    brand: 'Head',
    model: 'Instinct',
    variant: 'Team L',
    stiffness: 63,
    weight: 270,
    headSize: 107,
    stringPattern: '16x19',
    category: 'Light',
    playerLevel: ['Beginner'],
    description: 'Ultra légère avec grand tamis. Idéale débutants.',
    price: { europe: 220, usa: 220 }
  },
  {
    id: 'head-instinct-pwr-115',
    brand: 'Head',
    model: 'Instinct',
    variant: 'PWR 115',
    stiffness: 70,
    weight: 230,
    headSize: 115,
    stringPattern: '16x19',
    category: 'Power',
    playerLevel: ['Beginner'],
    description: 'Maximum de puissance avec minimum d\'effort.',
    price: { europe: 200, usa: 200 }
  },
  {
    id: 'head-instinct-110',
    brand: 'Head',
    model: 'Instinct',
    variant: '110',
    stiffness: 67,
    weight: 265,
    headSize: 110,
    stringPattern: '16x19',
    category: 'Power',
    playerLevel: ['Beginner', 'Intermediate'],
    description: 'Grand tamis pour facilité et puissance.',
    price: { europe: 210, usa: 210 }
  },
  {
    id: 'head-prestige-pro',
    brand: 'Head',
    model: 'Prestige',
    variant: 'Pro',
    stiffness: 58,
    weight: 310,
    headSize: 98,
    stringPattern: '18x20',
    category: 'Classic Player',
    playerLevel: ['Pro'],
    description: 'Pour joueurs experts cherchant feel et contrôle.',
    price: { europe: 290, usa: 290 }
  },
  {
    id: 'head-prestige-mp',
    brand: 'Head',
    model: 'Prestige',
    variant: 'MP',
    stiffness: 62,
    weight: 300,
    headSize: 98,
    stringPattern: '18x20',
    category: 'Control',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Icône du contrôle. Préférée des puristes.',
    price: { europe: 280, usa: 280 }
  },
  {
    id: 'head-prestige-tour',
    brand: 'Head',
    model: 'Prestige',
    variant: 'Tour',
    // 23/10/2026 (faits V126 à V128 de docs/redaction/veille-2026-10-23-ecarts-de-fiche.md) : toutes les Prestige Tour lues sont en 16x19 (2021, 2023) ; génération 2023 en vente : RA 62 (TWU) ; plan 18x20 -> 16x19, RA 60 -> 62 (hausse, L1). Poids non cordé non publié : 305 conservé.
    stiffness: 62,
    weight: 305,
    headSize: 95,
    stringPattern: '16x19',
    category: 'Classic Player',
    playerLevel: ['Pro'],
    description: 'Tamis compact pour contrôle chirurgical.',
    price: { europe: 280, usa: 280 }
  },
  {
    id: 'head-prestige-mp-l',
    brand: 'Head',
    model: 'Prestige',
    variant: 'MP L',
    stiffness: 61,
    weight: 280,
    headSize: 99,
    stringPattern: '16x19',
    category: 'Control',
    playerLevel: ['Advanced'],
    description: 'Version allégée plus accessible.',
    price: { europe: 270, usa: 270 }
  },
  {
    id: 'head-prestige-classic',
    brand: 'Head',
    model: 'Prestige',
    variant: 'Classic',
    stiffness: 57,
    weight: 320,
    headSize: 93,
    stringPattern: '18x20',
    category: 'Classic Player',
    playerLevel: ['Pro'],
    description: 'Retour aux sources. Pour puristes uniquement.',
    price: { europe: 300, usa: 300 }
  },
  {
    id: 'head-radical-mp',
    brand: 'Head',
    model: 'Radical',
    variant: 'MP',
    stiffness: 65,
    weight: 300,
    headSize: 98,
    stringPattern: '16x19',
    category: 'Tweener',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'Polyvalente légendaire. Équilibre parfait.',
    proUsage: 'Andy Murray (ancien)',
    price: { europe: 270, usa: 270 }
  },
  {
    id: 'head-radical-pro',
    brand: 'Head',
    model: 'Radical',
    variant: 'Pro',
    stiffness: 64,
    weight: 315,
    headSize: 98,
    stringPattern: '16x19',
    category: 'Modern Player',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Version pro avec plus de masse et stabilité.',
    price: { europe: 280, usa: 280 }
  },
  {
    id: 'head-radical-team',
    brand: 'Head',
    model: 'Radical',
    variant: 'Team',
    stiffness: 64,
    weight: 280,
    headSize: 102,
    stringPattern: '16x19',
    category: 'Tweener',
    playerLevel: ['Beginner', 'Intermediate'],
    description: 'Version légère et accessible.',
    price: { europe: 250, usa: 250 }
  },
  {
    id: 'head-radical-team-l',
    brand: 'Head',
    model: 'Radical',
    variant: 'Team L',
    stiffness: 64,
    weight: 265,
    headSize: 102,
    stringPattern: '16x19',
    category: 'Light',
    playerLevel: ['Beginner'],
    description: 'Ultra légère pour débutants.',
    price: { europe: 240, usa: 240 }
  },
  {
    id: 'head-speed-mp',
    brand: 'Head',
    model: 'Speed',
    variant: 'MP',
    stiffness: 61,
    weight: 300,
    headSize: 100,
    stringPattern: '16x19',
    category: 'Modern Player',
    playerLevel: ['Advanced', 'Pro'],
    description: 'La série de Novak Djokovic. Vitesse et contrôle.',
    proUsage: 'Novak Djokovic (customisée), Jannik Sinner',
    price: { europe: 280, usa: 280 }
  },
  {
    id: 'head-speed-elite',
    brand: 'Head',
    model: 'Speed',
    variant: 'Elite',
    stiffness: 61,
    weight: 285,
    headSize: 100,
    stringPattern: '16x19',
    category: 'Tweener',
    playerLevel: ['Intermediate'],
    description: 'Version allégée de la Speed.',
    price: { europe: 240, usa: 240 }
  },
  {
    id: 'head-speed-legend-pro',
    brand: 'Head',
    model: 'Speed',
    variant: 'Legend Pro',
    stiffness: 62,
    weight: 310,
    headSize: 100,
    stringPattern: '18x20',
    category: 'Control',
    playerLevel: ['Pro'],
    description: 'Version pro avec plan de cordage dense.',
    price: { europe: 290, usa: 290 }
  },
  {
    id: 'head-titanium-tis6',
    brand: 'Head',
    model: 'Titanium',
    variant: 'Ti.S6',
    stiffness: 71,
    weight: 225,
    headSize: 115,
    stringPattern: '16x19',
    category: 'Power',
    playerLevel: ['Beginner'],
    description: 'Classique ultra-légère. Maximum de puissance.',
    price: { europe: 150, usa: 150 }
  },

  // PRINCE
  {
    id: 'prince-ripcord-standard',
    brand: 'Prince',
    model: 'Ripcord',
    variant: 'Standard',
    stiffness: 61,
    weight: 280,
    headSize: 100,
    stringPattern: '16x18',
    category: 'Tweener',
    playerLevel: ['Intermediate'],
    description: 'Axée sur le spin avec technologie Spin.',
    price: { europe: 200, usa: 200 }
  },
  {
    id: 'prince-ripstick-standard',
    brand: 'Prince',
    model: 'Ripstick',
    variant: '100 300g (2025)',
    // 23/10/2026 (faits V131 et V132 de docs/redaction/veille-2026-10-23-ecarts-de-fiche.md) : Ripstick 100 300g, seconde génération (2025) : TWU 67, 100 in², 16x18 (fiche TW) ; la première (2021) mesurait 64 ; RA 60 -> 67 (hausse, L1).
    // 26/10/2026 (avis d'Opus 5.5, R3 de la revue de #152) : génération NOMMÉE (ex-« Standard », id conservé) : 67 n'est exact que pour la 2025 ; pour une 2021 (64, RDC), indice surestimé d'environ 1 point, sur-alerte assumée (règle C).
    stiffness: 67,
    weight: 300,
    headSize: 100,
    stringPattern: '16x18',
    category: 'Modern Player',
    playerLevel: ['Advanced'],
    description: 'Pour joueurs avancés cherchant spin et contrôle.',
    price: { europe: 220, usa: 220 }
  },
  {
    id: 'prince-warrior-100-300g',
    brand: 'Prince',
    model: 'Warrior',
    variant: '100 (300g)',
    stiffness: 66,
    weight: 300,
    headSize: 100,
    stringPattern: '16x18',
    category: 'Tweener',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'Polyvalente avec bon équilibre.',
    price: { europe: 190, usa: 190 }
  },
  {
    id: 'prince-warrior-100-285g',
    brand: 'Prince',
    model: 'Warrior',
    variant: '100 (285g)',
    stiffness: 66,
    weight: 285,
    headSize: 100,
    stringPattern: '16x18',
    category: 'Tweener',
    playerLevel: ['Intermediate'],
    description: 'Version allégée du Warrior 100.',
    price: { europe: 180, usa: 180 }
  },
  {
    id: 'prince-warrior-107',
    brand: 'Prince',
    model: 'Warrior',
    variant: '107',
    stiffness: 65,
    weight: 285,
    headSize: 107,
    stringPattern: '16x19',
    category: 'Power',
    playerLevel: ['Beginner', 'Intermediate'],
    description: 'Grand tamis pour puissance et tolérance.',
    price: { europe: 180, usa: 180 }
  },

  // PRINCE - Tour 2026 (lancée autour de Roland-Garros 2026 ; ajoutée le 04/12/2026, absents du bilan 2026). Chaque valeur a sa
  // source dans src/data/racquet-additions-provenance.ts (contrôle 25). Poids et équilibre NON cordés (TWE), swingweight cordé.
  {
    id: 'prince-tour-98-2026',
    brand: 'Prince',
    model: 'Tour',
    variant: '98 (2026)',
    stiffness: 64,
    weight: 305,
    headSize: 98,
    balance: 315,
    length: 27,
    stringPattern: '16x19',
    swingWeight: 323,
    category: 'Modern Player',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'Gamme Tour renouvelée en 2026 (Zylon dans l\'Anti-Torque System, ISO-Fiber) : tamis 98, plan 16x19.'
  },
  {
    id: 'prince-tour-100-310g-2026',
    brand: 'Prince',
    model: 'Tour',
    variant: '100 310g (2026)',
    stiffness: 63,
    weight: 310,
    headSize: 100,
    balance: 310,
    length: 27,
    stringPattern: '16x18',
    swingWeight: 321,
    category: 'Modern Player',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'Tour 100 de 2026 en 310 g non cordée, plan 16x18 ; moule inchangé, Zylon et ISO-Fiber ajoutés.'
  },
  {
    id: 'prince-tour-100-290g-2026',
    brand: 'Prince',
    model: 'Tour',
    variant: '100 290g (2026)',
    stiffness: 64,
    weight: 290,
    headSize: 100,
    balance: 325,
    length: 27,
    stringPattern: '16x18',
    swingWeight: 316,
    category: 'Tweener',
    playerLevel: ['Intermediate'],
    description: 'Version allégée de la Tour 100 de 2026 (290 g non cordée), plan 16x18.'
  },
  {
    id: 'prince-tour-100p-2026',
    brand: 'Prince',
    model: 'Tour',
    variant: '100P (2026)',
    stiffness: 61,
    weight: 305,
    headSize: 100,
    balance: 310,
    length: 27,
    stringPattern: '18x20',
    swingWeight: 325,
    category: 'Control',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'Tour 100P de 2026, plan dense 18x20, 305 g non cordée ; moule inchangé, Zylon et ISO-Fiber ajoutés.'
  },

  // TECNIFIBRE
  {
    id: 'tecnifibre-tf40-305',
    brand: 'Tecnifibre',
    model: 'TF40',
    variant: '305',
    // 23/10/2026 (faits V133 de docs/redaction/veille-2026-10-23-ecarts-de-fiche.md) : TF40 305 16x19 mesurée 64 (page d'essai TW, mesure RDC) ; même RA en L2 (V36, V37) ; génération en vente : V3, mêmes caractéristiques ; RA 63 -> 64 (hausse, L1 ; règle des mesures L1 du 26/10/2026 : génération voisine, L2 concordante).
    stiffness: 64,
    weight: 305,
    headSize: 98,
    stringPattern: '16x19',
    category: 'Modern Player',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Foam Inside pour absorption des chocs.',
    price: { europe: 250, usa: 250 }
  },
  {
    id: 'tecnifibre-tf40-315',
    brand: 'Tecnifibre',
    model: 'TF40',
    variant: '315',
    stiffness: 64,
    weight: 315,
    headSize: 98,
    stringPattern: '16x19',
    category: 'Control',
    playerLevel: ['Pro'],
    description: 'Version lourde pour stabilité maximale.',
    price: { europe: 250, usa: 250 }
  },
  {
    // Génération 2025 (09/10/2026) : variante « 305S ID » (édition limitée) -> 305S 2025, RA 65 -> 63 ; 98/305 g/18x19 inchangés. Sources : https://www.tenniswarehouse-europe.com/Tecnifibre_TFight_305S_Racket/descpageRCTECNIH-TF305S-EN.html ; année : https://www.tenniswarehouse-europe.com/catpage-NTR25-EN.html
    id: 'tecnifibre-tfight-305s-id',
    brand: 'Tecnifibre',
    model: 'TFight',
    variant: '305S (2025)',
    stiffness: 63,
    weight: 305,
    headSize: 98,
    stringPattern: '18x19',
    category: 'Control',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Version 2025 : équilibre plus léger en tête, poutre RS Section renforcée, système ISOFLEX.',
    proUsage: 'Daniil Medvedev',
    price: { europe: 270, usa: 270 }
  },
  {
    id: 'tecnifibre-tfight-300-id',
    brand: 'Tecnifibre',
    model: 'TFight',
    variant: '300 ID',
    stiffness: 66,
    weight: 300,
    headSize: 100,
    stringPattern: '16x19',
    category: 'Modern Player',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'Version 100 in² plus accessible.',
    proUsage: 'Iga Swiatek',
    price: { europe: 270, usa: 270 }
  },
  {
    // Alignée le 10/10/2026 (veille V24-V26) : plan 18x19 -> 16x19 (Tecnifibre, TW US, TWU), RA 64 -> 65 (mesure TWU « Flex Rating Test », L1, Q-1 a). Génération non écrite (V27) : nom inchangé. Provenance : src/data/racquet-alignment-provenance.ts
    id: 'tecnifibre-tfight-315s',
    brand: 'Tecnifibre',
    model: 'TFight',
    variant: '315S',
    stiffness: 65,
    weight: 315,
    headSize: 98,
    stringPattern: '16x19',
    category: 'Control',
    playerLevel: ['Pro'],
    description: 'Version pro lourde pour contrôle maximum.',
    price: { europe: 280, usa: 280 }
  },
  {
    id: 'tecnifibre-tempo-298',
    brand: 'Tecnifibre',
    model: 'Tempo',
    variant: '298',
    stiffness: 66,
    weight: 298,
    headSize: 98,
    stringPattern: '16x19',
    category: 'Modern Player',
    playerLevel: ['Advanced'],
    description: 'Nouvelle gamme axée sur la vitesse.',
    price: { europe: 240, usa: 240 }
  },
  {
    // Nommée V2 le 10/10/2026 (Q-3 ; veille V55-V59), specs inchangées : Tempo 285 V2 = 100 in², 285 g, 16x19, fin de série (Outlet). En vente : Tempo Tour 285 g 2026 (102 in², 68,5 cm, V57), non créée (lot ultérieur). RA 65 sans source (V59) : conservé, non retiré (règle 3). Provenance : src/data/racquet-alignment-provenance.ts
    id: 'tecnifibre-tempo-285',
    brand: 'Tecnifibre',
    model: 'Tempo',
    variant: '285 V2',
    stiffness: 65,
    weight: 285,
    headSize: 100,
    stringPattern: '16x19',
    category: 'Tweener',
    playerLevel: ['Intermediate'],
    description: 'Version légère et accessible.',
    price: { europe: 230, usa: 230 }
  },

  // WILSON
  {
    id: 'wilson-blade-standard',
    brand: 'Wilson',
    model: 'Blade',
    variant: 'Standard',
    stiffness: 62,
    weight: 305,
    headSize: 98,
    stringPattern: '16x19',
    category: 'Modern Player',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Feel exceptionnel avec FORTYFIVE°.',
    proUsage: 'Stefanos Tsitsipas, Coco Gauff',
    price: { europe: 290, usa: 290 }
  },
  {
    // Alignée le 10/10/2026 sur la page officielle « Blade Feel Comp Jr 25 » (veille V84-V87) : tamis 98 -> 100, 240 -> 243 g non cordé, nom. Équilibre 320 CONSERVÉ : 30,5 sans unité écrite sur la page (V85). Provenance : src/data/racquet-alignment-provenance.ts
    id: 'wilson-blade-junior-25',
    brand: 'Wilson',
    model: 'Blade Feel',
    variant: 'Comp Junior 25"',
    stiffness: null,
    weight: 243,
    headSize: 100,
    length: 25,
    balance: 320,
    stringPattern: '16x19',
    category: 'Junior',
    playerLevel: ['Beginner', 'Intermediate'],
    description: 'Blade junior 25” — balle verte, 8-10 ans (130-145 cm). Cadre léger pour initier au jeu complétif.',
    price: { europe: 70, usa: 65 }
  },
  {
    id: 'wilson-blade-junior-26',
    brand: 'Wilson',
    model: 'Blade Feel',
    variant: 'Junior 26"',
    stiffness: null,
    weight: 255,
    headSize: 100,
    length: 26,
    balance: 325,
    stringPattern: '16x19',
    category: 'Junior',
    playerLevel: ['Beginner', 'Intermediate'],
    description: 'Blade junior 26” — balle jaune, 10-12 ans (145-160 cm). Dernière étape avant la raquette adulte 27”.',
    price: { europe: 80, usa: 75 }
  },
  {
    // Nommée v6 le 10/10/2026 (veille V60-V64), id conservé, AUCUNE valeur changée : la v6 (cosmétique 2026) a les mêmes valeurs que la v5 (100 in², 280 g, 18x16, RA 72). Provenance : src/data/racquet-alignment-provenance.ts
    id: 'wilson-burn-100ls-v5',
    brand: 'Wilson',
    model: 'Burn',
    variant: '100LS v6',
    stiffness: 72,
    weight: 280,
    headSize: 100,
    stringPattern: '18x16',
    category: 'Modern Player',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'Orientée spin avec plan de cordage ouvert.',
    price: { europe: 240, usa: 240 }
  },
  {
    id: 'wilson-clash-100l-v3',
    brand: 'Wilson',
    model: 'Clash',
    variant: '100L V3',
    stiffness: 57,
    weight: 295,
    headSize: 100,
    stringPattern: '16x19',
    category: 'Tweener',
    playerLevel: ['Intermediate'],
    description: 'Version légère du Clash. Confort extrême.',
    price: { europe: 270, usa: 270 }
  },
  {
    id: 'wilson-clash-98-v2',
    brand: 'Wilson',
    model: 'Clash',
    variant: '98 v2',
    stiffness: 58,
    weight: 310,
    headSize: 98,
    stringPattern: '16x20',
    category: 'Control',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Contrôle avec flexibilité révolutionnaire.',
    price: { europe: 280, usa: 280 }
  },
  {
    // Alignée EN PLACE le 10/10/2026 sur la V3 en vente (veille V06-V13), id conservé : 16x19 -> 16x20, 310 -> 305 g non cordé (Wilson), RA 55 -> 57 (mesure TWU « Flex Rating Test », L1, Q-1 a). Provenance : src/data/racquet-alignment-provenance.ts
    id: 'wilson-clash-100-pro-v2',
    brand: 'Wilson',
    model: 'Clash',
    variant: '100 Pro V3',
    stiffness: 57,
    weight: 305,
    headSize: 100,
    stringPattern: '16x20',
    category: 'Modern Player',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Version pro du Clash 100.',
    price: { europe: 280, usa: 280 }
  },
  {
    id: 'wilson-clash-100-v2',
    brand: 'Wilson',
    model: 'Clash',
    variant: '100 v2',
    stiffness: 57,
    weight: 295,
    headSize: 100,
    stringPattern: '16x19',
    category: 'Tweener',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'FreeFlex + StableSmart. Révolution confort.',
    price: { europe: 270, usa: 270 }
  },
  {
    id: 'wilson-hyper-hammer-53',
    brand: 'Wilson',
    model: 'Hyper Hammer',
    variant: '5.3 Stretch OS',
    stiffness: 72,
    weight: 240,
    headSize: 110,
    stringPattern: '16x20',
    category: 'Power',
    playerLevel: ['Beginner'],
    description: 'Ultra-légère avec grand tamis. Maximum de puissance.',
    price: { europe: 130, usa: 130 }
  },
  {
    id: 'wilson-ultra-100-v5',
    brand: 'Wilson',
    model: 'Ultra',
    variant: '100 v5',
    stiffness: 67,
    weight: 300,
    headSize: 100,
    balance: 320,
    length: 27,
    stringPattern: '16x19',
    swingWeight: 318,
    category: 'Power',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'Cadre puissance v5 (technologie SI3D). Version de base de la gamme Ultra : RA 67, beam 24mm. Tolérante et explosive.',
    proUsage: 'Alex de Minaur, Marta Kostyuk',
    price: { europe: 270, usa: 269 }
  },
  {
    id: 'wilson-ultra-100l-v5',
    brand: 'Wilson',
    model: 'Ultra',
    variant: '100L v5',
    stiffness: 67,
    weight: 280,
    headSize: 100,
    balance: 325,
    length: 27,
    stringPattern: '16x19',
    swingWeight: 308,
    category: 'Power',
    playerLevel: ['Intermediate'],
    description: 'Version allégée de l\'Ultra 100 v5 (280g). Maniable et puissante, idéale pour un swing rapide sans effort.',
    price: { europe: 240, usa: 249 }
  },
  {
    id: 'wilson-ultra-100ul-v5',
    brand: 'Wilson',
    model: 'Ultra',
    variant: '100UL v5',
    stiffness: 67,
    weight: 260,
    headSize: 100,
    balance: 330,
    length: 27,
    stringPattern: '16x19',
    swingWeight: 295,
    category: 'Power',
    playerLevel: ['Beginner', 'Intermediate'],
    description: 'Ultra-légère (260g) pour joueurs débutants à intermédiaires recherchant un maximum de maniabilité.',
    price: { europe: 220, usa: 229 }
  },
  {
    id: 'wilson-ultra-111-v5',
    brand: 'Wilson',
    model: 'Ultra',
    variant: '111 v5',
    stiffness: 65,
    weight: 270,
    headSize: 111,
    balance: 350,
    length: 27.25,
    stringPattern: '16x18',
    swingWeight: 300,
    category: 'Power',
    playerLevel: ['Beginner', 'Intermediate'],
    description: 'Modèle oversize (111 in²) et léger (270g) de la gamme Ultra v5. Tamis ultra-tolérant et longueur 27,25" pour un maximum de puissance et de confort sur les retours et coups décentrés.',
    price: { europe: 230, usa: 239 }
  },
  {
    id: 'wilson-ultra-99-pro-v5',
    brand: 'Wilson',
    model: 'Ultra',
    variant: '99 Pro v5',
    stiffness: 69,
    weight: 305,
    headSize: 99,
    balance: 315,
    length: 27,
    stringPattern: '16x18',
    swingWeight: 330,
    category: 'Modern Player',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Version contrôle/joueur de la gamme Ultra v5 (moule Steam revisité) : tamis 99 in², plan 16x18, 305g, RA 69. Puissance contrôlable et sensations précises pour le compétiteur.',
    price: { europe: 280, usa: 279 }
  },
  {
    id: 'wilson-ultra-26-v5',
    brand: 'Wilson',
    model: 'Ultra',
    variant: '26" Junior',
    stiffness: null,
    weight: 250,
    headSize: 100,
    balance: 330,
    length: 26,
    stringPattern: '16x19',
    category: 'Junior',
    playerLevel: ['Beginner'],
    description: 'Modèle junior 26" de la gamme Ultra v5 pour jeunes joueurs (≈ 11-12 ans). Même ADN puissance/tolérance Ultra dans un format adapté.',
    price: { europe: 90, usa: 99 }
  },
  {
    id: 'wilson-ultra-25-v5',
    brand: 'Wilson',
    model: 'Ultra',
    variant: '25" Junior',
    stiffness: null,
    weight: 240,
    headSize: 100,
    balance: 325,
    length: 25,
    stringPattern: '16x19',
    category: 'Junior',
    playerLevel: ['Beginner'],
    description: 'Modèle junior 25" de la gamme Ultra v5 pour jeunes joueurs (≈ 9-10 ans). Léger et maniable, idéal pour l\'apprentissage.',
    price: { europe: 85, usa: 89 }
  },

  // YONEX
  {
    id: 'yonex-ezone-98',
    brand: 'Yonex',
    model: 'EZONE',
    variant: '98',
    stiffness: 63,
    weight: 305,
    headSize: 98,
    stringPattern: '16x19',
    category: 'Modern Player',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Forme isométrique pour sweet spot élargi.',
    proUsage: 'Belinda Bencic',
    price: { europe: 280, usa: 280 }
  },
  {
    // Génération 2025 (8e, 09/10/2026) : RA 64 -> 68 ; 100/300 g/16x19 inchangés. Source : https://www.tenniswarehouse-europe.com/Yonex_EZONE_100_300g_Blast_Blue_Racket/descpageRCYONEX-EZ10BB-EN.html
    id: 'yonex-ezone-100',
    brand: 'Yonex',
    model: 'EZONE',
    variant: '100 (2025)',
    stiffness: 68,
    weight: 300,
    headSize: 100,
    stringPattern: '16x19',
    category: 'Tweener',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'Polyvalente avec technologie 2G-Namd.',
    proUsage: 'Naomi Osaka, Nick Kyrgios',
    price: { europe: 280, usa: 280 }
  },
  {
    // Plan aligné le 10/10/2026 (veille V01-V03) : 16x18 -> 16x19 (page Yonex, centralsports.co.uk, TW US). RA 64 CONSERVÉ : 66 chez TW US seul (V04), non indépendant de TWE : signal (Q-1). Provenance : src/data/racquet-alignment-provenance.ts
    id: 'yonex-ezone-105',
    brand: 'Yonex',
    model: 'EZONE',
    variant: '105',
    stiffness: 64,
    weight: 275,
    headSize: 105,
    stringPattern: '16x19',
    category: 'Light',
    playerLevel: ['Beginner', 'Intermediate'],
    description: 'Légère avec grand tamis.',
    price: { europe: 250, usa: 250 }
  },
  {
    id: 'yonex-ezone-115',
    brand: 'Yonex',
    model: 'EZONE',
    variant: '115',
    stiffness: 65,
    weight: 255,
    headSize: 115,
    stringPattern: '16x18',
    category: 'Power',
    playerLevel: ['Beginner'],
    description: 'Maximum de puissance et tolérance.',
    price: { europe: 220, usa: 220 }
  },
  {
    id: 'yonex-percept-97',
    brand: 'Yonex',
    model: 'Percept',
    variant: '97',
    stiffness: 60,
    weight: 310,
    headSize: 97,
    stringPattern: '16x19',
    category: 'Control',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Nouveau modèle 2024. Servo Filter pour réduction vibrations.',
    price: { europe: 290, usa: 290 }
  },
  {
    id: 'yonex-percept-97d',
    brand: 'Yonex',
    model: 'Percept',
    variant: '97D',
    stiffness: 60,
    weight: 320,
    headSize: 97,
    stringPattern: '18x20',
    category: 'Control',
    playerLevel: ['Pro'],
    description: 'Version dense pour contrôle maximum.',
    price: { europe: 290, usa: 290 }
  },
  {
    // Génération en vente (09/10/2026, année non publiée par la source) : RA 61 -> 66 ; 100/300 g/16x19 inchangés. Source : https://www.tenniswarehouse-europe.com/Yonex_Percept_100_Racket/descpageRCYONEX-PERC1-EN.html
    id: 'yonex-percept-100',
    brand: 'Yonex',
    model: 'Percept',
    variant: '100',
    stiffness: 66,
    weight: 300,
    headSize: 100,
    stringPattern: '16x19',
    category: 'Modern Player',
    playerLevel: ['Advanced'],
    description: 'Équilibre parfait avec nouvelle technologie.',
    price: { europe: 290, usa: 290 }
  },
  {
    // Génération en vente (09/10/2026, année non publiée par la source) : RA 61 -> 66 ; 100/305 g/18x19 inchangés. Source : https://www.tenniswarehouse-europe.com/Yonex_Percept_100D_Racket/descpageRCYONEX-PERCY-EN.html
    id: 'yonex-percept-100d',
    brand: 'Yonex',
    model: 'Percept',
    variant: '100D',
    stiffness: 66,
    weight: 305,
    headSize: 100,
    stringPattern: '18x19',
    category: 'Control',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Version contrôle avec plan dense.',
    price: { europe: 290, usa: 290 }
  },
  {
    id: 'yonex-vcore-95',
    brand: 'Yonex',
    model: 'VCore',
    variant: '95',
    stiffness: 62,
    weight: 310,
    headSize: 95,
    stringPattern: '16x20',
    category: 'Classic Player',
    playerLevel: ['Pro'],
    description: 'Petit tamis pour contrôle précis.',
    proUsage: 'Stan Wawrinka',
    price: { europe: 280, usa: 280 }
  },
  {
    id: 'yonex-vcore-98',
    brand: 'Yonex',
    model: 'VCore',
    variant: '98',
    stiffness: 64,
    weight: 305,
    headSize: 98,
    stringPattern: '16x19',
    category: 'Modern Player',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Orientée spin avec Aero Trench.',
    proUsage: 'Denis Shapovalov',
    price: { europe: 280, usa: 280 }
  },
  {
    // Plan aligné le 10/10/2026 (veille V29-V31, 8e génération V33) : 18x20 -> 16x19 (page Yonex, TennisNerd, TW US). RA 63 CONSERVÉ : 64 chez TW US seul (V32), signal (Q-1). Description : le « plan dense » n'était que le 18x20. Provenance : src/data/racquet-alignment-provenance.ts
    id: 'yonex-vcore-98-tour',
    brand: 'Yonex',
    model: 'VCore',
    variant: '98 Tour',
    stiffness: 63,
    weight: 315,
    headSize: 98,
    stringPattern: '16x19',
    category: 'Control',
    playerLevel: ['Pro'],
    description: 'Version tour plus lourde (315 g).',
    price: { europe: 290, usa: 290 }
  },
  {
    id: 'yonex-vcore-100',
    brand: 'Yonex',
    model: 'VCore',
    variant: '100',
    stiffness: 65,
    weight: 300,
    headSize: 100,
    stringPattern: '16x19',
    category: 'Modern Player',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'Spin et puissance avec String Sync Grommets.',
    price: { europe: 280, usa: 280 }
  },
  {
    id: 'yonex-vcore-100l',
    brand: 'Yonex',
    model: 'VCore',
    variant: '100L',
    stiffness: 64,
    weight: 280,
    headSize: 100,
    stringPattern: '16x19',
    category: 'Light',
    playerLevel: ['Intermediate'],
    description: 'Version allégée du VCore 100.',
    price: { europe: 260, usa: 260 }
  },

  // YONEX - MUSE (nouvelle gamme, disponible fin avril 2026 ; ajoutée le 04/12/2026, absents du bilan 2026). Chaque valeur a sa
  // source dans src/data/racquet-additions-provenance.ts (contrôle 25). Poids et équilibre NON cordés (Yonex, TWE), swingweight
  // cordé (TW US). RA : fiche produit TW US (et TWE), valeur de revendeur, aucune mesure TWU publiée.
  {
    id: 'yonex-muse-98',
    brand: 'Yonex',
    model: 'MUSE',
    variant: '98',
    stiffness: 57,
    weight: 305,
    headSize: 98,
    balance: 315,
    length: 27,
    stringPattern: '16x18',
    swingWeight: 314,
    category: 'Control',
    playerLevel: ['Beginner', 'Intermediate'],
    description: 'Gamme MUSE de Yonex, lancée en 2026 : tamis 98, plan ouvert 16x18, profil de 24 / 24 / 18 mm.'
  },
  {
    id: 'yonex-muse-100',
    brand: 'Yonex',
    model: 'MUSE',
    variant: '100',
    stiffness: 55,
    weight: 295,
    headSize: 100,
    balance: 320,
    length: 27,
    stringPattern: '16x18',
    swingWeight: 311,
    category: 'Tweener',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'MUSE 100 (2026) : tamis 100, plan 16x18, profil de 24,5 / 24,5 / 18 mm.'
  },
  {
    // Swingweight absent : la page TW US écrit 310 au tableau et 303 dans le texte (contradiction interne), non saisi.
    id: 'yonex-muse-100l',
    brand: 'Yonex',
    model: 'MUSE',
    variant: '100L',
    stiffness: 56,
    weight: 280,
    headSize: 100,
    balance: 325,
    length: 27,
    stringPattern: '16x18',
    category: 'Light',
    playerLevel: ['Beginner', 'Intermediate'],
    description: 'Version allégée de la MUSE 100 (280 g non cordée).'
  },
  {
    id: 'yonex-muse-100sl',
    brand: 'Yonex',
    model: 'MUSE',
    variant: '100SL',
    stiffness: 56,
    weight: 265,
    headSize: 100,
    balance: 330,
    length: 27,
    stringPattern: '16x18',
    swingWeight: 297,
    category: 'Light',
    playerLevel: ['Beginner', 'Intermediate'],
    description: 'La plus légère des MUSE (265 g non cordée), tamis 100.'
  },
  {
    id: 'yonex-muse-107',
    brand: 'Yonex',
    model: 'MUSE',
    variant: '107',
    stiffness: 56,
    weight: 280,
    headSize: 107,
    balance: 335,
    length: 27,
    stringPattern: '16x18',
    swingWeight: 312,
    category: 'Power',
    playerLevel: ['Beginner', 'Intermediate'],
    description: 'MUSE au grand tamis 107, 280 g non cordée, profil de 25 / 25 / 18 mm.'
  },

  // ===== AJOUTS GAMMES PRINCIPALES (mise à jour Tennis Warehouse) =====

  // WILSON - Pro Staff v14
  {
    id: 'wilson-pro-staff-97-v14',
    brand: 'Wilson',
    model: 'Pro Staff',
    variant: '97 v14',
    stiffness: 66,
    weight: 315,
    headSize: 97,
    stringPattern: '16x19',
    category: 'Control',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Le légendaire Pro Staff de Roger Federer. Précision, plow-through et toucher exceptionnels.',
    proUsage: 'Héritage Roger Federer',
    price: { europe: 270, usa: 259 }
  },
  {
    id: 'wilson-pro-staff-x-v14',
    brand: 'Wilson',
    model: 'Pro Staff',
    variant: 'X v14',
    stiffness: 66,
    weight: 315,
    headSize: 100,
    stringPattern: '16x19',
    category: 'Modern Player',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Pro Staff au tamis 100 plus tolérant, redoutable en retour grâce à sa stabilité.',
    price: { europe: 270, usa: 259 }
  },
  {
    id: 'wilson-pro-staff-97l-v14',
    brand: 'Wilson',
    model: 'Pro Staff',
    variant: '97L v14',
    stiffness: 67,
    weight: 290,
    headSize: 97,
    stringPattern: '16x19',
    category: 'Tweener',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'Version allégée du Pro Staff 97, plus maniable tout en gardant le toucher.',
    price: { europe: 250, usa: 239 }
  },

  // WILSON - Blade v9
  {
    id: 'wilson-blade-98-16x19-v9',
    brand: 'Wilson',
    model: 'Blade',
    variant: '98 16x19 v9',
    stiffness: 64,
    weight: 305,
    headSize: 98,
    stringPattern: '16x19',
    category: 'Modern Player',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Blade 2024 plus stable, beam boîte 21mm. Contrôle, spin et feel signature.',
    proUsage: 'Stefanos Tsitsipas (custom)',
    price: { europe: 270, usa: 259 }
  },
  {
    id: 'wilson-blade-98-18x20-v9',
    brand: 'Wilson',
    model: 'Blade',
    variant: '98 18x20 v9',
    stiffness: 62,
    weight: 305,
    headSize: 98,
    stringPattern: '18x20',
    category: 'Control',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Le Blade le plus précis, plan de cordage dense 18x20 pour un contrôle chirurgical.',
    price: { europe: 270, usa: 259 }
  },
  {
    id: 'wilson-blade-100-v9',
    brand: 'Wilson',
    model: 'Blade',
    variant: '100 v9',
    stiffness: 67,
    weight: 300,
    headSize: 100,
    stringPattern: '16x19',
    category: 'Tweener',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'Blade 100 plus accessible, équilibre contrôle/puissance pour le all-court.',
    price: { europe: 260, usa: 249 }
  },

  // WILSON - Blade v10 (sortie le 15/04/2026 ; ajoutée le 03/12/2026 à la demande de Pierre). Chaque valeur a sa source
  // (URL, niveau, extrait) dans src/data/racquet-additions-provenance.ts, vérifiée par le contrôle 25 de `audit:ratings`.
  // Poids et équilibre NON cordés (convention de la base), swingweight cordé. Aucun prix : aucun prix européen relevé.
  {
    id: 'wilson-blade-98-16x19-v10',
    brand: 'Wilson',
    model: 'Blade',
    variant: '98 16x19 v10',
    stiffness: 61,
    weight: 305,
    headSize: 98,
    balance: 320,
    length: 27,
    stringPattern: '16x19',
    swingWeight: 322,
    category: 'Modern Player',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Blade 98 de 2026 : nouveau cadre à profil effilé (21,5 / 21,5 / 20,5 mm), un peu plus de puissance pour le même contrôle.'
  },
  {
    id: 'wilson-blade-98-18x20-v10',
    brand: 'Wilson',
    model: 'Blade',
    variant: '98 18x20 v10',
    stiffness: 61,
    weight: 305,
    headSize: 98,
    balance: 320,
    length: 27,
    stringPattern: '18x20',
    swingWeight: 325,
    category: 'Control',
    playerLevel: ['Advanced', 'Pro'],
    description: 'La Blade la plus orientée contrôle, plan 18x20, avec le profil effilé de 2026 (21,5 / 21,5 / 20,5 mm).'
  },
  {
    id: 'wilson-blade-100-v10',
    brand: 'Wilson',
    model: 'Blade',
    variant: '100 v10',
    stiffness: 61,
    weight: 300,
    headSize: 100,
    balance: 320,
    length: 27,
    stringPattern: '16x19',
    swingWeight: 319,
    category: 'Tweener',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'Blade 100 de 2026, technologie StableFeel+ ajoutée pour la stabilité sur les frappes décentrées.'
  },
  {
    id: 'wilson-blade-100l-v10',
    brand: 'Wilson',
    model: 'Blade',
    variant: '100L v10',
    stiffness: 67,
    weight: 284,
    headSize: 100,
    balance: 330,
    length: 27,
    stringPattern: '16x19',
    swingWeight: 313,
    category: 'Tweener',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'Version légère de la Blade 100 (284 g non cordée), nouveau coloris 2026.'
  },
  {
    id: 'wilson-blade-100ul-v10',
    brand: 'Wilson',
    model: 'Blade',
    variant: '100UL v10',
    stiffness: 65,
    weight: 265,
    headSize: 100,
    balance: 335,
    length: 27,
    stringPattern: '16x19',
    swingWeight: 306,
    category: 'Light',
    playerLevel: ['Beginner', 'Intermediate'],
    description: 'La Blade la plus légère (265 g non cordée), porte d\'entrée de la gamme, nouveau coloris 2026.'
  },
  {
    id: 'wilson-blade-104-v10',
    brand: 'Wilson',
    model: 'Blade',
    variant: '104 v10',
    stiffness: 64,
    weight: 290,
    headSize: 104,
    balance: 320,
    length: 27.5,
    stringPattern: '16x19',
    swingWeight: 315,
    category: 'Tweener',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'La Blade la plus tolérante et la plus puissante : tamis 104, cadre de 27,5 pouces, nouveau coloris 2026.'
  },
  {
    // RA et swingweight non publiés sur la seule page trouvée : RA absent (null), indice calculé avec le RA par défaut.
    id: 'wilson-blade-98s-v10',
    brand: 'Wilson',
    model: 'Blade',
    variant: '98S v10',
    stiffness: null,
    weight: 295,
    headSize: 98,
    balance: 325,
    stringPattern: '18x16',
    category: 'Modern Player',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Blade 98 au plan de cordage ouvert 18x16, avec le profil effilé de 2026.'
  },
  {
    // Vendue cordée. RA et swingweight non publiés : RA absent (null), indice calculé avec le RA par défaut.
    id: 'wilson-blade-101-team-v10',
    brand: 'Wilson',
    model: 'Blade',
    variant: '101 Team v10',
    stiffness: null,
    weight: 275,
    headSize: 101,
    balance: 330,
    stringPattern: '16x20',
    category: 'Light',
    playerLevel: ['Beginner', 'Intermediate'],
    description: 'Blade légère au tamis 101, vendue cordée.'
  },
  {
    id: 'wilson-blade-pro-98-16x19-v10',
    brand: 'Wilson',
    model: 'Blade Pro',
    variant: '98 16x19 v10',
    stiffness: 61,
    weight: 305,
    headSize: 98,
    balance: 325,
    length: 27,
    stringPattern: '16x19',
    swingWeight: 337,
    category: 'Control',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Blade de la ligne Wilson Pro Labs, cadre constant de 21,5 mm, swingweight élevé, nouveau coloris 2026.'
  },
  {
    id: 'wilson-blade-pro-98-18x20-v10',
    brand: 'Wilson',
    model: 'Blade Pro',
    variant: '98 18x20 v10',
    stiffness: 60,
    weight: 305,
    headSize: 98,
    balance: 325,
    length: 27,
    stringPattern: '18x20',
    swingWeight: 341,
    category: 'Control',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Blade de la ligne Wilson Pro Labs en 18x20, le swingweight le plus élevé de la gamme, nouveau coloris 2026.'
  },
  {
    id: 'wilson-blade-pro-100-v10',
    brand: 'Wilson',
    model: 'Blade Pro',
    variant: '100 v10',
    stiffness: 68,
    weight: 295,
    headSize: 100,
    balance: 320,
    length: 27.25,
    stringPattern: '16x20',
    swingWeight: 318,
    category: 'Tweener',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'Nouveau modèle de la gamme en 2026 : tamis 100 en 16x20, cadre de 27,25 pouces, la plus rigide des Blade v10.'
  },

  // WILSON - Shift
  {
    id: 'wilson-shift-99-pro-v1',
    brand: 'Wilson',
    model: 'Shift',
    variant: '99 Pro',
    stiffness: 62,
    weight: 315,
    headSize: 99,
    stringPattern: '18x20',
    category: 'Control',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Cadre flexible et stable de la gamme W.Labs Shift, pour un contrôle redirigé fluide.',
    price: { europe: 260, usa: 249 }
  },
  {
    id: 'wilson-shift-99-v1',
    brand: 'Wilson',
    model: 'Shift',
    variant: '99',
    stiffness: 65,
    weight: 300,
    headSize: 99,
    stringPattern: '16x20',
    category: 'Modern Player',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'Shift 99 polyvalent avec technologie de flexion dynamique pour stabilité et confort.',
    price: { europe: 250, usa: 239 }
  },

  // BABOLAT - Pure Strike (4e génération 2024)
  {
    id: 'babolat-pure-strike-98-16x19',
    brand: 'Babolat',
    model: 'Pure Strike',
    variant: '98 16x19',
    stiffness: 64,
    weight: 305,
    headSize: 98,
    stringPattern: '16x19',
    category: 'Control',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Pure Strike 98 2024, mélange contrôle et puissance brute. Indéboulonnable en fond de court.',
    proUsage: 'Dominic Thiem (héritage)',
    price: { europe: 270, usa: 259 }
  },
  {
    id: 'babolat-pure-strike-98-18x20',
    brand: 'Babolat',
    model: 'Pure Strike',
    variant: '98 18x20',
    stiffness: 63,
    weight: 305,
    headSize: 98,
    stringPattern: '18x20',
    category: 'Control',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Version 18x20 du Pure Strike 98, précision maximale et toucher amélioré.',
    price: { europe: 270, usa: 259 }
  },
  {
    id: 'babolat-pure-strike-100',
    brand: 'Babolat',
    model: 'Pure Strike',
    variant: '100',
    stiffness: 66,
    weight: 300,
    headSize: 100,
    stringPattern: '16x19',
    category: 'Modern Player',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'Pure Strike 100 2024, plus de tolérance et de puissance avec le feel Pure Strike.',
    price: { europe: 260, usa: 249 }
  },
  {
    id: 'babolat-pure-strike-100-16x20',
    brand: 'Babolat',
    model: 'Pure Strike',
    variant: '100 16x20',
    // 26/10/2026 (fait V138 de docs/redaction/veille-2026-10-23-ecarts-de-fiche.md) : RA 64 -> 61, BAISSE sur mesure L1 (TWU, page d'essai de la Pure Strike 100 16x20 2024), génération exacte : la seule Pure Strike 100 en 16x20 est la 2024 (Gen4) ; GO explicite de Pierre du 26/10/2026. Le « 65 ± 3 » de Babolat est un RA non cordé (autre nature), jamais saisi.
    stiffness: 61,
    weight: 305,
    headSize: 100,
    stringPattern: '16x20',
    category: 'Control',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Pure Strike 100 16x20 : corde croisée supplémentaire et flex réduit pour plus de feel.',
    price: { europe: 260, usa: 249 }
  },
  {
    id: 'babolat-pure-strike-team',
    brand: 'Babolat',
    model: 'Pure Strike',
    variant: 'Team',
    stiffness: 67,
    weight: 285,
    headSize: 100,
    stringPattern: '16x19',
    category: 'Tweener',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'Version allégée du Pure Strike, plus maniable pour joueurs en progression.',
    price: { europe: 230, usa: 219 }
  },

  // BABOLAT - Pure Aero Rafa
  {
    id: 'babolat-pure-aero-rafa',
    brand: 'Babolat',
    model: 'Pure Aero',
    variant: 'Rafa Origin',
    stiffness: 67,
    weight: 315,
    headSize: 100,
    stringPattern: '16x19',
    category: 'Modern Player',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Édition Rafael Nadal, plus lourde et plus stable que la Pure Aero standard.',
    proUsage: 'Rafael Nadal',
    price: { europe: 290, usa: 279 }
  },

  // HEAD - Boom (2024, Auxetic 2.0)
  {
    // Génération 2026 (09/10/2026) : specs identiques à la 2024 (98/310 g/16x19/RA 64), fiche datée 2026 ; id conservé (URL publique, configurations sauvegardées). Source : https://www.tenniswarehouse-europe.com/Head_Boom_Pro_2026_Racket/descpageRCHEAD-HBOOP6-EN.html
    id: 'head-boom-pro-2024',
    brand: 'Head',
    model: 'Boom',
    variant: 'Pro (2026)',
    stiffness: 64,
    weight: 310,
    headSize: 98,
    stringPattern: '16x19',
    category: 'Modern Player',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Boom Pro 2026 : fibres de bore Hy-Bor dans le manche, Auxetic 2 conservé ; puissance, spin et confort pour le joueur agressif.',
    price: { europe: 250, usa: 239 }
  },
  {
    id: 'head-boom-mp-2024',
    brand: 'Head',
    model: 'Boom',
    variant: 'MP',
    stiffness: 62,
    weight: 295,
    headSize: 100,
    stringPattern: '16x19',
    category: 'Tweener',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'Boom MP 2024, vitesse explosive et maniabilité avec swingweight sous 320.',
    price: { europe: 240, usa: 229 }
  },
  {
    id: 'head-boom-team-2024',
    brand: 'Head',
    model: 'Boom',
    variant: 'Team',
    stiffness: 64,
    weight: 275,
    headSize: 102,
    stringPattern: '16x19',
    category: 'Light',
    playerLevel: ['Beginner', 'Intermediate'],
    description: 'Boom Team allégé, idéal pour joueurs cherchant puissance facile et confort.',
    price: { europe: 220, usa: 209 }
  },

  // YONEX - EZONE Tour & Osaka
  {
    id: 'yonex-ezone-tour',
    brand: 'Yonex',
    model: 'EZONE',
    variant: '98 Tour',
    stiffness: 64,
    weight: 315,
    headSize: 98,
    stringPattern: '16x19',
    category: 'Control',
    playerLevel: ['Advanced', 'Pro'],
    description: 'EZONE Tour plus lourd et flexible, contrôle et confort pour le joueur exigeant.',
    price: { europe: 280, usa: 269 }
  },
  {
    id: 'yonex-ezone-100-osaka',
    brand: 'Yonex',
    model: 'EZONE',
    variant: '100 Osaka',
    stiffness: 67,
    weight: 300,
    headSize: 100,
    stringPattern: '16x19',
    category: 'Modern Player',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'Édition Naomi Osaka de l\'EZONE 100, puissance et confort en coloris signature.',
    proUsage: 'Naomi Osaka',
    price: { europe: 280, usa: 269 }
  },

  // DUNLOP - CX / FX / SX
  {
    id: 'dunlop-cx-200',
    brand: 'Dunlop',
    model: 'CX',
    variant: '200',
    // 26/10/2026 (fait V121 de docs/redaction/veille-2026-10-23-ecarts-de-fiche.md) : RA 66 -> 64, BAISSE sur mesure L1 (TWU, page d'essai « Dunlop CX 200 2024 »), génération exacte de la fiche (CX 200 2024, code CX200-24) ; GO explicite de Pierre du 26/10/2026. Dunlop déclare 65 (protocole non publié, L0, V120).
    stiffness: 64,
    weight: 305,
    headSize: 98,
    stringPattern: '16x19',
    category: 'Control',
    playerLevel: ['Advanced', 'Pro'],
    description: 'CX 200 2024, cadre contrôle de Dunlop avec toucher précis et plan de cordage maîtrisé.',
    price: { europe: 230, usa: 219 }
  },
  {
    id: 'dunlop-cx-200-tour-18x20',
    brand: 'Dunlop',
    model: 'CX',
    variant: '200 Tour 18x20',
    stiffness: 63,
    weight: 320,
    headSize: 95,
    stringPattern: '18x20',
    category: 'Control',
    playerLevel: ['Advanced', 'Pro'],
    description: 'CX 200 Tour, cadre 95 dense 18x20 pour les puristes du contrôle.',
    price: { europe: 240, usa: 229 }
  },

  // DUNLOP - CX 2027 (en vente chez TW US et TWE au 04/12/2026, sortie mondiale annoncée début janvier 2027 ; ajoutée le
  // 04/12/2026, absents du bilan 2026). Les fiches CX 200 de 2024 ci-dessus restent. Chaque valeur a sa source dans
  // src/data/racquet-additions-provenance.ts (contrôle 25). Poids et équilibre NON cordés (TWE), swingweight cordé. RA : fiches
  // produit TW US et TWE (même groupe), aucune mesure TWU publiée. CX 200 OS 2027 non créée : poids non cordé non publié (TW US seul).
  {
    id: 'dunlop-cx-200-16x19-2027',
    brand: 'Dunlop',
    model: 'CX',
    variant: '200 16x19 (2027)',
    stiffness: 66,
    weight: 305,
    headSize: 98,
    balance: 315,
    length: 27,
    stringPattern: '16x19',
    swingWeight: 316,
    category: 'Control',
    playerLevel: ['Advanced', 'Pro'],
    description: 'CX 200 de 2027 : cadre rigidifié sous l\'axe 2 h - 10 h, Sonic Core Infinergy repositionné ; tamis 98, plan 16x19.'
  },
  {
    id: 'dunlop-cx-200-18x20-2027',
    brand: 'Dunlop',
    model: 'CX',
    variant: '200 18x20 (2027)',
    stiffness: 66,
    weight: 305,
    headSize: 98,
    balance: 315,
    length: 27,
    stringPattern: '18x20',
    swingWeight: 320,
    category: 'Control',
    playerLevel: ['Advanced', 'Pro'],
    description: 'CX 200 18x20 de 2027, dérivée de l\'édition limitée 18x20 de 2025 : tamis 98, plan 18x20.'
  },
  {
    id: 'dunlop-cx-200-ls-2027',
    brand: 'Dunlop',
    model: 'CX',
    variant: '200 LS (2027)',
    stiffness: 67,
    weight: 290,
    headSize: 98,
    balance: 325,
    length: 27,
    stringPattern: '16x19',
    swingWeight: 305,
    category: 'Control',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'La plus légère des CX 2027 (290 g non cordée), tamis 98, plan 16x19.'
  },
  {
    id: 'dunlop-cx-200-tour-2027',
    brand: 'Dunlop',
    model: 'CX',
    variant: '200 Tour (2027)',
    stiffness: 66,
    weight: 310,
    headSize: 95,
    balance: 310,
    length: 27,
    stringPattern: '16x19',
    swingWeight: 324,
    category: 'Control',
    playerLevel: ['Advanced', 'Pro'],
    description: 'CX 200 Tour de 2027 : tamis 95, plan 16x19, poutre de 20,5 mm.'
  },
  {
    id: 'dunlop-cx-400-2027',
    brand: 'Dunlop',
    model: 'CX',
    variant: '400 (2027)',
    stiffness: 69,
    weight: 285,
    headSize: 100,
    balance: 330,
    length: 27,
    stringPattern: '16x19',
    swingWeight: 314,
    category: 'Tweener',
    playerLevel: ['Intermediate'],
    description: 'CX 400 de 2027 : tamis 100, poutre de 24 mm, 285 g non cordée.'
  },
  {
    id: 'dunlop-cx-400-tour-2027',
    brand: 'Dunlop',
    model: 'CX',
    variant: '400 Tour (2027)',
    stiffness: 67,
    weight: 300,
    headSize: 100,
    balance: 320,
    length: 27,
    stringPattern: '16x19',
    swingWeight: 315,
    category: 'Modern Player',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'CX 400 Tour de 2027 : tamis 100, poutre de 23 mm, 300 g non cordée.'
  },
  {
    id: 'dunlop-fx-500',
    brand: 'Dunlop',
    model: 'FX',
    variant: '500',
    stiffness: 69,
    weight: 300,
    headSize: 100,
    stringPattern: '16x19',
    category: 'Power',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'FX 500, le cadre puissance phare de Dunlop, beam épais et plan ouvert.',
    price: { europe: 230, usa: 219 }
  },
  {
    id: 'dunlop-fx-500-tour',
    brand: 'Dunlop',
    model: 'FX',
    variant: '500 Tour',
    // 23/10/2026 (faits V123 à V125 de docs/redaction/veille-2026-10-23-ecarts-de-fiche.md) : toutes les FX 500 Tour mesurées sont en 98 in² (2020, 2023, 2025) : tamis 100 -> 98 ; RA 67 tenu (69 en 2020, 65 en 2023 et 2025 : baisse soumise à la revue tsa-measure).
    stiffness: 67,
    weight: 305,
    headSize: 98,
    stringPattern: '16x19',
    category: 'Modern Player',
    playerLevel: ['Advanced', 'Pro'],
    description: 'FX 500 Tour, version plus lourde et stable pour le joueur de puissance confirmé.',
    price: { europe: 240, usa: 229 }
  },
  {
    id: 'dunlop-sx-300',
    brand: 'Dunlop',
    model: 'SX',
    variant: '300',
    stiffness: 69,
    weight: 300,
    headSize: 100,
    stringPattern: '16x19',
    category: 'Modern Player',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'SX 300, le cadre spin de Dunlop avec technologie Sonic Core pour le confort.',
    price: { europe: 220, usa: 209 }
  },
  {
    id: 'dunlop-sx-300-tour',
    brand: 'Dunlop',
    model: 'SX',
    variant: '300 Tour',
    stiffness: 65,
    weight: 305,
    headSize: 100,
    stringPattern: '16x19',
    category: 'Modern Player',
    playerLevel: ['Advanced', 'Pro'],
    description: 'SX 300 Tour, version Tour plus lourde pour un spin lourd et contrôlé.',
    price: { europe: 230, usa: 219 }
  },

  // VÖLKL - V8
  {
    id: 'volkl-v8-pro',
    brand: 'Völkl',
    model: 'V8',
    variant: 'Pro',
    // 23/10/2026 (faits V129 et V130 de docs/redaction/veille-2026-10-23-ecarts-de-fiche.md) : toutes les V8 Pro lues sont en 18x20 (V-Feel 2020, v3) : plan 16x19 -> 18x20 ; RA 64 -> 67 (V-Feel 2020 mesurée 67 à la RDC, v3 67 chez TW US ; hausse ; règle des mesures L1 du 26/10/2026 : génération voisine, L2 concordante).
    stiffness: 67,
    weight: 305,
    headSize: 100,
    stringPattern: '18x20',
    category: 'Modern Player',
    playerLevel: ['Advanced'],
    description: 'Völkl V8 Pro, all-court équilibré avec toucher et stabilité.',
    price: { europe: 210, usa: 199 }
  },

  // ============================================================
  // RAQUETTES JUNIOR — système de tailles par longueur/âge
  // Rouge: 19"/21" · Orange: 23" · Verte: 25" · Jaune: 26"
  // ============================================================

  // --- BABOLAT Pure Drive Junior ---
  {
    id: 'babolat-pure-drive-junior-19',
    brand: 'Babolat',
    model: 'Pure Drive',
    variant: 'Junior 19"',
    stiffness: null,
    weight: 180,
    headSize: 82,
    length: 19,
    balance: 280,
    stringPattern: '16x18',
    category: 'Junior',
    playerLevel: ['Beginner'],
    description: 'Pure Drive Junior 19" — balle rouge, 3-5 ans (≈ 95-105 cm). Cadre alu ultra-léger pour les premiers échanges.',
    price: { europe: 35, usa: 35 }
  },
  {
    id: 'babolat-pure-drive-junior-21',
    brand: 'Babolat',
    model: 'Pure Drive',
    variant: 'Junior 21"',
    stiffness: null,
    weight: 190,
    headSize: 85,
    length: 21,
    balance: 290,
    stringPattern: '16x18',
    category: 'Junior',
    playerLevel: ['Beginner'],
    description: 'Pure Drive Junior 21" — balle rouge, 5-6 ans (≈ 105-115 cm). Maniable et tolérant.',
    price: { europe: 40, usa: 40 }
  },
  {
    id: 'babolat-pure-drive-junior-23',
    brand: 'Babolat',
    model: 'Pure Drive',
    variant: 'Junior 23"',
    stiffness: null,
    weight: 210,
    headSize: 90,
    length: 23,
    balance: 300,
    stringPattern: '16x18',
    category: 'Junior',
    playerLevel: ['Beginner', 'Intermediate'],
    description: 'Pure Drive Junior 23" — balle orange, 6-8 ans (≈ 115-130 cm). Transition vers le jeu structuré.',
    price: { europe: 50, usa: 50 }
  },
  {
    id: 'babolat-pure-drive-junior-25',
    brand: 'Babolat',
    model: 'Pure Drive',
    variant: 'Junior 25"',
    stiffness: null,
    weight: 235,
    headSize: 98,
    length: 25,
    balance: 315,
    swingWeight: 215,
    stringPattern: '16x17',
    category: 'Junior',
    playerLevel: ['Beginner', 'Intermediate'],
    description: 'Pure Drive Junior 25" — balle verte, 8-10 ans (≈ 130-145 cm). Construction graphite, technologie adulte miniaturisée.',
    price: { europe: 70, usa: 65 }
  },
  {
    id: 'babolat-pure-drive-junior-26',
    brand: 'Babolat',
    model: 'Pure Drive',
    variant: 'Junior 26" (Gen11)',
    stiffness: null,
    weight: 250,
    headSize: 100,
    length: 26,
    balance: 320,
    swingWeight: 240,
    stringPattern: '16x19',
    category: 'Junior',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'Pure Drive Junior 26" — balle jaune, 10-12 ans (≈ 145-160 cm). Le pont vers la raquette adulte pour jeunes compétiteurs.',
    price: { europe: 90, usa: 89 }
  },

  // --- BABOLAT Pure Aero Junior ---
  {
    id: 'babolat-pure-aero-junior-25',
    brand: 'Babolat',
    model: 'Pure Aero',
    variant: 'Junior 25"',
    stiffness: null,
    // 23/10/2026 (faits V136 de docs/redaction/veille-2026-10-23-ecarts-de-fiche.md) : Pure Aero Junior 25 Gen9 (Babolat : 98 in², « 235 g +/- 7 g ») ; poids 240 -> 235.
    weight: 235,
    headSize: 98,
    length: 25,
    balance: 315,
    stringPattern: '16x17',
    category: 'Junior',
    playerLevel: ['Beginner', 'Intermediate'],
    description: 'Pure Aero Junior 25" — balle verte, 8-10 ans. Orientée spin pour le jeune joueur agressif.',
    price: { europe: 75, usa: 70 }
  },
  {
    id: 'babolat-pure-aero-junior-26',
    brand: 'Babolat',
    model: 'Pure Aero',
    variant: 'Junior 26"',
    stiffness: null,
    weight: 250,
    headSize: 100,
    length: 26,
    balance: 320,
    swingWeight: 240,
    stringPattern: '16x19',
    category: 'Junior',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'Pure Aero Junior 26" — balle jaune, 10-12 ans. Le spin du modèle d\'Alcaraz pour les juniors confirmés.',
    price: { europe: 95, usa: 89 }
  },

  // --- WILSON US Open Junior (gamme initiation alu) ---
  {
    id: 'wilson-us-open-junior-19',
    brand: 'Wilson',
    model: 'US Open',
    variant: 'Junior 19"',
    stiffness: null,
    weight: 170,
    headSize: 82,
    length: 19,
    balance: 275,
    stringPattern: '16x17',
    category: 'Junior',
    playerLevel: ['Beginner'],
    description: 'US Open Junior 19" — balle rouge, 3-5 ans. Cadre aluminium pré-cordé, idéal pour découvrir le tennis.',
    price: { europe: 25, usa: 25 }
  },
  {
    // Alignée le 10/10/2026 sur la page officielle (veille V73-V77) : tamis 85 -> 95, plan 16x17 -> 16x18, 185 -> 171 g, équilibre 285 -> 258 mm. Convention (Q-4, 10/10/2026) : poids et équilibre NON CORDÉS officiels, comme les adultes. Provenance : src/data/racquet-alignment-provenance.ts
    id: 'wilson-us-open-junior-21',
    brand: 'Wilson',
    model: 'US Open',
    variant: 'Junior 21"',
    stiffness: null,
    weight: 171,
    headSize: 95,
    length: 21,
    balance: 258,
    stringPattern: '16x18',
    category: 'Junior',
    playerLevel: ['Beginner'],
    description: 'US Open Junior 21" — balle rouge, 5-6 ans. Léger et coloré, parfait pour l\'école de tennis.',
    price: { europe: 28, usa: 27 }
  },
  {
    // Alignée le 10/10/2026 sur la page officielle (veille V78-V80) : tamis 90 -> 95, plan 16x18 -> 16x19, 205 -> 185 g, équilibre 295 -> 280 mm. Convention (Q-4, 10/10/2026) : poids et équilibre NON CORDÉS officiels, comme les adultes. Provenance : src/data/racquet-alignment-provenance.ts
    id: 'wilson-us-open-junior-23',
    brand: 'Wilson',
    model: 'US Open',
    variant: 'Junior 23"',
    stiffness: null,
    weight: 185,
    headSize: 95,
    length: 23,
    balance: 280,
    stringPattern: '16x19',
    category: 'Junior',
    playerLevel: ['Beginner'],
    description: 'US Open Junior 23" — balle orange, 6-8 ans. Maniabilité maximale pour progresser.',
    price: { europe: 32, usa: 30 }
  },
  {
    // Alignée le 10/10/2026 sur la page officielle (veille V81-V83) : tamis 98 -> 106, plan 16x18 -> 16x19, 225 -> 205 g, équilibre 310 -> 300 mm. Convention (Q-4, 10/10/2026) : poids et équilibre NON CORDÉS officiels, comme les adultes. Provenance : src/data/racquet-alignment-provenance.ts
    id: 'wilson-us-open-junior-25',
    brand: 'Wilson',
    model: 'US Open',
    variant: 'Junior 25"',
    stiffness: null,
    weight: 205,
    headSize: 106,
    length: 25,
    balance: 300,
    stringPattern: '16x19',
    category: 'Junior',
    playerLevel: ['Beginner'],
    description: 'US Open Junior 25" — balle verte, 8-10 ans. Tamis surdimensionné tolérant en alliage titane.',
    price: { europe: 35, usa: 32 }
  },

  // --- WILSON Roger Federer Junior ---
  {
    id: 'wilson-federer-junior-21',
    brand: 'Wilson',
    model: 'Roger Federer',
    variant: 'Junior 21"',
    stiffness: null,
    weight: 185,
    headSize: 85,
    length: 21,
    balance: 285,
    stringPattern: '16x17',
    category: 'Junior',
    playerLevel: ['Beginner'],
    description: 'Roger Federer Junior 21" — balle rouge, 5-6 ans. Look iconique pour inspirer les plus jeunes.',
    price: { europe: 30, usa: 28 }
  },
  {
    id: 'wilson-federer-junior-23',
    brand: 'Wilson',
    model: 'Roger Federer',
    variant: 'Junior 23"',
    stiffness: null,
    weight: 205,
    headSize: 90,
    length: 23,
    balance: 295,
    stringPattern: '16x18',
    category: 'Junior',
    playerLevel: ['Beginner'],
    description: 'Roger Federer Junior 23" — balle orange, 6-8 ans. Cadre léger et équilibré.',
    price: { europe: 33, usa: 30 }
  },
  {
    id: 'wilson-federer-junior-25',
    brand: 'Wilson',
    model: 'Roger Federer',
    variant: 'Junior 25"',
    stiffness: null,
    weight: 225,
    headSize: 98,
    length: 25,
    balance: 310,
    stringPattern: '16x18',
    category: 'Junior',
    playerLevel: ['Beginner', 'Intermediate'],
    description: 'Roger Federer Junior 25" — balle verte, 8-10 ans. Pour le jeune joueur qui structure son jeu.',
    price: { europe: 38, usa: 35 }
  },

  // --- HEAD Speed Junior ---
  {
    id: 'head-speed-junior-21',
    brand: 'Head',
    model: 'Speed',
    variant: 'Junior 21"',
    stiffness: null,
    weight: 190,
    headSize: 85,
    length: 21,
    balance: 290,
    stringPattern: '16x17',
    category: 'Junior',
    playerLevel: ['Beginner'],
    description: 'Speed Junior 21" — balle rouge, 5-6 ans. La gamme de Sinner et Zverev déclinée pour les plus petits.',
    price: { europe: 40, usa: 38 }
  },
  {
    id: 'head-speed-junior-23',
    brand: 'Head',
    model: 'Speed',
    variant: 'Junior 23"',
    stiffness: null,
    weight: 210,
    headSize: 90,
    length: 23,
    balance: 300,
    stringPattern: '16x18',
    category: 'Junior',
    playerLevel: ['Beginner', 'Intermediate'],
    description: 'Speed Junior 23" — balle orange, 6-8 ans. Polyvalente et tolérante.',
    price: { europe: 45, usa: 42 }
  },
  {
    id: 'head-speed-junior-25',
    brand: 'Head',
    model: 'Speed',
    variant: 'Junior 25"',
    stiffness: null,
    weight: 235,
    headSize: 98,
    length: 25,
    balance: 315,
    swingWeight: 220,
    stringPattern: '16x18',
    category: 'Junior',
    playerLevel: ['Beginner', 'Intermediate'],
    description: 'Speed Junior 25" — balle verte, 8-10 ans. Graphite + technologie Graphene pour la stabilité.',
    price: { europe: 70, usa: 65 }
  },
  {
    id: 'head-speed-junior-26',
    brand: 'Head',
    model: 'Speed',
    variant: 'Junior 26"',
    stiffness: null,
    weight: 250,
    headSize: 100,
    length: 26,
    balance: 320,
    swingWeight: 240,
    stringPattern: '16x19',
    category: 'Junior',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'Speed Junior 26" — balle jaune, 10-12 ans. La référence des jeunes compétiteurs avant le passage en 27".',
    price: { europe: 90, usa: 85 }
  },

  // --- HEAD Radical Junior ---
  {
    id: 'head-radical-junior-26',
    brand: 'Head',
    model: 'Radical',
    variant: 'Junior 26"',
    stiffness: null,
    weight: 245,
    headSize: 100,
    length: 26,
    balance: 320,
    swingWeight: 235,
    stringPattern: '16x19',
    category: 'Junior',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'Radical Junior 26" — balle jaune, 10-12 ans. Full graphite, contrôle et précision pour joueurs avancés.',
    price: { europe: 90, usa: 85 }
  },

  // --- HEAD Gravity Junior ---
  {
    id: 'head-gravity-junior-25',
    brand: 'Head',
    model: 'Gravity',
    variant: 'Junior 25"',
    stiffness: null,
    weight: 235,
    headSize: 98,
    length: 25,
    balance: 315,
    stringPattern: '16x18',
    category: 'Junior',
    playerLevel: ['Beginner', 'Intermediate'],
    description: 'Gravity Junior 25" — balle verte, 8-10 ans. Technologie Innegra pour le confort, beaucoup de spin.',
    price: { europe: 70, usa: 65 }
  },
  {
    id: 'head-gravity-junior-26',
    brand: 'Head',
    model: 'Gravity',
    variant: 'Junior 26"',
    stiffness: null,
    weight: 250,
    headSize: 100,
    length: 26,
    balance: 320,
    swingWeight: 240,
    stringPattern: '16x19',
    category: 'Junior',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'Gravity Junior 26" — balle jaune, 10-12 ans. Confort Innegra et spin pour le jeune joueur complet.',
    price: { europe: 90, usa: 85 }
  },

  // --- YONEX EZONE Junior ---
  {
    id: 'yonex-ezone-junior-25',
    brand: 'Yonex',
    model: 'EZONE',
    variant: 'Junior 25"',
    stiffness: null,
    // 23/10/2026 (faits V134 de docs/redaction/veille-2026-10-23-ecarts-de-fiche.md) : Yonex 08EZJ25G : 100 sq.in., 230 g, 16 x 18 ; tamis 98 -> 100, poids 240 -> 230.
    weight: 230,
    headSize: 100,
    length: 25,
    balance: 315,
    stringPattern: '16x18',
    category: 'Junior',
    playerLevel: ['Beginner', 'Intermediate'],
    description: 'EZONE Junior 25" — balle verte, 8-10 ans. Cadre isométrique Yonex pour une zone de frappe agrandie.',
    price: { europe: 75, usa: 70 }
  },
  {
    id: 'yonex-ezone-junior-26',
    brand: 'Yonex',
    model: 'EZONE',
    variant: 'Junior 26"',
    stiffness: null,
    // 23/10/2026 (faits V135 de docs/redaction/veille-2026-10-23-ecarts-de-fiche.md) : Yonex 08EZJ26G : 100 sq.in., 240 g, 16 x 18 ; plan 16x19 -> 16x18, poids 255 -> 240.
    weight: 240,
    headSize: 100,
    length: 26,
    balance: 320,
    swingWeight: 240,
    stringPattern: '16x18',
    category: 'Junior',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'EZONE Junior 26" — balle jaune, 10-12 ans. La gamme d\'Alcaraz/Osaka pour les jeunes compétiteurs.',
    price: { europe: 100, usa: 95 }
  },

  // --- TECNIFIBRE Tempo / TF-X1 Junior ---
  {
    id: 'tecnifibre-tempo-junior-25',
    brand: 'Tecnifibre',
    model: 'Tempo',
    variant: 'Junior 25"',
    stiffness: null,
    weight: 240,
    headSize: 98,
    length: 25,
    balance: 315,
    stringPattern: '16x18',
    category: 'Junior',
    playerLevel: ['Beginner', 'Intermediate'],
    description: 'Tempo Junior 25" — balle verte, 8-10 ans. Maniabilité et puissance pour la jeune joueuse/joueur.',
    price: { europe: 70, usa: 65 }
  },
  {
    id: 'tecnifibre-tempo-junior-26',
    brand: 'Tecnifibre',
    model: 'Tempo',
    variant: 'Junior 26"',
    stiffness: null,
    weight: 255,
    headSize: 100,
    length: 26,
    balance: 320,
    swingWeight: 240,
    stringPattern: '16x19',
    category: 'Junior',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'Tempo Junior 26" — balle jaune, 10-12 ans. Dernière étape avant la raquette adulte Tecnifibre.',
    price: { europe: 90, usa: 85 }
  },

  // ============================================================
  // WILSON DEFYER (2026) — nouvelle franchise « spin + puissance »
  // Développée sur le circuit sous les noms de code Python / Redline.
  // Technos : Torq Shaft, Si3D, Airfoil Bumper. Coloris Adrenalyn Red.
  // Poids indiqués NON CORDÉS (cohérent avec le reste de la base).
  // ============================================================
  {
    id: 'wilson-defyer-98-pro-v1',
    brand: 'Wilson',
    model: 'Defyer',
    variant: '98 Pro',
    stiffness: 64,
    weight: 305,
    headSize: 98,
    balance: 315,
    length: 27,
    swingWeight: 319,
    stringPattern: '16x20',
    category: 'Modern Player',
    playerLevel: ['Advanced', 'Pro'],
    description: 'Le cadre de référence de la nouvelle franchise Defyer (2026). Plan 16x20 sans trous partagés : spin explosif mais trajectoire maîtrisée, avec un toucher étonnamment amorti pour une raquette à spin. Le modèle choisi par la grande majorité des pros Defyer.',
    proUsage: 'Karen Khachanov, Holger Rune, Sebastian Korda, Arthur Fery',
    price: { europe: 280, usa: 299 }
  },
  {
    id: 'wilson-defyer-100-v1',
    brand: 'Wilson',
    model: 'Defyer',
    variant: '100',
    stiffness: 66,
    weight: 300,
    headSize: 100,
    balance: 315,
    length: 27,
    stringPattern: '16x19',
    category: 'Modern Player',
    playerLevel: ['Intermediate', 'Advanced', 'Pro'],
    description: 'La Defyer la plus polyvalente : tamis 100 et plan ouvert 16x19 pour un accès facile au lift, avec le pocketing caractéristique du Si3D. Le choix le plus pertinent pour la majorité des joueurs de club et compétiteurs.',
    proUsage: 'Maria Sakkari, Peyton Stearns, Janice Tjen',
    price: { europe: 270, usa: 289 }
  },
  {
    id: 'wilson-defyer-100l-v1',
    brand: 'Wilson',
    model: 'Defyer',
    variant: '100L',
    stiffness: 65,
    weight: 285,
    headSize: 100,
    balance: 330,
    length: 27,
    swingWeight: 312,
    stringPattern: '16x19',
    category: 'Tweener',
    playerLevel: ['Intermediate', 'Advanced'],
    description: 'Version allégée de la plateforme Defyer 100 : même ADN spin dans un cadre plus maniable et plus rapide en bout de course. Pour joueur intermédiaire en progression qui veut jouer agressif.',
    price: { europe: 245, usa: 259 }
  },
  {
    id: 'wilson-defyer-100ul-v1',
    brand: 'Wilson',
    model: 'Defyer',
    variant: '100UL',
    stiffness: 63,
    weight: 265,
    headSize: 100,
    balance: 340,
    length: 27,
    swingWeight: 306,
    stringPattern: '16x19',
    category: 'Light',
    playerLevel: ['Beginner', 'Intermediate'],
    description: 'La plus légère de la gamme Defyer. Vitesse de tête de raquette maximale et accélération sans effort, tout en conservant le potentiel de spin de la franchise. Idéale pour junior en passage à la raquette adulte.',
    price: { europe: 235, usa: 249 }
  }
];

// Fonction helper pour obtenir les raquettes uniques (sans doublons de modèles)
export function getUniqueRacquetModels(): string[] {
  const models = new Set<string>();
  racquetsDatabase.forEach(racquet => {
    models.add(`${racquet.brand} ${racquet.model}`);
  });
  return Array.from(models).sort();
}

// Fonction helper pour filtrer les raquettes
export function filterRacquets(
  racquets: TennisRacquet[],
  filters: {
    brand?: string;
    maxWeight?: number;
    minWeight?: number;
    headSize?: number;
    maxStiffness?: number;
    minStiffness?: number;
    category?: string;
    playerLevel?: string;
  }
): TennisRacquet[] {
  return racquets.filter(racquet => {
    if (filters.brand && racquet.brand !== filters.brand) return false;
    if (filters.maxWeight && racquet.weight > filters.maxWeight) return false;
    if (filters.minWeight && racquet.weight < filters.minWeight) return false;
    if (filters.headSize && racquet.headSize !== filters.headSize) return false;
    if (filters.maxStiffness && racquet.stiffness && racquet.stiffness > filters.maxStiffness) return false;
    if (filters.minStiffness && racquet.stiffness && racquet.stiffness < filters.minStiffness) return false;
    if (filters.category && racquet.category !== filters.category) return false;
    if (filters.playerLevel && racquet.playerLevel && !racquet.playerLevel.includes(filters.playerLevel as any)) return false;
    return true;
  });
}

// Fonction pour obtenir une recommandation de raquette basée sur le profil
export function getRacquetRecommendation(profile: {
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Pro';
  style: 'Baseline' | 'All-Court' | 'Serve-Volley' | 'Defensive';
  priority: 'control' | 'power' | 'comfort' | 'spin';
  strength: 'low' | 'medium' | 'high';
  age?: 'junior' | 'adult' | 'senior';
}): TennisRacquet[] {
  let filtered = [...racquetsDatabase];
  
  // Filtrage selon l'âge
  if (profile.age === 'junior') {
    filtered = filtered.filter(r => r.category === 'Junior' || r.weight <= 280);
  } else if (profile.age === 'senior') {
    filtered = filtered.filter(r => r.weight <= 300 && (!r.stiffness || r.stiffness <= 68));
  }
  
  // Filtrage selon le niveau
  if (profile.level === 'Beginner') {
    filtered = filtered.filter(r => 
      r.weight <= 300 && 
      r.headSize >= 100 &&
      (!r.stiffness || r.stiffness <= 70)
    );
  } else if (profile.level === 'Intermediate') {
    filtered = filtered.filter(r => 
      r.weight >= 270 && r.weight <= 310
    );
  } else if (profile.level === 'Advanced' || profile.level === 'Pro') {
    filtered = filtered.filter(r => 
      r.weight >= 290
    );
  }
  
  // Filtrage selon la force physique
  if (profile.strength === 'low') {
    filtered = filtered.filter(r => r.weight <= 290);
  } else if (profile.strength === 'medium') {
    filtered = filtered.filter(r => r.weight <= 305);
  }
  
  // Filtrage selon la priorité
  switch (profile.priority) {
    case 'control':
      filtered = filtered.filter(r => 
        (r.stringPattern && r.stringPattern.includes('18x20')) ||
        r.headSize <= 98 ||
        r.category === 'Control' || 
        r.category === 'Classic Player'
      );
      break;
    case 'power':
      filtered = filtered.filter(r => 
        r.headSize >= 100 ||
        (r.stiffness && r.stiffness >= 68) ||
        r.category === 'Power'
      );
      break;
    case 'comfort':
      filtered = filtered.filter(r => 
        !r.stiffness || r.stiffness <= 65
      );
      break;
    case 'spin':
      filtered = filtered.filter(r => 
        r.stringPattern === '16x19' || 
        r.stringPattern === '16x18' ||
        r.model.includes('Aero') ||
        r.model.includes('VCore')
      );
      break;
  }
  
  // Tri par pertinence
  filtered.sort((a, b) => {
    // Prioriser les raquettes avec usage pro
    if (a.proUsage && !b.proUsage) return -1;
    if (!a.proUsage && b.proUsage) return 1;
    
    // Puis par poids (plus proche de 300g = mieux)
    const aDiff = Math.abs(a.weight - 300);
    const bDiff = Math.abs(b.weight - 300);
    return aDiff - bDiff;
  });
  
  return filtered.slice(0, 5);
}

/**
 * Compatibilité raquette / cordage / tension.
 *
 * ⚠️ SEUILS RECALIBRÉS LE 8 AOÛT 2026. Le détail compte, parce que l'ancienne
 * version rendait des verdicts faux :
 *
 * L'indice interne vaut `RA/3 + rigidité/10 + (tension-20)`. Balayage
 * exhaustif des 147 060 combinaisons réelles (129 raquettes × 190 cordages ×
 * 6 tensions de 18 à 28 kg) : l'indice varie de **25 à 59**, percentiles
 * p5=35, p20=39, p40=42, p60=45, p80=48, p95=52.
 *
 * Les anciens seuils (25 / 35 / 45 / 55) étaient écrits pour l'échelle de
 * `calculateRCS` (qui varie ~18-32), pas pour celle-ci. Conséquences mesurées :
 *   - « très confortable » (`rcs < 25`) : **0 % des cas — inatteignable** ;
 *   - « bon équilibre » : 2,8 % ;
 *   - « configuration rigide, attention au bras » : **43,9 %** ;
 *   - « très rigide, risque de tennis elbow » : 0,2 %.
 * Autrement dit : près d'un joueur sur deux recevait une alerte tennis elbow,
 * et le verdict le plus favorable ne pouvait jamais s'afficher.
 *
 * Les seuils ci-dessous sont les percentiles observés. Ils répartissent les
 * verdicts de façon informative — un résultat « rigide » redevient un signal
 * au lieu d'être le cas par défaut.
 *
 * NB : cet indice n'est PAS le RCS de `calculateRCS` malgré le nom `rcs`.
 * Les deux échelles ne sont pas comparables (écart de 13 à 24 points sur les
 * mêmes entrées). Le champ est renommé `firmnessIndex` dans le retour, `rcs`
 * étant conservé en alias déprécié pour ne rien casser.
 */
export function calculateCompatibility(
  racquet: TennisRacquet,
  stringStiffness: number,
  tension: number
): {
  score: number;
  recommendation: string;
  /** Indice de fermeté propre à cette fonction (échelle ~25-59). */
  firmnessIndex: number;
  /** @deprecated Alias de `firmnessIndex`. Ne pas comparer à `calculateRCS`. */
  rcs: number;
} {
  let score = 70; // Score de base
  let recommendation = '';

  // RA effectif : RA par défaut (64, convention du site, non mesurée) si la donnée constructeur est absente.
  // Valeur alignée sur DEFAULT_RACQUET_RA de lib/racquet-scoring.ts. On évite
  // ici un import pour ne pas créer de dépendance depuis la couche données.
  const racquetStiffness = racquet.stiffness ?? 64;
  const rcs = Math.round(
    (racquetStiffness / 3) + 
    (stringStiffness / 10) + 
    (tension - 20)
  );
  
  // Seuils calés sur la distribution réelle de `rcs` (indice 25-59, mesuré sur
  // les 147 060 combinaisons atteignables) :
  //   p10=37 p20=39 p25=40 p40=42 p50=44 p60=45 p70=47 p75=47 p80=48 p90=50
  //
  // Historique — deux erreurs successives, la seconde étant la mienne :
  //  1. Les seuils d'origine avaient été écrits pour l'échelle de `calculateRCS`
  //     (~19-34) puis appliqués à celle-ci (~25-59). Résultat : « très
  //     confortable » sortait dans 0,0 % des cas et 43,9 % des configurations
  //     déclenchaient une alerte bras.
  //  2. Mon premier recalibrage (39/42/45/48 = p20/p40/p60/p80) a bien réparti
  //     les 5 verdicts à ~20 % chacun... mais les DEUX verdicts les plus hauts
  //     sont tous deux des alertes bras. Leur somme restait donc à 44,9 % :
  //     j'avais égalisé les paliers sans corriger le défaut qui comptait.
  //     Équilibrer les buckets n'était pas l'objectif — la fréquence d'alerte
  //     l'était.
  //
  // Seuils retenus : les deux derniers paliers sont repoussés vers le haut de la
  // distribution pour que l'alerte bras reste un signal rare et crédible
  // (~25 % cumulés au lieu de 45 %), tout en gardant chaque palier atteignable.
  //   < 41 (p30) confortable · < 45 (p60) équilibré · < 50 (p88) contrôle
  //   < 54        rigide      · >= 54            très rigide
  if (rcs < 41) {
    score += 20;
    // Texte reformulé le 11/10/2026 (charte F7, pas d'absolu de santé) : un constat sur l'indice, pas une promesse.
    // Il contient toujours « confortable », mot que le filtre de pdf-configuration-data.ts retire du PDF.
    recommendation = 'Configuration très confortable, indice de fermeté bas.';
  } else if (rcs < 45) {
    score += 15;
    recommendation = 'Bon équilibre confort/contrôle.';
  } else if (rcs < 50) {
    score += 10;
    recommendation = 'Configuration orientée contrôle, confort moyen.';
  } else if (rcs < 54) {
    score += 5;
    recommendation = 'Configuration rigide, attention si problèmes de bras.';
  } else {
    score -= 5;
    recommendation = 'Configuration très rigide, risque de tennis elbow.';
  }
  
  // Ajustement selon le poids de la raquette
  if (racquet.weight >= 290 && racquet.weight <= 310) {
    score += 5;
    recommendation += ' Poids idéal pour la plupart des joueurs.';
  } else if (racquet.weight < 280) {
    recommendation += ' Raquette légère, bonne maniabilité.';
  } else if (racquet.weight > 320) {
    recommendation += ' Raquette lourde, stabilité maximale.';
  }
  
  // Ajustement selon la tension
  if (tension >= 22 && tension <= 26) {
    score += 5;
    recommendation += ' Tension dans la plage optimale.';
  } else if (tension < 22) {
    recommendation += ' Tension basse = plus de puissance et confort.';
  } else {
    recommendation += ' Tension haute = plus de contrôle et précision.';
  }
  
  return { 
    score: Math.min(100, Math.max(0, score)), 
    recommendation,
    firmnessIndex: rcs,
    rcs 
  };
}