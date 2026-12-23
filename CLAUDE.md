# CLAUDE.md — Tennis String Advisor

> **Version** : 2.3.53
> **Date** : 18 décembre 2026
> **Remplace** : Custom Instructions v1.0 (janvier 2025)
> **Destination** : racine du dépôt (`/CLAUDE.md`)
> **Branche de référence** : `main` (seule branche longue ; la production Netlify en déploie)
> **Repo** : https://github.com/PleneufMC/Tennis-String-Advisor.git

**Changelog v2.3.26 → v2.3.27** — **Écarts de fiche : Kirschbaum Touch Multifibre (nom, jauges, rigidité TWU) et Dunlop CX 200
(RA tenu, deux valeurs sourcées) ; contrôle 14 bis sur deux dossiers** (avis d'Opus 5.5 du 23/10/2026, point 10 ; Pierre : « je donne le
La, vous exécutez » ; `tsa-core`). **Kirschbaum** : le fabricant écrit « Touch Multifibre » et « Durchmesser 1.25, 1.30 und 1.35 mm »
(kirschbaum-shop.de, L0) ; la fiche disait « Multifiber », 1.30 seule : nom et jauges alignés, id conservé. **Le nom faux cachait une
mesure** : l'appariement strict ne trouvait pas les lignes TWU « Kirschbaum Touch Multifibre 16 » (1.30, 161,7 lb/in) et « 17 (1.25) »
(165,7) ; la rigidité 160, sans source, devient 165,7 par la règle C (hausse ; série suspecte, garde (A) satisfaite ; table par jauge
générée par `c2-par-jauge.mts`). Description sans « toucher soyeux et confort marqué » (contrôle 19 : la fiche dépasse la médiane des
multifilaments, qui passe de 162,3 à 162,9). Effet : aucune alerte ajoutée ni retirée sur la grille du contrôle 5 (`c2-effet-alertes.mts
--base=76f4d62`). **CX 200 (2024)** : RA de la fiche 66 ; constructeur 65 (us.dunlopsports.com, protocole non publié, L0) ; mesure TWU 64
(page d'essai « Dunlop CX 200 2024 », Flex Rating Test, L1). Q-1 : un RA ne change que sur mesure L1, et 64 est une BAISSE : **RA 66 tenu**
(`held`, deux faits cités) ; la baisse est mesurée (66 → 64 sur les 1 074 montages de la fiche : −22 alertes standard, −59 bras
sensible, −34 `calculateCompatibility`, −22 palier « Très Ferme », 0 ajoutée ; 66 → 65 : −13 / −26 / −21 / −12) et attend la revue de
`tsa-measure` (règle 2). **Contrôle 14 bis** : relit `ALIGNMENT_DOSSIERS` (veille du 10/10 et `docs/redaction/veille-2026-10-23-ecarts-de-fiche.md`,
faits V117 à V122), échoue sur un numéro en double ou un dossier absent ; champ `model` alignable ; 3 tests négatifs ajoutés (20). Le
témoin « excellent toucher » du contrôle 19 passe de XR3, devenue la médiane, à NXT (173,7).

**Changelog v2.3.27 → v2.3.28** — **Photos produit, lot du 22/10/2026 : 12 images officielles,
légende du produit voisin, politique d'accès lue avant toute requête** (demande de Pierre du 22/10/2026 : « rajouter toutes
les photos de raquettes et cordages manquantes » ; sources bornées par l'orchestrateur ; `tsa-core`). **Couverture** 65 → **74/129
raquettes**, 60 → **63/179 cordages**, **137 fiches EN sur 308** : Wilson 6 (Blade Feel Comp Jr 25, Burn V6 100LS, Clash 100 Pro V3,
US Open Jr 21/23/25), Yonex 2 (EZONE 105, avec la légende « coloris présenté : Espresso Brown » ; VCORE 98 Tour), Tecnifibre 3 (Tempo
285 V2, TGV, Multifeel), Babolat 1 (RPM Team), toutes de fiches alignées le 10/10 ou à caractéristiques identiques. **Quarantaines
datées** : Pure Strike 100 16x20 (contre-vérification du 23/10 : génération de la fiche non établie, RA ± 3 non discriminante, même
règle que TF40 305 et FX 500 2026 ; génération établie le 26/10/2026 : la 2024, seule 100 en 16x20, V143 du dossier du 23/10), T-Fight 315S (seule vue entière au code article du 305S), 6 cordages Wilson de la collection officielle (jauge 1,32, coloris, montages hybrides
différents), Dynamix VP (noir seulement). **Produit voisin** : une photo d'une autre jauge de la fiche porte la légende « jauge présentée :
1,25 mm » (FR) / « gauge shown » (EN) ; un autre coloris n'est admis que sur une fiche sans coloris (« coloris présenté » / « colour shown », toute fiche raquette) ; une raquette
voisine, jamais. **Accès** : `fetch` lit robots.txt (règles appliquées à chaque URL), agents.md et llms.txt avant la première requête ;
User-Agent « automated agent ». **Incident** : agents.md et llms.txt de wilson.com et tecnifibre.com (modèle Shopify) exigent
« Web Bot Auth » pour les requêtes serveur ; lus après la collecte du lot (consigne reçue en cours de lot) : hôtes consignés, plus
aucune requête ; leurs 9 photos du lot **restent en place jusqu'à leur remplacement** par une image équivalente d'une
source dont la politique d'accès le permet (décision de Pierre du 23/10/2026). **Contrôle 12** :
liste blanche page/image par source (Babolat FR et US), témoins et tests négatifs par source, Head et Luxilon refusés, règles du produit
voisin, indépendant des photos présentes ; `purge fabricant:<marque>` testée sur les 4 marques (audit vert, manifeste et images
identiques après reconstruction).

**Changelog v2.3.28 → v2.3.29** — **Photos produit, suite du lot du 22/10/2026 :
nouvelles marques, procédure d'envoi manuel de Pierre** (consignes de l'orchestrateur du 22/10/2026 ; `tsa-core` ; **empilée sur
la PR des 12 images**). **Couverture** 74 → **75/129 raquettes**, 63 → **65/179 cordages**, **140 fiches EN sur 308** : Dunlop CX 200
(site US ; fiche décrite « CX 200 2024 », code article CX200-24 ; RA 65 publiée contre 66 sur la fiche, écart signalé à `tsa-core`), Solinco Confidential (coloris attesté sur le packshot et confirmé par son nom de fichier « …_GRY », « jauge présentée : 1,30 mm »), Kirschbaum Touch
Multifibre (boutique de la marque, Impressum Kirschbaum Sportartikel GmbH) ; ces trois photos posées avec le GO de Pierre du 23/10/2026
(« Aucun fabricant ne me reprochera de faire la publicité gratuite de son matériel »). **Sites consignés** (agents.md ou llms.txt exigent Web Bot
Auth, lus avant toute page) : toroline.com, shop.solincosports.com, diademsports.com, gammasports.com, volkltennis.com ; **sans page
produit** : princetennis.com, isosport.com (Isospeed) ; **politique illisible** (erreur TLS) : signum-pro.de, aucune requête ; **Wikimedia
Commons** : 4 catégories lues, aucune photo à génération identifiable. Quarantaines datées : FX 500 (2026, RA non publiée : arbitrage),
FX 500 Tour et SX 300 Tour (98 in², fiches 100), Outlast et X-Natural (coloris du packshot), Pro Stacked (1.25 non fabriquée),
Evolution (bleu). **Envoi manuel** : dossier hors dépôt `Documents\TSA_photos_a_importer\`, `<id>.<ext>` et `photos.json`
(`docs/photos-a-importer/`), commande `import-upload` puis `build`, source `upload:pierre`, crédit propre à chaque image (la source
réelle), association contrôlée comme pour les marques, refus (moteur de recherche, filigrane annoncé, crédit de marque pour une image
de tiers, attestations absentes), avertissement de génération, `purge upload:pierre`. **Barrière d'accès** : agents.md lu en premier ;
un fichier de politique illisible arrête l'hôte sans le consigner. **Contrôle 12** : 11 sources en liste blanche, 53 tests négatifs ;
purge testée sur `fabricant:solinco`, `fabricant:dunlop`, `fabricant:kirschbaum` et `upload:pierre`.

**Changelog v2.3.29 → v2.3.30** — **D2 restreint : sept notes de confort recalées sur la rigidité mesurée (TWU) ;
contrôles 22 et 23** (avis d'Opus 5.5 du 23/10/2026, points 1 et 6, Pierre : « je donne le La, vous exécutez » ; mesure Q de `tsa-measure`
du 22/10 ; `tsa-core`). **Constat** : la note de confort /10 est une note de l'équipe, non mesurée, qui suit la rigidité du catalogue ; sept
fiches, plus rigides selon la mesure TWU que la rigidité sur laquelle leur note avait été calée, dépassaient de plus de 1,0 point la
droite de leur famille. **Règle** (`src/data/comfort-recalibration.ts`, appliquée une fois) : droite L2 (pente de la relation note ~
rigidité du catalogue, recalée sur la série TWU), tolérance 1,0, note ramenée sur la droite, seulement si la mesure TWU est au moins la
médiane de la famille (220 lb/in polyester, 162,3 multifilament : Isospeed Cream, Razor Soft et Element écartés) ; note harmonisée avec
des avis de testeurs : seule la composante éditoriale est ramenée, puis la moyenne avec l'avis recalé est refaite (`harmonizedRating`,
étape 4 de la méthode). **Notes** : Luxilon 4G 6,3 → 5,3, Solinco Mach-10 8,8 → 8,3, Babolat RPM Team 6,8 → 5,9 (harmonisées), Babolat
Revenge 7 → 5,4, Tecnifibre Black Code 4S et Razor Code 7,5 → 6,4, Tecnifibre TGV 9,5 → 8,4. Jamais une note ne monte ; aucun seuil ne
bouge (32 / 35 ; second filet « confort » < 55 / < 45, gardé tel quel). **Étiquette** : « note de confort recalée sur la rigidité mesurée
(TWU) » ajoutée au libellé de nature des notes partout où elles s'affichent (FR : `stringRatingLabel`, fiche, cartes, comparateur,
configurateur, statistiques, PDF ; EN : « comfort rating recalibrated on measured stiffness (TWU) », `rating-labels.js`, fiches générées,
catalogue, comparateur, configurateur ; un fichier de nature sans la liste des fiches recalées est un format inattendu, repli
« Rating not measured »). Elle s'ajoute aux libellés de nature d'Opus 5.5 (#144) ; aucune note /10 n'est dite « mesurée » : seule
exception, exacte et unique, « rigidité mesurée (TWU) » / « measured stiffness (TWU) » de cette mention, où c'est la rigidité TWU qui
est mesurée (contrôle 18 (a) et `audit:string-labels`, 2 tests négatifs chacun : « note de confort mesurée », « rigidité mesurée »
sans « (TWU) »). **Mesure** (grille du contrôle 5, moteur réel, deux profils ; harnais de Q rejoué) : **0 alerte
disparue**, +50 standard (Revenge 47, 4G 3) et +74 bras sensible (Black Code 4S 37, Razor Code 37) ; taux 7,12 → 7,16 % et 23,25 → 23,30 %.
**Contrôles** de `audit:ratings` : 22 (règle rejouée sur l'instantané d'avant D2, droites et médianes recalculées, sélection complète,
valeurs, étiquettes FR et EN, 0 alerte disparue, 11 tests négatifs) ; 23, permanent, sur l'instantané `data/reference/second-filet-
2026-10-23.json` (`scripts/scraper/reference-second-filet.mts`) : aucune note de confort ne monte, ne disparaît ni n'apparaît sur une
fiche « Non publié », aucune fiche ni raquette ne disparaît, aucune alerte bras de la grille ne disparaît (8 tests négatifs). Contrôles
13 (composante éditoriale recalée), 13 bis (code `recalee-twu`), 18 (mention) et `audit:string-labels` (périmètre `tsa-measure`, délégué)
suivent. **À reprendre par `tsa-redacteur`** : articles qui citent ces notes (Mach-10 « 8,8, le mieux noté en confort des 18 »,
classement en confort des 18 polyesters testés) et le dossier `docs/redaction/coherence-chiffres-regle-c.md` (`redaction:valeurs` :
1 écart, Mach-10 8,8 contre 8,3).

**Changelog v2.3.30 → v2.3.31** — **Hybrides prémontés : composition établie, rigidité dérivée de leurs deux cordages et étiquetée ;
contrôle 24** (avis d'Opus 5.5 du 23/10/2026, point 9 ; Pierre : « je donne le La, vous exécutez » ; `tsa-core` ; numérotée après la
PR #147 (v2.3.30) ; contrôle numéroté 24, les 22 et 23 étant à #147). **Constat** : les 9 fiches de type « Hybrid » portaient une rigidité sans source,
et 6 des 7 sets calculables étaient SOUS la valeur que le configurateur donne à leurs deux cordages montés à la main (rapport P du
22/10). **Compositions lues sur des pages ouvertes** (`src/data/prepacked-hybrids.ts`, extraits et niveaux ; wilson.com, tecnifibre.com et
head.com refusent les robots, rien n'a été contourné) : RPM Blast 125 + Touch VS 130 (babolat.com, L0 ; jauge 1.30/1.30 retirée) ; Duo
Power = ALU Power 1.25 + NXT Power 1.30 (deux revendeurs indépendants ; jauges 1.25/1.25 → 1.25/1.30) ; **Duo Control = 4G Rough + NXT
Control** (Tennis Warehouse ; la fiche décrivait le Duo Feel, Element + NXT) ; Champion's Choice et Champion's Choice Duo = boyau Wilson +
ALU Power Rough (la seconde fiche disait Element + boyau : doublon probable, fusion à arbitrer) ; RPM Blast + Xcel, Razor Code + X-One
et Ice Code + NRG2 introuvables (composition de la fiche, retrait à arbitrer) ; Head Gravity = deux co-polyesters non nommés (la fiche
disait « poly + multi »). **Règle** : composition connue → rigidité de la fiche = celle que `setupFirmnessIndex` prête aux deux
cordages à la même tension, max(60/40 ; moyenne), le plus haut des deux sens si l'ordre n'est pas fixé (8 sur 8 : ordre au choix ou non
publié), arrondie au dixième supérieur, jamais sous la valeur d'avant ; composition non publiée → valeur de fiche conservée (alerte
comprise), mention « composition non publiée, rigidité de fiche sans source », exclue des classements (`isStiffnessRankable`).
**Valeurs** : Duo Control 188 → 222, Razor Code + X-One 180 → 212,5, RPM Blast + Xcel 192 → 206, Ice Code + NRG2 172 → 198,4, Duo Power
175 → 196, RPM Blast + Touch VS 168 → 180,8, les deux Champion's Choice 165 et 158 → 178 ; Gravity 178 conservé. **Fiche FR** : rigidité
marquée « (estimé) » et mention sous les caractéristiques (« Rigidité dérivée des deux cordages du set, A et B, comme le configurateur
calcule un hybride… ; aucune mesure du set n'est publiée »). Descriptions corrigées (compositions, « équilibre parfait », « officiel »,
« confort » d'Ice Code + NRG2, au-dessus de la médiane des hybrides, 196). **Effet** (grille du contrôle 5, `c2-effet-alertes.mts
--base=a2cee22`) : alertes standard +20 (7,12 → 7,13 %), bras sensible +533 (23,25 → 23,63 %), `calculateCompatibility` +535, **0
disparue**, 0 rigidité en baisse. **Contrôle 24** de `audit:ratings` : toute fiche « Hybrid » consignée, composants présents et non
hybrides, rigidité = plus haut de la valeur d'avant et de la valeur dérivée recalculée, indice de la fiche jamais sous celui du moteur
pour les deux cordages (8 RA × 6 tensions), composition non publiée immobile et hors classements, sources (URL https, niveau, date,
extrait ≤ 40 mots), jauges, mention et « estimé » de la fiche FR ; 15 tests négatifs. **Couplage voulu** : la rigidité d'un set suit
désormais celle de ses composants ; une baisse future d'un composant (4G Rough 262, TWU 216, dans les 13 baisses de l'avis du 23/10)
fera échouer le contrôle 24 tant que le set n'est pas recalculé, donc compté dans les alertes retirées.
**Changelog v2.3.31 → v2.3.32** — **Fiches G et S de l'inventaire photos : tamis, plans, poids et jauges corrigés sur source,
cinq RA relevés sur mesure L1 (RDC ou TWU), Ripstick nommée « 100 300g (2025) », quatre générations établies ; RA par défaut :
convention du site, à ±1 de la médiane** (avis d'Opus 5.5 du 23/10/2026, puis du 26/10/2026 sur les réserves R2 à R4 de la revue ;
inventaire `AB_inventaire_photos`, décisions fiche par fiche `AC_fiches_g_s_v` ; `tsa-core` ; partie de la tête de la PR #145, fusionnée ; numérotée après
#149, v2.3.31). **Constat** : 36 fiches bloquaient les photos faute
de génération établie ou parce que leurs caractéristiques ne correspondaient à aucun produit trouvé. Pages ouvertes lues le 23/10
(robot nommé, `robots.txt` / `agents.md` / `llms.txt`, 3 s par hôte ; head.com, wilson.com, tecnifibre.com, TWE non lus) ; faits V123
à V142 du dossier du 23/10. **Changé** (10 fiches, 15 champs) : FX 500 Tour tamis 100 → 98 (trois pages d'essai, 2020, 2023, 2025) ; Prestige
Tour plan 18x20 → 16x19 et RA 60 → 62 ; V8 Pro plan 16x19 → 18x20 et RA 64 → 67 (V-Feel 2020, RDC ; v3 chez TW US : 67) ; Ripstick nommée « Ripstick 100 300g
(2025) » (ex-« Standard », id conservé) et RA 60 → 67 (2025, TWU ; la 2021 mesure 64 : pour son propriétaire, indice surestimé
d'environ 1 point, sur-alerte assumée) ; Extreme Standard RA 65 → 66 (2022 et 2024 mesurées 66) ; TF40 305 RA 63 → 64 (page d'essai 16x19, RDC ; TW US : 64) ; EZONE Junior 25 (100 in²,
230 g) et 26 (16x18, 240 g), Pure Aero Junior 25 (235 g), Pro Stacked (jauges 1.20, 1.30, 1.35) sur la page du fabricant. **Tenus** :
FX 500 Tour RA 67 (65 mesuré sur la génération en vente : baisse) et Pure Strike 100 16x20 RA 64 (61 mesuré : baisse) jusqu'à la revue
de `tsa-measure`. **Générations établies sans changement** (provenance `held`) : Blade Standard = Blade 98 16x19 v7 (2019), FX 500 =
2023, SX 300 Tour = 2020, Warrior 100 (300g) = Textreme Warrior 100. **Règle des mesures L1** (R2, précise Q-1 du 10/10) :
**une mesure RDC d'une page d'essai TW est L1**, comme le « Flex Rating Test » TWU (même grandeur, le RA cordé, mesurée par un
instrument ; la fiche produit d'un revendeur reste L2) ; **une hausse admet la mesure d'une génération voisine si une valeur L2
concorde** ; **une baisse exige la mesure de la génération exacte** (et, inchangé, la revue de `tsa-measure` et la liste des alertes
retirées). TF40 305 et V8 Pro en relèvent ; le dossier du 23/10 dit « L1 (RDC) » (9 faits) ou « L1 (TWU) » (7) fait par fait et le
contrôle 14 bis vérifie ce libellé sur l'extrait cité (3 tests négatifs, plus un pour la génération retirée du nom de la Ripstick).
**Effet** (grille du contrôle 5, `fiches-effet-alertes.mts`), sur `main` e7df5da
(après #149) : +164 alertes standard, +362 bras sensible, +213 `calculateCompatibility`, **0 disparue** (Ripstick +79 / +181 / +108,
V8 Pro +43 / +91 / +47, Prestige Tour +14 / +41 / +26, TF40 +15 / +22 / +10, Extreme +13 / +27 / +22), dont hybrides prémontés seuls
+0 / +11 / +12 : leur rigidité, relevée par #149, s'ajoute aux RA relevés ici. Avant #149 : +164 / +351 / +203 (Ripstick +79 / +175 /
+103, V8 Pro +43 / +87 / +45, Prestige Tour +14 / +41 / +25, TF40 +15 / +22 / +9, Extreme +13 / +26 / +21). Aucune donnée de cette PR
ne change entre les deux mesures. **RA par défaut** (R4) : ces hausses portent la médiane
des 100 RA publiés de 64 à 65 ; `DEFAULT_RACQUET_RA` reste à 64, **convention du site, non mesurée** (le recaler élèverait l'indice
des 29 raquettes sans RA, toutes juniors : +319 / +841 / +377 alertes sur 31 146 montages, sans rien savoir de nouveau sur elles).
Le contrôle 1 exige que la convention reste à ±1 de la médiane mesurée (au-delà, l'arbitrage est rouvert ; 6 tests négatifs, 3
témoins) et que `RA_RANGE.median` la recopie. Libellés : le comparateur dit « RA non publié : indice calculé avec un RA par défaut de
64 (convention du site, non mesurée) » au lieu de « RA estimé à 64 (médiane mesurée) », la fiche raquette « un RA par défaut
(convention du site, non mesurée) » au lieu de « la médiane mesurée sur le catalogue » ; commentaires de `racquet-scoring.ts`,
`advanced-rcs.ts` et `racquets-database.ts` alignés ; aucun calcul touché. `compare/page.tsx` et `racquets/[slug]/page.tsx` relèvent
de `tsa-acquisition` : retouchés ici parce qu'aucune nouvelle PR ne s'ouvre (consigne de Pierre du 26/10/2026). Le mot « médiane » de
la charte F7 relève de la PR charte de Pierre.

**Changelog v2.3.32 → v2.3.33** — **Tableau des paliers du §1 : la colonne « Lecture » qualifie l'indice, plus
un public de santé** (avis Opus 5.5 du 23/10/2026, points 7, 8 et 3 ; PR « Pierre seul éditeur », `tsa-core`). **Constat** : la
colonne associait des paliers à des publics (« < 20 : Bras sensibles, débutants », « > 35 : Risque tennis elbow ») : les rédacteurs
la recopiaient en avis conditionnés par un état de santé (relevé E-h2, article next gen). Bornes alignées sur `getStringRecommendation`,
indice entier : < 20, 20-24, 25-29, 30-34, dès 35 (alerte pour tous les profils), et l'alerte dès 32 pour un bras déclaré sensible.
**Dans la même PR, à fusionner par Pierre seul** : premier paragraphe du §1 de `docs/redaction/CHARTE.md` (v1.4 à la fusion du 03/12/2026, la v1.3 de main étant prise : plus de « prévention
du tennis elbow »), ligne 108 du prompt `tsa-redacteur` (verdicts selon le jeu et le montage, jamais selon un état de santé) et règle de
slug du prompt `tsa-acquisition` (aucun nouveau slug qui recommande un matériel pour un état de santé). Aucun code, aucune donnée.
**Changelog v2.3.33 → v2.3.34** — **P6 : treize rigidités de cordage abaissées à leur mesure TWU, premier lot qui RETIRE des
alertes bras (GO explicite de Pierre du 26/10/2026)** (mesure préalable AD de `tsa-measure` du 23/10/2026 ; `tsa-core`). **Critères** (AD §1,
rejoués) : toutes les jauges de la fiche mesurées par TWU (relevé versionné du 29/09/2026, 51 lbs, Fast), appariement strict, série non
suspecte ; valeur = règle C (jauge la plus rigide mesurée, ou jauge unique). **Changé** (lb/in) : Solinco Tour Bite Diamond Rough 260 → 192,6 ;
Yonex Poly Tour Tough 245 → 193,7 ; Luxilon 4G Soft 235 → 217,2 ; Luxilon 4G Rough 262 → 216 ; Head Lynx 225 → 185,7 ; Luxilon ALU Power Soft
210 → 197,7 ; Luxilon Adrenaline Rough 212 → 202,9 ; Head Hawk Rough 212 → 201,2 ; Tecnifibre Ruff Code 215 → 207,5 ; Yonex Poly Tour Air
195 → 154,9 (le polyester le moins rigide du catalogue) ; Head Reflex MLT 170 → 159,4 ; Head RIP Control 180 → 156,6 ; Isospeed Control
Classic 178 → 136. Provenance : 13 entrées `appliquee` avec `loweringApprovedBy` (`string-stiffness-provenance.ts`). **Effet** (grille du
contrôle 5, 774 montages par fiche, `c2-effet-alertes.mts --base=9c9e275`) : **−1 037 alertes standard, −1 275 bras sensible, −1 743
`calculateCompatibility`, 0 ajoutée** ; grille complète : standard 7,29 → 6,54 %, sensible 23,95 → 23,02 %, compatibilité 16,00 → 14,74 %,
« Très Ferme » 8,60 → 7,49 % ; détail par fiche dans la PR. **Tenu, non abaissé** : le set Wilson Duo Control (4G Rough + NXT Control), dont la
rigidité dérivée tomberait de 222 à 194,4 (−16 / −274 / −198 alertes) : le GO couvre les 13 cordages, pas ce set ; champ `held` daté et
motivé de `prepacked-hybrids.ts` (cordage abaissé, valeur d'avant et valeur dérivée non appliquée consignés), mention de la fiche FR qui
les nomme (4G Rough à 262 sans source, mesuré 216, valeur dérivée 194,4 non appliquée), contrôle 24 (tenue inutile, sans motif, retirée en
silence, valeur dérivée ou composant mal consignés : 5 tests négatifs). **Contrôle 23** : 10 exceptions datées, motivées, avec le GO,
**bornées** à la seule baisse de rigidité du cordage à la valeur écrite (une alerte n'est excusée que si elle existe encore avec la rigidité
d'avant et que type et note de confort n'ont pas bougé) ; une note de confort relevée, retirée ou créée, le retrait de la fiche ou une autre
baisse restent détectés sur ces fiches (7 tests négatifs ; revue indépendante de #153, défaut n° 1). Les 3 multifilaments n'ont aucune
alerte à retirer sur cette grille.
**Conséquences** : médianes polyester 220 → 216,9 et multifilament 162,9 → 162 lb/in ; contrôle 19 : quatre descriptions corrigées (Isospeed
Cream « sixième » polyester le moins rigide ; « confort » retiré de Pro Stacked, RPM Power et Primal, à 220 lb/in, désormais au-dessus de la
médiane). **Articles** (FR et EN) : « polyester et tennis elbow » (46 polyesters à rigidité mesurée au lieu de 36, plage 154,9 à 286,9,
médiane 216,9, 15 plus souples et 18 plus fermes refaits, FAQ et JSON-LD), « cordage et tennis elbow » (tableau des familles, Poly Tour Air
195 → 154,9 et indice 28 → 24 dans le tableau des dix-sept, deux phrases devenues fausses réécrites), médianes citées par « mono ou
multifilament », « meilleur cordage polyester 2026 », « chaleur », « hiver » et le guide du matériel (indices recalculés : cadres de RA 57
et 58, 28 à 29 au lieu de 29 ; de RA 69 à RA 57, 32 → 28 au lieu de 33 → 29) ; figures régénérées par `build-rigidite-figures.mts` (axe des polyesters 150-290) ; `dateModified`, sitemap
et cartes des deux index alignés. Aucune note /10, formule ni seuil modifié ; libellés de nature des notes inchangés.

**Changelog v2.3.34 → v2.3.35** — **Deux RA abaissés sur mesure TWU de la génération exacte (GO explicite de Pierre du 26/10/2026) ;
trois baisses tenues faute de génération établie** (règle des mesures L1 de la v2.3.32 : une baisse exige la mesure L1 de la génération
exacte ; `tsa-core`). **Appliqué** : Dunlop CX 200 RA 66 → 64 (page d'essai TWU « Dunlop CX 200 2024 », V121 ; la fiche nomme la CX 200 2024 ;
Dunlop déclare 65, protocole non publié, autre nature) ; Babolat Pure Strike 100 16x20 RA 64 → 61 (page d'essai TWU de la 2024, V138 ; seule
Pure Strike 100 en 16x20, « brand new model » de la 4e génération, V143 ; le « 65 ± 3 » de Babolat est un RA non cordé). Provenance : `changes` avec `loweringReview` (GO, mesure exacte,
alertes chiffrées, revue indépendante AX). **Effet**, mesuré sur `main` après #153 (P6) (grille du contrôle 5 : 1 074 montages par
raquette, 18 à 28 kg, moteur réel) : CX 200 −21 standard / −59 bras sensible / −36 `calculateCompatibility` ; Pure Strike −26 / −70 / −48 ;
**total −47 / −129 / −84, 0 ajoutée** ; palier « Très Ferme » sur la grille du contrôle 8 (19 à 29 kg) : −24 et −32, total −56 ; grille
complète : standard 6,54 → 6,51 %, sensible 23,02 → 22,93 %. Avant #153 : −52 / −134 / −86 et « Très Ferme » −64 (les cordages abaissés par
P6 portaient une partie de ces alertes). **Tenu** (la fiche ne nomme aucune génération et une
génération voisine mesure plus haut ou autant) : FX 500 Tour 67 (69 en 2020, 65 en 2023 et 2025 ; −30 / −57 / −33 si 65), Speed MP 61
(60 en 2024, L1 ; 62 en 2022 selon le rapport AC, hors dossier ; −6 / −17 / −9 si 60), Instinct MP 65 (64 en 2025, L1 ; 65 en 2019 selon
le même rapport ; −8 / −33 / −14 si 64) : une baisse exige la
mesure de la génération exacte ; les nommer (comme la Ripstick) est un arbitrage. **Contrôles** : 14 bis, une baisse exige un fait L1 dont le RA
MESURÉ (« Flex Rating (Test) N » de l'extrait, « RA N » ou nombre seul de la colonne « Valeur ») est la valeur écrite, jamais une sous-chaîne
de la ligne (3 tests négatifs, dont la baisse sans GO et une Pure Strike à 59, lu dans « Balance Point 12.59 ») ; 23, deux exceptions
datées, motivées, avec le GO, **bornées** au RA écrit (64, 61), sur le modèle de celles de P6 (bornées à la rigidité écrite) : une valeur plus
basse, un retrait, un poids changé ou une exception sans date, motif ou GO échouent (5 tests négatifs) ; un montage qui ne diffère de la
référence que par deux baisses autorisées (raquette et cordage exemptés) est excusé. La médiane haute des RA publiés (51e valeur, lue par le contrôle 1) reste 65 ; la médiane
usuelle passe de 65 à 64,5 (la 50e valeur passe à 64) ; bande ±1 satisfaite. Aucun article ne cite le RA de ces deux fiches.

**Changelog v2.3.35 → v2.3.36** — **Configurateur EN = configurateur FR, en anglais ; le questionnaire EN est retiré** (demande de
Pierre du 20/11/2026 : « Le configurator en anglais doit être le même qu'en français. Ce pseudo quizz pour trouver sa raquette est
vraiment nul. » ; `tsa-acquisition` ; `[verrou: configurator/page.tsx]` et `[verrou: header.tsx]`). `/en/configurator` est une route
Next qui rend LE composant de `src/app/configurator/page.tsx` : même parcours, même calcul, mêmes alertes, mêmes événements GA4 ; seuls
les textes changent, choisis par l'URL (`src/lib/i18n/configurator.ts`, valeurs FR extraites à l'identique). Les textes du moteur
(alertes, recommandations, synthèse, mention d'hybride, paliers) restent écrits en français par `tsa-core` et sont traduits à
l'affichage, motif par motif avec les nombres du moteur ; un texte non reconnu s'affiche en français, jamais masqué
(`npm run audit:configurator-en`). `public/en/configurator.html` (questionnaire en 4 étapes, moteur `rcs-calculator-en.js`) est
supprimé et redirigé en 301 vers `/en/configurator` ; `rcs-calculator-en.js` reste, il sert `rcs-calculator.html` et `setups.html`.
Contrôles 9 (c), 21 quater et 21 quinquies de `audit:ratings` : parties « page statique » sautées seulement si la page est absente
ET que la route EN rend le composant FR (revus par `tsa-core`). `audit:configurator-en` (propriétaire `tsa-measure`, dans
`audit:all`, ajouté au §6) relit aussi le SENS de chaque alerte traduite (11 clauses : atteint/dépassé, profil, sous/au-dessus,
seuil, renvoi santé) et les nombres des 77 textes fixes FR/EN. Restent en français sur la page EN : bouton d'affiliation
(`buy-button.tsx`), lien d'accès rapide du layout, `/pricing`, `/auth/signin`, `/account/configurations`, et `<html lang="fr">` au
rendu serveur (corrigé à l'hydratation).

**Changelog v2.3.36 → v2.3.37** — **Offre et liens d'achat : affirmations fausses retirées ; règle 2 rétablie dans le
configurateur** (plan de monétisation du 21/11/2026 ; Pierre : « Oui on lance les corrections qui peuvent se faire » ; `tsa-revenue` ;
`[verrou: configurator/page.tsx]`). **Affiliation** : aucun accord n'existe (Pierre, 20/11/2026) ; la mention du pied de page
(`affiliate-disclosure.tsx`) annonçait une commission possible. Mention, libellés (« liens directs, sans commission » au lieu de
« liens partenaires » / « partner links », fiches raquette et cordage, `aria-label` du bouton) et `rel` (`nofollow` au lieu de
`sponsored`, `buyLinkRel` dans `affiliate.ts`) suivent désormais `isAffiliateEnabled()` et basculent seuls au build qui renseignera
les variables Awin. **`/pricing`** : badge « PLUS POPULAIRE » retiré (aucun abonné établi ; la carte reste mise en avant,
`highlighted`) ; « Prix réservé aux 200 premiers » retiré (aucune limite dans Stripe ; `LIFETIME_SEATS` ne fait que masquer l'offre ;
prix inchangé) ; « Annulation Facile — À tout moment » remplacé par « Résiliation sur demande — par e-mail : » et l'adresse déjà
publiée sur `/payment-success` (aucune résiliation en libre-service n'existe) ; vignette « Statistiques — Analysez vos performances »
retirée (`/statistics` est ouverte à tous). `CHECKOUT_DISPONIBLE` et les prix inchangés. **Pied de page** : formulaire « newsletter »
retiré (ni `action` ni `onSubmit`, aucun backend ; une soumission rechargeait la page avec `?email-address=…`, repris par le
`page_path` du `page_view` GA4) avec ses 5 clés i18n FR/EN ; `footer.tsx` n'est pas dans la carte de propriété (§5). **Règle 2** :
le bloc d'achat du configurateur précédait le bloc des alertes bras (mesure Playwright du 21/11 : chaque lien 100 à 200 px AU-DESSUS
de l'alerte, à 390 et 1440 px) ; il suit désormais le bloc « Analyse RCS Avancée », alertes comprises (§2 point 3). **Suite, même
PR** : `/pricing` « 2 MOIS GRATUITS » devient « PRÈS DE 2 MOIS OFFERTS » (9,89 € d'économie, 1,98 mois) et « Activation sous 24 h —
Confirmation par email » devient « Activation automatique — dès l'encaissement du paiement » ; `/payment-success` cesse d'annoncer une
activation manuelle sous 24 h, un e-mail de confirmation (le site n'en envoie aucun) et un reçu Stripe (réglages du compte Stripe non
vérifiés) ; la mention du pied de page suit la langue du pied de page (`useLanguage().locale`, FR ou EN, même condition
`isAffiliateEnabled()`) ; le titre du configurateur, rendu aussi sur `/en/configurator`, perd « Premium » (la page est gratuite, le
Premium ne s'achète pas en anglais) et le sous-titre FR/EN décrit la page (« Indice RCS de votre montage, alerte bras et journal de
cordage »).

**Changelog v2.3.37 → v2.3.38** — **Premium anglais : `/en/pricing`, même page et mêmes Payment Links que `/pricing`** (décision
de Pierre du 22/11/2026 : « Il n'y a aucune raison de ne pas faire une page de paiement en anglais pour le premium en incluant les
mêmes liens Stripe » ; `tsa-revenue` ; `[verrou: header.tsx]`). `/en/pricing` est une route Next qui rend le composant de
`src/app/pricing/page.tsx` : mêmes trois Payment Links, mêmes prix en euros, même rattachement par `client_reference_id` (id
Prisma `User`), donc un achat anglais est activé par le webhook ; seuls les textes changent, choisis par l'URL
(`src/lib/i18n/pricing.ts`, valeurs FR extraites à l'identique, texte visible de `/pricing` comparé avant/après : identique). La
page anglaise dit que le PDF exporté et l'espace compte sont en français. `/en/premium.html` et `/en/premium` → 301 `/en/pricing`
(`next.config.js`) ; `route-map.ts` : `/pricing` ↔ `/en/pricing` ; lien Premium de l'en-tête vers `/en/pricing` quand la langue du
visiteur est l'anglais ; lien Premium du pied de page localisé comme les autres. La langue de la page d'achat est notée au clic
(`localStorage` `tsa-checkout-locale`) pour les pages de retour Stripe (PR empilée).

**Changelog v2.3.38 → v2.3.39** — **Retours Stripe et pages de connexion dans la langue de l'acheteur** (suite de #171 ;
`tsa-revenue`). `/payment-success` et `/payment-cancelled` (URL de retour fixée dans Stripe, commune aux deux langues) suivent la
langue de la page d'achat, notée au clic, sinon celle du site. `/auth/signin`, `/auth/signup`, `/auth/verify-request` et
`/auth/error` passent en anglais si le `callbackUrl` mène à `/en/…`, sinon suivent la langue du site ; le `callbackUrl` est
transmis entre connexion et inscription (un acheteur qui crée son compte revient à la page Premium, plus à l'accueil). Retirés, FR
compris : l'encadré « vous économisez en moyenne 30€ par an » de `/payment-cancelled` (aucune mesure) et « L'équipe a été notifiée
» de `/auth/error` (aucun suivi d'erreurs). Quand le `callbackUrl` mène à `/en/…`, l'en-tête, le pied de page, `lang` et le titre
d'onglet passent aussi en anglais, quelle que soit la langue du navigateur : `forceLocale` du `LanguageProvider`, en mémoire et
jamais stocké, posé par les pages de connexion et d'inscription ; `generateMetadata` dans signin et signup (blocs de
`tsa-acquisition`, signalé).

**Changelog v2.3.39 → v2.3.40** — **`audit:stripe-webhook` : le circuit EN est contrôlé par sa structure et le contrôle est juste
avec ou sans `public/en/premium.html` et `/en/pricing`** (décision de Pierre du 22/11/2026 : « Il n'y a aucune raison de ne pas
faire une page de paiement en anglais pour le premium en incluant les mêmes liens Stripe » ; `tsa-measure`). **Constat** :
`scripts/qa-stripe-webhook.mjs` lisait `public/en/premium.html` en dur. Sa suppression (#166) le faisait sortir en 1 (« fichier
absent »), et la route `/en/pricing` (`tsa-revenue`) n'était pas lue. **Changé** : le contrôle 6 devient structurel. La route
`src/app/en/pricing/page.tsx`, si elle existe, rend le composant FR (import d'exécution de `src/app/pricing/page.tsx`, ou d'un
composant de `src/app/pricing/` que la page FR rend aussi). Son graphe d'imports locaux atteint la page FR, et elle ne porte ni
lien `buy.stripe.com` ni drapeau `CHECKOUT_DISPONIBLE` propre. `premium.html`, tant qu'il existe, reste fermé et sans lien.
L'absence de l'une ou l'autre est un état valide, signalé en sortie. Contrôle 7 : `src/app/pricing/page.tsx` est le seul fichier
autorisé à porter des liens, fichiers non suivis compris ; une panne de `git grep` est un échec (hors dépôt, elle donnait un vert
silencieux). Contrôle 8 : un seul drapeau, celui du FR. **Vérifié** dans les quatre états (page statique présente ou absente ×
route présente ou absente) sur `origin/main`, sur la tête de #166 et sur des états simulés de `pricing-en` : vert partout, de 25 à
31 contrôles selon l'état, alors que l'ancien script sortait en 1 dès que `premium.html` manquait. 10 cas négatifs sont détectés,
dont deux que l'ancien script laissait passer (lien dans un fichier non suivi, exécution hors dépôt git). **Conséquence** : avec
la grille confinée à `page.tsx`, et sachant que Next refuse les exports nommés d'un `page.tsx`, la seule route EN verte est celle
qui rend l'export par défaut de la page FR.

**Changelog v2.3.40 → v2.3.41** — **FAQ anglaise alignée sur le code, ancienne page Premium anglaise supprimée** (plan de
monétisation du 21/11/2026 ; Pierre : « Oui on lance les corrections qui peuvent se faire », puis le 22/11/2026 : « Il n'y a
aucune raison de ne pas faire une page de paiement en anglais pour le premium en incluant les mêmes liens Stripe » ;
`tsa-acquisition`). **`public/en/premium.html` supprimée** : son circuit (compte Supabase Auth, `CHECKOUT_DISPONIBLE = false`
depuis le 09/10/2026) est remplacé par la route Next `/en/pricing` de `tsa-revenue` (même composant et mêmes trois Payment Links
que `/pricing`, achat rattaché au compte NextAuth), qui pose aussi la 301 `/en/premium.html` → `/en/pricing`.
**`public/en/faq.html`** renvoie vers `/en/pricing` et décrit l'offre comme `/pricing` : 4,99 €/mois, 49,99 €/an ou 19,99 € une
fois ; configurations illimitées, analyse RCS avancée, export PDF (« in French ») ; compte gratuit requis pour souscrire ;
résiliation par e-mail ; aucune rareté. Elle dit que le compte créé sur `auth.html` (Supabase) est distinct du compte du site et
ne porte pas le Premium. Elle ne promet plus d'alertes de prix, d'historique ou de journal de cordage, de support prioritaire, ni
un calculateur RCS « limité à 1 usage » (il est libre : `canCalculate()` de `rcs-calculator.html` renvoie toujours `true`) ; «
Delete my account » n'efface que les setups (`handleDeleteAccount()` d'`account.html`) ; aucune page de résiliation n'existe dans
`src/app/`. JSON-LD `FAQPage` identique au texte visible. Paiement, articles et libellés d'achat du configurateur (à
`tsa-revenue`) inchangés. `src/app/sitemap.ts` : `/en/premium.html` remplacée par `/en/pricing`. La 301 de #171 prend effet avec
cette suppression (le fichier statique l'emportait tant qu'il existait). Le §2 (« Le paiement est ouvert ») a été mis à jour par
#171.

**Changelog v2.3.41 → v2.3.42** — **Pages anglaises hors blog alignées sur le code ; liens Premium vers `/en/pricing`** (suite de
#166 ; plan de monétisation du 21/11/2026 et décision de Pierre du 22/11/2026 ; `tsa-acquisition` ; périmètre `public/en/` hors
blog). `index.html` : 3 liens vers `/en/pricing`, badge « New » retiré, formulaire newsletter et son script d'écriture dans
`newsletter_subscribers` retirés (aucun envoi, aucune désinscription, table lue nulle part ; même décision que le pied de page FR
de #167). `auth.html`, `account.html`, `setups.html`, `rcs-calculator.html` : le Premium s'achète sur `/en/pricing` et se rattache
au compte du site ; le compte anglais (Supabase Auth) ne le porte pas et reste limité à 3 setups ; export PDF « (in French) ».
Blocs jamais affichés et faux retirés : carte `#freeUserCta` d'`account.html`, bloc `#premiumRequired` de `setups.html`, modale de
paywall du calculateur avec `showPaywall()` et `canCalculate()` (le commentaire « RÈGLE 2 : ne pas rétablir de paywall sur le
calcul » reste). `racquets.html`, `strings.html`, `setups.html` : `rel` des liens d'achat selon la règle de `buyLinkRel()` (#167),
`nofollow` tant qu'aucun identifiant d'affiliation n'est présent. Plus aucun lien vers `premium.html` dans `public/en/` hors blog
(7 deviennent `/en/pricing`, 3 partent avec les blocs morts) ; plus aucune mention « French site ».

