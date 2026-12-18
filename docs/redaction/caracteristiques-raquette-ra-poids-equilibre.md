# Lire la fiche d'une raquette : poids, tamis, RA, équilibre, swingweight

| Champ | Valeur |
|---|---|
| Slug FR / EN | `caracteristiques-raquette-ra-poids-equilibre` / `tennis-racquet-specs-ra-weight-balance` |
| Circuit | court, sur la base seule (aucune source externe) |
| Branche | `agent/redaction/caracteristiques-raquette-ra-poids-equilibre` |
| Ouvert le | 2026-12-18, session Claude Code de Pierre |
| Demande d'origine | Ligne `2026-W50-3` (score 2,9, proposée le 2026-12-13 18:50) de « TSA · Idées d'articles ». Pierre, 18/12/2026, à l'oral, retranscrit par sa session d'appel : « Je serais quand même ravi qu'ils décident d'un sujet là, qu'on puisse mettre en ligne un article d'ici ce soir. » |
| Statut | rédaction faite, PR ouverte en brouillon, **en attente du GO de Pierre** (charte §6) |
| Mise à jour planifiée | sans objet (ni année dans le titre ni dans le slug) ; les comptages datés du 18/12/2026 sont à relire quand la base grandit |

## 0. Ce que ce dossier n'est pas

Ce dossier n'a pas suivi le circuit complet. **Une seule session** a tenu les trois rôles (acquisition, pigiste, rédacteur) le
18/12/2026, sans contradicteur ni relecture par un second agent. Elle ne pouvait ouvrir aucun site externe (réseau fermé) : la
règle F10 interdisait donc toute source hors du dépôt. L'article se limite à ce que la base établit.

## 1. Brief

- **Choix du sujet.** Les 16 lignes de l'onglet « Idées » ont été relues contre le **contenu** des articles en ligne (pas
  seulement leurs adresses). Huit ont un dossier et un article. Les huit autres :
  - `W45-2`, `W47-1`, `W48-1`, `W50-1` (perte de tension) : traitées par `combien-de-temps-dure-un-cordage` (§5, §6, FAQ) et
    `guide-tension-cordage-tennis` (§5.4) ;
  - `W49-2`, `W51-1` (quelle raquette choisir) : traitées par `guide-materiel-tennis` (familles, 98 ou 100, essai) et
    `meilleures-raquettes-tennis-2026` (§4, §5) ;
  - `W50-2`, `W51-2` (quel cordage choisir) : traitées par `guide-materiel-tennis` et `cordage-mono-vs-multifilament` ;
  - `W50-3` (ce que mesurent les caractéristiques) : **partiellement** traitée. `guide-materiel-tennis` a un paragraphe sur
    poids, équilibre et swingweight et une section sur le RA. Aucun article ne lit la fiche chiffre par chiffre ni ne dit
    lesquels manquent. C'est la seule ligne retenue.
- **Réserves du comité sur `W50-3`** : acquisition 2/5 avec veto (`ecartes:c3`), source unique (testeurs). L'article ne reprend
  aucun avis de testeur.
- **Ce que la ligne demandait et que l'article ne fait pas** : la méthode de mesure du RA, de l'équilibre et du swingweight,
  et l'écart entre valeur constructeur et mesure, cadre par cadre. Non écrit : aucune source ouvrable (F10).
- **Requête** : « caractéristiques raquette tennis », « rigidité raquette RA », « swingweight ». Volumes : **non documentés**.
- **Cannibalisation** : `guide-materiel-tennis` (section RA). Décision : différencier et lier. L'article renvoie au guide pour
  la répartition détaillée des RA et ne la redessine pas.
- **Maillage** : vers le configurateur (trois fois), quatre fiches raquette, `plan-de-cordage-tennis`, `guide-materiel-tennis`.

## 2. Faits (tous de niveau BASE, relevés le 2026-12-18 sur `public/data/catalog.json`, 162 raquettes)