**Changelog v2.3.42 → v2.3.43** — **GA4 : l'application Next et les pages statiques ne transmettent plus de l'URL que le chemin et
les cinq `utm_*` ; contrôle `audit:analytics-url`** (plan de monétisation du 21/11/2026 : un formulaire en GET mettait
`?email-address=…` dans l'URL ; Pierre : « Oui on lance les corrections qui peuvent se faire » ; `tsa-measure`). **Constat, en
exécution** (vrai gtag.js, collectes interceptées et annulées) : gtag joint `page_location` et `page_referrer` complets à chaque
événement, y compris ceux qu'il émet seul ; le caviardage du flux GA4 (actif, adresses e-mail seulement) remplaçait l'adresse par
« (redacted) », mais un nom, un téléphone ou une adresse doublement encodée partaient en clair. **Changé** :
`src/components/analytics/url-allowlist.ts` (liste blanche `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content` —
aucun autre paramètre n'est lu par un rapport ; utm portant un @ refusé ; fragment jamais transmis) ; `analytics.tsx` pose
`gtag('set', …)` nettoyé à chaque navigation et joint le contexte nettoyé, en dernier, à chaque événement ;
`public/js/analytics.js` (désormais à `tsa-measure`, §5), chargé par les 356 pages statiques (308 fiches EN générées comprises),
en porte le miroir dans `gtag('set')`, `gtag('config')` et `trackEvent` (mêmes cas vérifiés, exécuté dans un bac à sable). A3
intact (referrer d'article conservé, vérifié) ; faux positif A3 mesuré (article → accueil → configurateur sans rechargement,
compté comme arrivée directe), consigné dans le rapport A3. **Reste** : le page_view que GA4 émet seul à chaque navigation côté
client (« Page changes based on browser history events », actif) lit la barre d'adresse et **double** celui du composant : réglage
d'administration à couper par Pierre, rupture de série du page_view des navigations internes. La recherche de site GA4 (`q`,
`search`…) ne voit plus ses termes.

**Changelog v2.3.43 → v2.3.44** — **Photos Tennis Warehouse et Tennis Warehouse Europe affichées sans crédit ; contrôle 12
ajusté** (décision de Pierre du 24/11/2026, mot pour mot : « Toute les photos "marquée" avec la mention tennis warehouse n'ont qu'à
être retouchée et basta » ; `tsa-core`). **Constat** : aucune des 111 photos de ces deux sources (106 TW, 5 TWE) ne porte de
filigrane ni de texte Tennis Warehouse (19 ouvertes en pleine résolution, dont les 5 TWE ; les 111 relues aux blancs amplifiés) ;
la seule mention était la légende « Photo : Tennis Warehouse » (fiches FR) / « Photo: Tennis Warehouse » (fiches EN statiques).
Aucun pixel retouché. **Changé** : libellé de crédit vide pour ces deux sources (`SOURCE_LABELS` de `tw_product_images.py`),
manifeste régénéré hors ligne (`read_manifest()` puis `write_manifest()`, aucune requête : 140 entrées identiques, seule la table
`PRODUCT_IMAGE_CREDITS` change) ; légende composée par `productImageCaption` (`src/lib/product-images.ts`, FR) et
`productFigureHtml` (`scripts/catalog/product-images.mjs`, EN) : crédit s'il y en a un, puis jauge ou coloris présentés, séparés
par « · », première lettre en capitale ; rien à afficher, pas de légende. Provenance inchangée au manifeste (`source`,
`sourcePageUrl`, `sourceImageUrl`, `twProduct`, `retrievedAt`), `purge <source>` intacte ; la marque n'est pas créditée à la
place (règle de `qa-ratings` inchangée). **Mesure** (build) : « Photo : Tennis Warehouse » 111 → 0 sur les 308 fiches FR
prérendues, « Photo: Tennis Warehouse » 111 → 0 sur les 308 fiches EN ; 29 légendes de fabricants identiques (texte) ; 197 pages
identiques dans chaque langue, les 111 autres ne perdent que leur légende ; aucune légende réduite à la jauge ou au coloris
(aucune photo TW n'en porte). **Contrôle 12** : libellé vide admis pour ces deux sources seulement, et un libellé rétabli y
échoue ; toute autre source sans libellé (vide ou absent, table ou entrée) échoue ; légendes FR rendues en exécution
(`renderToStaticMarkup`) et légendes EN comparées au texte attendu, avec quatre invariants (Tennis Warehouse jamais nommé,
« Photo : » jamais vide, « · » jamais orphelin, légende jamais vide) ; 80 tests négatifs (53 avant), 18 témoins ; vérifié aussi
sur la table réellement altérée (Wilson sans libellé, crédit TW rétabli : l'audit échoue). Les citations de Tennis Warehouse
comme source de données (tests, notes, rigidités, Learning Center, articles) ne changent pas.

**Changelog v2.3.44 → v2.3.45** — **Toroline A5 ajouté : 179 → 180 cordages ; mesure TWU postérieure au relevé de référence,
extrait daté versionné, contrôle 13 quinquies** (demande de Pierre du 26/11/2026, mot pour mot : « Il manque le Toroline A5 dans les
cordages intéressant... Je laisse l'équipe l'incorporer » ; `tsa-core`). **Constat** : le lot 3 Toroline (29/09/2026) avait écarté
l'A5, que TWU ne publiait qu'à 40 lbs (204,6 lb/in) : seul des 503 cordages mesurés à 40 lbs sans ligne à 51 lbs. **Relevé TWU du
26/11/2026** (formulaire de `twu-fetch-strings.mjs`, robot nommé, robots.txt, agents.md et llms.txt de l'hôte lus avant : 404 ; une
requête à 51 lbs / Fast, une à 40 lbs pour vérifier l'ancienne ligne) : « Toroline A5 16L (1.25) » est publié à 51 lbs, Fast (204,6
lb/in, Polyester, jauge nominale 1,25) et a disparu de la liste à 40 lbs, dont c'est la seule différence avec le 29/09 : TWU a
reclassé la mesure. **Fiche** `toroline-a5` : Polyester, jauge 1.25, rigidité 204,6 (mesure à jauge unique) ; description réduite à
la jauge et au lien avec le Cash (fiche officielle du Cash, lue le 28/09) ; ni prix, ni coloris, ni section, ni note /10, ni tension :
toroline.com est consigné depuis le 22/10/2026 (agents.md : Web Bot Auth), aucune requête ; photo : illustration par défaut,
quarantaine motivée dans `product-images-mapping.json`. **A5 Tour** (17/1.20, vendu à part chez Tennis Warehouse) : aucune ligne TWU à
aucune tension, non créé. **Référence inchangée** : le relevé complet du 29/09 (788 enregistrements, sha256 ancré) n'est pas refait
pour une ligne ; la mesure vit dans `data/reference/twu-releve-2026-11-26-toroline-a5.json` (en-tête, sha256 du brut de 795
enregistrements, ligne au schéma du relevé, historique 40 → 51 lbs) ; pas de `stiffnessByGauge`, table générée depuis la référence.
**Contrôle 13 quinquies** de `audit:ratings` : un extrait `twu-releve-AAAA-MM-JJ-<objet>.json` porte l'URL, 51 lbs / Fast, une date
postérieure à la référence et un sha256 ; chaque ligne est au schéma, absente de la référence (sinon l'extrait est inutile et la table
de D1 doit la reprendre) et citée par sa fiche (modèle exact, matière, jauge nominale), dont la rigidité est la mesure ; 11 tests
négatifs. **Effet** (grille du contrôle 5, 774 montages de plus) : l'A5 donne 0 alerte standard, 66 bras sensible, 100
`calculateCompatibility` (RA 64 à 24 kg : indice 29) ; taux 6,51 → 6,47 % et 22,93 → 22,85 % par le dénominateur ; aucune alerte
existante ne bouge ; médiane des polyesters 216,9 → 216,6. **À reprendre par `tsa-redacteur`** : `build-rigidite-figures.mts --check`
relève 18 écarts dans 4 articles (« polyester et tennis elbow » FR et EN, « cordage et tennis elbow », « best strings for tennis elbow »
EN : 103 polyesters, 47 à rigidité mesurée, médiane 216,6, 180 fiches) ; `audit:comptages` : 7 avertissements « 179 » dans le blog
(phrases datées).

**Changelog v2.3.45 → v2.3.46** — **Gamme Wilson Blade v10 ajoutée : 129 → 140 raquettes ; provenance par champ des fiches
ajoutées, contrôle 25** (demande de Pierre du 03/12/2026, mot pour mot : « Il faut évidemment d'urgence rajouter la gamme Wilson Blade
V10 » ; `tsa-core`). **Gamme** : le communiqué Wilson du 15/04/2026 (PR Newswire) annonce « eight models » sans les nommer tous ;
Tennis Warehouse US liste 8 modèles v10, Tennis Warehouse Europe 11 adultes plus un junior et deux éditions de coloris « Fall Layers »
(non créées : même cadre). **11 fiches** : Blade 98 16x19, 98 18x20, 100, 100L, 100UL, 104, 98S, 101 Team, Blade Pro 98 16x19, Pro 98
18x20, Pro 100, toutes « v10 ». Ids `wilson-blade-<modèle>-v10` ; les fiches v9 restent (ni retrait ni redirection). **Sources** (lues
le 03/12/2026, une requête par page) : fiches produit TW US et TWE (L2, même groupe : deux extraits concordants ne valent pas deux sources
indépendantes) ; « Tennis Warehouse University Lab Data » des pages d'essai (L1) pour la 98 16x19 (RA 61, swingweight 322), la 98 18x20
(61, 325) et la Pro 100 (68, 318). RA : 61, 61, 61 (100, L2), 67 (100L, L2), 65 (100UL, L2), 64 (104, L2), 61 et 60 (Pro 98, L2), 68
(Pro 100, L1) ; poids et équilibre non cordés (TWE), swingweight cordé. **Absents** (`null` ou champ omis, motif consigné) : RA et
swingweight de la 98S et de la 101 Team (une seule page, TWE, sans RA : indice calculé avec le RA par défaut 64, convention du site),
longueur de ces deux fiches (publiée en cm seulement) ; aucun prix (aucun prix européen relevé). wilson.com (L0) non lu : hôte consigné
depuis le 22/10/2026. Junior « Blade 26" v10 » non créé : 255 g sans dire cordé ou non cordé (Q-3 : juniors au poids non cordé).
**Provenance** `src/data/racquet-additions-provenance.ts` (non affiché) : par fiche et par champ, valeur, URL https, niveau et extrait
qui porte la valeur. **Contrôle 25** de `audit:ratings` : fiche consignée présente, chaque champ chiffré présent sourcé et égal à la
valeur consignée, extrait qui porte la valeur (équilibre en cm, plan « 16 Mains / 19 Crosses », tamis), champ absent motivé, motif
d'absence sur un champ renseigné refusé ; 10 tests négatifs. Photos : 11 quarantaines « fiche créée sans photo » dans
`product-images-mapping.json`. **Effet** (grille du contrôle 5, 1 080 montages par fiche, `scripts/scraper/ajouts-effet-alertes.mts`) :
**0 alerte disparue**, aucune alerte des 129 raquettes existantes ne bouge ; ajoutées +645 standard, +2 423 bras sensible, +1 532
`calculateCompatibility` ; taux 6,47 → 6,39 % (standard) et 22,85 → 22,66 % (sensible) par le dénominateur. **Contrôle 1** : la médiane
haute des RA publiés passe de 65 à 64 (109 RA, 55e valeur), écart 0 avec la convention ; message de la médiane usuelle corrigé pour un
nombre impair de RA (il affichait NaN). **Comptages** : `audit:comptages` conforme (bornes « more than 120 racquets » vraies, sortie
du build lue) ; 2 avertissements « 129 raquettes » dans `guide-materiel-tennis.html` (lignes 707, datée, et 915, sans date) pour
`tsa-redacteur`.

**Changelog v2.3.46 → v2.3.47** — **Absents du bilan 2026 ajoutés : 140 → 162 raquettes (Yonex MUSE, Prince Tour 2026, HEAD
Extreme 2026, Dunlop CX 2027) ; contrôle 25 étendu** (demande de Pierre du 04/12/2026, transmise par l'orchestrateur, mot pour mot :
« tu vas commencer par rajouter les raquettes manquantes à la base de donnée » : celles que l'article bilan de la saison 2026, PR #183,
a trouvées absentes ; `tsa-core`). **22 fiches**, une par modèle en vente : MUSE 98, 100, 100L, 100SL, 107 (`yonex-muse-<modèle>`) ;
Prince Tour 98, 100 310g, 100 290g, 100P (`prince-tour-<modèle>-2026`) ; HEAD Extreme Pro, MP, MP XL, MP L, MP UL, Team, Elite
(`head-extreme-<modèle>-2026`) ; Dunlop CX 200 16x19, 200 18x20, 200 LS, 200 Tour, 400, 400 Tour (`dunlop-cx-<modèle>-2027`, en stock
chez TW US et TWE le 04/12/2026, sortie mondiale annoncée début janvier 2027). Les fiches sans millésime (`head-extreme-standard`,
`head-extreme-tour-mp`) et les CX 200 de 2024 restent (ni retrait ni redirection). **Sources** (lues le 04/12/2026, une requête par
page, robot nommé, agents.md, llms.txt et robots.txt de chaque hôte lus avant) : fiches produit TW US et TWE (L2, même groupe : deux
extraits concordants ne valent pas deux sources indépendantes) ; pages d'essai TWU (L1) des quatre Tour et des Extreme Pro, MP et MP
XL ; pages produit Yonex (L0, www.yonex.com) ; us.yonex.com exige Web Bot Auth, aucune page lue. **RA** : 7 mesurés par TWU (Tour 98
64, 100 310g 63, 100 290g 64, 100P 61 ; Extreme Pro 64, MP 67, MP XL 63), 15 de revendeur (MUSE 57, 55, 56, 56, 56 ; Extreme MP L 64,
MP UL 65, Team 62, Elite 61 ; CX 2027 66, 66, 67, 66, 69, 67) ; nature consignée par fiche (`notes`, nouveau champ facultatif de la
provenance). Poids et équilibre non cordés (TWE ; Yonex pour les MUSE, qui écrit « Weight » sans dire non cordé : sur les quatre MUSE
vendues par TWE, la même ligne égale l'« Unstrung Weight » ; la 100SL, absente de TWE, repose sur Yonex seul), swingweight cordé.
**Absent motivé** : swingweight de la MUSE 100L (TW US : 310 au tableau, 303 dans le texte). Aucun prix, aucun `proUsage`. **Non
créées** : HEAD Speed Sinner (en vente chez TW US, mais poids non cordé publié seulement par head.com, refusé (429) depuis le
10/10/2026, et Merchant of Tennis, 429 le 04/12/2026 ; champ obligatoire, rien de deviné) ; Dunlop CX 200 OS 2027 (TW US seul, poids
cordé seulement) ; Wilson Pro Staff Classic (TWU : « cosmetic only update to the v14 generation » ; 97L et Team Classic : « same specs
and playability » que la v14 : même cadre que `wilson-pro-staff-97-v14`, précédent des coloris « Fall Layers ») ; Babolat PP01
(prototype). **Contrôle 25** : équilibre constructeur en mm, tamis en « sq.in » et plan « 16 x 18 » admis ; un poids ou un équilibre de
revendeur doit dire « Unstrung », une valeur constructeur qui ne le dit pas exige une note ; note jamais vide ; 15 tests négatifs (10
avant). **Contrôle 1** : `RA_RANGE.min` 57 → 55 (MUSE 100) ; médiane haute des RA publiés 64 (131 RA, 66e valeur), convention
inchangée. **Effet** (grille du contrôle 5, `ajouts-effet-alertes.mts --lot=2026-12-04`, option nouvelle) : AVANT, les 140 raquettes
donnent les valeurs de main (9 660 standard, 34 260 sensible, 21 975 `calculateCompatibility` : aucune alerte existante ne bouge) ;
ajoutées +1 292, +4 741 et +3 007 ; taux 6,39 → 6,26 % (standard) et 22,66 → 22,29 % (sensible) par le dénominateur ; **0 alerte
disparue**. Photos : 22 quarantaines « fiche créée sans photo ». **À reprendre par `tsa-redacteur`** : `audit:comptages` relève 12
phrases « 140 raquettes » / « 140 racquets » dans `guide-materiel-tennis.html` et `how-to-choose-tennis-equipment.html` (base « au 3
décembre 2026 », dont 3 sans date : FR 518, EN 289 et 375) ; `build-guide-materiel-figures.mts --check` échoue sur ses faits attendus
(RA publié pour 131 des 162, de 55 à 72, médiane 64).

**Changelog v2.3.47 → v2.3.48** — **Maillage interne : chaque fiche produit renvoie à trois fiches voisines et trois guides ;
huit articles renvoient aux fiches des produits qu'ils citent** (constat Search Console du 18/12/2026 relayé par Pierre : 23 pages
indexées sur 719, « aucune page d'origine détectée » sur un article ; accord de Pierre le 18/12 : « on y va », puis accord de mise en
ligne ; sa limite : « juste le nécessaire sur chaque page » ; `tsa-acquisition`). **État des lieux** (build local, toutes les pages
parcourues, page servie puis page après JavaScript) : aucune des 742 URL du sitemap sans lien interne entrant ; mais 638 fiches sur
684 (FR et EN) recevaient 3 liens ou moins (la liste du catalogue et la jumelle de l'autre langue), aucune fiche ne citait une autre
fiche ni un article, 19 articles sur 41 ne citaient aucune fiche. **Fait** : `src/lib/seo/maillage.mjs`, règle unique lue par les
fiches FR (`src/components/seo/maillage-fiche.tsx`) et par le générateur des fiches EN ; voisines tirées d'un tri sur des champs de la
base (cordage : même type, rigidité voisine ; raquette : même marque, tamis puis poids), libellé sans appréciation (règle 3) ; deux
guides fixes selon le produit et un tournant ; blocs placés après le lien d'achat (règle 1) ; le build s'arrête si un guide cité
n'existe plus. Articles : lien à la première mention d'un produit du catalogue, cinq au plus, relus un à un, aucun texte ni chiffre
modifié. Guide de tension : trois liens de pied de page (FAQ, CGU, confidentialité) retirés, ces pages n'existant pas. **Mesure**
(page servie, avant → après) : liens entrants par fiche, médiane 2 → 5 ; fiches à 3 liens ou moins, 638 → 41 ; article le moins
relié, 2 → 18 pages ; articles sans lien vers une fiche, 19 → 11. **Non fait** : six articles sous exception « visuel de corps »
(la règle images exige un visuel ou une exception renouvelée) ; cinq articles sans produit du catalogue cité ; listes EN du
catalogue (liens posés par JavaScript) ; configurateur. **Non vérifié** : la production (inaccessible depuis la session) et le rendu
stylé des blocs EN. `qa-string-rating-labels` transmet désormais le catalogue au rendu des fiches EN.

**Changelog v2.3.48 → v2.3.49** — **Sitemap : les fiches produit portent une date, les neuf articles modifiés le 18/12 la leur**
(demande de Pierre du 18/12/2026, après la mise en ligne du maillage : le sitemap en ligne s'arrêtait au 11/12 et les fiches
n'avaient aucune date ; `tsa-acquisition`). **Fiches** : `PRODUCT_PAGES_MODIFIED` dans `src/app/sitemap.ts`, tenue à la main, vaut
la date du dernier changement qui touche toutes les fiches (18/12/2026, PR #198), jamais la date du build ; elle revient sur la
règle du 11/10/2026 (« seul un article porte un `<lastmod>` »), sur décision de Pierre. **Articles** : `dateModified` du JSON-LD
(et `article:modified_time` quand il existe) passés au 18/12/2026 pour les neuf articles modifiés ce jour ; la ligne de date
VISIBLE n'est pas touchée, elle parle du texte et des chiffres, qui n'ont pas changé. **Garde-fou** : `audit:jsonld` accepte un
`<lastmod>` sur une fiche seulement s'il vaut la date déclarée, et refuse un mélange de fiches datées et non datées (3 tests
ajoutés). **Mesure** (sitemap construit) : 725 `<lastmod>` sur 742 URL, dont 684 fiches et 9 articles au 18/12/2026.

**Changelog v2.3.49 → v2.3.50** — **Accueil : gtag.js chargé après l'affichage, lien du logo nommé, deux verts foncés**
(relevé PageSpeed Insights de Pierre du 18/12/2026 ; `[verrou: layout.tsx, header.tsx, page.tsx]`). **GA4** : la bibliothèque
`gtag.js` (181 Ko) passe de `afterInteractive` à `lazyOnload` dans `layout.tsx` ; le script d'initialisation ne bouge pas et met
en file `config`, `set` et `page_view`, que la bibliothèque rejoue à son arrivée (vérifié en exécution : demande de `gtag.js`
après l'événement `load`, file complète à ce moment). ⚠️ Une visite fermée avant le chargement complet n'est plus comptée :
légère baisse possible des `page_view` à partir de cette date, à ne pas lire comme une baisse d'audience. Les pages statiques
(`public/js/analytics.js`) ne sont pas modifiées. **Logo** : `aria-label` (clé `a11y.home`, FR et EN) sur le lien d'accueil,
sans nom sous 640 px ; icône en `aria-hidden`. **Contraste** : `green-600` → `green-700` (sélecteur FR / EN, mot « Advisor »),
`tennis-green-600` → `700` (bouton principal de l'accueil) : 3,3:1 → 5,0:1 sur blanc. **Non fait** : feuille de style bloquante
et 11 Ko de polyfills (intégrés par Next 14, pas de réglage simple et sans risque).

**Changelog v2.3.50 → v2.3.51** — **Nouvel article FR et EN : « Lire la fiche d'une raquette : poids, tamis, RA, équilibre,
swingweight »** (ligne `2026-W50-3` de « TSA · Idées d'articles » ; Pierre, 18/12/2026, à l'oral : « Je serais quand même ravi
qu'ils décident d'un sujet là, qu'on puisse mettre en ligne un article d'ici ce soir » ; dossier
`docs/redaction/caracteristiques-raquette-ra-poids-equilibre.md`). **Hors circuit complet** : une seule session a tenu les trois
rôles, sans contradicteur, et sans pouvoir ouvrir de source externe ; l'article ne s'appuie donc que sur la base (162 raquettes au
18/12/2026) et sur le calcul du configurateur. Il ne traite ni les méthodes de mesure ni l'écart entre valeur constructeur et
mesure, que la ligne du comité demandait. Couvertures générées par script, graphique SVG tiré de la base, 21 valeurs produit
contrôlées par `redaction:valeurs`. **43 articles** au sitemap (23 FR, 20 EN).

**Changelog v2.3.51 → v2.3.52** — **Index du blog : le dernier article publié est toujours la première carte ; garde-fou**
(règle de Pierre du 18/12/2026 : « les derniers articles toujours en haut » ; constat en production à 17 h 03 UTC : l'article
publié le jour même était 15e de « Tous nos articles », daté « Décembre 2026 » ; `tsa-acquisition`). **Cause** : la PR #201
avait inséré la carte au milieu de la liste au lieu d'appliquer la règle écrite en tête de l'index (#190). **Corrigé**, FR et
EN : l'article du 18/12 est la grande carte, datée du jour ; les deux suivantes descendent d'un rang ; la troisième passe en
tête de la liste complète. **Garde-fou** dans `audit:jsonld` : la première carte de chaque index est l'article au
`datePublished` le plus récent, chaque article a une carte et une seule ; 4 tests ajoutés ; il échoue sur les index d'avant.

**Changelog v2.3.52 → v2.3.53** — **Pages anglaises : un bandeau unique, calqué sur celui de l'application, avec menu mobile**
(Pierre, 18/12/2026 : « le site anglais est mal foutu, il n'y a pas de menu déroulant dans la version mobile en haut », « le
bandeau du haut n'est pas le même », « aligne » ; `tsa-acquisition`). **Constat** : douze variantes de bandeau sur les 30 pages
EN écrites à la main et les 342 fiches générées ; une seule page avait un menu mobile, les rubriques disparaissaient sous
768 px. **Changé** : `scripts/en-products/en-header.mjs`, source unique, reproduit en HTML statique le bandeau de `header.tsx`
(logo, mêmes rubriques, sélecteur FR / EN, Premium, compte, bouton de menu sous 1024 px) ; lu par le générateur des fiches et
par `apply-en-header.mjs`, qui le pose dans les pages écrites à la main ; `npm run audit:en-header` échoue si une page porte un
autre bandeau. Seul le bloc `<header>` change. **Écarts assumés** avec le FR : le calculateur RCS (page EN seulement) reste à
côté de « Guides » ; bouton de thème seulement sur les pages qui chargent `theme.js` ; l'espace compte EN garde « My account »,
et « Sign Out » sur ses deux pages. Quatre exceptions d'`audit:blog-images` renouvelées, motif daté (bandeau seul, corps
inchangé). **Vérifié en exécution** (Chromium, 390 px, 32 pages) : un seul bandeau, menu ouvert puis refermé, `aria-expanded`
à jour, liens du bandeau valides. **Non vérifié** : le rendu stylé (Tailwind est chargé depuis un CDN inaccessible à la
session) : à regarder sur l'aperçu. **Non traité** : les articles FR du blog ont eux aussi un bandeau statique distinct.

**Changelog v2.3.25 → v2.3.26** — **Hybrides : un seul indice, celui que l'alerte lit, que le configurateur
affiche et que le PDF imprime ; contrôle 21 ter** (décision (b)+(a) de l'orchestrateur du 22/10/2026, Pierre ayant délégué ; limite (4)
de la v2.3.23 ; `tsa-core` ; **`[verrou: configurator/page.tsx]`** ; branche partie de la tête de la PR #130, `6d943a4`, non fusionnée :
**à fusionner après #130**). **Constat** : pour un montage hybride, la page affichait un « RCS Moyen » calculé à part (moyenne de
l'indice des montants, pris à la tension MOYENNE, et de celui des travers, deux arrondis) et le moteur alertait sur un autre indice
(rigidités pondérées 60/40, tension moyenne) : écart d'au moins 1 point dans 27 à 30 % des montages hybrides, palier « Très Ferme »
affiché sans alerte dans 0,03 à 0,45 % d'entre eux, « RCS Moyen 31,5 » à côté d'une alerte « indice 32 ». **Changé** : `advanced-rcs.ts`
exporte `setupFirmnessIndex`, source unique de l'indice d'un montage. Sans travers, rien ne change. Hybride : le plus haut du 60/40 et du
50/50 corrigé (chaque jeu de cordes à SA tension) ; la formule étant linéaire avant l'arrondi, c'est l'indice d'une rigidité égale à la
moyenne des deux plus 0,1 × max(0, montants − travers), à la tension moyenne, arrondi une seule fois ; l'alerte lit cet indice. Le
résultat porte `hybrid` : bornes (indices des montants seuls et des travers seuls, chacun à sa tension) et mention « estimation pour un
hybride, entre X et Y », ou « au-dessus des montants seuls (X) et des travers seuls (Y) » quand des montants plus rigides, montés moins
tendus que les travers, placent l'indice au-dessus des deux (0,17 % des hybrides à travers +2 kg ; l'indice n'est jamais ramené dans les
bornes, ce serait baisser l'indice que l'alerte lit). Les sous-scores gardent le 60/40. **Page** : plus aucun `calculateRCS` ; `rcsData`
lit `standardAdvancedRcs` ; « Indice RCS » remplace « RCS Principal », « RCS Travers » et « RCS Moyen » ; pour un hybride, lignes
« Montants seuls (24 kg) », « Travers seuls (22 kg) » et la mention sous l'indice ; le palier, l'indice enregistré (`rcsScore`) et le
`rcs_score` de `configurator_result_view` et `configurator_complete` lisent le même entier, affiché sans décimale (« 32 » au lieu de
« 32.0 »). **PDF** : la mention s'imprime sous « Indice de fermete », coupée à la largeur de l'encart ; `recomputeRcs` compte le travers.
**Mesure** (sorties brutes dans la PR) : grille du contrôle 5, sans travers, identique (alertes, indices, textes ; 7,12 % / 23,25 %) ;
grille d'hybrides (129 raquettes, 170 cordages composants, hybrides prémontés exclus, montants de 18 à 28 kg, travers à −2, 0 et +2 kg,
66,7 millions de montages pondérés) : **0 alerte disparue**, alertes ajoutées 0,22 à 0,41 % des hybrides (standard) et 1,07 à 1,60 %
(bras sensible), toutes par l'indice ; 0 palier « Très Ferme » sans alerte ; indice = arrondi exact, calculé en entiers, du plus haut des
deux formes sur tous les montages. **GA4 : rupture de série** (voir §2). **Non traité** : les hybrides prémontés (fiches de type
« Hybrid », rigidité de la fiche) ; `calculateCompatibility` ignore toujours le travers ; les configurations déjà enregistrées gardent
leur `rcsScore` de sauvegarde (le PDF le donne comme valeur historique). **Contrôles** de `audit:ratings` : 21 (e) (la page affiche
l'indice du moteur, sans second calcul), 21 bis (d) (indice imprimé = indice du moteur = indice cité par l'alerte, cinquième PDF), 21 ter
(grille d'hybrides et quatre montages construits, 13 tests négatifs) ; `audit:ratings` passe d'environ 7 à 34 s.

**Changelog v2.3.24 → v2.3.25** — **Allégation de santé retirée du champ `proUsage` du Tecnifibre Triax** (audit des textes
réécrits le 11/10, relevé du 21/10/2026 ; arbitrages délégués par Pierre à l'orchestrateur ; `tsa-core`). **Constat** :
`tecnifibre-triax.proUsage` valait « Recommandé en sortie de tendinite / tennis elbow », une recommandation médicale sans source
(charte F7, règle 2), pas un usage professionnel. Elle s'affichait sur la fiche FR (« Usage professionnel : … »), sur la carte du
catalogue FR et, via `pro_usage` de `catalog.json`, sur la carte du catalogue EN et dans le comparateur EN (la fiche EN générée
l'écartait déjà). Aucun contrôle ne la voyait : le contrôle 19 ne lit que `description`, `audit:claims` exclut `src/data`.
**Changé** : le champ est retiré de cette fiche (il est optionnel dans `TennisString`) ; aucune autre fiche, valeur, note, formule,
seuil ni alerte touchés. **Vérifié en exécution** : HTML prérendu de `/tennis-strings/tecnifibre-triax`, le bloc « Usage
professionnel » disparaît (la description est suivie de la section « Caractéristiques », sans paragraphe vide), « tendinite » 2 → 0 ;
page catalogue prérendue 1 → 0 ; `catalog.json` : `pro_usage` `null` (15 cordages en portent un, 16 avant) ; fiche EN identique à
l'octet ; `type-check` et `build` exit 0, `audit:claims` 0 échec (87 avertissements, comme sur `main`), `audit:ratings` exit 0,
`audit:all` 10 contrôles verts sur 12, comme sur `main` (`style-contrast` : les 3 constats connus de `pricing/page.tsx` ;
`security` : `npm audit`). **Limites** : aucun contrôle ajouté (l'extension du contrôle 19 à tous les champs texte des fiches
viendra avec la PR de textes) ; pages EN non rendues dans un navigateur (elles lisent `pro_usage`, désormais `null`).

**Changelog v2.3.23 → v2.3.24** — **PDF : la méthodologie imprimée cite les deux seuils d'alerte bras et dit lequel le document
applique ; contrôle 21 bis** (option C de l'arbitrage n° 1 de la PR #124, retenue par Pierre le 11/10/2026 sur la recommandation de
`tsa-core` ; `tsa-core`). **Constat** : un PDF exporté du compte est recalculé depuis une configuration ENREGISTRÉE, qui ne porte pas la
déclaration « bras sensible » (rien n'est enregistré) : il applique le seuil standard et n'a donc aucune alerte aux indices 32 à 34, alors que
la page en aurait une pour un bras sensible ; rien ne le disait au lecteur du PDF. **Changé** : une puce de la méthodologie, imprimée dans TOUT
PDF (avec ou sans analyse avancée) : « Alerte bras : dès l'indice 35 (profil standard), dès 32 si le bras est déclaré sensible dans le
configurateur (déclaration non enregistrée). Ce PDF applique le seuil 35 : en cas de bras sensible ou de douleur, reportez-vous au seuil 32 et
consultez un professionnel de santé si la douleur persiste. » ; si l'appelant fournit la déclaration (`options.armSensitive`), elle dit « Ce PDF
a été établi pour un bras sensible déclaré : seuil 32 appliqué » : elle ne peut pas annoncer un profil que le document n'a pas appliqué. Faits
seulement, aucune promesse de protection (charte F7). Rien n'est enregistré : `StoredConfiguration` et `SavedConfiguration` inchangés. **Les
seuils ne sont pas recopiés** : `advanced-rcs.ts` exporte `ARM_ALERT_RCS = { sensitive: 32, standard: 35 }`, miroir des littéraux de `armRisk`
(laissés en clair parce que `scripts/blog-covers/build-rigidite-figures.mts` les relit par expression régulière) ; `buildConfigurationPdfData` les
lit et les transmet (`armAlert: { standardAt, sensitiveAt, sensitiveApplied }`, champ obligatoire de `ConfigurationPdfData`) ; `pdf-export.ts`
n'imprime que ce qu'il reçoit. **Inchangés** : formule, seuils, second filet « confort », textes d'alerte, page du configurateur, aucune donnée,
taux d'alerte (standard 7,12 %, sensible 23,25 %). **Contrôle 21 bis** de `audit:ratings` : (a) `ARM_ALERT_RCS` = seuils sondés dans
`calculateAdvancedRcs` ; (b) le constructeur lit `ARM_ALERT_RCS` (analyse syntaxique : ni littéral, ni profil annoncé différent de celui passé au
moteur) ; (c) la ligne figure une fois, dans la méthodologie, dans le texte imprimé de 4 PDF (export du compte, hybride, bras sensible déclaré,
sans analyse avancée), avec les seuils du moteur, le profil réellement appliqué et le renvoi vers un professionnel de santé, sans allégation ;
25 tests négatifs (constantes, moteur, texte imprimé, données, exporteur rechargé depuis son source, constructeur) détectés, 3 témoins positifs
acceptés ; **il échoue sur les fichiers d'`origin/main`** (29 constats dont 11 de fond). **Vérifié en exécution** : la VRAIE fonction avec le VRAI
jsPDF 2.5.2 (jsDelivr, empreinte sha256 identique à celle publiée), 81 PDF écrits, texte extrait par PyMuPDF : ligne entière sur une seule page,
après le titre, avant la puce suivante, pieds de page « Page k/N » corrects, accents rendus, seuils = sondage du moteur ; balayage de 0 à 76 lignes
de remarques (la ligne passe entière à la page suivante à 22 lignes, puis à 76) ; rendu visuel relu. `type-check`, `build` et `audit:claims`
verts. **Limites** : (1) le PDF du compte n'est toujours pas établi pour un bras sensible (le compte ne connaît pas la case) : la ligne informe,
elle n'alerte pas ; reste l'option B (case équivalente sur l'export du compte, interface hors du périmètre de `tsa-core`) ; (2) l'export réel
depuis l'interface du compte (premium et base) n'est pas exercé, la fonction et son rendu le sont ; (3) les autres puces statiques de la
méthodologie sont écrites sans accents (historique) ; celle-ci, comme la puce des notes /10, en porte : Latin-1, rendu vérifié.

**Changelog v2.3.22 → v2.3.23** — **Configurateur FR : le bras sensible se déclare (case facultative), l'alerte dès l'indice 32
devient atteignable ; rien n'est enregistré ni envoyé ; contrôle 21** (décision de l'orchestrateur du 11/10/2026, Pierre ayant
délégué ; arbitrage n° 1 de la v2.3.21 ; `tsa-core` ; **`[verrou: configurator/page.tsx]`**, commits séparés, révocables un à un ;
l'ajout d'un champ à l'interface dépasse le périmètre habituel de `tsa-core`, il est ici explicitement délégué). **Constat** :
l'alerte bras « dès 32 pour un bras sensible, dès 35 sinon » (`advanced-rcs.ts`) était **inatteignable depuis le configurateur
français** : `configurator/page.tsx` et `pdf-configuration-data.ts` appelaient `calculateAdvancedRcs` sans `profile`
(`armSensitive` valait toujours `false`) et la page n'avait aucun champ pour déclarer une douleur. Un visiteur ayant déjà eu mal au
coude n'avait donc aucune alerte entre les indices 32 et 34, alors que `getStringRecommendation`, la charte F7, les moteurs statiques
EN et les articles disent « dès 32 » ; le configurateur EN, lui, pose le profil `tennis_elbow` à la déclaration d'une douleur.
Reproduit en exécution avant correction (Chrome, Wilson Blade 98 16x19 v9 + Luxilon ALU Power, 24 / 22 kg) : indice 32,0, palier
« Ferme », aucune alerte. **Changé** (`configurator/page.tsx`) : **(1) la case**, en tête de la carte de configuration, visible dès
le premier affichage sans rien déplier : « Bras sensible ou douleur au coude / à l'épaule », aide factuelle « Active l'alerte bras
dès l'indice 32 au lieu de 35. Cette information n'est ni enregistrée ni envoyée. Douleur persistante : consultez un professionnel
de santé. » (constantes `ARM_SENSITIVE_LABEL` et `ARM_SENSITIVE_HELP`, relues par le contrôle 21) ; case native (Tab, Espace, clic sur
le libellé, zone de 44 px, aide liée par `aria-describedby`, anneau de focus) ; **état en mémoire du composant** (`useState(false)`) :
jamais dans `formData` (donc jamais dans la charge utile de `saveConfiguration`), ni en localStorage, ni dans le compte, l'URL ou un
cookie ; elle alimente `profile: { armSensitive }` du calcul affiché et rien d'autre. **Elle n'abaisse que le seuil** (35 à 32) : le
texte de l'alerte « sensible » et celui de l'alerte standard sont ceux du moteur, inchangés ; l'alerte reste hors du bloc flouté
(visible de tous, premium ou non). **(2) GA4** : `arm_warning_shown` suit l'alerte du profil STANDARD (un second calcul,
`armSensitive: false` en dur), pas l'alerte affichée : `arm_sensitive` vaut toujours `false` et, surtout, un événement émis à l'indice
32-34 (seuil réservé au bras sensible) aurait révélé la déclaration par déduction (GA4 est chargé sans consentement, « bras sensible »
est une donnée de santé potentielle). Contrepartie assumée : GA4 ne compte pas les alertes que la seule déclaration déclenche (les
afficher reste vérifié par le contrôle 21 et en exécution). `analytics.tsx` (périmètre `tsa-measure`) n'est pas modifié. **(3) légende**
« Tennis Elbow » de la colonne de droite : « Prudence au-delà de 32 » devient « Prudence dès 32 (alerte si bras sensible déclaré) »
(l'alerte se déclenche À 32, pas après ; le seuil de 35 est inchangé ; hunk révocable à part). **`pdf-configuration-data.ts`** :
`buildConfigurationPdfData(config, options)` avec `PdfAnalysisOptions.armSensitive` (défaut `false`), transmis au moteur ;
`StoredConfiguration` ne gagne aucun champ. **Inchangé, vérifié** : `advanced-rcs.ts` (formule, seuils 32 et 35, second filet
« confort » < 55 / < 45, textes des alertes), `analytics.tsx`, la sauvegarde ; sans case cochée, comportement identique à la v2.3.22.
**Mesure** (grille du contrôle 5, 138 546 montages) : taux d'alerte du contrôle 5 **inchangés**, standard 7,12 %, sensible 23,25 %.
Ce que la case rend atteignable : 23,25 % de la grille alertés pour un bras sensible déclaré, dont 15,73 % dans la bande 32-34
(21 799 montages, dont 622 que le profil standard alerte aussi par le second filet), 0,85 % sous 32 par le seul second filet confort et
6,67 % dès 35 ; **16,13 % de la grille (22 341 montages) ne reçoit une alerte que par la déclaration**. **Contrôle 21** de
`audit:ratings` : (a) tout appel à `calculateAdvancedRcs` de la page et du PDF passe `profile.armSensitive`, la page le relie à un
`useState(false)` modifié par une case nommée et décrite, le PDF le tire d'un paramètre de sa fonction ; (b) le vrai moteur, sur la
grille réelle, alerte dès 32 pour `armSensitive: true`, avant 35 pour `false` seulement par le second filet confort (seuils 55 et 45
inchangés), traite l'absence de profil comme `false`, ne laisse la déclaration changer que l'alerte, et garde le texte des deux
alertes ; (c) `trackArmWarningShown` reçoit `false`, l'événement n'est piloté par aucun résultat qui dépend de la déclaration, la
variable n'a que des usages autorisés (profil du moteur, case, dépendances), aucun champ « bras » dans la charge utile, `SavedConfiguration`
ni `StoredConfiguration`, aucun localStorage, cookie ou URL dans la page ; (d) le texte d'aide cite les seuils sondés du moteur, renvoie
vers un professionnel de santé, ne promet aucune protection et dit « ni enregistrée ni envoyée ». 36 tests négatifs (21 sur la page, 6 sur
le PDF et l'enregistrement, 9 sur le moteur rechargé depuis son source) détectés, 5 témoins positifs acceptés ; **il échoue sur les
fichiers d'`origin/main`** (33 constats, dont 5 de fond : appel sans profil à la ligne 206, aucun état relié, événement GA4 non piloté par
le profil standard, PDF sans profil à la ligne 181, texte introuvable). Les fins de ligne sont normalisées à la lecture (Windows écrit des
CRLF dans l'arbre de travail, `core.autocrlf`). **Vérifié en exécution** (Chrome, Playwright, `channel: 'chrome'`, GA4 neutralisé, 1280 et
390 px, clair et sombre) : parcours complet FR sur sept montages (indices 31, 32, 33, 34, 38, un montage dont l'alerte standard vient du
seul second filet, un dont l'alerte sensible vient du second filet sous 32), sans puis avec la case, puis décochée : alerte absente /
présente / retirée comme attendu, texte exact du moteur, indice affiché inchangé ; alerte ni floutée ni `aria-hidden` pour un visiteur
non premium (paywall présent) et pour un compte premium simulé ; flux GA4 (`dataLayer`) et requêtes réseau **identiques** avec et sans la
case (jamais cochée, cochée avant, cochée puis décochée, cochée et laissée), aucun `arm_sensitive: true`, aucune requête non GET ;
localStorage, sessionStorage, cookie, URL, IndexedDB inchangés par la case, rien dans la configuration enregistrée, case décochée après
rechargement ; clavier (Tab atteint la case juste après « Retour à l'accueil », Espace coche et décoche, Maj+Tab revient, l'arrêt suivant est
l'en-tête « Nom de la Configuration »), nom accessible, description, aucun débordement à 390 px, contrastes 14,7:1 (libellé) et 4,8:1 (aide)
en clair, 13,4:1 et 8,1:1 en sombre. **Instrument validé** : la même suite contre une page fautive simulée côté navigateur (faux événement
`arm_sensitive: true` et écriture en localStorage au changement de la case) échoue sur 13 contrôles, exactement ceux visés. `npm run build`
exit 0 (`/configurator` 11,8 à 12,1 kB, First Load JS inchangé à 152 kB), `type-check` exit 0, `audit:claims` 0 échec, `audit:all` 10 contrôles
verts sur 12 (restent `style-contrast`, les 3 constats connus de `pricing/page.tsx`, et `security`, un `npm audit` sur des dépendances :
aucun lien avec cette PR). **Limites et à arbitrer** : (1) **le PDF** n'est exporté que depuis `account/configurations`, à partir d'une
configuration enregistrée, donc sans l'état de la page : un PDF exporté de là applique le seuil standard même si la case était cochée (le
paramètre existe, aucun appelant ne le renseigne) ; options : une case équivalente sur l'export du compte, ou une ligne de méthodologie du PDF
qui cite les deux seuils (propriétaire : `pdf-export.ts`) ; (2) **GA4** : voir (2) ci-dessus, l'alternative (événement suivant l'alerte
affichée) est une ligne mais révèle la déclaration par déduction ; (3) **le texte d'aide dit « dès l'indice 32 »**, exact pour le seuil
d'indice ; le second filet confort (note < 55 pour le bras sensible, 0,85 % de la grille) peut déclencher l'alerte sous 32, comme il déclenche
déjà celle du profil standard sous 35 (0,45 %) ; (4) **hybrides** (préexistant, non traité) : « RCS Moyen » affiché (moyenne des RCS du montant et du
travers) et indice du moteur avancé (rigidité pondérée 60/40, tension moyenne), lu par les alertes et cité dans leur texte, diffèrent d'au
moins 1 point dans 27,5 % des montages hybrides (écart maximal 2,5) et le verdict au seuil 32 diffère dans 2,5 % d'entre eux (0,1 % au seuil
35) : un montage hybride peut donc afficher « RCS Moyen 31,5 » et une alerte « indice 32 » ; (5) les articles qui citent « dès 32 pour un bras
sensible » pourraient mentionner la case (`tsa-redacteur`) ; (6) `← Retour à l\'accueil` s'affiche avec sa barre oblique inverse (JSX,
préexistant, hors périmètre) ; (7) 1 erreur console préexistante à 1280 px, une 404 de préchargement `/blog?_rsc=` par la navigation du header,
identique avant et après. Diff : 117 lignes ajoutées au code (page 101, PDF 16), 615 au contrôle, 78 à ce fichier (au-delà des 400
lignes du §6 ; découpable en deux PR sur les commits séparés : la case et le PDF d'un côté, le contrôle de l'autre).

**Changelog v2.3.21 → v2.3.22** — **Données structurées des articles : un logo d'éditeur qui existe, un
FAQPage identique à la FAQ affichée, un sitemap qui dit la vraie date ; garde-fou `audit:jsonld`** (demande de l'orchestrateur du
11/10/2026 ; relevé O-8 de `tsa-pigiste` ; `tsa-acquisition`). **Constat** : trois défauts silencieux. **(1) Logo** : le
`publisher.logo` de 11 articles (9 FR, 2 EN) pointait vers `/logo.png` (10) ou `/assets/logo.png` (1) : HTTP 404 en production
(vérifié le 11/10/2026), une URL devinée (règle 4). Remplacé par `/apple-touch-icon.png` (200, image/png, 180 × 180, l'icône que
`layout.tsx` et `manifest.ts` déclarent déjà), `width` et `height` ajoutés. **(2) FAQPage** : sur 15 pages, 44 questions dont la
question ou la réponse balisée n'est pas ce que la page affiche : 21 réponses abrégées, reformulées ou prolongées dans 5 articles
et 4 FAQ n° 1 (relevés de `tsa-pigiste`, O-8), 12 questions de trois pages (`jauge-cordage-tennis` : 4 questions absentes du texte
; `plan-de-cordage-tennis` : 4 ; `nouveautes-equipement-tennis-2025-2026` : 4, aucune FAQ affichée), et 7 que seul le contrôle a
trouvées (`tennis-string-pattern` EN 3, `tennis-string-tension-cold-weather` EN 1, `faq.html` EN 3). **Corrigé dans le JSON-LD, le
texte affiché n'est pas touché** : 26 réponses réécrites mot pour mot sur l'affichage (10 pages) ; les FAQPage de
`jauge-cordage-tennis` (3 questions), `plan-de-cordage-tennis` (3) et `tennis-string-pattern` EN (4) reconstruits depuis leurs
questions affichées (la quatrième de `jauge` et de `plan-de-cordage`, « quelle jauge / quel plan utilisent les pros », n'existait
qu'en JSON-LD et disparaît) ; le bloc de `nouveautes-equipement-tennis-2025-2026` retiré (aucune FAQ affichée) ; `faq.html` EN :
la réponse n° 1 reprend à l'octet près la modification de la PR #120 (affichage et JSON-LD), pour que les deux PR fusionnent dans
n'importe quel ordre, la question 2, « Is registration free? », qui n'est pas affichée, est remplacée par la question affichée, «
Is the website free? », avec sa réponse, et la question 3 est retirée du JSON-LD (la réponse affichée est une liste à emoji, les
prix sont dans une autre question). **`dateModified` inchangé** (rien d'affiché n'a changé : le rédacteur date le corps) ; 8
empreintes d'`audit:blog-images` renouvelées, motif daté (comme en PR #102 et #116). **(3) Sitemap** : `lastModified: now` donnait
la date du build (2026-10-11T09:00:24Z en production) aux 666 URL, ce que les moteurs lisent comme « tout a changé à chaque
déploiement ». Deux tables `BLOG_ARTICLES` et `EN_BLOG_ARTICLES` (`slug`, `modified`) portent le `dateModified` du JSON-LD de
chaque article ; 33 `<lastmod>`, tous sur des articles ; aucune autre URL n'en porte (aucune date de modification n'est établie
pour les routes de l'application, les index du blog et les 308 fiches produit : une date absente vaut mieux qu'une date fausse).
**Les 666 `<loc>` sont identiques à ceux de la production** (comparés dans l'ordre sur la sortie du build). **Garde-fou** `npm run
audit:jsonld` (`scripts/qa-jsonld.mjs`, **périmètre `tsa-measure`, signalé dans la PR**, ajouté à `audit:all`) : (a) toute URL de
logo du site pointe vers un fichier de `public/` ; (b) pour chaque FAQPage, la question et la réponse figurent en entier dans le
texte affiché, après la question (mêmes mots, du début à la fin d'un bloc ; entités, espaces insécables, apostrophes
typographiques et emoji ne comptent pas) ; (c) chaque date `modified` de `sitemap.ts` est le `dateModified` de l'article, tout
article y figure, aucun `new Date()` sans argument ; et, si le build est présent, seules des URL d'articles portent un
`<lastmod>`, à la bonne date. Exceptions : liste explicite, datée, motivée, vide à ce jour ; une exception inutilisée échoue. 27
altérations détectées, 16 témoins acceptés, 1 cas en AVERT ; **le contrôle échoue sur `origin/main`** (616a72e : 58 échecs) ; 8
mutations de vraies pages (réponse prolongée, reformulée, mot changé à l'affichage, logo remis en 404, date fausse, `new Date()`)
détectées puis annulées. **Vérifié en exécution** (Chrome, Playwright, 1280 et 390 px, 56 vérifications) : la parité est mesurée
AUTREMENT que par le contrôle, dans le DOM rendu, accordéons dépliés, en blocs exacts, sur 28 pages et 127 questions : 0 écart (la
même sonde sur la production en trouve 40, soit les 44 moins les 4 de `nouveautes-equipement-tennis-2025-2026`, hors de sa liste)
; logo servi en 200 ; réponse n° 1 de la FAQ EN dépliée au clic = JSON-LD ; sitemap servi : 666 URL, 33 `<lastmod>`. ⚠️ **Limites
et listé, non modifié** : le contrôle compare le sitemap au JSON-LD de l'article, pas le JSON-LD au corps : un article retouché
sans mise à jour de `dateModified` garde son ancienne date (c'est la discipline du rédacteur) ; `cordage-terre-battue.html:44`
déclare `/icon.svg` (200, un SVG) comme logo, laissé ; les affirmations qui n'étaient qu'en JSON-LD (jauges de Nadal, Alcaraz et
Federer ; plans de cordage des pros, FR et EN ; Tsitsipas et l'Open d'Australie) ne sont plus déclarées, ces pages ne les
affichent pas : à ré-écrire, avec une source vérifiée par `tsa-pigiste`, par `tsa-redacteur` si elles doivent revenir ; le JSON-LD
de `cordage-mono-vs-multifilament.html` reprend désormais mot pour mot le texte affiché, dont « protéger le bras » et « ménageant
le bras » (l. 656-657, relevés par `audit:claims` de la PR #120) : le corps reste au rédacteur, le JSON-LD suivra et le contrôle
l'y oblige.

**Changelog v2.3.20 → v2.3.21** — **Moteur statique EN : l'alerte bras se déclenche dès 32 pour les profils à bras sensible déclaré
(règle 2)** (décision de l'orchestrateur du 11/10/2026, Pierre ayant délégué ; arbitrage n° 1 de la v2.3.19 ; `tsa-core`). **Constat** :
`evaluateForProfile` ne renvoyait le verdict `risque_sante` (« tennis elbow risk ») qu'à partir de l'indice 35, même pour le profil que
le configurateur EN pose quand le visiteur déclare une douleur (« Sensitive arm » ou « Fragile shoulder » → `tennis_elbow`, lu dans la
page et constaté en exécution) et pour `reeducation` et `senior` (sélecteur de la calculatrice), alors que `advanced-rcs.ts` alerte dès 32
pour un bras sensible. Entre 32 et 34 ces trois profils recevaient « trop_rigide » (« Index above the profile range »), un verdict de
plage, pas une alerte. **Changé** (moteurs EN et FR) : drapeau `armSensitive` sur les 9 profils (vrai pour `reeducation`, `tennis_elbow`,
`senior`), constante `HEALTH_ALERT_SENSITIVE_RCS: 32` et un verdict `risque_sante` pour ces profils dès 32 (« Firm setup (index 32): tennis
elbow risk for a sensitive arm », suggestion qui cite les deux seuils) ; les six autres profils restent à 35. **Inchangé, vérifié** :
formule, bornes, niveaux et zones, `getHealthWarning` (orange 32-34, rouge dès 35), verdict et texte dès 35 ; sur RCS 0-60 × 9 profils, 9
verdicts seulement changent (3 profils × RCS 32, 33, 34 : `trop_rigide` → `risque_sante`). **Contrôles** : le 9 est étendu (chaque profil
reçoit `risque_sante` de son seuil à RCS 45, 32 pour les trois profils sensibles et 35 pour les six autres ; drapeaux attendus ; le profil
que la page configurateur pose pour une douleur déclarée est à bras sensible ; 14 + 3 tests négatifs dont « seuil remis à 35 pour
`tennis_elbow` ») et le 20 suit (seuil par profil, `HEALTH_ALERT_SENSITIVE_RCS` = seuil sondé, le verdict sensible cite 32 et 35 ; 60 tests
négatifs, 18 témoins) ; le sondage des seuils est factorisé (`probeArmAlert`). Sur les moteurs d'`origin/main` le contrôle 9 échoue (18
constats par moteur : les 9 verdicts de 32 à 34 des trois profils sensibles et les 9 drapeaux absents). **Mesure** : le moteur EN n'est pas dans la grille du contrôle 5 (celle du configurateur FR), aucun taux d'alerte de la grille
ne bouge ; ce qui change est le verdict d'un profil à bras sensible entre 32 et 34. **Vérifié en exécution** (Chrome, `/en/rcs-calculator.html`
profil « Tennis elbow » puis « Club player », `/en/configurator.html`, RCS 31 / 32 / 34 / 36, moteur d'`origin/main` servi par interception
pour comparer) : à 31 et à 36 rien ne change ; à 32 et 34 l'alerte orange est inchangée et le verdict passe de « Index above the profile
range » à « tennis elbow risk for a sensitive arm » ; le profil « Club player » reste sans alerte à 32 et 34 ; le parcours réel du
configurateur pose `tennis_elbow` pour « Sensitive arm » comme pour « Fragile shoulder ». ⚠️ **Dépendance de fusion (règle 2)** : `statusColors`
des deux pages ignore `risque_sante` (correction par `tsa-acquisition`) ; tant qu'elle n'est pas fusionnée, ce verdict s'affiche en vert
sur `configurator.html` (rouge avant, pour « trop_rigide ») et sans couleur sur `rcs-calculator.html` : fusionner la correction des pages
avant ou avec cette PR. ⚠️ **À arbitrer** : le configurateur FR n'applique jamais le seuil 32 : ni `configurator/page.tsx` ni
`pdf-configuration-data.ts` ne passent `profile` à `calculateAdvancedRcs` (`armSensitive` vaut `false`) et la page ne propose aucun champ pour
déclarer un bras sensible ; l'alerte FR est donc à 35 pour tous les visiteurs, alors que `getStringRecommendation` et la page disent « dès 32
pour un bras sensible ». Le moteur le prévoit, aucune interface ne l'active.

**Changelog v2.3.19 → v2.3.20** — **Allégations de santé et claims faux retirés des pages, des
métadonnées et des dictionnaires ; verdict d'alerte en rouge ; garde-fou `audit:claims`** (demande de l'orchestrateur du
11/10/2026, complétée après la PR #121 de `tsa-core` ; relevés de `tsa-core` et de `tsa-pigiste` ; `tsa-acquisition` ;
**`[verrou: layout.tsx, page.tsx, configurator/page.tsx]`**, commits séparés, révocables un à un). **Constat** : l'interface
promettait ce que le produit ne tient pas. Les plus graves : la carte de l'accueil FR affichait « Confortable, 23 » pour Wilson
Blade 98 v9 + Luxilon ALU Power à 24 kg, dont l'indice RCS est **32** (palier « Ferme ») ; **à RCS 38, le verdict « tennis elbow
risk » du configurateur EN s'affichait dans le vert du statut « optimal » et, sur le calculateur EN, sans couleur (classe
`undefined`)** : `statusColors` ne connaissait pas `risque_sante` (règle 2) ; la FAQ et le calculateur EN donnaient le RCS « de 0 à
100 », avec « 30 à 60 : équilibre » et « bas : idéal pour les bras sensibles », alors que l'échelle va de 11 à plus de 40 et que
l'alerte commence à 35 ; la carte du blog EN promettait de « prévenir ou soulager » le tennis elbow ; « Base de données complète —
Specs vérifiées et tenues à jour » (RA absent de 29 fiches, équilibre de 91), « recommandations IA » (aucune IA), « des milliers de
joueurs » (28 à 43 humains par mois), « score de confort objectif », « parfaits pour votre style de jeu », « RCS Optimal ». **Corrigé**
(textes et couleurs seulement ; aucune donnée, note, formule, seuil ni logique de moteur touchés) : `dictionaries.ts` (FR et EN, 10
clés chacun), métadonnées de `layout.tsx` (description, Open Graph, Twitter), de `manifest.ts` et de `configurator/layout.tsx`, légende
« RCS Optimal / RCS Moyen » du configurateur (« Palier Confortable : RCS de 20 à 25 »), 9 pages EN statiques, dont la réponse n° 1 de la
FAQ EN (visible et JSON-LD réécrits à l'identique : indice de fermeté, cinq paliers, aucune échelle 0-100). **Verdict `risque_sante`** :
`configurator.html` et `rcs-calculator.html` lui donnent le rouge de l'alerte (`bg-red-50 border-red-400 text-red-900`) ; un statut
inconnu devient gris, jamais le vert d'« optimal » ; vérifié dans Chrome à RCS 38 (profils club et pro : rouge), 33 (club : rouge
« au-dessus de la plage », alerte orange) et 12 (club : bleu, aucune alerte), 1280 et 390 px. **`rcs-calculator.html`** : les trois
options du sélecteur de profil deviennent « Very low index (RCS 11 to 22) », « Low index (RCS 11 to 24) », « Low-to-mid index (RCS 22
to 26) » (les plages que le moteur dit lui-même, **clés inchangées**), la phrase « Based on research by Brody (1987), Hennig (1992),
Kawazoe (1997) » et la colonne de références du pied de page, non vérifiées (règle 4), sont retirées (la colonne devient « Help » et
renvoie à la FAQ), le repère « D5 - Balanced Flexible / Average club level » affiché avant le premier calcul devient neutre.
**`configurator.html`** : « Fragile shoulder » devient « Sensitive shoulder », « RCS Score - Arm Comfort » (et son 🩺) « RCS Score -
Firmness Index », le JSON-LD ne dit plus « arm comfort », les phrases de lecture de l'indice et les raisons des recommandations
citent l'indice, ses seuils et les critères réels du code (catégorie, RA, familles de cordages, tri par note) au lieu de
superlatifs (« Optimal control », « maximum precision », « protects the arm »…). **Icône** : le stéthoscope n'est plus l'icône du RCS
(18 occurrences sur 9 pages EN : navigation, tuiles, boutons, titres du configurateur et du calculateur ; navigation de l'index
du blog FR ; étiquette « RCS for each » de l'index EN) : remplacé par 📏 ; restent « 🩺 Diagnostic », « 🩺 Santé », « 🩺 Symptôme → action » (rubriques, pas le RCS) et, dans les
articles, 12 occurrences devant « RCS » (navigation, boutons : propositions au rédacteur). **Aperçu de l'accueil** : l'indice, le
palier et la jauge sont CALCULÉS par `calculateRCS` (le couple Blade 98 / ALU Power est conservé : « Ferme 32 », en orange, jauge sur
la plage 11-44 mesurée le 11/10/2026 sur le catalogue) ; le choix du couple montré reste une décision éditoriale de Pierre (constante
`PREVIEW` de `page.tsx`). **Garde-fou** `npm run audit:claims` (`scripts/qa-claims.mjs`, **périmètre `tsa-measure`, signalé dans la
PR**, ajouté à `audit:all`) : 29 motifs en trois classes (santé 14, faux 11, absolu 4), lus dans le texte visible, les attributs, le
JSON-LD, les scripts en ligne et le code (chaînes, JSX, `metadata`, dictionnaires) ; ÉCHEC sur les pages publiques, les deux index
du blog, le code de `src/` qu'une route atteint, les gabarits EN et **le moteur statique de `public/js`** (`JS_SEVERITY = 'fail'`
depuis la fusion de #121 ; une seule exception datée, l'alerte « joint stress » que `tsa-core` a conservée par décision, à retirer
dès que le texte change) ; AVERT sur les articles du blog (fact-check de `tsa-pigiste`, corps de `tsa-redacteur`) et sur le code
qu'aucune route n'atteint ; **contrôle d'affichage des verdicts** : chaque statut du moteur a une couleur dans les tables
`statusColors` / `textColors` des pages EN, `risque_sante` est rouge, un statut inconnu ne se replie jamais sur le vert d'« optimal » ;
181 altérations détectées et 95 témoins acceptés, dont tous les avertissements de risque. **Il échoue sur `origin/main`** (616a72e :
129 échecs, dont les 3 tables de couleurs). **Listé, non traité** : 83 motifs dans 21 articles du blog (`node scripts/qa-claims.mjs
--all`, dont 12 icônes 🩺 et 14 dans des `<head>` : propositions à `tsa-redacteur` et `tsa-pigiste`), 4 dans un composant sans import
(`how-it-works.tsx`). Hors motifs, vus et non modifiés : `rcs-calculator.html` (curseur de la jauge à `rcs %` sur un axe 0-100 alors
que l'indice va de 11 à 44 : logique, `tsa-core`) ; moteur EN, profil pro à RCS 33 : verdict « optimal » vert sous l'alerte orange, et
suggestions de profil de plus de 20 kg (« Raising the tension by 28 kg ») : logique de `tsa-core`, déjà à son arbitrage ;
`compare.html:291` (« Choose a lower RA if you have arm issues » : conseil de santé) ; `premium.html:197` (« Guaranteed response within
24h ») et `faq.html:42, 155, 215` (« 1 free RCS calculation » contre la note de `premium.html` : « the RCS calculator … stay free ») :
`tsa-revenue` ; `pricing/page.tsx:61` (« Catalogue complet ») ; `dictionaries.ts:30` (« base mise à jour », sans date) ; `layout.tsx:154`
(`SearchAction` vers `/search`, route inexistante, hors chaînes de metadata).

**Changelog v2.3.18 → v2.3.19** — **Textes des moteurs statiques du RCS : plus aucune allégation thérapeutique ou protectrice, des
descriptions tirées de l'indice et des seuils d'alerte réels** (décision de l'orchestrateur du 11/10/2026, Pierre ayant délégué les
arbitrages ; relevé de `tsa-core` pendant la PR #119 ; `tsa-core`). **Constat** : `public/js/rcs-calculator-en.js` (chargé par
`configurator.html`, `rcs-calculator.html` et `setups.html`) et sa jumelle `rcs-calculator.js` (aucune page ne la charge) portaient les
allégations médicales les plus graves du dépôt, sans source médicale (charte F7, règle 2) : « Post-injury rehabilitation », « Chronic
tennis elbow », « Seniors / Fragile arm », « Therapeutic Comfort Zone », « Maximum arm protection », « Absolute priority on joint health »,
« prevent injuries », « without risk of aggravation. Recommended under medical supervision », « significantly reduces stress transmitted
to the arm », « Wear a support elbow brace », « Consult a physiotherapist for an adapted recovery program », cibles « Seniors with
arthritis » et « Post-surgery », profils nommés par pathologie, icône d'hôpital. **Textes seulement, aucun calcul touché** : le squelette
syntaxique de chaque moteur (tout sauf le contenu des chaînes) est identique à celui d'`origin/main` (comparaison par arbre syntaxique ;
trois altérations volontaires — constante de la formule, seuil d'alerte, plage d'un profil — détectées) ; 134 chaînes changent en EN et
136 en FR, sur 279 ; clés, bornes, couleurs, formule, seuils et verdicts d'alerte identiques ; parité exacte avec `calculateRCS` sur 138 546
combinaisons. **Ce que disent maintenant les niveaux** : chacun des 10 niveaux et des 5 zones porte sa plage (« RCS 24 à 25 »), sa marge
sous le seuil d'alerte bras sensible (« 7 à 8 points sous l'alerte bras sensible (32) »), les deux seuils (dès 32 pour un bras sensible,
dès 35 sinon : ceux de `advanced-rcs.ts`, cités comme dans `getStringRecommendation` depuis #119), un exemple de valeurs recalculé (« RA 64 ·
160 lb/in · 23 kg ») et le levier de la formule (1 kg de tension = 0,5 point d'indice). Plus de public cible (ni médicalisé, ni NTRP, ni
« réservé aux professionnels »), plus de matériel conseillé, de poids ni de marque de cordage : rien de cela n'entre dans l'indice.
**Libellés** : « Ultra Comfort+ », « Ultra Comfort », « Very Comfortable », « Comfortable » deviennent « Very Soft », « Soft », « Fairly
Soft », « Medium-Soft » (« Very Comfortable » à 24-25 et « Comfortable » à 26 contredisaient les paliers publiés « Très confortable » < 20
et « Standard » 25-29) ; les cinq zones deviennent « Low » à « High Index Zone ». **Profils** : la liste déroulante des pages garde ses clés ;
le moteur n'en dit plus que la plage (« Low index (RCS 11 to 24) »), et ses verdicts disent « Index inside / below / above the profile
range » au lieu de « Optimal configuration » et de « to protect your arm ». **Icônes** : hôpital → nuage, couronne → ⚠️ (D10 et zone haute),
✅ → ℹ️. **Alertes, jamais supprimées ni adoucies** : le message de l'alerte rouge dit maintenant son seuil et son risque (« Index 35 or
more: arm alert threshold for every profile (tennis elbow risk) »), l'orange cite 32 et 35, « Consult a physio » devient « Consult a health
professional if pain or discomfort persists » (charte F7) ; titres, conseils, « Not recommended for … injury history », verdict
`risque_sante` et seuils inchangés (accents du moteur FR rétablis). **Contrôle 20** de `audit:ratings` : aucune chaîne du source
(littéraux et gabarits, clés exclues) ni sortie des deux moteurs (niveaux, zones, profils, évaluations et alertes de RCS 0 à 60, gabarits
HTML) ne contient d'allégation thérapeutique, médicale, protectrice, de public médicalisé, d'effet sur le bras ni d'absolu de santé (6
familles : la liste de la décision plus les formes voisines), hors la mise en garde « antécédents de blessure » du message d'alerte, qui
doit y rester et n'apparaître nulle part ailleurs ; chaque chiffre cité est celui du moteur (plages des niveaux, zones et profils, marges,
seuils 32 et 35 sondés dans `calculateAdvancedRcs`, 20 exemples recalculés, levier mesuré sur la formule) ; les seuils d'alerte du moteur
statique sont ceux du configurateur et chaque verdict nomme le tennis elbow. 52 tests négatifs (copies altérées du source) détectés, 14
témoins positifs acceptés ; sur les moteurs d'`origin/main` le contrôle relève 938 constats dont 235 allégations. **Vérifié en exécution**
(Chrome, Playwright, `/en/rcs-calculator.html` et `/en/configurator.html`, RCS 12, 33 et 38, ancien moteur servi par interception pour
comparer) : alerte absente, orange, rouge comme avant, mêmes conseils, aucune erreur de console ; `setups.html` renvoie un visiteur non
connecté vers `/en/auth.html` (avant comme après) et ne lit que `decile.label`. ⚠️ **Hors périmètre, non modifié, à confier à leur
propriétaire** (`public/en/*.html` : `tsa-acquisition` ; articles : `tsa-redacteur` ; `src/` : voir ci-dessous) : sur
`rcs-calculator.html`, les trois options du sélecteur de profil (« Post-injury rehabilitation », « Tennis elbow / Epicondylitis », « Senior /
Sensitive arm »), la méta-description (« prevent injuries »), « Evaluate the joint stress of your configuration », « Based on research by
Brody (1987), Hennig (1992), Kawazoe (1997) » et sa liste de références (non vérifiées), l'échelle « 0-100 » et la jauge « 0 - Maximum
Comfort … 100 - Maximum Performance » (le RCS va de 11 à 41 et plus), le repère « D5 - Balanced Flexible / Average club level » ; sur
`configurator.html`, « Fragile shoulder », les raisons « protects the arm » et « excellent for protecting the arm », « ideal for starting out
without strain », les conseils « Ideal if you are protecting your arm » (< 20) et « forgiving on the joints » (< 25), « RCS Score - Arm
Comfort » ; `faq.html` (« 0 to 100 », « Low score (0-30): Maximum comfort, ideal for sensitive arms ») ; `premium.html` (« protect your
joints ») ; l'icône 🩺 du RCS dans la navigation ; `src/lib/i18n/dictionaries.ts` (« préserver votre bras » / « protect your arm », « montage
idéal ») et `configurator/page.tsx` (« RCS Optimal »). **Défaut de page qui touche la règle 2** : `statusColors` des deux pages ne connaît pas
`risque_sante` — sur `configurator.html` le verdict « tennis elbow risk » s'affiche dans le vert du statut « optimal » (l'alerte rouge au-dessus
reste affichée), sur `rcs-calculator.html` il est sans couleur (classe `undefined`). **À arbitrer** : (1) le moteur EN ne déclenche son verdict
`risque_sante` qu'à 35, même pour un profil bras sensible, alors que le configurateur FR alerte dès 32 : le texte cite maintenant les deux
seuils, la logique est inchangée ; (2) « Complete warm-up mandatory (15-20 min) » et « generates significant joint stress » sont des
affirmations d'alerte sans source médicale, conservées (règle 2) en attendant une source ou une décision ; (3) les kg des suggestions de profil
(`ceil(écart × 2)`, cohérents avec le levier de 0,5 point par kg) peuvent dépasser la plage physique de tension (« Lowering the tension by 12
kg ») : logique inchangée.

**Changelog v2.3.17 → v2.3.18** — **Descriptions des cordages et phrases de recommandation alignées sur la rigidité : plus de
promesse de confort que le chiffre contredit, plus d'absolu de santé** (décision de l'orchestrateur du 11/10/2026, Pierre ayant
délégué les arbitrages ; réserve R1 du contrôle indépendant de `tsa-measure` ; `tsa-core` ; **à fusionner après #116**).
**Constat** : après la règle C et le lot 3 (#116), 39 cordages sont plus rigides qu'avant ; 21 d'entre eux gardaient une
`description` (fiche FR, JSON-LD de la fiche, carte du catalogue) qui parlait de souplesse, de confort, de douceur ou de « bras
sensible » juste à côté du chiffre : Isospeed Cream « le polyester le plus doux du marché » à 177,7 (5ᵉ sur 102), TGV « le plus
confortable des multifilaments » à 165,2 (médiane 162,3), Razor Soft « version assouplie » à 212, RPM Team « bon équilibre avec
confort » à 280,6 (2ᵉ polyester le plus rigide), NRG2 « valeur sûre pour bras sensibles ». **Textes seulement, aucune donnée, note,
formule ni seuil touchés.** **43 descriptions** : les 21 de la liste et 4 formulations implicites (« sensation multifilament »,
« toucher accessible », « excellent toucher », « meilleur toucher »), plus **18 autres fiches au même défaut** que le contrôle
ci-dessous a fait apparaître (10 argumentaires de santé, « idéal pour bras sensibles », « pour bras fragile », « préserver son
bras », « prévention des blessures » ; 9 promesses de confort sur des fiches plus rigides que la médiane de leur famille, dont
Velocity MLT, dans les deux séries). Chaque description garde ce qui décrit le produit (matière, structure, usage, spin, contrôle,
puissance, durabilité) ; seules Isospeed Cream et RPM Team reçoivent un fait de la base à la place de l'ancien superlatif
(« cinquième polyester le moins rigide du catalogue », « deuxième polyester le plus rigide du catalogue »). **`getStringRecommendation`** :
la `suggestion` des cinq paliers ne recommande plus une catégorie de joueurs (« Idéal pour les joueurs avec sensibilité du bras »,
« réservé aux professionnels ») : elle situe l'indice par rapport aux seuils d'alerte de `advanced-rcs.ts` (dès 32 pour un bras
sensible, dès 35 sinon) ; la `description` du palier < 20 ne dit plus « excellente pour le confort du bras » ; `calculateCompatibility`
ne dit plus « excellent pour le bras » (phrase non affichée, filtrée du PDF). **Logique inchangée, vérifiée** : niveau identique sur
1 201 valeurs de RCS, score et indice de `calculateCompatibility` identiques sur les 138 546 combinaisons, alertes bras avancées
inchangées (7,12 % / 23,25 %). **Contrôle 19** de `audit:ratings` : aucune description ne parle du bras, du coude ni de blessure ;
aucun mot de confort, de douceur ou de toucher sur une fiche plus rigide que la médiane de sa famille (`type`, médiane relue dans les
données) dès que le montage médian (RA 64, 24 kg) sort du palier « Confortable », ni sur une fiche dont l'alerte standard se déclenche
à ce montage ; tout rang de rigidité annoncé est exact ; les seuils cités par `getStringRecommendation` sont ceux que le moteur
applique (sondés) et le palier « Très Ferme » commence au seuil du profil standard ; 17 tests négatifs, 3 témoins positifs. Sur le
catalogue de #116 il relève 34 constats (31 sur 29 fiches, 3 sur la recommandation), sur cette branche aucun. **Limite connue de la règle** :
elle laisse leurs mots aux fiches jusqu'à la médiane de leur famille, soit 220 lb/in pour un polyester (indice 31, palier « Ferme ») :
9 polyesters de 208 à 220 lb/in gardent leurs mots de confort (Hawk Touch, ALU Power Soft, Smart, Pro Stacked, RPM Power, M2 Pro, Primal,
Evolution Pro, Pro Players) ; l'abaisser à « indice ≥ 30 » est une constante, décision de l'orchestrateur. Des 25 fiches de la liste,
14 sont sous la médiane de leur famille : réécrites parce que la liste le demandait, pas parce que la règle l'exige. **Listé, non modifié** (aucune décision prise) : la note de
confort du Mach-10 (8,8, 1er des 18, pour 222,3 lb/in, 8ᵉ des 18 en souplesse) ; trois hybrides prémontés dont la rigidité n'a pas suivi
celle de leurs composants (Razor Code + X-One 180, Ice Code + NRG2 172, Duo Control 188) ; quatre autres notes de confort au-dessus de
la droite rigidité/confort de leur famille (RPM Team et Revenge, rigidité alignée sur TWU ; Poly Tour Pro et NEH Bio, rigidité de la
fiche, non mesurée : l'écart peut venir de la rigidité) ; en ramenant ces cinq notes à la valeur que
prédit la rigidité de leur famille, **aucune alerte ne bouge** (+0 sur 774 montages par cordage, deux profils : le second filet reste
muet), l'effet porte sur les barres de confort, le comparateur, le tri par confort et le sous-score Premium.
⚠️ **Hors périmètre, non modifié, à confier à leur propriétaire** : le moteur statique des pages EN
(`public/js/rcs-calculator-en.js`, chargé par `configurator.html`, `rcs-calculator.html` et `setups.html` ; sa jumelle FR n'est
chargée par aucune page) porte des allégations médicales, les plus graves trouvées : décile « Ultra Comfort+ — Post-injury
rehabilitation », « Ultra Comfort — Chronic tennis elbow », quintile « Therapeutic Comfort Zone » / « Maximum arm protection » /
« Absolute priority on joint health » / « Ideal for … prevent injuries », commentaires « without risk of aggravation » et « Therapeutic
setup … significantly reduces stress transmitted to the arm » ; puis `src/lib/i18n/dictionaries.ts` (« préserver votre bras »,
« montage idéal », « score de confort objectif ») et `configurator/page.tsx` (« RCS Optimal »). Les copies historiques des anciens
textes (`migrations/2026-08-04__resync_ts_to_supabase.sql`, `scripts/insert-data.js`, `scripts/setup-supabase.js`, seed Supabase) ne sont
pas lues par le site depuis C3. Affirmations de fabricant conservées telles quelles, non sourcées : « 20 % de puissance en plus »
(X-One Biphase), « 400 % d'élasticité » (TGV), « 1600 fibres » (NXT).

**Changelog v2.3.16 → v2.3.17** — **Lot 3 des rigidités de laboratoire : 23 hausses établies par la
règle C, garde de série suspecte, un appariement manuel (C2)** (décision de l'orchestrateur du 10/10/2026, Pierre ayant
délégué les arbitrages ; `tsa-core`). **Raison** : le fact-check des articles santé (PR #116) montre que la base SOUS-ESTIME la
rigidité mesurée par TWU de cordages cités comme « les plus souples » (Mach-10 195 → 222,3, Signum Pro X-Perience 205 → 224,6,
Razor Soft 185 → 212, Poly Tour Spin 200 → 213,7, Element 190 → 208, Head Lynx Tour 210 → 228,6) : le sens défavorable au bras
(règle 2). Le chantier D étant suspendu, la règle C reste le régime des fiches ; elle est appliquée pleinement dans le sens qui
protège (les hausses), **sans aucune baisse** (les 53 baisses restent en attente de GO). **Appliqué** : 23 fiches, dont Luxilon
4G 265 → 286,9, **Babolat RPM Team 225 → 280,6** et Babolat Revenge 230 → 276 (les trois nouveaux maximums du catalogue), Yonex
Poly Tour Spin G 215 → 237,2, Pro Red Code Wax 220 → 235,5, TGV 145 → 165,2 ; valeurs, jauges et lignes TWU dans
`string-stiffness-provenance.ts`. **Appariement manuel** : RPM Team est la SEULE fiche appariée à la main, « Babolat RPM Team 16
Black » (polyester, 1.30, ligne unique ; intitulé écarté du motif strict par le seul suffixe de coloris, la fiche étant noire
depuis #114) ; la ligne 1.25 « RPM Team 17 » (matière TWU « Nylon/Polyester », 245,2) ne contredit pas, la règle C retient la plus
rigide mesurée aux jauges de la fiche. Liste blanche `MANUAL_PAIRINGS` (une entrée, datée, motivée), contrôlée par le 13 ter ;
l'exception va dans le sens qui protège le bras (une erreur d'identité ne peut produire qu'une sur-alerte). **Non appliqué** : 2
hausses **retenues par la garde de série suspecte** (Solinco X-Natural 147 → 158,9, Wilson Sensation 165 → 168,6 ; aucune alerte
en jeu) et 4 fiches en **quarantaine** dont la jauge TWU est à 0,01 ou 0,02 mm de la leur (Gosen OG Sheep Micro, Wilson NXT
Power, Head FXP, Wilson NXT Control) : tolérance de jauge refusée, appariement strict maintenu. **Dénombrement** : les 25 hausses
listées en #110 = 23 appliquées + 2 retenues (24 en appariement strict depuis D1, plus RPM Team par appariement manuel) ; pour
les 27 de `tsa-measure` (liste nominative non consultée), la seule combinaison d'appariement testée qui en donne 27 est les 24
plus 3 obtenues avec une tolérance de ±0,01 mm (Gosen, NXT Power, FXP), refusée ici. **Garde de série suspecte** (une jauge plus
épaisse mesurée plus souple, D1) : une mesure est « contredite » si une jauge plus épaisse du modèle, hors fiche comprise, est
plus souple ; la hausse est appliquée si la mesure la plus rigide n'est contredite par aucune jauge plus épaisse, ou si la plus
rigide des mesures non contredites reste ≥ la valeur actuelle ; sinon elle est retenue ; la valeur écrite reste celle de la règle
C. Wilson NXT (lot 2, approuvé avant la garde) en est exempté par un motif daté, confirmé. **Effet** (grille du contrôle 5,
138 546 combinaisons, contre la tête de #115) : alerte bras avancée standard 5,77 → 7,11 %, sensible 21,23 → 23,20 %,
`calculateCompatibility` 14,10 → 15,44 %, « Très Ferme » 7,02 → 8,42 % ; 1 856 / 2 726 / 1 851 alertes apparues, **0 disparue**,
0 rigidité en baisse. Aucune note /10, formule ni seuil modifié. **Contrôles** : 13 ter (statut `retenue-serie-suspecte`, garde
rejouée depuis le relevé, quarantaine vérifiée, intitulés à jauge seule, appariement manuel vérifié ligne à ligne, 25 essais
négatifs ajoutés), 13 quater (une hausse établie est appliquée ou retenue, ligne manuelle incluse dans la table ; décomptes
recalculés : 102 fiches avec table, 165 jauges mesurées, 47 fiches égales au maximum de leur table, 53 supérieures, 2
inférieures), outil `c2-effet-alertes.mts` étendu. ⚠️ Chiffres d'articles à reprendre par `tsa-redacteur` (liste dans la PR) :
médiane et maximum des polyesters, effectifs ≤ 200 et ≥ 240, classement des 18 polyesters à avis de testeurs (Mach-10,
X-Perience, Lynx Tour, RPM Team), « 265 = le plus rigide » (6 articles), articles « meilleures raquettes » (colonne RCS + 2
points) ; descriptions « souple » / « confort » de 21 fiches à revoir dans une PR de textes.

**Changelog v2.3.15 → v2.3.16** — **Rigidité par jauge : modèle et table (chantier D1)**
(décision de Pierre du 10/10/2026 : « GO » sur le chantier D ; `tsa-core`). `TennisString` gagne deux champs
optionnels, `stiffnessByGauge` (rigidité TWU mesurée par jauge nominale, lb/in, 51 lbs / Fast) et
`stiffnessByGaugeSuspect`, et `strings-database.ts` la fonction `stringStiffnessAt(fiche, jauge)` : la mesure pour une
jauge mesurée d'une série saine, sinon la rigidité de la fiche (règle C) étiquetée « jauge non mesurée », jamais
interpolée. **101 fiches** portent une table (164 jauges sur 361, hybrides exclus), générée hors ligne depuis le relevé de
D0 par `scripts/scraper/c2-par-jauge.mts` selon l'appariement strict de #110 (modèle exact, jauge nominale exacte, même
matière, ligne unique) : les 103 fiches de #110 deviennent 101, car `babolat-rpm-soft` et `babolat-rpm-team` (matière TWU
« Nylon » et « Nylon/Polyester » contre un type Polyester) sont écartées par la contrainte de matière, et la jauge 1.30
de `wilson-natural-gut` (deux lignes TWU) n'est pas écrite. **24 séries suspectes** (une jauge plus épaisse mesurée plus
souple, jauges hors fiche comprises : NXT 1.35, Origin, Black Code 1.32…) : valeurs conservées et marquées, aucune n'est
utilisée pour le calcul avant l'arbitrage de Pierre (D4). `catalog.json` : `stiffness_by_gauge` et
`stiffness_by_gauge_suspect` (`null` si absents). **Aucune valeur affichée, note, formule ni RCS modifié**, et aucune
surface ne lit la table avant D2/D3 : empreinte identique de la grille de 138 546 combinaisons (RCS, recommandation, alerte
bras des deux profils ; `scripts/scraper/c2-empreinte-grille.mts`, rejouable sur tout état), alerte bras avancée inchangée, diff de `src/` strictement additif, `catalog.json` et 308 fiches EN
identiques à l'octet hors les deux nouvelles clés, 319 pages FR prérendues identiques hors scripts et styles. Coût : environ
1 kB de JS initial en plus sur quatre routes qui embarquent la base. Contrôle 13 quater (17 tests négatifs), contrôle 15
étendu. `c2-par-jauge.mts --apercu-d4` estime l'effet d'une adoption future sur l'alerte bras (rien n'est adopté).

**Changelog v2.3.14 → v2.3.15** — **Relevé TWU complet versionné (chantier D0, rigidité par
jauge)** (décision de Pierre du 10/10/2026 : « GO » sur le chantier D ; `tsa-core`). Le relevé TWU du 29/09/2026
(788 enregistrements, sha256 `01c07cc…8872`, identique à celui du 10/10) est versionné en entier dans
`data/reference/twu-releve-complet.json` : les 8 champs bruts de chaque enregistrement, inchangés (ils reconstruisent le
relevé brut à l'octet près), plus `model`, `suffix`, `calibre` et `gaugeNameMm` lus dans l'intitulé (formats de suffixe
stricts de #110 ; 35 intitulés restent entiers) ; URL, date et conditions (51 lbs, Fast) valent pour le fichier. Il remplace
l'extrait de 35 lignes `twu-lignes-citees.json` (supprimé) comme référence du contrôle 13 ter. Régénération hors ligne,
reproductible depuis le relevé brut local non versionné : `npx tsx scripts/scraper/twu-releve.mts [--check]` ; aucune
requête réseau vers TWU. **Aucune valeur, note, formule ni seuil modifié** : RCS et alertes bras inchangés. Ancrage (date,
788, sha256) dans `STIFFNESS_SOURCE.fullSurvey` ; contrôle 13 ter étendu : nombre, sha256 du brut reconstruit depuis le
fichier versionné (sans le brut local), schéma strict, champs dérivés, régénération identique si le brut local est présent ;
7 tests négatifs ajoutés. Premier jalon du chantier D : la table de rigidité par jauge (D1) s'appuie sur ce fichier.

**Changelog v2.3.13 → v2.3.14** — **Chiffres des articles alignés sur la base après la règle C et le lot 3, et
graphiques de rigidité tirés de la base** (demande de l'orchestrateur du 10/10/2026, reprise du même jour après le fact-check du
pigiste ; `tsa-redacteur` ; **à fusionner AVEC la pile rigidités #110, #113, #115 et #118, que la branche de la PR #116
contient** : aucune fenêtre d'incohérence ; dossier `docs/redaction/coherence-chiffres-regle-c.md`). **Périmètre** : quatre
articles santé (« polyester et tennis elbow » et « cordage et tennis elbow », FR et EN), trois articles et leurs jumeaux ajoutés à
la reprise (« meilleur cordage polyester 2026 » FR et EN, « meilleures raquettes 2026 » FR et EN, « matériel next gen » FR), le
guide du matériel et les cartes des deux index. **Chiffres de la base finale** : 104 → **102 polyesters**, 181 → **179 fiches**,
polyesters de **164,6 à 286,9 lb/in** (Luxilon 4G, ex-265 ; RPM Team 280,6 et Revenge 276 derrière), médiane 215 → **220**, à
200 lb/in ou moins 23 → **15**, à 240 lb/in ou plus 16 → **21** (indices 32 à 38 à RA 65), multifilaments « 140 à 180, médiane
158 » → **143 à 180, médiane 162,3**, synthétiques jusqu'à **185,2**, écart plus souple – plus rigide « 11 points » → **13 à 14**
(13,3 avant arrondi), leviers autour du 4G (38 ; O-Toro 24, soit −14 ; cadre RA 60 : 36, RA 70 : 39 ; 18 kg : 36), tableau des 17
(X-One Biphase 166,9, Element 208, 4G 286,9), rangs de souplesse des 18 polyesters testés (O-Toro 1er, Poly Tour Pro 7e, Mach-10
8e, X-Perience 9e, Lynx Tour 10e, RPM Team 17e ; moyenne 230,4), tableau des 18 de « meilleur cordage » (rigidités, †, indices),
colonne RCS des raquettes **+ 2 points** (Head Lynx Tour 210 → 228,6 ; neuf raquettes sur 18, de RA 66 ou plus, atteignent avec cet
exemple le seuil « bras sensible » de 32, phrase ajoutée), tableau 3 de l'article next gen (Speed MP + Lynx Tour : 30, 31, 32 ;
seuil de 35 à 32 kg au lieu de 36). **Corrections du fact-check** (C-1 à C-4, O-1 à O-4, S-1 à S-4 du dossier) : « prenez le plus
souple : l'O-Toro » devient « l'un des plus souples » (O-Toro Snap et O-Toro) ; « peut surestimer une jauge plus fine » devient
« une autre jauge de la fiche, mesurée plus souple (pas toujours la plus fine) » ; « reste le choix le plus prudent » devient
« reste en général plus prudent qu'un polyester » (FAQ, visible et JSON-LD, FR et EN) ; les légendes des graphiques ne disent plus
« les mesures TWU » en bloc mais le nombre exact de fiches alignées (36 polyesters sur 102 ; 48 fiches sur 179), les points du
graphique des polyesters sont cerclés quand la fiche est alignée ; le Black Code est attribué à TWU dans la phrase ; les absolus de
santé (« direction sûre », « voie la plus prudente », « safest route ») sont retirés ; « 2025 » est retiré des titres de partage du
guide ; la source TWU est cliquable (nœud `citation` du JSON-LD de six articles) ; la FAQ n° 1 des articles polyester donne la
réponse puis la réserve. **Méthode dite au lecteur** : une rigidité alignée sur une mesure TWU (†) est celle de la jauge la plus
rigide mesurée ; seuls 11 des 45 multifilaments sont alignés ; les valeurs non marquées † peuvent s'écarter de la mesure dans les
deux sens. **Graphiques** : axes étendus (160-290 et 80-300 lb/in, le script échoue si une rigidité en sort) ; `--check` vérifie en
plus les indices des trois plus souples, l'écart, les leviers et le nombre de multifilaments alignés cités par le texte (15
altérations volontaires, 15 détectées). **Images** : les cinq articles ajoutés étaient en exception d'`audit:blog-images` ; les
exceptions sont renouvelées (empreinte, date, motif « corrigé le 10/10/2026 », comme en PR #102), sans visuel de corps ajouté :
création éditoriale à confier à l'équipe éditoriale. **Instrument réparé** (inchangé) : sur `main`, `npm run redaction:valeurs`
était inutilisable (import de `racquetProfile`) ; correctif accepté par `tsa-pigiste` (échec fermé sur `profil.*`) ; le dossier
passe à 288 valeurs, rigidités à toutes leurs décimales (trou de précision du vérificateur : proposition du pigiste, branche
dédiée). ⚠️ Restent : le fact-check du pigiste sur les seules valeurs et phrases touchées ; les **53 baisses** du lot 3, en attente
du GO de Pierre (les articles les suivront : `--check` signalera les écarts) ; les hybrides prémontés, dont la rigidité n'a pas
suivi celle de leurs composants (Razor Code + X-One à 180 pour un Razor Code à 242,9 ; Q-1 du dossier, `tsa-core`).

**Changelog v2.3.12 → v2.3.13** — **Règle C de jauge de référence, lot 2 des rigidités de
laboratoire (C2)** (décisions de Pierre du 10/10/2026 : règle C, « aucune correction qui baisse une alerte pour
l'instant », lot 2 approuvé ; `tsa-core`). **Règle C** : la rigidité d'une fiche = la mesure TWU de la jauge la plus
rigide mesurée parmi ses jauges (seule règle sans baisse d'alerte, sur-alerte assumée sur les jauges fines), en
attendant la règle D (rigidité par jauge). **16 fiches** : Black Code 210 → 249,7, Pro Red Code 225 → 232, Hawk
215 → 230,3, Gamma Moto 205 → 226,9, Black Code 4S 209,2 → 242,9, Razor Code 220 → 242,9 (ni les configurations
enregistrées sous « 4S », 222, ni sous « ATP Razor Code », 202, ne perdent une alerte) ; lot 2 : Völkl Power Fiber II
152 → 158,9, ALU Power Vibe 200 → 208, Element Rough 188 → 198,3, Eco Spin 213 → 213,2, Solstice Power 200 → 209,2,
NRG2 148 → 164, NXT 152 → 173,7, Xcel Power 140 → 162,3, Origin 155 → 171,5, XR3 158 → 162,9. **Effet** (grille du
contrôle 5, 138 546 combinaisons, contre `main`) : alerte bras avancée standard 5,24 → 5,77 %, sensible 19,76 →
21,23 % ; 2 774 alertes apparues, **0 disparue**. Aucune note /10, formule ni seuil modifié. Génération non
vérifiable (aucune fiche TW) pour Xcel Power, probablement ancien, Origin et XR3. **Non appliqué, GO de Pierre
requis** : 54 fiches mesurées dont la valeur C serait inférieure à l'actuelle (liste dans la PR), 25 autres hausses
hors lot. Contrôle 13 ter étendu (règle C, plancher des anciens identifiants, jauge nominale, matière,
15 tests négatifs), extrait versionné `data/reference/twu-lignes-citees.json` (la copie du 08/08 n'a aucun
multifilament), outil `c2-effet-alertes.mts --base=<commit>`. ⚠️ Chiffres d'articles à reprendre par
`tsa-redacteur` (liste dans la PR) : « polyester et tennis elbow » et « cordage et tennis elbow » (FR, EN), cartes
d'index du blog.

**Changelog v2.3.11 → v2.3.12** — **Deux garde-fous de `tsa-measure` corrigés** (contrôle
indépendant du lot du 10/10/2026 ; aucune donnée, aucun RCS, aucune alerte touchés). **(1) `audit:style-contrast`** : sur
Windows, `path.relative` rend des « \ » alors que les clés de `scripts/qa-style-contrast.baseline.json` sont en « / » :
aucune entrée de la baseline ne correspondait, les défauts antérieurs ressortaient tous comme nouveaux (34 « paires
illisibles », exit 1). Clé normalisée (`split(path.sep).join('/')`) : **31 des 34 constats sont reconnus par la baseline**.
Seuils, baseline et `--strict` (34 toujours listés) inchangés. **Le diagnostic « séparateurs » n'explique pas les 34** : 3
constats restent, **hors baseline sur tout système**, tous dans `src/app/pricing/page.tsx` (code introduit le 13/09 par
`6452105`, après la baseline du 08/08) et dans l'état « souscription fermée », aujourd'hui inactif (`CHECKOUT_DISPONIBLE =
true`) : le lien `mailto:` en `#047857` sur fond sombre (2,67:1, thème sombre : défaut réel dès que l'encart s'affiche) et le
bouton `#9ca3af` sur `#4b5563` (2,98:1, deux thèmes : couple qui ne peut pas coexister, le plan gratuit n'ayant pas de
`stripeLinks`, donc faux positif de l'analyse statique, qui n'évalue pas ces conditions). Non ajoutés à la baseline (« pas de
nouvelle entrée sans arbitrage ») : le contrôle reste rouge, pour trois raisons connues et nommées ; à traiter par
`tsa-revenue` (fichier) avec Pierre. **(2) `audit:database`** : borne basse de l'équilibre junior 260 → 220 mm. L'US Open Jr 21
a un équilibre officiel de 258 mm (« Unstrung Balance Cm 25.8 », wilson.com, L0, fait V75 de la veille du 10/10), soit 0,484 de
sa longueur ; 220 = 19 po × 0,459, le plus bas rapport équilibre/longueur du catalogue. Neutre sur `main` (56 problèmes
avant et après), 57 → 56 avec la PR des fiches désynchronisées ; une valeur de 200 mm reste signalée.

**Changelog v2.3.10 → v2.3.11** — **Comptages du catalogue : plus aucun
total écrit à la main sur les pages EN, et un garde-fou** (`tsa-acquisition`, demande du 10/10/2026
après la fusion des deux doublons, 181 → 179 cordages). **Constat** : quatre pages EN statiques
annonçaient encore « 181 strings » — `index.html` (méta, `og:description`, phrase d'accroche, tuile de
statistique, carte « String Catalog »), `strings.html` (méta, `og:description`, JSON-LD
`numberOfItems: 181`), `faq.html` (première réponse), `auth.html` (avantages du compte) — et rien ne
le signalait ; les 129 raquettes étaient justes mais écrites à la main de la même façon.
**Principe** : pas de comptage exact écrit à la main quand on peut l'éviter. Les textes statiques
(méta, accroches, tuiles) portent une **borne basse vraie** — « more than 120 racquets », « more than
170 strings », « 120+ », « 170+ » — lisible par les moteurs sans JavaScript et sans requête de plus
(`catalog.json` pèse 134 Ko : trop pour deux chiffres de l'accueil). Les pages catalogue lisaient
déjà le total dans `catalog.json` (« 179 strings from 22 different brands ») ; les pages FR le lisent
au build (`stringsDatabase.length`, relu dans la sortie de `npm run build` : « 129 raquettes »,
« 179 cordages »). `numberOfItems` est **retiré** de `strings.html` et `racquets.html` : une `ItemList`
de deux exemples ne peut pas déclarer un total qu'un JSON-LD statique ne tient pas à jour
(génération au build écartée : elle réécrirait des fichiers versionnés). Au passage, la description
JSON-LD de `racquets.html` (« detailed specs: weight, head size, balance, RA stiffness ») est alignée
sur la phrase de l'accueil corrigée le 10/10 : « where published » (RA absent de 29 fiches,
équilibre de 91, sur 129). **Garde-fou** `npm run audit:comptages` (`scripts/qa-comptages-catalogue.mjs`,
**périmètre `tsa-measure`, signalé dans la PR**, ajouté à `audit:all`) : les deux totaux sont lus dans
`src/data/` par le chargeur de `catalog.json` ; échec si une page de `public/` (hors blog), un texte de
`src/` (blocs `metadata`, JSON-LD, JSX ; analyse syntaxique, commentaires ignorés), un gabarit de
`scripts/en-products` ou la sortie du build (`.next`, si à jour) annonce un total « N
cordages|strings|raquettes|racquets » (N de 100 à 250 ; aussi « 181 fiches cordages », « 181 string
pages », une tuile en deux `<div>`, `numberOfItems`) différent du catalogue. Une borne (« more than »,
« 170+ », « plus de ») n'échoue que si elle est fausse ; « 102 polyesters » et « 102 polyester strings »
(sous-familles) ne déclenchent rien. Blog : AVERT seulement (5 aujourd'hui : 4 phrases datées du
9 octobre, et `guide-materiel-tennis.html:908`, « 181 cordages » sans date, au rédacteur).
Exceptions : liste explicite, datée, motivée, vide à ce jour ; une exception inutilisée échoue.
117 tests négatifs et 46 témoins positifs permanents ; **le contrôle échoue sur `origin/main`**
(760d835 : 10 échecs, lignes citées dans la PR). Aucune donnée, aucun RCS, aucune alerte bras,
aucune note touchés. **Rigidité « mesurée »** : balayage de 645 fichiers (pages EN, fiches générées,
`public/js`, sortie du build FR) — aucune formulation ne présente la rigidité d'un cordage comme
mesurée ; la mention d'étiquetage (« est la donnée du cordage utilisée par le RCS ») est inchangée.
⚠️ Restent, non traités ici : des textes français dans les pages EN (compteur de résultats
« cordage(s) trouvé(s) » / « raquette(s) trouvée(s) » de `strings.html` et `racquets.html`, noms
« Cordages » / « Raquettes » du fil d'Ariane JSON-LD) ; « 29 raquettes sur 129 » écrit en dur dans
`configurator/page.tsx` (verrou, et pas un total accolé à un nom : hors garde-fou) ; les cinq mentions
du blog ci-dessus (`tsa-redacteur`).

**Changelog v2.3.9 → v2.3.10** — **Fiches désynchronisées mises à jour : 11 raquettes, 4 cordages**
(`tsa-core`, décision de Pierre du 10/10/2026 : mise à jour approuvée, « Je laisse l'équipe faire les arbitrages » ; veille
de `tsa-pigiste`, 116 faits V01-V116 sur 73 pages, copiée telle quelle dans
`docs/redaction/veille-2026-10-10-fiches-desynchronisees.md`). Mise à jour **en place**, ids conservés (URL du sitemap,
configurations enregistrées). Arbitrages de l'orchestrateur : **Q-1** TW US et TWE sont du même groupe, donc non
indépendants : un RA ne change que s'il est établi par une **mesure L1** (TWU « Flex Rating Test ») ou par deux sources
indépendantes dont une hors groupe ; un RA que TW US seul établit reste un signal, listé et non appliqué ; **Q-2** Pure
Aero Team : aucun champ établi pour la Gen9, aucune valeur changée, fiche nommée « Team (2023) » (RA 67 = 2023 ; 66 en 2026
chez TW US seul ; le 70 ± 3 de Babolat est un RA non cordé, jamais saisi) ; **Q-3** Tempo 285 nommée « 285 V2 », specs
inchangées, RA 65 sans source conservé (ni comblé ni retiré), Tempo Tour 285 g 2026 (102 in²) non créée ; **Q-4** juniors
au poids et à l'équilibre **non cordés** officiels, comme les adultes ; **Q-5** rigidités des cordages hors de ce lot
(chantier D). **Appliqué** (source V-n au commentaire de chaque fiche et dans `src/data/racquet-alignment-provenance.ts`,
non affiché) : Clash 100 Pro « v2 » -> **V3** (16x20, 305 g, **RA 55 -> 57**, mesure TWU) ; T-Fight 315S (plan 16x19,
**RA 64 -> 65**, mesure TWU) ; EZONE 105 et VCORE 98 Tour (plan 16x19, RA conservés : 66 et 64 chez TW US seul) ; Burn
100LS nommée v6 ; US Open Jr 21/23/25 (tamis 95/95/106 in², plans, 171/185/205 g, équilibres 258/280/300 mm) ; Blade Feel
Comp Jr 25 (100 in², 243 g, nom) ; cordages : RPM Team sans 1.35 et en noir, TGV en noir, Multifeel + 1.25 (la Poly Tour
Strike garde sa 1.30, qui existe). **Non touchées, listées** : Extreme MP, Speed MP, Instinct MP, TF40 305, Pro Staff 97
v14 (le modèle standard est « épuisé » chez Wilson, pas retiré), Clash 100 v2 et 100L v3 (RA 54 chez TW US) ; rigidités
des cordages. **Effet mesuré** sur les 138 546 combinaisons du contrôle 5 : alerte bras avancée standard 5,24 -> 5,25 %
(+10), sensible 19,76 -> 19,80 % (+55), verdict de compatibilité 13,33 -> 13,36 % (+38) ; T-Fight 315S +5/+32/+17, Clash
100 Pro +5/+23/+21 ; **aucune baisse** (les juniors ne déplacent aucune alerte) ; formule RCS inchangée. `RA_RANGE.min`
55 -> 57 (la Clash 100 Pro était seule à 55 : contrôle 1). Photos : aucune des fiches modifiées n'avait de photo (toutes
en quarantaine de génération ou de specs), motifs périmés du mapping mis à jour ; l'association des images officielles est
renvoyée à un lot photos (images jamais téléchargées, aucune collecte réseau ici). Contrôle **14 bis** de `audit:ratings`
(18 raquettes et 4 cordages en provenance, 66 faits retrouvés dans le dossier, 17 tests négatifs) et outil rejouable
`scripts/scraper/fiches-effet-alertes.mts`.

**Changelog v2.3.8 → v2.3.9** — **Images officielles des fabricants**
(`tsa-core`, décision de Pierre du 10/10/2026, verbatim : « Il n'y a aucune restriction à utiliser
les images officielles des raquettes. Jamais un fabricant ne s'opposera à la promotion des produits
de sa marque. »). **Prise en connaissance du risque**, même cadre que le 29/09 sur Tennis Warehouse :
tolérance supposée, aucune licence écrite ; les conditions d'utilisation de Wilson, Babolat,
Tecnifibre et Yonex **interdisent la reproduction sans autorisation écrite** (texte exact dans la
PR). Couverture **65/129 raquettes et 60/181 cordages** (58 et 53 avant), **125 fiches EN sur 310**.
Quatorze photos nouvelles, source `fabricant:<marque>` au manifeste (page, image, date, crédit
« Photo : <Marque> ») : Wilson 4 (Ultra 25 et 26 V5, US Open Jr 19, Blade Feel Jr 26), Yonex 3
(Percept 97, 97D, 100D), Babolat 3 (Xcel, RPM Power, RPM Hurricane), Tecnifibre 4 (Red Code, XR3,
Razor Soft, Duramix HD). Packshot de face seulement, image PUBLIÉE par la page (aucune URL composée,
aucun hotlink), aplatie sur blanc et rognée ; les emballages Yonex à portraits de joueurs sont
écartés. Même rigueur d'association que pour TW (tamis, plan, poids non cordé, RA, millésime ou
génération lus dans l'intitulé, jauge, coloris), plus deux attestations humaines consignées au
mapping : `identification: nom+poids` (page sans tamis ni plan) et `colourVisual` (coloris non
publié, vu sur le packshot). Générations : la page officielle ne distingue que celle en vente ;
Pure Aero Team (fiche RA 67, Gen9 = 70) et Clash 100 Pro v2 (la v3 officielle est en 16x20, 305 g)
sont des générations antérieures, sans page ; TF40 305 et Tempo 285 ont leur génération en vente mais la fiche ne dit pas laquelle
(arbitrage de Pierre). **Collecte** : robots.txt lu, ≥ 3 s entre requêtes (10 s pour luxilon.com,
`Crawl-delay`), premier 403/406/429 ou page anti-robot = arrêt pour le site et hôte consigné
(`scripts/scraper/out/refused-hosts.json`). Incidents : **head.com a répondu 429 « Vercel Security
Checkpoint » dès robots.txt** (aucune page lue, 39 fiches Head sans photo) ; **luxilon.com a répondu
403 à la première requête du collecteur** alors que `curl` venait d'obtenir 200 : arrêt, non
retenté, non contourné. `purge fabricant:<marque>` retire une marque (testé : 4 photos Wilson
retirées, audit vert, manifeste identique après reconstruction). Le contrôle 12 de `audit:ratings`
vérifie l'hôte de chaque source, le crédit (table générée avec le manifeste, FR et EN), les hôtes
d'images absents de `src/` et des fiches EN ; tests négatifs rejetés : libellé de crédit manquant
(FR et EN) et hotlink dans `src/`.

**Changelog v2.3.7 → v2.3.8** — **Nature des notes /10 des cordages
étiquetée sur les surfaces EN, notes retirées des métadonnées** (principe décidé par Pierre le
10/10/2026 : « Cordages : garder les notes et les étiqueter partout », suite à la PR #103 ;
`tsa-acquisition`). **Aucune note modifiée**, aucune donnée, aucun RCS ni alerte bras touchés
(`audit:ratings` inchangé : 5,12 % / 19,56 %). Trois **libellés de référence arrêtés le
10/10/2026** (principe décidé par Pierre ; formulation exacte à valider par lui), dans
`public/js/rating-labels.js` (source unique, requise aussi par le générateur des fiches) :
« TSA editorial rating » (156 cordages), « TSA editorial rating, harmonised with tester reviews »
(les 18 de `tester-ratings.ts`), « Not published » (7 sans note), et la mention « Team
assessment, not laboratory-measured. Stiffness (lb/in) is the string data the
RCS uses. » ; référence FR pour l'étiquetage des surfaces FR :
« Appréciation de l'équipe, non mesurée en laboratoire. La rigidité (lb/in)
est la donnée du cordage utilisée par le RCS. » La mention n'affirme **pas** que la rigidité est
« mesurée » : ce n'est pas assuré pour les 181 fiches (règle 3 ; PR #105 : des rigidités n'ont
aucune source, TWU mesure chaque jauge séparément). Le libellé précède toujours la première
note : fiches `/en/strings/<id>.html` (181 ; les 7 sans note n'ont plus qu'une ligne « Not
published »), catalogue `strings.html` (cartes, filtres), comparateur (ligne « Rating basis »),
configurateur (carte du cordage recommandé). La liste des 18 est relue dans
`src/data/tester-ratings.ts` à chaque génération (`scripts/en-products/rating-basis.mjs`, échec
bruyant si un id manque au catalogue) et écrite dans `public/data/string-rating-basis.json` (non
versionné) pour les pages dynamiques : repère transitoire, le catalogue EN de `tsa-core` ne porte
pas ce drapeau (suivi prévu après la fusion de la PR FR de `tsa-core`). Repli si ce fichier est
injoignable : libellé éditorial simple et erreur en console, jamais une note sans libellé.
**Métadonnées** : plus aucune note
dans les `description`/`og:description` des 181 fiches EN (type, rigidité, tension et jauges à
la place), de `strings.html` ni du bloc `generateMetadata` de la fiche cordage FR
(`src/app/tennis-strings/[slug]/page.tsx`, ce bloc seul) ; aucune note dans le JSON-LD. Contrôle
`npm run audit:string-labels` (`scripts/qa-string-rating-labels.mjs`, périmètre `tsa-measure`,
ajouté à `audit:all`) : libellés comparés mot pour mot à sa constante de référence, fiches,
métadonnées EN et FR (y compris la sortie de `npm run build`), pages dynamiques, dérive de la
mention FR dans `src/` (inactive tant que l'étiquetage FR n'est pas fusionné), formule
« grandeur mesurée » écartée, 30 tests négatifs et 4 témoins positifs. ⚠️ Restent, non traités
ici : l'étiquetage des surfaces FR (`tsa-core`), la description FR de `/tennis-strings`
(`src/app/tennis-strings/layout.tsx` annonce encore « contrôle, confort, effet et durabilité »),
le tri des candidats du configurateur EN par note éditoriale avec un repli à 5 quand la note
manque, et deux articles EN qui citent ces notes dans leur corps
(`best-polyester-tennis-strings-2026`, `polyester-strings-tennis-elbow`, propositions au
rédacteur).

**Changelog v2.3.6 → v2.3.7** — **Notes /10 des cordages étiquetées sur
toutes les surfaces françaises** (principe décidé par Pierre le 10/10/2026, « Cordages : garder les
notes et les étiqueter partout », suite à la PR #103 ; `tsa-core`, C4). La **formulation** des
libellés et de la mention est une proposition de l'orchestrateur, **pas encore validée par Pierre**.
Chaque cordage porte la nature de ses notes : « Appréciation éditoriale TSA » (156 fiches),
« Appréciation éditoriale TSA, harmonisée avec des avis de testeurs » (les 18 de
`STRING_TESTER_RATINGS`), rien pour les 7 fiches sans note (« Non publié » sur chaque ligne).
Mention : « Appréciation de l'équipe, non mesurée en laboratoire. La rigidité (lb/in), indiquée à
part, est la donnée du cordage utilisée par le RCS. » Elle n'affirme pas que la rigidité est
« mesurée » : des rigidités du catalogue n'ont aucune source et TWU mesure chaque jauge séparément
(chantier C2, PR #105). Libellés et mention sont centralisés dans `src/lib/string-rating-nature.ts`
(composants `StringRatingLabel` et `StringRatingsNotice`) ; la liste des 18 vient de
`STRING_TESTER_RATINGS`, comme dans le générateur des fiches EN ; les chaînes de testeurs ne sont
jamais citées. Surfaces traitées : fiche `/tennis-strings/[slug]`, carte du catalogue (pleine et
compacte) et page du catalogue (tri, filtre « Notes minimum »), `/compare` en mode cordages
(étiquette par cordage, bloc « Nature des notes » avant les barres, avertissement si deux natures
sont mêlées), configurateur (résumé du cordage, analyse avancée), `/statistics` (classement des
cordages) et PDF Premium (notes, analyse avancée, méthodologie) ; la description du catalogue
(`tennis-strings/layout.tsx`) ne promet plus de notes. **Aucune note ni aucun calcul modifié** :
RCS, alertes bras (5,12 % / 19,56 %), second filet « confort » et `advanced-rcs.ts` inchangés. Tri
par défaut « Note globale » **mesuré, non modifié** : sur 174 cordages classés (41 valeurs
distinctes), les 18 harmonisés tiennent 5 des 10 premières places et 8 des 20 premières ; avec leur
ancienne note, 2 places du top 10 changeraient et un cordage bougerait jusqu'à 95 rangs — décision de
Pierre en attente. Contrôle 18 de `audit:ratings` (liste blanche de 8 surfaces, 543 rendus serveur,
4 PDF, 17 tests négatifs). ⚠️ Restent, non traités ici : fiches et pages EN, métadonnées de la fiche
(PR #106, `tsa-acquisition`), tableau « Les mieux notés » de l'article `meilleur-cordage-polyester-2026`
et notes citées dans `cordage-polyester-tennis-elbow` (`tsa-redacteur`), tri par défaut neutre proposé
par `tsa-revenue` (sous réserve d'avis juridique), et l'étiquette « Appréciation éditoriale TSA » reste
discutable pour les 12 notes de Tecnifibre Triax et Wilson NXT, recopiées de Tennis Warehouse et
conservées par décision de Pierre (PR #105) : à arbitrer.

**Changelog v2.3.5 → v2.3.6** — **Deux doublons fusionnés : 181 → 179 cordages**
(décision de Pierre du 10/10/2026 : « deux doublons probables : vérifier, puis fusionner » ; `tsa-core`).
**4S = Black Code 4S** : la fiche Tennis Warehouse « Tecnifibre 4S » dit « The name of this string has
changed from Black Code 4S to 4S. Same string, different name. » ; TW n'a qu'une revue (« Black Code 4S »),
TWU ne liste que « Black Code 4S », la fiche officielle Tecnifibre « 4S » donne les mêmes jauges (1.20, 1.25,
1.30), la même section carrée et le même procédé Thermocore. **ATP Razor Code = Razor Code**, preuve
indirecte (aucune source n'annonce de renommage) : la fiche TW « Razor Code » s'ouvre sur « Tecnifibre ATP
Razor Code 17 is… », TW n'a qu'une revue (« ATP Razor Code »), TWU ne liste que « Razor Code », la fiche
officielle « Razor Code » donne les mêmes jauges, des détaillants vendent les deux noms. Ids conservés : les
plus anciens (`tecnifibre-black-code-4s`, 29/08/2025 ; `tecnifibre-razor-code`, 03/06/2026 ; les deux autres
datent de la fusion b4e74ad du 07/08/2026). `LEGACY_STRING_ALIASES` : 8 → 10 alias ; redirections permanentes (308) FR et
EN (`/en/strings/<id>.html`, fiches générées depuis le 09/10) dans `next.config.js` ; photo de la 4S déplacée
vers la fiche conservée ; descriptions des fiches conservées citant l'autre nom ; provenance des notes à jour.
**Effet** (cette PR seule) : alerte bras avancée standard 5,12 → 5,16 %, sensible 19,56 → 19,54 % (deux
fiches de moins). **Règle 2** : les configurations enregistrées sous « 4S » (222, sans source) prennent la
rigidité de la fiche conservée, soit une baisse de 1,4 à 2,4 points d'indice ; celles de « ATP Razor Code »
(202) passent à 220, une hausse. Contrôle 10 (18 identifiants refusés) et nouveau contrôle 10 bis
(8 tests négatifs). **Notes TW conservées** : les 12 notes /10 de Tecnifibre Triax et Wilson NXT, recopiées de
Tennis Warehouse, sont conservées (décision de Pierre du 10/10/2026), en connaissance du risque (les
conditions de TW interdisent la reproduction sans permission écrite), et seront ajoutées à la demande
d'autorisation écrite ; non modifiées.

**Changelog v2.3.4 → v2.3.5** — **Rigidités de laboratoire, premier lot : les
8 polyesters (C2)** (décision de Pierre du 10/10/2026 : « on aligne leur rigidité sur la mesure faite sur
le bon modèle et la bonne jauge » ; `tsa-core`). TWU mesure chaque jauge séparément : l'écart entre jauges
d'un même polyester atteint 47 lb/in (Black Code : 202,9 en 1.18, 249,7 en 1.28), soit 5 points d'indice
RCS, alors qu'une fiche porte UNE rigidité. La jauge de référence est une **décision de produit, non
tranchée** (posée comme telle dans `racquet-scoring.ts`). N'est appliqué que ce qui n'en demande aucune :
**Savage** 220 → 234,3 (jauge unique) et **Black Code 4S** 200 → 209,2 (la plus basse des trois jauges
mesurées, toutes plus rigides que 200). **Retenus** (valeur dépendante de la jauge, certaines baisseraient
une alerte : règle 2, GO de Pierre) : Black Code, Pro Red Code, Hawk, Gamma Moto. **Quarantaine** (aucune
ligne TWU à ce nom) : 4S, ATP Razor Code. **Effet** sur les 140 094 combinaisons du contrôle 5 : alerte
bras avancée standard 5,12 → 5,20 %, sensible 19,56 → 19,78 % (+112 / +303). Aucune note /10, formule ni
seuil modifié. Provenance : `src/data/string-stiffness-provenance.ts` (non affiché), contrôle 13 ter de
`audit:ratings`, outil `scripts/scraper/c2-effet-alertes.mts` ; relevé TWU du 10/10 identique à celui du
29/09. **Notes TW conservées** : les 12 notes /10 de Tecnifibre Triax et Wilson NXT, recopiées de Tennis
Warehouse, sont conservées (décision de Pierre du 10/10/2026), en connaissance du risque (les conditions de
TW interdisent la reproduction sans permission écrite), et seront ajoutées à la demande d'autorisation
écrite ; non modifiées. ⚠️ L'article « polyester et tennis elbow » (FR, EN) cite le tableau des polyesters
à 200 lb/in ou moins : Black Code 4S en sort (23 → 22), à corriger par `tsa-redacteur` à la fusion.

**Changelog v2.3.3 → v2.3.4** — **Trois composants aux faux avis supprimés** (décision de Pierre du
10/10/2026, repérés par `tsa-acquisition` pendant la PR #102). `src/components/sections/testimonials.tsx`
(témoignages nominatifs inventés, « 4.9/5 », « 50,000+ Utilisateurs »), `featured-products.tsx` (4,8 sur
234 avis) et `hero.tsx` (« Happy Players 50K+ ») n'étaient importés nulle part — aucun effet sur le site —
mais portaient des chiffres et des avis sans source (règle 3). Vérifié avant suppression : aucun import de
`components/sections` dans `src/`. Les trois autres fichiers du dossier (`configurator.tsx`,
`how-it-works.tsx`, `newsletter.tsx`), également inutilisés, sont conservés.

**Changelog v2.3.2 → v2.3.3** — **Provenance des notes /10 des cordages**
(demande de Pierre du 10/10/2026 : « souvent les notes d'origines viennent de tennis warehouse »,
`tsa-core`, C4). 109 pages Tennis Warehouse lues (robots.txt respecté, robot nommé, ≥ 3 s, pages
trouvées par liens, 1 page 404, aucun refus). **Hypothèse non vérifiée** : sur 1 182 notes
publiées (174 cordages), 425 sont comparables à un score TW établi et **37 seulement sont
identiques** ; reprise intégrale sur **2 fiches** (Triax, NXT, lot du 04/08/2026), ailleurs au
niveau du hasard (25 égalités pour 16,6 attendues) ; 163 proches (≤ 0,5), 225 écarts. Les
anciennes notes des 18 cordages harmonisés ne viennent pas de TW et TW ne corrobore la synthèse
des testeurs sur aucun axe (n = 15) : indépendance non établie. Le confort publié suit la
rigidité du catalogue (ρ −0,92) ; le retirer ôterait 0,45 pt d'alertes bras (standard 5,12 →
4,67 %) et 0,84 pt (sensible 19,56 → 18,72 %), le remplacer par le confort TW en ajouterait.
**Aucune note modifiée** : provenance par champ dans `src/data/string-ratings-provenance.ts`
(non affichée), contrôle 13 bis de `audit:ratings` (tests négatifs) ; écarts et choix du confort
remontés à Pierre (C5).

**Changelog v2.3.1 → v2.3.2** — **Corrections d'affirmations fausses** (`tsa-acquisition`, PR #102,
relevées pendant la consultation du 10/10/2026 sur les notes de profil). (1) `public/en/index.html`
déclarait en JSON-LD un `aggregateRating` 4,8 sur 70 avis **sans aucun avis derrière**
(règle 3) : retiré, ainsi qu'un `Organization.logo` en 404 ; plus aucun `aggregateRating` /
`Review` / `ratingValue` / `reviewCount` sur les 678 pages HTML. (2) Le configurateur EN
codait en dur 12 fiches de secours aux valeurs périmées (Pure Drive RA 72 au lieu de 69,
RPM Blast 10/8/5 au lieu de 9,4/9,0/6,6, EZONE 100 RA 62 au lieu de 68…) : elles sont
désormais lues dans `public/data/catalog.json`, sans repli codé en dur ; le RCS du profil
« avancé polyvalent » passe de 36 à 35 (même palier, même alerte). Barre d'étapes du
configurateur EN : débordement de 27 px à 390 px corrigé. (3) Métadonnées de `/compare` :
plus aucune promesse de notes de confort ou de contrôle. (4) Comptages périmés (« 190
cordages », « 107+ / 173+ », « specs complètes ») remplacés par le nombre lu au build ou
une formulation qui ne vieillit pas. (5) Article « guerre du spin » : Pure Aero 98 en 16x20
comme sa fiche. Les trois articles modifiés (guerre du spin, challengers FR et EN) étaient
en exception de `audit:blog-images` : exceptions **renouvelées avec motif daté**
(correction d'exactitude urgente) ; leur visuel de corps reste à créer. ⚠️ Restent, non
traités : trois composants inutilisés aux faux avis (`src/components/sections/testimonials.tsx`,
`featured-products.tsx`, `hero.tsx`), l'étiquetage des notes cordages EN, le RA par défaut du
calculateur EN (63 contre 64 en FR), « Premium from €4.99 » affiché alors que le checkout EN
est fermé, la `SearchAction` de `layout.tsx` vers une route `/search` inexistante.

**Changelog v2.3.0 → v2.3.1** — **Plus aucune note de raquette déduite des
caractéristiques** (décision de Pierre du 10/10/2026, après consultation de `tsa-revenue`,
`tsa-acquisition` et `tsa-measure` ; `tsa-core`, suite au retrait de l'article Gravity MP
vs Tour, #99). Constat : `/compare` mettait côte à côte le profil **combiné** (specs +
testeurs) des 18 raquettes évaluées et le profil **dérivé** des autres, sans étiquette —
Gravity MP (dérivée) 3,3/6,2/7,4/5,3/4,7 contre Gravity Tour (combinée)
3,0/5,2/7,0/4,2/5,1 ; configurateur et PDF Premium affichaient l'un ou l'autre selon la
raquette. Mesure : même corrigé, le profil dérivé ne départage pas deux raquettes proches
(accord avec les testeurs ρ ≤ 0,31, négatif en maniabilité et stabilité : équilibre et
swingweight absents de la plupart des fiches). **Règle unique, FR, EN et PDF** : raquette
évaluée = « Avis de testeurs (synthèse) » **seul**, moyenne des 20 critères et cinq
critères **sur 20, tels quels** (ni recalage ni moyenne 50/50 avec le profil déduit :
invérifiable, la référence était dedans) ; raquette non évaluée = **caractéristiques
seules**. Comparateur : tamis, poids, RA, prix, plan (équilibre et swingweight quand ils
sont publiés), puis la moyenne /20 sur une ligne distincte, « non évaluée » sinon, sans
barre ni couleur de classement. Même moyenne partout (`/statistics`, comparateur,
configurateur, PDF). `deriveRacquetProfile` n'a plus d'appelant applicatif : formule
corrigée conservée (contrôle sans RA, masse en échelle linéaire), conservation ou retrait
à arbitrer. Contrôles : 16 (liste blanche des imports de `racquet-scoring`, libellés
interdits dans `src/`, `public/` et les fiches EN, comparateur et PDF vérifiés en
exécution, 7 tests négatifs), 17 (formule), 14 (avis affiché = synthèse telle quelle).
RCS, alertes bras (5,12 % / 19,56 %) et Top 10 inchangés. Au passage : en thème sombre,
les textes du bloc de comparaison (cartes restées blanches, texte éclairci) étaient
illisibles — corrigé.

**Changelog v2.2.12 → v2.3.0** — **Équipe éditoriale** (demande de Pierre du 10/10/2026 :
« 1 pigiste qui recherche l'info brute, un rédacteur qui fait les articles/blog et enfin un
spécialiste du SEO », avec « le réflexe de travailler ensemble », et des articles
« systématiquement assortis d'images quitte à les générer »). Deux agents créés,
`tsa-pigiste` et `tsa-redacteur` ; `tsa-acquisition` réorienté en spécialiste SEO et
acquisition (nom conservé : hook de démarrage, carte de propriété, rapports A3). Une chaîne
en huit étapes autour d'un dossier partagé par sujet (`docs/redaction/`), une charte
commune écrite une seule fois (`docs/redaction/CHARTE.md` : onze règles de fait, dont les
leçons du 10/10 — natures de données, pro stock, métadonnées internes, refus d'accès —,
test de glissance, images), trois circuits proportionnés (complet, court, veille). Règle
images outillée : `npm run audit:blog-images`, bloquant, dans `audit:all` ; 17 articles sur
33 sans visuel de corps sont listés en exception datée, qui tombe dès que l'article change.
Vérificateur des valeurs produit citées par un article : `npm run redaction:valeurs`. §2
(actualisation 31/08), §5, §5 bis (`seo-content-strategist` : ne plus invoquer), §5 ter
(nouveau), §6 et §9 mis à jour. Décisions de Pierre du même jour, intégrées à la charte
(v1.1) et aux prompts :
- images générées par **son outil MCP hébergé sur n8n** (voie ouverte dès qu'il est
  connecté, coût assumé par lui ; prompt en anglais, sans texte incrusté, contrôle
  visuel, légende « Illustration générée », prompt consigné dans `CREDITS.md`) ;
- **un article par semaine, evergreen d'abord** ;
- **aucune publication sans son consentement explicite**, son GO sur une PR ne valant
  que pour le site.

**Changelog v2.2.11 → v2.2.12** — **Filtres « Caractéristiques » inatteignables sur
`/racquets`** (signalement de Pierre du 10/10/2026, `tsa-core`). Dès `lg`, la colonne de
filtres est collante (`lg:sticky lg:top-24`) mais n'était pas bornée : 800 px de haut
sous 96 px d'en-tête, son bas (« Caractéristiques », poids/RA/prix) restait hors écran
jusqu'à 33 200 px de défilement sur 33 909 à 1280 × 800 — clic impossible. Défaut
antérieur à #97 : `304589b` (13/09) avait borné la colonne de `/tennis-strings`, pas
celle de `/racquets`. Corrigé par la même borne (`lg:max-h-[calc(100vh-7rem)]
lg:overflow-y-auto`). Garde-fou `npm run audit:sticky` (statique ; `--url` pour le
contrôle navigateur).

**Changelog v2.2.10 → v2.2.11** — **Photos produit manquantes** (`tsa-core`, demande de
Pierre du 09/10/2026). Couverture **58/129 raquettes, 53/181 cordages** (52/52 avant) :
seconde source **Tennis Warehouse Europe** (même groupe, plan du site publié, une fiche par
coloris et par jauge) ; TWE a **refusé la collecte automatisée (HTTP 406)** après ~160
pages, rien n'a été contourné. **Décision de Pierre du 10/10/2026, en connaissance du
risque** : les photos Tennis Warehouse (US et Europe) sont **conservées** (« on n'a aucune
raison de les jeter »), y compris les 5 photos TWE, sans autorisation écrite obtenue.
Puis **Tennis-Point** (demande de Pierre du 10/10, `tennis-point.fr`, plan du site Shopify,
débit 3 s) : **HTTP 429 après ~60 requêtes, collecte arrêtée, 0 photo retenue** (les 3
fiches lues restent ambiguës : Pure Aero Team, Pure Drive RG, Extreme MP). Tennis-Point
ne publie aucune clause de réutilisation des images (CGV, mentions légales :
« © Copyright Tennis-Point 2026 ») ; son programme d'affiliation Awin annonce des
« données produit détaillées » pour les partenaires, voie autorisée possible une fois
l'affiliation active. Source `tennis-point` prête dans le collecteur, `purge tennis-point`
opérationnelle. Les 7 raquettes alignées le 09/10
vérifiées : Boom Pro passait la photo 2024 (remplacée par la 2026), EZONE 100 et T-Fight 305S
sortent de quarantaine, Percept 100 illustrée (TWE), Percept 100D reste en quarantaine.
Contrôle poids non cordé ajouté (±5 g, TWE). Les **310 fiches EN statiques affichent la
même photo ou l'illustration** (`scripts/catalog/product-images.mjs`). Le visuel neutre
devient une **illustration** (trait SVG, nom du produit, « Illustration — photo non
disponible ») : aucune image générée d'un produit réel (règle 3). `purge <source>` retire
une seule source. Contrôle 12 étendu (deux sources, fiches EN sans photo en JSON-LD/og:image).

**Changelog v2.2.9 → v2.2.10** — **Fiches produit anglaises** (`tsa-acquisition`,
09/10/2026) : 129 raquettes et 181 cordages ont leur fiche EN, `/en/racquets/<id>.html`
et `/en/strings/<id>.html`, **HTML statique généré à chaque build** (`prebuild`/`predev`)
par `scripts/en-products/build-en-product-pages.mjs` depuis le catalogue TS (même
chargeur que `catalog.json`), non versionné. Pas de route Next : le layout racine
(verrou) impose `lang="fr"` et l'en-tête FR. hreflang réciproques fiche à fiche
(`fr-FR`/`en-US`/`x-default` FR), 310 URL au sitemap, `route-map.ts` envoie le
sélecteur de langue d'une fiche FR vers sa jumelle. Champ absent = « Not published » ;
descriptions du catalogue (en français) non reprises ; JSON-LD `Product` sans
`offers`, note, avis ni image ; aucun lien d'achat sur ces fiches.
**Changelog v2.2.8 → v2.2.9** — **Circuit de paiement EN fermé** (`tsa-revenue`,
09/10/2026). Le §2 point 1 affirmait que les deux circuits transmettent l'identifiant de
compte : c'est vrai, mais l'identifiant EN est un uuid **Supabase Auth**, et le webhook
ne cherche que dans la table Prisma `User` (cuid NextAuth) — recouvrement 0 sur 5
comptes. Un achat EN était acquitté « compte introuvable » et rien n'écrivait
`profiles.is_premium`, seul drapeau lu par les pages EN : **on encaissait sans rien
activer**. `CHECKOUT_DISPONIBLE = false` dans `en/premium.html`. Constats associés,
consignés au §2 point 1 : `profiles` est modifiable colonne par colonne par son
propriétaire (RLS `auth.uid() = id`, `UPDATE` accordé sur `is_premium`) — un compte EN
peut se déclarer premium ; aucun quota EN n'est appliqué côté serveur. Corrections
client dans #87 (configurateur et calculateur EN, quota aligné sur 3 setups sauvegardés,
paywall du calculateur qui masquait le RCS — règle 2 —, colonne `tension_mains`) et #88
(liens EN).

**Changelog v2.2.7 → v2.2.8** — **Source de vérité unique du catalogue (C3)**, demande
de Pierre du 09/10/2026 (« harmoniser les sites anglais et français ») : `src/data/*.ts`
fait foi. Les 7 pages EN qui lisaient les tables Supabase `racquets` / `strings`
lisent `public/data/catalog.json`, **généré à chaque build** (`prebuild`) par
`scripts/catalog/build-catalog-json.mjs`, non versionné, jamais édité. FR et EN
affichent donc les mêmes 129 raquettes / 181 cordages et le même RCS. Supabase garde
l'auth EN, `profiles`, `user_setups`, la newsletter ; ses tables catalogue ne sont plus
lues ni écrites par le site (rien n'y est supprimé). Contrôle 15 de `audit:ratings`.

**Changelog v2.2.6 → v2.2.7** — **Sept raquettes alignées sur la dernière génération**
(information de Pierre du 09/10/2026 : le document de notation porte sur les générations
en vente ; ce sont les fiches qui décrivaient une génération antérieure). Mise à jour
**en place**, id conservés (URL publiques au sitemap, configurations sauvegardées) :
Pure Aero 100 (2026) RA 69 → 66, Pure Drive (2025) 72 → 69, EZONE 100 (2025) 64 → 68,
Percept 100 et 100D 61 → 66, T-Fight 305S (2025, ex-« 305S ID ») 65 → 63, Boom Pro
datée 2026 (specs identiques). Source Tennis Warehouse Europe en commentaire de chaque
fiche. Elles reçoivent l'harmonisation testeurs (**18 raquettes**, décalages d'ancrage
recalculés sur les 18) ; seule Fire reste non rapprochable. **Effet RCS** : alerte bras
globale standard 5,12 % → 5,12 %, sensible 19,47 % → 19,56 %, compatibilité 13,23 % →
13,29 % (détail par fiche dans la PR). Contrôle 14 étendu.

**Changelog v2.2.5 → v2.2.6** — **Profil des raquettes harmonisé** avec des avis de
testeurs (mandat de Pierre du 09/10/2026, méthode tranchée par `tsa-core`) : même
méthode que les cordages — note affichée = moyenne (profil dérivé des specs, avis /20
recalé par décalage d'ancrage). **11 raquettes** sur 27 notées, celles dont la
génération testée est établie (tamis, poids, plan égaux et RA à ±1 de la fiche Tennis
Warehouse Europe) ; 7 en quarantaine de génération (dont Pure Aero 100, Pure Drive,
EZONE 100, Percept 100/100D : RA du catalogue à 3-5 points de la génération testée),
Fire non rapprochable, 8 absentes sans fiche créée. Libellé « Profil combiné : specs et
avis de testeurs » pour ces 11, « Profil dérivé des specs » inchangé ailleurs ;
`deriveRacquetProfile` reste purement dérivé. Provenance :
`src/data/racquet-tester-ratings.ts` ; contrôle 14 de `audit:ratings`. RCS et alertes
bras inchangés. Cordages : décisions a) et b) sans changement.

**Changelog v2.2.4 → v2.2.5** — **Notes /10 des cordages harmonisées** avec des avis
de testeurs (décision de Pierre du 09/10/2026) : 18 cordages couverts par sa notation
consolidée de trois chaînes (TennisNerd, TennCom, Rackets and Runners). Note publiée =
moyenne (ancienne note, note testeurs /20 recalée sur l'ancrage du site). Appréciation
éditoriale, non affichée comme source sur le site ; provenance dans
`src/data/tester-ratings.ts`, contrôle 13 dans `audit:ratings`. RCS inchangé. Supabase
(pages EN) n'est **pas** mis à jour. Raquettes : non appliqué (voir PR).

**Changelog v2.2.3 → v2.2.4** — Branche unique : les chantiers partent de `main`
et y reviennent par PR. `genspark_ai_developer` n'est plus la branche de
référence (décision de Pierre, 29/09/2026).

**Changelog v2.2.2 → v2.2.3** — **Photos produit** (décision de Pierre du 29/09/2026,
en connaissance du risque : les conditions de Tennis Warehouse interdisent la
reproduction sans permission écrite, demande en cours). 52 raquettes sur 129 et
52 cordages sur 181 illustrés par une photo TW **hébergée chez nous**
(`public/images/products/`, 3,7 Mo, pas de hotlink) ; 206 fiches en quarantaine
(visuel neutre). Un seul drapeau, `PRODUCT_IMAGES_ENABLED`
(`src/lib/product-images.ts`), coupe tout ; `python scripts/scraper/tw_product_images.py purge`
supprime images et manifeste. Aucune photo dans le JSON-LD ni `og:image`.
Contrôle 12 ajouté dans `audit:ratings`.

**Changelog v2.2.1 → v2.2.2** — **Option A** (décision de Pierre du 29/09/2026) :
aucune source ne publie les notes /10 des cordages, ni la tension recommandée,
ni pour certaines marques le prix EUR. Ces champs deviennent **optionnels** dans
`TennisString` ; absents = « Non publié », jamais comblés. Seule la rigidité
reste obligatoire — le RCS n'utilise qu'elle. Un sous-score avancé qui dépend
d'une note absente vaut `null` ; l'alerte bras fondée sur l'indice de fermeté
s'applique à toute fiche, le second filet « confort » seulement si la note
existe. Contrôle 11 ajouté dans `audit:ratings`. Puis lot 3 Toroline :
**174 → 181 cordages** (7 fiches à rigidité mesurée TWU, sans note ni tension
ni prix EUR) et `toroline-o-toro` passe de 210 (sans source) à **165,7 lb/in**
(TWU, 1.23). Le script TWU relève désormais tous les matériaux (il ne voyait
que le polyester). Supabase (pages EN) n'est **pas** mis à jour.

**Changelog v2.2.0 → v2.2.1** — Nettoyage du catalogue cordages (audit du
28/09/2026, lot 1 `tsa-core`) : **190 → 174 cordages**. Huit entrées fausses
retirées (trois cordages de badminton, quatre produits introuvables, une
référence article), huit doublons de renommage fusionnés via
`LEGACY_STRING_ALIASES`, marque et type de `neh-bio` et type de
`yonex-dynawire` corrigés. Garde-fou ajouté dans `audit:ratings`. Supabase
(pages EN) n'est **pas** nettoyé : il porte toujours ces entrées.

**Changelog v2.1.9 → v2.2.0** — Correction d'un fait du §2 point 8 : il y a bien
**un** événement clé dans GA4, `purchase`, et il n'a jamais rien compté parce que
**rien ne l'émettait** (« Aucune donnée de flux détectée »). Il est désormais envoyé
par le webhook. Consigne aussi les **six fonctions de tracking mortes** de
`public/js/analytics.js`, confirmées côté GA4 par leur absence des événements reçus.

**Changelog v2.1.8 → v2.1.9** — **Le paiement est ouvert.** Endpoint déclaré dans
Stripe, secrets posés dans Netlify (vérifié : l'endpoint de production répond 400
« Signature absente » au lieu de 500), les deux drapeaux `CHECKOUT_DISPONIBLE` sont
à `true`. Un trou repéré à l'ouverture est fermé au passage : un visiteur **non
connecté** partait vers Stripe sans `client_reference_id`, donc son paiement aurait
été inrattachable. Le CTA français passe désormais par la connexion avant le
paiement — le circuit anglais l'exigeait déjà.

**Changelog v2.1.7 → v2.1.8** — Le **webhook Stripe existe** (`src/app/api/stripe/webhook/`),
priorité 4 enfin traitée : aucune migration n'était nécessaire, le schéma portait
déjà les champs. Une revue de sécurité a opposé un veto (2 P0) ; les défauts sont
corrigés et couverts par 14 cas métier et 28 contrôles `audit:stripe-webhook`.
⚠️ **Les quatre gates du §5 bis sont inexécutables** — voir ce paragraphe.

**Changelog v2.1.6 → v2.1.7** — Trois Payment Links valides, vérifiés un par un
sur la page de paiement, remplacent les quatre anciens : 4,99 €/mois, 49,99 €/an
et **une offre à vie à 19,99 €** réservée aux 200 premiers. La grille passe donc
à trois offres, FR et EN. Le blocage n'est plus le prix ni les liens : **c'est le
webhook**, et les deux drapeaux `CHECKOUT_DISPONIBLE` restent à `false` pour cette
seule raison.

**Changelog v2.1.5 → v2.1.6** — Arbitrage de Pierre le 13/09/2026 : **le tarif
français fait foi** (4,99 € / 49,90 €). Les 21 montants des pages anglaises sont
alignés, les valeurs dérivées recalculées, et le **checkout EN est fermé** — ses
Payment Links vendent l'ancienne grille. UX-05 est donc tranché sur le prix ;
il reste à créer les liens au tarif en vigueur, et le webhook.

**Changelog v2.1.4 → v2.1.5** — Suite du 13/09/2026, même branche. Le
débordement de 92 px à 1024 px est **corrigé** (nav resserrée entre `lg` et
`xl`). Côté anglais, deux affirmations fausses sur le prix sont retirées :
l'offre « Lifetime 19,99 € » — annoncée 7 fois, vendue nulle part — et la
devise `$` sur 16 montants réellement facturés en euros. L'écart tarifaire
FR/EN lui-même reste ouvert (UX-05).

**Changelog v2.1.3 → v2.1.4** — Lot 1 de l'audit UX/UI du 13/09/2026
(UX-01, UX-02, UX-03, volet honnêteté d'UX-04), branche
`agent/ux-audit/ux01-ux02-reflow-mobile`. Le §2 n'était pas faux : ces quatre
défauts n'y figuraient simplement pas. Ajout du bloc « Utilisabilité mobile et
clavier » et complément du point 1 (le CTA Premium FR ne mène plus à un lien
Stripe mort). Constat non résolu consigné : à 1024 px, un groupe d'actions du
`header.tsx` fait déborder **toutes** les pages de 92 px — l'audit ne l'avait
pas vu, il ne teste que 390 et 1440 px.

**Changelog v2.1.2 → v2.1.3** — Actualisation du §2 au 31/08/2026 (chantier
A3 de `tsa-measure`), sur constat code, commandes et sorties dans la PR :
point 3 passé en résolu (`BuyButton` est dans le résultat du configurateur depuis
`15c6649` du 13/08 — non monétisé tant que le point 2 tient), point 5 réécrit
(échelle RCS unifiée FR/EN le 14/08 par `b227ba7`, miroir contrôlé par
`audit:ratings`), ajout du bloc « Actualisation vérifiée au
31 août 2026 » (comptages blog réels 14 FR + 8 EN hors index, Stripe et AWIN
revérifiés cassés, indice d'indexation daté, instrument A3 + garde-fou
`audit:blog-funnel`). Régularisation au passage : la v2.1.2 (14/08, bloc
« rupture de série » du §2) n'avait ni entrée de changelog ni pied de page à
jour.

**Changelog v2.1.0 → v2.1.1** — Corrections factuelles issues de l'audit
multi-agents du 13 août 2026 (4 rapports : revenue, acquisition, core, mesure),
conformément au §6 (« un agent qui découvre que le §2 est faux corrige le §2 »).
Réécriture du point 4 du §2 (il n'existe aucun mur d'authentification — le vrai
défaut est l'incitation inversée du quota), complément du point 1 (circuit de
paiement EN parallèle), nuance du point 2 (l'activation AWIN exige un
redéploiement), correction du point 7 (les scripts `audit:*` étaient
majoritairement cassés), retrait de Zustand de la pile (§1, zéro import), et
correction du §5 bis : les pondérations RCS « introuvables » existent bel et
bien dans `public/js/rcs-calculator*.js` — c'est le moteur des pages EN.

**Changelog v2.0.0 → v2.1.0** — Ajout du §5 bis « Articulation avec les agents
globaux ». La v2.0.0 a été rédigée hors session Claude Code, sans le contexte
des agents utilisateur préexistants (`~/.claude/agents/`) qui couvraient déjà
TSA : db-guardian, deploy-captain, security-auditor, qa-sentinel,
algorithm-validator, catalog-curator, feature-builder, seo-content-strategist.
Le §5 bis fixe qui fait quoi. Comptages 129 raquettes / 190 cordages vérifiés
dans `src/data/` le 9 août 2026.

**Changelog v1.0 → v2.0.0** — Refonte complète. Passage d'un persona unique
« Product Owner & Growth Manager » à une **équipe de 4 agents Claude Code** avec
périmètres de fichiers disjoints. Objectifs chiffrés recalibrés sur la mesure
réelle (les cibles v1.0 étaient hors d'atteinte d'un facteur ~150). Ajout de la
carte de propriété des fichiers, des garde-fous issus de la session du 8 août
2026, et des critères de fin mesurables par chantier.

---

## 1. Le produit en une page

**Tennis String Advisor** (tennisstringadvisor.org) aide un joueur de tennis à
choisir son cordage et sa tension en fonction de sa raquette, de son jeu et de
sa **sensibilité au bras**. Le cœur métier est le **RCS** (Recommandation
Confort Score) : un indice de fermeté du setup qui signale un risque de tennis
elbow.

| RCS (indice entier) | Niveau | Lecture |
|---|---|---|
| < 20 | Très confortable | Indice très bas |
| 20-24 | Confortable | Indice bas |
| 25-29 | Standard | Indice intermédiaire |
| 30-34 | Ferme | Indice haut ; dès 32, alerte bras si le bras est déclaré sensible |
| dès 35 | Très ferme | Alerte bras pour tous les profils (seuil fixé pour le risque de tennis elbow) |

Les paliers sont qualifiés par l'indice seul, jamais par un public : aucun palier n'est « pour » un bras sensible,
un débutant ou un joueur avancé (charte F7 ; avis Opus 5.5 du 23/10/2026, point 7).

**Stack** : Next.js 14 (App Router), TypeScript strict, Tailwind,
Prisma + Supabase (PostgreSQL), NextAuth (Google OAuth + email), Stripe Payment
Links, déploiement Netlify (adaptateur OpenNext). (Zustand est déclaré dans
`package.json` mais n'a aucun import dans `src/` — retiré de la pile ici.)

**Architecture** : hybride assumé. L'application Next sert le FR à la racine
(`/configurator`, `/racquets`…). Le blog et la version anglaise sont des pages
**HTML statiques** dans `public/blog/*.html` et `public/en/*.html`, sauf le
configurateur EN (`/en/configurator`, 20/11/2026) et la page Premium EN (`/en/pricing`,
22/11/2026), routes Next qui rendent les composants FR. Le
`route-map.ts` fait le pont entre les deux univers.

**Base** : 162 raquettes, 180 cordages (`src/data/*.ts` ; 190 avant le
nettoyage du 28/09/2026, 174 après, 181 depuis le lot 3 Toroline du 29/09/2026,
179 depuis la fusion de deux doublons le 10/10/2026, 180 depuis l'ajout du
Toroline A5 le 26/11/2026 ; raquettes : 129, puis 140 depuis la gamme Wilson Blade v10 le 03/12/2026, 162 depuis les absents du
bilan 2026 le 04/12/2026).

**Écosystème** : tennismatchfinder.net (même propriétaire) référence TSA.
⚠️ **Corrigé le 31/08/2026** — ce site était présenté ici comme « un canal de
trafic croisé sous-exploité ». Pierre a établi que **TMF ne trouve pas son
public** : l'audience supposée n'existe pas. Un lien depuis un site sans
visiteurs n'apporte pas de visiteurs. La prémisse n'avait jamais été mesurée.

---

## 2. État vérifié au 13 août 2026, actualisé le 31 août 2026

Ce qui suit a été **lu dans le code**, pas dans la documentation. Toute
divergence entre ce fichier et le code : le code gagne, et ce fichier doit être
corrigé dans la même PR.

### Corrigé et vérifié

- Sitemap natif Next (`src/app/sitemap.ts`) — plus d'URL fantômes.
- Open Graph : `resolveSiteUrl()` rejette localhost, fallback canonique.
- Instrumentation GA4 : 3 événements branchés et appelés
  (`configurator_complete`, `affiliate_click`, `premium_cta_click`).
- Paywall freemium appliqué côté serveur : `src/lib/premium.ts` est la source de
  vérité unique, `POST /api/configurations` renvoie 403 au-delà de 3 configs.
- Échelle d'alerte bras remise en monotonie (43,9 % → 13,9 % d'alertes).
- **Alerte bras « dès 32 pour un bras sensible, dès 35 sinon » atteignable depuis le configurateur FR** (11/10/2026, v2.3.23) : case
  facultative « Bras sensible ou douleur au coude / à l'épaule » en tête de la page, état en mémoire du composant seulement (ni
  enregistrée, ni envoyée, ni dans GA4 ; `arm_warning_shown` suit l'alerte du profil standard, `arm_sensitive` vaut toujours `false`).
  Sans la case, l'alerte est à 35 pour tous, comme avant. Limite : le PDF exporté depuis le compte ne connaît pas la case et applique le
  seuil standard ; sa méthodologie cite les deux seuils et dit lequel est appliqué (v2.3.24, contrôle 21 bis). Garde-fou : contrôle 21 de
  `audit:ratings`.
- **Un seul indice par montage, hybrides compris** (22/10/2026) : celui du moteur (`setupFirmnessIndex`), que l'alerte bras lit, que le
  configurateur affiche (avec, pour un hybride, les indices des montants seuls et des travers seuls et la mention « estimation pour un
  hybride ») et que le PDF imprime ; plus de « RCS Moyen » calculé à part. Hybrides prémontés non traités. Garde-fou : contrôles 21, 21 bis
  et 21 ter de `audit:ratings`. Les `rcsScore` enregistrés avant la mise en ligne gardent, pour un hybride, l'ancienne définition : les
  moyennes « RCS moyen » des configurations enregistrées (panneau du configurateur, `/statistics`, `storage.getStats`) mêlent les deux
  définitions tant que ces configurations existent ; aucune migration, aucune alerte ne lit ce champ.
- **Notes de confort contredites par la mesure, recalées (D2 restreint, 23/10/2026)** : 7 fiches, uniquement à la baisse, étiquetées
  « note de confort recalée sur la rigidité mesurée (TWU) » partout où la note s'affiche. Garde-fous : contrôle 22 (règle) et contrôle 23
  (aucune note de confort ne monte, aucune alerte bras ne disparaît par rapport à la référence du 23/10/2026) de `audit:ratings`.
- **GA4 ne reçoit de l'URL que le chemin et les `utm_*`** (21/11/2026), app Next et pages statiques : liste blanche de
  `src/components/analytics/url-allowlist.ts` et son miroir `public/js/analytics.js`, posée par `gtag('set')` et jointe à
  chaque événement. Garde-fou : `audit:analytics-url`. ⚠️ Hors de portée du code : le page_view automatique « historique » de
  GA4 (lit la barre d'adresse et double le page_view de chaque navigation interne ; réglage d'administration).
- Export PDF, thème sombre, i18n FR/EN livrés.
- Photos produit Tennis Warehouse (29/09/2026), Tennis Warehouse Europe et
  sites officiels des fabricants (10/10 et 22/10/2026) : 75/162 raquettes, 65/180
  cordages, hébergées chez nous, FR (140 fiches EN sur 342 comprises) ; légende
  « Photo : <Marque> » sous les photos de fabricants, **aucun crédit** sous les photos
  Tennis Warehouse et TWE (décision de Pierre du 24/11/2026 ; provenance gardée au
  manifeste ; contrôle 12 : libellé vide pour ces deux sources seulement) ; envois
  manuels de Pierre possibles (`import-upload`, source `upload:pierre`, aucun à ce jour) ;
  drapeau `PRODUCT_IMAGES_ENABLED` et commande `purge` (globale ou par source,
  ex. `purge fabricant:wilson`) pour le retrait ; associations vérifiées par
  script (tamis, plan de cordage, RA, poids, jauge, coloris), quarantaine sinon,
  illustration non photographique à la place. Autorisation TW non obtenue, TWE
  et fabricants non demandés : photos conservées / posées par décisions de
  Pierre du 10/10/2026, en connaissance du risque. Tennis-Point : collecte
  refusée (429), aucune photo. Fabricants : head.com (429) et luxilon.com (403)
  ont refusé le robot, wilson.com, babolat.com, tecnifibre.com et yonex.com
  l'ont accepté (14 photos le 10/10, 12 le 22/10) ; depuis le 22/10, wilson.com,
  tecnifibre.com, toroline.com, shop.solincosports.com, diademsports.com,
  gammasports.com et volkltennis.com sont consignés (agents.md : Web Bot Auth exigé,
  non fourni) ; les photos Wilson et Tecnifibre restent en place jusqu'à leur
  remplacement (Pierre, 23/10/2026) ; solincosports.com, us.dunlopsports.com et
  kirschbaum-shop.de ouverts (3 photos, GO de Pierre du 23/10/2026).
- Notes de raquette (décision de Pierre du 10/10/2026) : **aucune note déduite
  des caractéristiques** n'est affichée, nulle part (comparateur, configurateur,
  PDF Premium, FR et EN). Raquette évaluée : « Avis de testeurs (synthèse) »,
  moyenne et cinq critères /20 tels quels ; sinon, caractéristiques seules.
  Garde-fou : contrôle 16 de `audit:ratings`.

### Cassé ou incomplet

| # | Problème | Impact |
|---|---|---|
| 1 | **Aucun webhook Stripe.** ⚠️ Complété le 13/09/2026 : les **deux Payment Links FR** renvoient « The link is no longer active. » (navigation réelle, HTTP 200 + page d'erreur Stripe), tandis que les **deux liens EN de `public/en/premium.html` sont actifs** — à **2,99 €/mois et 24,99 €/an**, soit la moitié des tarifs annoncés en FR (4,99 / 49,90). Un visiteur EN peut donc payer aujourd'hui, sans qu'aucun droit ne s'active. Côté FR, le CTA est désamorcé depuis `pricing/page.tsx` (drapeau `CHECKOUT_DISPONIBLE`) et annonce l'indisponibilité. **Grille unique depuis le 13/09/2026, trois offres** — 4,99 €/mois
(`…8Vi0b`), 49,99 €/an (`…8Vi0f`), 19,99 € une fois (`…8Vi0d` ; la mention « prix réservé aux
200 premiers » est retirée de `/pricing` le 21/11/2026 : aucune limite n'est posée dans Stripe et `LIFETIME_SEATS` ne fait que
masquer l'offre). Les trois liens ont été **ouverts et lus** avant d'être collés ;
trois candidats ont été écartés à la lecture, dont un intitulé « Annuel » qui
facturait 49,99 € **par mois**. Les deux circuits, FR et EN, portent les mêmes
liens et la même grille.

✅ **Le webhook existe** — `src/app/api/stripe/webhook/route.ts`, seul consommateur
serveur des paiements. Principe : **échouer fermé**. `premiumUntil = null` valant
premium permanent, il n'est jamais une valeur par défaut : chaque activation exige
un mode connu, un montant au catalogue (`premium.ts`) et un paiement encaissé
(`payment_status === 'paid'` — « completed » ne veut pas dire « payé » pour SEPA
et consorts). **Seul `client_reference_id` rattache un paiement** : l'e-mail du
payeur n'est pas un repli, Stripe ne le vérifie pas et l'application ne renseigne
jamais `emailVerified`. Remboursement et litige retirent l'accès. Les deux circuits
transmettent l'identifiant de compte — ⚠️ **mais seul le circuit FR est activable**
(constat du 09/10/2026) : l'id EN est un uuid Supabase Auth absent de la table Prisma
`User`, le webhook acquitte « compte introuvable » et n'écrit jamais
`profiles.is_premium`. **Depuis le 22/11/2026, le Premium anglais se vend sur `/en/pricing`** :
route Next qui rend le composant de `/pricing` (mêmes trois Payment Links,
`client_reference_id` = id Prisma `User`), activable par le webhook. L'ancien circuit
Supabase (`/en/premium.html`, fermé depuis le 09/10/2026) est redirigé en 301 vers
`/en/pricing` et supprimé par #166. Les comptes Supabase Auth des pages statiques EN
(`auth.html`, `account.html`) ne portent pas le Premium acheté avec le compte du site. ⚠️ **`profiles.is_premium` est
auto-attribuable** : la policy `Users can update own profile` (`auth.uid() = id`, sans
restriction de colonne) et le `GRANT UPDATE` sur toutes les colonnes laissent un compte
EN écrire `is_premium = true` depuis le navigateur. Correctif = migration (révoquer
l'UPDATE sur les colonnes premium/Stripe) → `db-guardian` + GO de Pierre. Garde-fou : `npm run audit:stripe-webhook`,
de 25 à 31 contrôles selon les fichiers présents (29 une fois `premium.html` supprimée et
`/en/pricing` en place), dans `audit:all`.

✅ **Le paiement est ouvert** depuis le 13/09/2026 — le drapeau
`CHECKOUT_DISPONIBLE` de `pricing/page.tsx` est à `true` ; il vaut pour `/pricing` et `/en/pricing`.
L'endpoint est déclaré dans Stripe sur six événements et les deux secrets sont dans
Netlify ; la preuve est que `POST /api/stripe/webhook` en production répond **400
« Signature absente »** et non plus 500. **Aucun paiement sans compte** : un visiteur
non connecté est envoyé vers `/auth/signin?callbackUrl=/pricing` plutôt que vers
Stripe, sans quoi son paiement arriverait sans `client_reference_id` et resterait
inrattachable. **Dette assumée** : pas de table `StripeEvent` (migration, donc gate
`db-guardian`), donc l'idempotence couvre le rejeu mais pas tous les ordres
d'arrivée. Deux points non tranchés : la **limite de
quantité** sur le lien à vie — `LIFETIME_SEATS` cesse d'afficher l'offre au 200ᵉ,
mais ne protège rien, une URL connue restant ouvrable ; seule une limite posée
dans Stripe l'empêche — et le fait que l'offre à vie, à 19,99 €, **rend les deux
abonnements sans objet** tant qu'elle dure. Le Payment Link FR ne transporte pas `client_reference_id`, rien n'écrit `isPremium`. Et un **second circuit de paiement EN** existe en parallèle (`public/en/premium.html` : Supabase Auth direct, **2** Payment Links libellés en **€** — et non 3 en $ —, tarifs divergents ; l'offre « Lifetime 19,99 € » affichée sur `public/en/configurator.html` n'a **aucun Payment Link** : son lien mène à `premium.html`, qui vend un abonnement) — **4** Payment Links au total, chacun ouvert et vérifié le 13/09/2026, 2 systèmes d'identité, 0 consommateur serveur. | Un client qui paie reste plafonné à 3 configs. La page `payment-success` a été désamorcée (13/08) : elle annonçait une activation manuelle sous 24 h ; depuis le 21/11/2026, elle annonce l'activation automatique par le webhook dès l'encaissement, sans promettre d'e-mail (le site n'en envoie aucun ; ceux de Stripe dépendent de réglages non vérifiés). |
| 2 | **Affiliation câblée mais inactive.** `NEXT_PUBLIC_AWIN_ID` et `NEXT_PUBLIC_AWIN_TENNISPOINT_MID` vides → liens directs non rémunérés. **Aucun accord d'affiliation n'existe** (Pierre, 20/11/2026). Depuis le 21/11/2026, la mention du pied de page, les libellés (« liens directs, sans commission », fiches et configurateur FR/EN, `aria-label` du bouton) et l'attribut `rel` (`nofollow`, `sponsored` seulement si actif : `buyLinkRel`) suivent `isAffiliateEnabled()` ; ils basculent seuls au build qui renseignera les variables. ⚠️ Ces variables `NEXT_PUBLIC_*` sont inlinées au build : les renseigner dans Netlify **exige un redéploiement** (les commentaires « sans redéploiement » dans `affiliate.ts` et `.env.example` sont faux). | 0 € sur 100 % des clics. |
| 3 | **Résolu depuis le 13/08** (`15c6649`), constaté dans le code le 31/08 : import `BuyButton` ligne 16 de `configurator/page.tsx`, trois instances (cordage principal, travers, raquette) sous « Acheter ce setup — liens partenaires », placées après le bloc RCS conformément à la règle 1. Vérifié **en exécution** le 31/08 par `tsa-revenue` (Playwright, stub gtag) : liens `rel="sponsored"` vers tennis-point.fr en HTTP 200, alertes bras `role="alert"` affichées AVANT les liens (règle 2 ; **plus vrai au 21/11/2026, voir la fin de ce point**), séquence `configurator_step` → `arm_warning_shown` → `configurator_result_view` → `configurator_complete` → `affiliate_click` complète, bascule Awin vérifiée en dev ET sur build de production (`npm run build` exit 0 dans les deux cas ; sans variables : lien tennis-point.fr direct, `link_type: direct` ; avec `NEXT_PUBLIC_AWIN_ID`/`_TENNISPOINT_MID` factices : lien `awin1.com/cread.php?awinmid=…&awinaffid=…&ued=…`, `link_type: awin` — zéro changement de code entre les deux builds). L'entrée du 13/08 était périmée le jour même de sa rédaction. ⚠️ **Règle 2 infirmée le 21/11/2026, en exécution** (`tsa-revenue`, Playwright, Chrome, 390 et 1440 px, Babolat Pure Aero Standard (2026) + Luxilon 4G, 24 / 22 kg, indice 38, avec et sans travers ALU Power, indice 36) : le code avait bougé depuis le 31/08 — le bloc d'achat fermait le panneau « Analyse RCS en temps réel », AVANT le bloc « Analyse RCS Avancée » qui porte les alertes ; **chaque lien d'achat s'affichait 100 à 200 px au-dessus de l'alerte bras** (2/2 et 3/3 liens, aux deux largeurs). Corrigé (`[verrou: configurator/page.tsx]`) : le bloc d'achat suit désormais le bloc « Analyse RCS Avancée », alertes comprises ; indice et palier → alerte → liens d'achat, premier lien 494 à 677 px sous le bas de l'alerte. | Le moment de plus forte intention est équipé. Ces clics restent non rémunérés tant que le point 2 (AWIN) tient — c'est le point 2, pas celui-ci. Verrou `configurator/page.tsx` rendu par `tsa-revenue` le 31/08 (surface d'émission `location` propagée sur les 6 appelants, merge `c93ef38`). Procédure d'activation et de vérification : `reports/r2-activation-awin.md`. |
| 4 | **Incitation inversée du quota** (reformulé 13/08 — il n'existe **aucun mur d'authentification** : pas de middleware, configurateur 100 % public). L'anonyme sauvegarde en illimité dans `localStorage` ; se connecter impose le quota de 3 (`premium.ts` appliqué seulement dans `POST /api/configurations`). Créer un compte retire une capacité. Les chiffres (160 vues signin vs 45 configurateur, 39 `form_start` → 1 `form_submit`) décrivent un problème de navigation/attractivité, pas un blocage technique. | L'entonnoir compte → premium est à l'envers. Arbitrage A5 en attente. |
| 5 | **Largement résorbé le 14/08** (`b227ba7`, vérifié dans le code le 31/08) : `calculateRCS` (`strings-database.ts`, gain 2 / offset −27) est l'unique source de vérité ; `rcsIndex` y **délègue** (plus une copie) ; `public/js/rcs-calculator*.js` en est un **miroir exact**, comparé valeur par valeur à chaque `audit:ratings` (le script charge les moteurs JS). Reste : le miroir est une duplication par convention (toute évolution se fait dans `strings-database.ts` PUIS dans les 2 JS), et `calculateCompatibility` (`racquets-database.ts`) demeure une échelle homonyme distincte, documentée dans `racquet-scoring.ts`. | Un même montage affiche le même RCS FR/EN. La dette restante (miroir manuel, homonyme) est contrôlée par script, plus silencieuse. |
| 6 | **Résolu le 09/10/2026 (C3)** — la divergence FR/EN était structurelle : FR lisait `src/data/*.ts`, 7 pages EN lisaient les tables Supabase `racquets` (107) / `strings` (173) — 12 raquettes communes sur 129, 61 cordages communs en conflit hors description, 30 rigidités différentes (O-Toro 210 vs 165,7). **Le TypeScript fait foi** : `npm run build:catalog` (branché en `prebuild` et `predev`, donc exécuté par Netlify à chaque `npm run build`) sérialise `racquetsDatabase` / `stringsDatabase` au schéma snake_case que les pages EN consommaient, dans `public/data/catalog.json` (non versionné, `null` pour tout champ absent, aucune provenance testeurs) ; les pages le lisent via `public/js/catalog.js`. Le contrôle 15 de `audit:ratings` échoue si un fichier de `public/` relit le catalogue dans Supabase (`.from('racquets'|'strings')`, `/rest/v1/…`, jointure `racquets(*)`), si le JSON diffère du TS, s'il est versionné ou n'est plus généré au build. Les 95 raquettes et 17 cordages présents seulement dans Supabase disparaissent de l'EN ; aucune URL EN ne portait d'id produit. | Une correction de donnée se fait **une fois**, dans `src/data/`. Les tables Supabase `racquets` / `strings` sont orphelines : leur sort (miroir, archivage, suppression) relève de `deploy-captain` + GO de Pierre. |
| 7 | **0 fichier de test** dans le dépôt (`vitest` et `playwright` installés, aucune spec). Ni husky actif, ni CI, ni suivi d'erreurs en production. Les garde-fous réels sont les scripts `qa-*` — `audit:all` a été recâblé le 13/08 (4 maillons pointaient vers des fichiers inexistants et la chaîne mourait avant les scripts fonctionnels). | La garantie repose sur l'exécution manuelle de `audit:all` avant PR. |
> ⚠️ **RUPTURE DE SÉRIE — 14/08/2026.** `configurator_complete` était émis à
> chaque recalcul, sa signature de déduplication incluant les tensions : cinq
> essais de tension sur une même raquette comptaient pour cinq « complétions ».
> Il est désormais scindé en `configurator_result_view` (l'exploration) et
> `configurator_complete` (l'aboutissement, signature sans les tensions).
> **Le compteur va baisser par construction — ce n'est pas une régression.**
> Toute comparaison avec les chiffres antérieurs au 14/08 est invalide, y
> compris ceux de la ligne « La mesure » ci-dessous. Deux événements ajoutés
> au passage : `configurator_step` côté FR (il n'existait que côté EN, donc le
> taux de complétion rapportait deux univers à un seul) et `arm_warning_shown`,
> sans lequel le respect de la règle 2 n'est vérifiable que par lecture du code.

> ⚠️ **RUPTURE DE SÉRIE — mise en ligne de l'indice unique des hybrides (PR du
> 22/10/2026).** Pour un montage hybride, l'alerte lit désormais le plus haut du
> 60/40 et du 50/50 corrigé : `arm_warning_shown` (profil standard) **monte
> mécaniquement**, de 0,22 à 0,41 % des montages hybrides de la grille de mesure
> selon l'écart de tension (+47 947 à +91 327 montages pondérés sur 22,2 millions
> par écart), sans aucun changement de comportement des visiteurs. Le `rcs_score`
> de `configurator_result_view` et `configurator_complete` devient l'indice du
> moteur au lieu de l'arrondi du « RCS Moyen » : il change pour 28 à 40 % des
> montages hybrides. Les montages sans travers ne bougent pas. Aucune comparaison
> de ces trois événements entre avant et après la mise en ligne.

| 8 | **Un seul événement clé dans GA4 — `purchase` — et rien ne l'émettait.** Corrigé le 13/09/2026 : l'admin affichait « Aucune donnée de flux détectée » depuis toujours, d'où les colonnes « Événements clés » et « Revenu total » à zéro sur les 159 lignes des exports, alors que la collecte fonctionne (onze événements actifs sur 28 jours). `purchase` est maintenant envoyé par le webhook via le Measurement Protocol (`src/lib/ga4.ts`), avec l'identifiant de session Stripe en `transaction_id`. ⚠️ Restent **six fonctions de tracking déclarées et jamais appelées** dans `public/js/analytics.js` — `trackBlogView`, `trackProductView`, `trackSignupStart`, `trackRCSCalculation`, `trackCatalogFilter`, `trackConfiguratorSelection` — confirmées mortes par leur absence des événements reçus par GA4. `blog_view` manque alors que le blog est le seul canal qui fonctionne. ⚠️ Ni `configurator_complete` ni `affiliate_click` ne sont marqués comme clés : aucun taux de conversion n'est donc lisible dans l'interface. ⚠️ Préalable découvert le 13/08 : deux implémentations analytics (React vs `public/js/analytics.js`) émettent les mêmes noms d'événements avec des paramètres incompatibles, et `configurator_complete` se répète à chaque changement de tension (compte les essais, pas les complétions). Unifier le schéma avant de marquer. | Aucune conversion mesurable ; les taux du §2 (53 %) et l'objectif §8 ne sont pas interprétables en l'état. |

### Utilisabilité mobile et clavier — corrigé le 13 septembre 2026

Quatre défauts d'accès, absents des points 1 à 8 ci-dessus, relevés par l'audit
UX/UI du 13/09 puis reproduits en mesure Playwright avant correction :

- **Catalogues à 390 px** : filtres ouverts par défaut, aside `w-72` juxtaposé
  à la grille dans un `flex` sans wrap ; la carte produit tombait à 99 px.
  Corrigé : repliés par défaut sous `lg`, et pleine largeur au-dessus des
  résultats une fois ouverts. Carte 288 à 398 px selon la largeur, débordement
  75/35/5 px → 0.
- **Configurateur sous 532 px** : `minmax(500px, 1fr)` forçait le document à
  516 px. Corrigé par `minmax(min(500px, 100%), 1fr)` ; deux colonnes de 672 px
  conservées à 1440 px. Débordement 196/156/126/86 px → 0.
- **Configurateur au clavier** : les six en-têtes de section étaient des `div`
  ; aucune étape n'était atteignable au Tab. Corrigés en `button` avec
  `aria-expanded`/`aria-controls`, options de liste en `button[data-option]`,
  ArrowDown/ArrowUp et Échap, `htmlFor` sur les quatre champs jauge/tension,
  étoiles nommées, annonce `aria-live` du RCS. Tab atteint 6/6 en-têtes (0/6
  avant) ; parcours complet sans souris jusqu'à RCS 32,0 — la valeur relevée à
  la souris par l'audit.
- **CTA Premium FR** : menait à un Payment Link mort (voir point 1).

- **Toutes les pages entre 1024 et 1120 px** : la barre de navigation
  demandait 1061 px pour 960 px de rangée utile — la nav complète s'affiche dès
  `lg` sans jamais se compresser, au moment même où le bouton de menu mobile
  disparaît. Corrigé en resserrant la nav entre `lg` et `xl` ; espacements
  pleins retrouvés dès `xl`, aucun lien masqué. Débordement 69/36 px → 0.
  Défaut absent de l'audit, qui ne teste que 390 et 1440 px.
- **`/racquets` dès `lg` (corrigé le 10/10/2026)** : colonne de filtres collante
  non bornée, « Caractéristiques » hors écran et non cliquable à 1280 × 800 et
  1024 × 700 jusqu'au bout de la liste. Bornée comme `/tennis-strings` ;
  `npm run audit:sticky` échoue sur toute classe `sticky` sans `max-h-` ni
  `overflow-y-auto` (hors barres `top-0`).

### La mesure (1er janv. → 9 août 2026, 221 jours)

```
227 utilisateurs actifs          0 événement clé          0 € de revenu
first_visit          207
configurator_step     68   (33 % des nouveaux)
configurator_complete 36   (53 % de complétion une fois démarré)
premium_cta_click     11   (31 % des configs terminées)
affiliate_click        4   (11 % des configs terminées)
achat                  0
form_start → submit  39 → 1   (2,6 %)
```

Après retrait du trafic datacenter (CN 25 à 3,8 % d'engagement ; US concentré
sur Ashburn/Boydton/Council Bluffs) et du trafic interne (Monaco 18),
**l'audience humaine externe est d'environ 20 personnes par mois.**

**Lecture** : le produit convertit très bien — il n'a personne à convertir.
Le goulot est la distribution, pas la mécanique de monétisation.

### Actualisation vérifiée au 31 août 2026

Constats lus dans le code et exécutés en commande le 31/08 (sorties collées
dans la PR `agent/tsa-measure/a3-blog-vers-configurateur`) :

- **Blog** : `public/blog/` contient **14 articles + un index** (15 fichiers
  `.html`) ; `public/en/blog/` existe depuis le 14/08 et contient
  **8 articles + un index** (9 fichiers). Deux articles publiés les 27-28/08
  en FR et EN (« raquette : point fort ou point faible », « cordage &
  chaleur »). Toute mention antérieure de « 12 articles FR / 2 articles EN »
  est périmée (le prompt de `tsa-acquisition`, réécrit le 10/10/2026, n'en
  porte plus ; au 10/10, le blog compte 19 articles FR et 14 EN).
- **Toujours cassé, revérifié le 31/08** : `src/app/api/stripe/` absent
  (aucun webhook — point 1 inchangé) ; `NEXT_PUBLIC_AWIN_ID` et
  `NEXT_PUBLIC_AWIN_TENNISPOINT_MID` vides (point 2 inchangé).
- **Indexation** : le diagnostic implicite « site invisible en recherche » est
  contredit par un **indice daté** — le 31/08, la requête Google
  « configurateur cordage tennis tension raquette calculateur » fait
  ressortir `/blog/guide-tension-cordage-tennis.html` en page 1, aux côtés de
  Décathlon, Mouratoglou et Extreme Tennis. Niveau de preuve : une requête
  unique, personnalisable et non reproductible — un indice, **pas une mesure
  d'indexation**. L'établir proprement exige Search Console (couverture
  d'index + rapport Requêtes). La ligne « Articles indexés ~0 » du §8 est
  donc probablement pessimiste, sans qu'on sache de combien.
- **Entonnoir blog → configurateur (A3)** : l'indicateur est défini et outillé
  — définition, procédure GA4 et relevé hebdomadaire dans
  `reports/a3-blog-vers-configurateur.md`, instrument gardé par
  `npm run audit:blog-funnel` (intégré à `audit:all`). La mesure s'appuie sur
  le `page_referrer` GA4 natif : zéro code dans les périmètres d'autrui.
  Lacune détectée au passage : l'article EN
  `next-gen-tennis-racquets-fonseca-mensik-cobolli-jodar.html` n'a **aucun**
  lien vers le configurateur (à traiter par `tsa-acquisition`).

---

## 3. Ordre de priorité (arbitré, 90 jours)

1. **Affiliation dans le configurateur** — monétiser les 53 % qui terminent.
2. **SEO / contenu** — le blog est le seul canal qui apporte du trafic.
3. **Distribution externe** — forums, clubs et cordeurs. (TennisMatchFinder
   retiré de cette liste le 31/08/2026 : il n'a pas d'audience, cf. §1. Le
   seul lien croisé existant va d'ailleurs dans le mauvais sens — TSA envoie
   ses visiteurs vers TMF depuis son footer, et ne reçoit rien en retour.)
4. **Webhook Stripe** — débloquer le paiement (ou le retirer proprement).

Un agent ne remonte pas la file d'attente de son propre chef. S'il pense que
l'ordre est faux, il le dit dans son rapport et attend l'arbitrage.

---

## 4. Les neuf règles non négociables

Elles s'appliquent à tous les agents, sans exception, y compris quand elles
coûtent un indicateur.

1. **Le RCS n'est jamais influencé par une commission.** Les liens partenaires
   apparaissent *après* la recommandation. Ils n'entrent ni dans le calcul, ni
   dans l'ordre de tri, ni dans la sélection des cordages proposés.
2. **La santé prime sur la conversion.** Une alerte bras ne se supprime, ne se
   masque et ne s'adoucit jamais pour améliorer un taux.
3. **Jamais une valeur comblée présentée comme une donnée constructeur.** Un
   champ absent reste `null`. Une valeur dérivée est étiquetée comme dérivée.
4. **Jamais deviner une URL** pour obtenir une « source ».
5. **Mesurer l'indicateur qui compte**, pas un indicateur voisin plus commode.
6. **Un succès non reproductible n'est pas un succès.** Le dire coûte moins cher
   que de le laisser croire.
7. **Suspecter l'instrument avant les données** quand un résultat est absurde.
8. **Aucune affirmation « c'est corrigé » sans commande exécutée et sortie
   collée** dans le rapport. Pas de sortie, pas de correction.
9. **Ne pas optimiser un taux avant d'avoir du volume.** À 20 visiteurs par
   mois, un A/B test n'a aucune puissance statistique. Tout chantier
   d'optimisation fine attend 200 utilisateurs mensuels.

---

## 5. L'équipe et la carte de propriété des fichiers

Six agents, périmètres **disjoints**. Deux agents ne modifient jamais le même
fichier dans la même semaine — **sauf** dans la chaîne éditoriale (§5 ter), où
pigiste, rédacteur et acquisition se relaient sur la même branche, chacun dans
sa partie du fichier.

| Agent | Mission | Priorités couvertes |
|---|---|---|
| `tsa-revenue` | Monétisation et parcours de conversion | 1 et 4 |
| `tsa-acquisition` | Spécialiste SEO et acquisition : brief et passe on-page des articles, SEO technique, version anglaise, distribution externe | 2 et 3 |
| `tsa-pigiste` | L'information brute, vérifiée : dossier de faits, iconographie, fact-check, veille | 2 (transverse au contenu) |
| `tsa-redacteur` | Les articles FR et EN et leurs images | 2 |
| `tsa-core` | Algorithme RCS et intégrité des données | transverse |
| `tsa-measure` | Mesure, instrumentation, contrôle des affirmations | transverse, bloquant |

### Propriété

| Chemin | Propriétaire |
|---|---|
| `src/lib/affiliate.ts`, `src/lib/premium.ts` | `tsa-revenue` |
| `src/components/product/buy-button.tsx` | `tsa-revenue` |
| `src/app/pricing/`, `src/app/payment-*/`, `src/app/api/checkout*`, `src/app/api/stripe/` | `tsa-revenue` |
| `src/app/auth/`, `src/app/api/auth/`, `src/lib/auth*` | `tsa-revenue` |
| Articles `public/blog/*.html`, `public/en/blog/*.html` : **corps** (texte, tableaux, figures, liens, date visible, `dateModified` quand un chiffre change) | `tsa-redacteur` |
| Articles : **`<head>`** (title, meta, canonical, hreflang, og, JSON-LD) ; index `public/blog/index.html` et `public/en/blog/index.html` | `tsa-acquisition` |
| `public/blog/images/` (dont `CREDITS.md`), `public/blog/blog-figures.css`, `scripts/blog-covers/` | `tsa-redacteur` |
| `public/en/` hors blog (dont `public/en/racquets/` et `public/en/strings/`, générés, non versionnés), `scripts/en-products/` | `tsa-acquisition` |
| `docs/redaction/` : dossiers partagés, chaque section à son agent (§5 ter) ; `CHARTE.md`, `README.md`, `_modele.md` modifiés par PR validée par Pierre | chaîne éditoriale |
| `scripts/redaction/` (vérificateur des valeurs citées) | `tsa-pigiste` |
| `src/app/sitemap.ts`, `src/app/robots.ts`, `public/robots.txt` | `tsa-acquisition` |
| blocs `export const metadata` et JSON-LD dans les `page.tsx` | `tsa-acquisition` |
| `src/data/`, `src/lib/advanced-rcs.ts`, `src/lib/racquet-scoring.ts` | `tsa-core` |
| `src/lib/product-images.ts`, `src/components/product/product-image.tsx`, `public/images/products/` | `tsa-core` |
| `scripts/scraper/`, `scripts/qa-ratings.mts` | `tsa-core` |
| `scripts/catalog/` (générateur), `public/js/catalog.js` (chargeur EN), `public/data/catalog.json` (généré, non versionné) | `tsa-core` |
| `src/components/analytics/`, `public/js/analytics.js` (désigné le 21/11/2026) | `tsa-measure` |
| `scripts/qa-*` (hors `qa-ratings`), `reports/` | `tsa-measure` |

### Fichiers partagés (verrou explicite)

`src/app/configurator/page.tsx`, `src/app/layout.tsx`,
`src/components/layout/header.tsx`, `src/app/page.tsx`.

Un seul agent à la fois. L'agent qui prend le verrou l'annonce dans le titre de
sa PR : `[verrou: configurator/page.tsx]`. Il le rend en fermant la PR.

---

## 5 bis. Articulation avec les agents globaux

Le compte utilisateur héberge des agents transverses (`~/.claude/agents/`)
antérieurs à cette équipe et qui mentionnent TSA. **Dans ce dépôt, l'équipe
`tsa-*` fait foi** — les connaissances TSA des agents globaux datent d'un état
antérieur du code (ils citent 104 raquettes / 165 cordages ; le réel vérifié
est 129 / 180 (190 avant le nettoyage du 28/09/2026, 181 avant la fusion du 10/10/2026, 179 avant le Toroline A5 du 26/11/2026), formule TypeScript dans `advanced-rcs.ts` et
`strings-database.ts`). Correction 13/08 : les pondérations RCS
W_RA=0.28 / W_Cordage=0.42 / W_Tension=0.22 / W_Interaction=0.08 citées par
`algorithm-validator` ne sont PAS introuvables — elles vivent dans
`public/js/rcs-calculator*.js:10`, le moteur statique qui sert les 3 pages EN
(`setups.html`, `rcs-calculator.html` ; `configurator.html` retiré le 20/11/2026). C'est une des 4
implémentations RCS du dépôt (cf. §2 point 5). Répartition :

| Agent global | Statut sur TSA |
|---|---|
| `catalog-curator`, `algorithm-validator` | **Ne plus invoquer sur TSA.** Mandat absorbé par `tsa-core` ; leurs règles de fond (source URL vérifiable, champ sans source = `null`, jamais de coefficient inventé) sont reprises aux règles 3 et 4 du §4. |
| `feature-builder` | **Ne plus invoquer sur TSA.** Reste l'agent de TennisMatchFinder. Sur TSA, chaque chantier a son propriétaire au §5. |
| `seo-content-strategist` | **Ne plus invoquer sur TSA** (10/10/2026). Mandat absorbé par la chaîne éditoriale (§5 ter) : brief SEO et clusters par `tsa-acquisition`, faits par `tsa-pigiste`, rédaction par `tsa-redacteur`. |
| `db-guardian` | **Gate conservé.** Toute modification de schéma (Prisma/Supabase) ou de policy RLS passe par lui — concerne le chantier C3 de `tsa-core` (source de vérité TS vs Supabase) et l'option B du chantier R5 de `tsa-revenue` (webhook Stripe écrivant `isPremium`). |
| `deploy-captain` | **Gate conservé.** Toute action irréversible ou de production — variables d'environnement Netlify (chantier R2, étape 4), migration prod, rollback — exige son passage et un « GO » explicite de Pierre. |
| `security-auditor` | **Gate conservé.** Review obligatoire avant merge pour : webhook Stripe (vérification de signature), tout changement d'auth (chantier R4), toute route API nouvelle. Findings sourcés (CWE/OWASP), veto possible. |
| `qa-sentinel` | **En sommeil sur TSA.** Son gate suppose une suite de tests ; ce dépôt n'en a pas (§2, point 7). Le mécanisme de garantie en vigueur ici est les scripts `npm run audit:*` plus le rôle bloquant de `tsa-measure` (§7). Si une suite vitest/playwright est introduite un jour, `qa-sentinel` reprend son rôle de gate. |

🔴 **Constat du 13/09/2026 : aucun de ces agents globaux n'est exécutable.** Les
huit fichiers de `~/.claude/agents/` déclarent des outils qui n'existent pas dans
Claude Code — `view`, `bash_tool`, `str_replace`, `create_file`,
`project_knowledge_search`, `web_fetch` : ce sont les noms de la plateforme
claude.ai. Invoquer `security-auditor` échoue sur « would be spawned with zero
tools ». **Les quatre gates de contrôle ci-dessus ne se déclenchent donc jamais**,
et le tableau décrit une gouvernance qui n'a pas cours. Correction : renommer les
outils (`Read`, `Bash`, `Edit`, `Write`, `Grep`, `WebFetch`, `WebSearch`) dans les
frontmatters. En attendant, une review de sécurité se commande à un agent
générique avec le brief du rôle — c'est ce qui a été fait pour le webhook Stripe.

Deux principes en résument l'esprit : les agents globaux **métier** sont
remplacés par l'équipe projet ; les agents globaux **de contrôle** (schéma,
prod, sécurité) gardent leur monopole. En cas de conflit entre ce fichier et la
description d'un agent global au sujet de TSA, ce fichier gagne.

---

## 5 ter. La chaîne éditoriale

Demande de Pierre du 10/10/2026 : un pigiste, un rédacteur et un spécialiste du
SEO qui ont « le réflexe de travailler ensemble », et des articles
« systématiquement assortis d'images quitte à les générer ». Le détail vit dans
`docs/redaction/` :

- `CHARTE.md` : les règles communes, écrites une seule fois ;
- `README.md` : le déroulé ;
- `_modele.md` : le dossier type.

**En une ligne par étape** :

| Étape | Qui | Ce qu'il fait |
|---|---|---|
| 0 | orchestrateur | ouvre le dossier `docs/redaction/<slug-fr>.md` et la branche `agent/redaction/<slug-fr>` |
| 1 | `tsa-acquisition` | brief SEO |
| 2 | `tsa-pigiste` | dossier de faits et iconographie |
| 3 | `tsa-redacteur` | article FR, adaptation EN, visuels |
| 4 | `tsa-pigiste` et `tsa-acquisition`, en parallèle | fact-check et test de glissance ; passe on-page |
| 5 | `tsa-redacteur` | passe finale |
| 6 | `tsa-redacteur` | contrôles |
| 7 | `tsa-redacteur` | PR, puis GO de Pierre |
| 8 | `tsa-acquisition` | vérification en production, relevé S+4 avec `tsa-measure` |

**Circuits.** Complet pour un nouvel article ; court (rédacteur et fact-check
ciblé) pour une correction ; veille (pigiste seul) sur demande.

**Relais.** Chaque rapport finit par `RELAIS → <agent>` et
`QUESTIONS À <agent>`. Les agents ne s'appellent pas entre eux : l'orchestrateur
relance le destinataire. Un désaccord remonte à Pierre, il ne se tranche pas en
silence. Faits : pigiste (et `tsa-core` pour la base). Mots : rédacteur.
Découvrabilité : acquisition. Publication : Pierre.

**Rythme.** Un article par semaine, **evergreen d'abord** (décision de Pierre du
10/10/2026, charte §1) : l'actualité reste l'exception, et chaque brief justifie
la durée de vie de son sujet.

**Consentement.** Rien ne se publie sans le consentement explicite de Pierre :
fusion sur `main`, forum, réseau social, newsletter, soumission externe
(charte §6). Son GO sur une PR vaut pour la mise en ligne de cette PR sur le
site, et pour rien d'autre.

**Contrôles propres à la chaîne** :

- `npm run audit:blog-images` vérifie la règle images. Il est bloquant et fait
  partie de `audit:all`. Le script est à `tsa-measure`. Les lignes de
  `scripts/qa-blog-images.exceptions.json` sont tenues par le rédacteur : retrait
  quand un visuel est ajouté, renouvellement daté et motivé en cas d'urgence.
- `npm run redaction:valeurs -- <dossier>` confronte chaque valeur produit
  citée à la base et refuse les profils de natures mélangées.

**Dérogation.** Un nouvel article FR et EN, avec son dossier et ses images, est
une unité indivisible : la limite de 400 lignes par PR (§6) ne s'y applique
pas. Les modifications d'articles existants y restent soumises.

---

## 6. Conventions de travail

- **Branche** : `agent/<nom-agent>/<slug-chantier>`, partant de `main`
  (chaîne éditoriale : `agent/redaction/<slug-fr>`, une branche partagée par
  sujet, §5 ter).
- **PR** : toujours **vers `main`**. Décision de Pierre du 29/09/2026 : plus
  aucun passage par `genspark_ai_developer`, qui n'est plus une branche de
  travail. Un merge dans `main` met en ligne en ~2 min 30 (Netlify).
- **Commits** : conventional commits en français —
  `fix(affiliate): ajouter le lien d'achat au résultat du configurateur`.
- **PR** : une par chantier, diff ≤ 400 lignes. Au-delà, découper.
- **Avant toute PR**, exécuter et coller la sortie :
  ```bash
  npm run type-check          # doit sortir en 0
  npm run build               # doit compiler toutes les pages
  npm run audit:ratings       # si src/data ou une formule est touchée
  npm run audit:rls           # si Supabase ou une route API est touchée
  npm run audit:contrast      # si un composant visuel est touché
  npm run audit:blog-funnel   # si public/blog ou public/en/blog est touché
  npm run audit:configurator-en # si advanced-rcs.ts, getStringRecommendation, src/lib/i18n/configurator.ts ou configurator/page.tsx est touché
  npm run audit:blog-images   # idem (règle images, §5 ter)
  npm run audit:comptages     # si une page publique, un bloc metadata ou src/data change
  npm run audit:analytics-url # si src/components/analytics/, public/js/analytics.js ou un appel gtag est touché
  ```
- **Pas de suite de tests dans le dépôt.** Tout agent qui modifie une fonction de
  calcul ou une règle métier **ajoute un contrôle** dans le script `qa-*`
  correspondant. C'est le mécanisme de garantie existant : on ne l'enjambe pas.
- **Scrapers** : ils n'écrivent que dans `scripts/scraper/out/` (non versionné).
  Aucune valeur n'entre dans `src/data/` sans revue explicite.
- **Ce fichier fait foi.** Un agent qui découvre que le §2 est faux corrige le §2
  dans sa PR et incrémente la version de `CLAUDE.md` (PATCH).

---

## 7. Definition of Done universelle

Un chantier n'est terminé que si les cinq points sont vrais :

1. Le code compile et `type-check` sort en 0, sorties collées.
2. Le comportement est vérifié **en exécution**, pas par lecture du code.
3. L'indicateur de succès du chantier est **mesurable** et son point de départ
   est enregistré (sinon `tsa-measure` bloque).
4. Ce qui n'a pas pu être vérifié est écrit noir sur blanc dans le rapport.
5. `CLAUDE.md` est à jour si l'état du §2 a changé.

---

## 8. Objectifs chiffrés recalibrés

Les cibles de la v1.0 (5 000 visiteurs/mois à M+3, MRR 500 €) supposaient un
trafic 150 fois supérieur au réel. Elles sont remplacées par des seuils
atteignables en 30 et 90 jours.

| Indicateur | Réel (moy. mensuelle) | M+1 | M+3 |
|---|---|---|---|
| Utilisateurs humains externes / mois | ~20 | 60 | 200 |
| `configurator_complete` / mois | ~5 | 25 | 80 |
| `affiliate_click` / `configurator_complete` | 11 % | 35 % | 45 % |
| Événements clés marqués dans GA4 | 0 | 3 | 3 |
| Trafic interne et bots filtrés | non | oui | oui |
| Articles indexés et visibles en recherche | ~0 | 8 | 20 |
| Première commission d'affiliation encaissée | non | — | oui (jalon binaire) |

Le premier euro d'affiliation est un **jalon binaire**, pas un montant : à
~9 % de commission sur un panier cordage d'environ 25 €, la question n'est pas
combien mais si la chaîne complète fonctionne bout en bout.

### Critères d'arrêt (à M+3)

Si **simultanément** : `affiliate_click / configurator_complete` < 20 %, **et**
zéro vente affiliée, **et** trafic organique < 100 utilisateurs/mois —
alors l'hypothèse « outil grand public monétisé par affiliation » est invalidée.
Bascule vers le segment B2B cordeurs, ou arrêt. Décision de Pierre, pas d'un
agent.

---

## 9. Mode d'emploi

```bash
# Depuis la racine du dépôt
mkdir -p .claude/agents
mv CLAUDE.md .                       # socle commun, chargé automatiquement
mv tsa-*.md .claude/agents/          # les 6 définitions d'agents
```

Redémarrer la session Claude Code pour que le dossier `.claude/agents/` soit
détecté (le surveillant de fichiers ne couvre que les dossiers existant au
démarrage).

Invocation explicite : *« Utilise l'agent tsa-revenue pour ajouter le lien
d'achat au résultat du configurateur. »*

Chaque agent hérite de ce fichier mais **pas** de la conversation principale :
tout ce dont il a besoin (chemins, messages d'erreur, décisions déjà prises)
doit figurer dans la consigne qu'on lui passe.

Le champ `model` de chaque agent est réglé sur `inherit`. Pour épingler un
modèle par agent, éditer la frontmatter du fichier concerné.

---

*CLAUDE.md v2.3.46 — Tennis String Advisor — « Mesurer avant d'affirmer. »*