| # | Énoncé | Valeur | Source |
|---|---|---|---|
| F1 | Poids non cordé | 162/162 ; 170 à 320 g ; médiane 296,5 g ; 59 entre 300 et 309 g ; 25 sous 250 g | script de comptage |
| F2 | Tamis | 82 à 115 in² ; médiane 100 ; 75 à 100 in² ; 44 à 98 in² | idem |
| F3 | Plan de cordage | 16x19 : 98 ; 16x18 : 26 ; 18x20 : 15 ; 16x20 : 14 | idem |
| F4 | RA publié | 131/162 ; 55 à 72 ; médiane 64 ; 31 absents | idem |
| F5 | Équilibre | 71/162 ; 258 à 350 mm ; médiane 320 | idem |
| F6 | Swingweight | 47/162 ; 215 à 341 ; médiane 313 | idem |
| F7 | Conventions de la base | poids et équilibre non cordés, équilibre en mm depuis le talon, swingweight cordé | `src/data/racquet-additions-provenance.ts`, l. 15 |
| F8 | Polyester médian | 216,6 lb/in sur 103 polyesters | `src/data/strings-database.ts` |
| F9 | Indice au polyester médian, 24 kg | RA 55 : 27 ; RA 64 : 31 ; RA 67 : 32 ; RA 72 : 33 | `rcsIndex` de `src/lib/advanced-rcs.ts`, exécuté |
| F10 | Paliers et seuils | Standard 25 à 29, Ferme 30 à 34 ; alerte 32 (bras sensible) et 35 | `getStringRecommendation`, `ARM_ALERT_RCS` |
| F11 | RA par défaut | 64, signalé comme valeur par défaut | `src/app/racquets/[slug]/page.tsx` |
| F12 | Cadre d'un professionnel | souvent un modèle ancien ou personnalisé | charte, F4 (réserve générale) |

Définitions qualitatives (poids, équilibre, swingweight) : reprises de `guide-materiel-tennis`, dossier `guide-materiel-tennis-bras`, A13.

```valeurs-produit
raquette wilson-blade-98-16x19-v10     | poids       | 305
raquette wilson-blade-98-16x19-v10     | tamis       | 98
raquette wilson-blade-98-16x19-v10     | ra          | 61
raquette wilson-blade-98-16x19-v10     | equilibre   | 320
raquette wilson-blade-98-16x19-v10     | swingweight | 322
raquette wilson-blade-pro-98-16x19-v10 | poids       | 305
raquette wilson-blade-pro-98-16x19-v10 | tamis       | 98
raquette wilson-blade-pro-98-16x19-v10 | ra          | 61
raquette wilson-blade-pro-98-16x19-v10 | equilibre   | 325
raquette wilson-blade-pro-98-16x19-v10 | swingweight | 337
raquette head-extreme-mp-2026          | poids       | 300
raquette head-extreme-mp-2026          | tamis       | 100
raquette head-extreme-mp-2026          | ra          | 67
raquette head-extreme-mp-2026          | equilibre   | 320
raquette head-extreme-mp-2026          | swingweight | 318
raquette wilson-ultra-100ul-v5         | poids       | 260
raquette wilson-ultra-100ul-v5         | tamis       | 100
raquette wilson-ultra-100ul-v5         | ra          | 67
raquette wilson-ultra-100ul-v5         | equilibre   | 330
raquette wilson-ultra-100ul-v5         | swingweight | 295
raquette yonex-muse-100                | ra          | 55
```

## 3. Iconographie

| # | Emplacement | Voie | Décision |
|---|---|---|---|
| I1 | couverture FR et EN | 2, script `scripts/blog-covers/build-covers.py` (motif cadre de raquette, sans marque) | retenue ; ligne dans `CREDITS.md` |
| I2 | corps, section poids | 2, graphique SVG écrit dans la page, chiffres de F1 | retenu |

Aucune photo de joueur : l'article n'en nomme aucun.

## 4. Points glissants

| Affirmation | Défense |
|---|---|
| « Un seul chiffre entre dans l'indice : le RA » | F9, formule de `calculateRCS` (RA, rigidité du cordage, tension) |
| « RA 67 donne 32, le seuil d'alerte bras sensible » | F9, F10 ; constat, montage nommé, sans conseil (charte F7) |
| « Deux raquettes du même poids se manient différemment » | les deux Blade, bloc valeurs-produit |
| « Une raquette légère peut avoir plus de poids en tête » | Ultra 100UL contre Extreme MP ; un seul couple, pas une loi |

## 5. Non vérifié, non fait

- Aucune SERP relevée, aucune requête mesurée.
- Pas de relecture par un second agent ni par le contradicteur.
- Rendu contrôlé en local seulement ; production non vérifiée.
