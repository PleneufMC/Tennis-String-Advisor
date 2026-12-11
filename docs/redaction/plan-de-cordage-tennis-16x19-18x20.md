# Plan de cordage 16×19 ou 18×20 : ce que la densité change vraiment, à cadre comparable (mise à jour FR + EN)

| Champ | Valeur |
|---|---|
| Slug FR / EN | `plan-de-cordage-tennis` / `tennis-string-pattern` (mise à jour, slugs inchangés) |
| Circuit | complet, proportionné (ligne du comité : « court ») : l'ajout porte des faits nouveaux (comparaison chiffrée à cadre comparable), d'où brief, dossier de faits et fact-check ; profondeur d'une mise à jour, pas d'une refonte |
| Branche | `agent/redaction/plan-de-cordage-tennis-16x19-18x20`, partie de `main` @ `5a4f4d1` |
| Ouvert le | 2026-12-11, par l'orchestrateur (passage planifié `TSA_Idees_Bihebdo`) |
| Demande d'origine | Ligne `2026-W47-3` (score 2,75) de « TSA · Idées d'articles ». Consigne permanente de Pierre, 03/12/2026 : « deux fois par semaine à heure fixe tu dois la consulter et traiter les sujets qui ne le sont pas sur le site » ; pour le premier sujet, le même jour : « traite le sujet le plus pertinent de la liste en utilisant les éléments qui te sont proposés ». |
| Statut | PR ouverte le 2026-12-11, en attente du GO de Pierre |
| Mise à jour planifiée | sans objet (aucune année dans le titre ni le slug) ; à confirmer par `tsa-acquisition` |

### Note de l'orchestrateur (cadrage)

- **Pourquoi cette ligne** (passage du 11/12/2026, export identique à celui du 08/12) : `W49-1` (3,95) reste bloquée, la PR #186 (ouverte le 04/12 à 09:24 UTC, en attente du GO de Pierre, moins de 7 jours) modifiant déjà `guide-tension-cordage-tennis` FR et EN ; `W46-3` : PR #194 ouverte le 08/12 ; `W48-2`/`W47-2` : PR #186 ; `W49-2`, `W49-3` : couvertes par le guide du matériel (#182) ; `W46-1`, `W45-2`, `W47-1`, `W48-1` : traitées (`combien-de-temps-dure-un-cordage` §5-6, guide des tensions). `W47-3` est la seule ligne libre.
- **Ce qui manque à l'article en ligne** (`dateModified` 2026-10-22, ~1 060 mots) : le §3 « Ce que la densité change vraiment » est un tableau qualitatif (+/–) sans aucune source ; aucune comparaison chiffrée 16×19 contre 18×20 **à cadre comparable** (ex. Wilson Blade 98 v10 16×19 et 18×20, Pro 98 v10 16×19 et 18×20, fiches de la base avec RA et mesures TWU L1 du swingweight) ; le §5 dit déjà que le plan n'entre pas dans l'indice RCS. C'est le cœur de la mise à jour.
- **Recouvrement avec la PR #191** (ouverte le 05/12) : elle ne change dans `public/en/blog/tennis-string-pattern.html` que les liens `/en/configurator.html` → `/en/configurator`. Le rédacteur applique la même substitution dans la version EN, à l'identique, pour que les deux PR fusionnent dans n'importe quel ordre. Les PR #186 et #194 modifient `public/blog/index.html` / `public/en/blog/index.html` : n'y toucher que si nécessaire, et le dire.
- **Ne pas recopier** `jauge-cordage-tennis` (plan + jauge), `guide-materiel-tennis`, `guide-tension-cordage-tennis` : y renvoyer.
- **Base** : 180 cordages, 162 raquettes. Toute fiche à créer ou corriger relève de `tsa-core`, pas de cette PR : la signaler au §2 « Divergences ».

### Ligne du comité, recopiée : `2026-W47-3` (score 2,75, rang 3, semaine 2026-W47, proposée le 2026-11-22 18:49, type « Mise à jour d'un article existant », circuit « court »)

- **Titre de travail** : Plan de cordage 16×19 ou 18×20 : ce que la densité change vraiment, à cadre comparable
- **Question** : Entre un plan 16×19 et un plan 18×20, lequel choisir, et que change la densité sur l'effet, le contrôle, la durabilité et la fermeté ressentie ?
- **Pourquoi** : Un seul signal de forum, sur la Head Reflex MLT 1,30. Les SERP FR et EN montrent pourtant une demande nette pour la comparaison 16×19 contre 18×20 (questions associées, recherches « 16x19 ou 18x20 », fils Reddit). plan-de-cordage-tennis couvre déjà le spectre du 16×15 au 18×20, la densité et les plans des pros : un nouvel article ferait doublon. On le complète donc par une réponse directe 16×19 contre 18×20. Audience Search Console et GA4 : NON DOCUMENTÉ.
- **Signaux** (signaux, pas des sources) :
  - • Quel plan de cordage (19/21 ou 20/19) choisir pour un cordage multifilament Head Reflex MLT 1,30 ? — https://forums.tennis-classim.net/profile/25091-lauprince/content/page/21/?type=forums_topic_post (classim-google)
  - Google : Quelle est la différence entre un plan de cordage 16x19 et 18x20 ? ; Quel cordage pour faire plus de puissance ? ; Quel est le prix d'une pose de cordage ? ; Do most pros use 16x19 or 18x20? ; Should I get a 16x19 or 18x20? ; Which pros use 18x20?
- **Avis du comité** (tels qu'exportés) : Acquisition 2/5, risque 4/5 — Requête : « plan de cordage 16x19 18x20 ». Mise à jour de plan-de-cordage-tennis (EN : tennis-string-pattern) : ajouter une réponse chiffrée 16x19 vs 18x20 sur l'indice RCS et le cas du multifilament (19/21 vs 20/19).
Pigiste 4/5, risque 2/5 — 1) Que change la densité du plan (16×19 vs 18×20) sur fermeté et durabilité, d'après BASE ou TWU L1 ? 2) Quels plans sont déclarés par le constructeur (L0) pour les modèles cités ? 3) Comment adapter le plan à un multifilament fin sans sor…
Contradicteur 2/5, risque 3/5 — La notation « 19/21 ou 20/19 » désigne-t-elle des tensions montants/travers ou des plans ? Demander clarification avant tout conseil sur le Head Reflex MLT 1,30. Pour comparer 16×19 et 18×20, considérer aussi tamis et espacement ; ne pas a…
- **Garde-fous** : Le sens de « 19/21 ou 20/19 » est NON DOCUMENTÉ : il peut s'agir de tensions montants/travers et non de plans, donc aucun conseil sur la Reflex sans clarification. L'indice RCS de la Reflex est NON DOCUMENTÉ et les médianes 25 « standard » et 31 « ferme » ne lui sont pas transférables. Pour comparer, isoler l'effet du plan en tenant compte du tamis et de l'espacement, avec des données de même nature. Aucun effet sur la santé : le confort passe par l'indice de fermeté et son palier, et une douleur persistante renvoie vers un professionnel de santé. Plans des pros : deux sources indépendantes, réserve sur les pro stock. Pas de « meilleur » sans classement du site. Forums : signal seulement.
- **Questions pour le pigiste** :
  - • D'après BASE ou TWU (L1), quel écart de fermeté et de durabilité entre 16×19 et 18×20, à cadre, tamis et tension identiques ?
  - • Quels plans les fiches constructeur (L0) déclarent-elles pour les cadres comparés (ex. Blade 16×19 et 18×20), avec tamis et espacement ?
  - • Le configurateur permet-il de chiffrer l'indice RCS d'un même cadre en 16×19 puis en 18×20, et avec quels paliers ?
  - • Dans la question de forum, « 19/21 » et « 20/19 » désignent-ils des tensions montants/travers en kg ou des plans ? Il faut une source vérifiable.
  - • Quelles données publiées documentent un multifilament fin de 1,30 mm sur un plan dense, sans extrapoler la médiane du multifilament ?
- **Durée de vie** : Longue : les plans 16×19 et 18×20 sont des standards stables et la question revient chaque saison. Il faudra revoir le complément si les fiches constructeur ou les plans des pros cités changent.
- **Slugs proposés** : `plan-de-cordage-tennis` / `tennis-string-pattern`
- **Drapeaux** : paires_a_mettre_a_jour:compare-two-string-setups-same-tension,tennis-strings-for-clay-courts ; search_console_ko:Client authentication failed (e.g., unknown client, no client authentication included, or unsupported authentication method). ; ga4_ko:Client authentication failed (e.g., unknown client, no client authentication included, or unsupported authentication method). ; ecartes:c3 (veto acquis…

---

## 1. Brief SEO — `tsa-acquisition`

### Requête et intention

- Requête principale FR : **« plan de cordage 16x19 ou 18x20 »** (variantes : « 16x19 ou 18x20 », « 16x19 vs 18x20 », « différence plan de cordage 16x19 et 18x20 »).
- Requête principale EN : **« 16x19 vs 18x20 »** (variantes : « 16x19 or 18x20 string pattern », « should I get a 16x19 or 18x20 », « do most pros use 16x19 or 18x20 », « which pros use 18x20 »).
- Requêtes secondaires : « plan de cordage ouvert ou fermé », « plan de cordage raquette tennis » (recherche associée Bing), « 16x19 vs 18x20 spin », « 18x20 durability ».
- Intention : le lecteur hésite entre les deux versions d'un même cadre (cas typique : Blade 98, Pure Strike 98, CX 200) et veut savoir ce qui change vraiment, chiffres à l'appui, avant d'acheter ou de recorder.

### Durée de vie (evergreen d'abord, charte §1)

- Durée de vie attendue : des années.
- Pourquoi : 16×19 et 18×20 sont des standards stables ; la question revient à chaque achat. Seuls les exemples chiffrés (générations de cadres) vieillissent : ils sont datés dans le texte (F11) et se relisent à la sortie d'une nouvelle génération des cadres cités.
- Année dans le titre ou le slug : **non**. **Mise à jour planifiée : sans objet** (confirmé).

### SERP observée

Un relevé est un indice (personnalisation, localisation), pas une mesure.

| Moteur | Date | Rang | Résultat | Ce qu'il couvre | Ce qu'il rate |
|---|---|---|---|---|---|
| Bing (fr-FR), « plan de cordage 16x19 ou 18x20 » | 2026-12-11 | 1 | extreme-tennis.fr, « Quelle différence entre un plan de cordage 16x19 et 18x20 » | puissance, effet, contrôle | aucun chiffre, aucun cadre comparé |
| Bing | 2026-12-11 | 2 | pickblitz.eu, « Plan de cordage ouvert vs fermé (16x19 vs 18x20) » | même grille qualitative | idem ; marchand |
| Bing | 2026-12-11 | 3 | team-tennis.fr, « Le plan de cordage d'une raquette » | définition, choix | pas de comparaison à cadre égal |
| Bing | 2026-12-11 | 4 | matchpointpost.com/fr, « Modèle de cordage 16 × 19 contre 18 × 20 » | annonce une comparaison | traduction automatique, extrait hors sujet (guitare) |
| Bing | 2026-12-11 | 5 | protennis.fr, « Plan de cordage raquette de tennis » | 16x19 « polyvalent » | conseils par public, non sourcés |
| Bing | 2026-12-11 | — | — | TSA absent des 5 premiers ; recherches associées : « plan de cordage raquette tennis », « … pdf » | — |
| Bing (en-US), « 16x19 vs 18x20 » | 2026-12-11 | — | « There are no results » (relevé automatisé, probablement un artefact de la requête : non interprétable) | — | à relever à la main par Pierre s'il le souhaite |
| Moteur de l'outil de recherche (non Google, non identifié), « 16x19 vs 18x20 string pattern » | 2026-12-11 | 1-5 | tennis.com (Gear Q&A « Pattern recognition »), Tennis Warehouse Learning Center (« String patterns explained ») et vidéo TW, usta.com, tennisexpress.com | trajectoire, effet, contrôle, 16x20 intermédiaire | aucun ne compare deux versions d'un même cadre chiffres à l'appui ; plusieurs pages de spam générées dans la liste |
| Google | — | — | non relevé : accès automatisé refusé, non contourné (F9) | — | — |

### Angle différenciant

La SERP répète la même grille (+/–) sans chiffre. TSA peut montrer **le même cadre dans les deux plans**, tiré de la base (BASE, à confirmer par le pigiste au niveau de chaque valeur) :

| Paire (base au 2026-12-11) | Tamis, poids | RA 16×19 / 18×20 | Swingweight 16×19 / 18×20 | Équilibre |
|---|---|---|---|---|
| Wilson Blade 98 v10 | 98, 305 g | 61 / 61 (L1 TWU) | 322 / 325 (L1 TWU) | 320 / 320 mm |
| Wilson Blade Pro 98 v10 | 98, 305 g | 61 / 60 (L2) | 337 / 341 (champ de la base, niveau à établir) | 325 / 325 mm |
| Dunlop CX 200 (2027) | 98, 305 g | 66 / 66 | 316 / 320 | 315 / 315 mm |
| Babolat Pure Strike 98 | 98, 305 g | 64 / 63 | non publié | non publié |
| Wilson Blade 98 v9 | 98, 305 g | 64 / 62 | non publié | non publié |

Ce que la base dit déjà, sans extrapoler : à cadre égal, le RA cordé ne monte pas avec le 18×20 (égal ou plus bas d'un à deux points sur ces cinq paires) et le swingweight cordé gagne 3 à 4 points (plus de corde dans le tamis). Conséquence pour l'indice : le plan n'entre pas dans le RCS (§5 de l'article) ; seul le RA de la fiche y entre, et un point de RA vaut environ 0,34 point d'indice avant arrondi (formule `calculateRCS`, à faire établir par le pigiste sur les paires, Q4). Le message de fond, défendable : **à cadre égal, le 18×20 n'est pas mesuré plus rigide au RA** ; la fermeté ressentie passe d'abord par le cordage et la tension, que le configurateur chiffre. Ce que la base ne mesure pas (effet, durée de vie) doit être sourcé L1 ou L3 à méthode publiée, ou retiré (Q2, Q3).

Joueurs (encouragés, charte §1) : un ou deux joueurs qui jouent la version 18×20 ou 16×19 d'un des cadres comparés, avec deux sources datées (Q6). Pas de « pour » un public, pas de « meilleur » (F7).

Hors sujet, écarté : le signal de forum « 19/21 ou 20/19 » (Head Reflex MLT) : sens non documenté (tensions ou plans), aucun conseil.

### Cannibalisation

| Article existant | Requête proche | Décision |
|---|---|---|
| `plan-de-cordage-tennis` / `tennis-string-pattern` | même requête | **mettre à jour** (ce dossier) ; pas de nouvel article |
| `jauge-cordage-tennis` / `tennis-string-gauge` | « plan et jauge » | **lier** depuis l'encadré « Plan + jauge » ; ne rien recopier sur la jauge |
| `guide-materiel-tennis` / `how-to-choose-tennis-equipment` | choix de raquette, plan | **lier** (il pointe déjà ici) ; pas de recopie |
| `guide-tension-cordage-tennis` | tension par plan | **lier** depuis le §5 ; aucun lien entrant posé dans ce guide tant que la PR #186 est ouverte |
| `comparer-deux-montages-cordage-tension` / `compare-two-string-setups-same-tension` | même tension, plan différent | **lier** (lien déjà présent au §1) ; différencier : lui compare des montages, nous comparons des plans à cadre égal |

### Balises proposées

| | FR | EN |
|---|---|---|
| title (60 au plus) | `Plan de cordage 16×19 ou 18×20 : ce que la densité change` (60 ; sans le suffixe « \| Tennis String Advisor », qui ferait dépasser) | `16x19 vs 18x20: What String Density Changes, Same Frame` (55) |
| meta description (155 au plus) | `16×19 ou 18×20 ? Les mêmes cadres dans les deux plans, chiffres à l'appui : RA, swingweight, effet. Et pourquoi le plan n'entre pas dans l'indice RCS.` (154) | `16x19 or 18x20? The same frames strung both ways, with figures: RA, swingweight, spin. And why the pattern does not enter the RCS firmness index.` (145) |
| H1 | **changé** : `Plan de cordage 16×19 ou 18×20 : ouvert ou dense ?` (porte la requête ; l'actuel « Plan de cordage au tennis : ouvert ou dense ? » ne la porte pas) | **changé** : `16×19 vs 18×20: What String Pattern Density Really Changes` (l'actuel « … Spacing Matters More Than 16×19 vs 18×20 » relègue la requête en fin) |
| slug | `plan-de-cordage-tennis` (inchangé) | `tennis-string-pattern` (inchangé) |

Si la meta cite « effet », le corps doit le traiter sur source (Q2) ; sinon, retirer « effet » / « spin » de la meta à la passe on-page.

### Plan proposé (H2, H3)

La réponse en deux phrases dès l'introduction : à cadre égal, le 18×20 donne une trajectoire plus basse et un tamis plus serré, sans être mesuré plus rigide au RA ; le choix se joue d'abord sur l'effet et le contrôle recherchés, la fermeté du montage sur le cordage et la tension.

1. §1 Espacement avant chiffres — inchangé.
2. §2 Le spectre des plans — inchangé.
3. **§3 réécrit : « 16×19 ou 18×20 : ce que la densité change vraiment »**. Le tableau +/– actuel n'a aucune source : chaque ligne est sourcée (Q2, Q3) ou retirée. La ligne « Confort : + / – » est à retirer ou à reformuler par l'indice (le confort se dit par l'indice de fermeté et son palier, F7) ; « Durabilité » ne reste que sourcée.
   - H3 « Le même cadre dans les deux plans » : tableau des paires ci-dessus (valeurs confirmées par le pigiste, niveau par colonne, date).
   - H3 « Ce qui est mesuré : effet et trajectoire » : sources L1/L3 seulement.
   - H3 « Plan + jauge » : encadré actuel, avec lien vers `jauge-cordage-tennis`.
4. §4 Les plans des pros — inchangé, plus un exemple daté sur un cadre comparé (Q6) si deux sources concordent.
5. §5 Quel plan pour vous ? — garder les trois lignes de jeu ; reprendre « Confort d'abord » en citant l'indice des paires (Q4) ; lien configurateur conservé à cet endroit.
6. FAQ : ajouter « 16×19 ou 18×20 : lequel est le plus rigide ? » (réponse par le RA des paires) ; FAQPage JSON-LD mis à jour mot pour mot (je le fais à la passe on-page, `audit:jsonld`).

### Maillage

- Entrants (posés par le rédacteur) : `jauge-cordage-tennis` FR (aucun lien vers cet article aujourd'hui) → ancre « plan de cordage 16×19 ou 18×20 » ; `tennis-string-gauge` EN → « 16x19 vs 18x20 string pattern » (à poser seulement si l'article ne lie pas déjà, à vérifier). Les liens existants (guide du matériel, comparer deux montages, point fort ou point faible) restent.
- Sortants : configurateur dans le corps, §5 (FR `/configurator`, EN `/en/configurator` : **reprendre à l'identique la substitution de la PR #191** pour tous les `/en/configurator.html` de la page EN, en-tête et pied compris) ; fiches FR `/racquets/<id>` et EN `/en/racquets/<id>.html` des cadres du tableau ; `jauge-cordage-tennis`, `guide-tension-cordage-tennis`, `guide-materiel-tennis` et leurs jumeaux EN.
- Index du blog FR et EN : carte à retoucher seulement si le titre change dans la carte ; sinon ne pas toucher (PR #186 et #194). À trancher à la passe on-page.

### Questions de faits pour le pigiste

Voir §4, Q-1 à Q-6.

### Visuels suggérés

- Couverture : inchangée (`en-tete-plan-de-cordage.webp`, Pexels).
- Corps : le schéma `schema-plan-16x19-18x20` existe déjà (exigence d'`audit:blog-images` tenue). Ajout proposé, voie 2 (script) : un graphique à barres groupées « même cadre, deux plans », RA et swingweight des paires, tiré de la base, valeurs non publiées absentes (jamais comblées), légende avec niveau et date. Optionnel : une photo de joueur (charte v1.5) si Q6 aboutit à une licence explicite.

---

## 2. Dossier de faits — `tsa-pigiste`

Niveaux : **L0** constructeur · **L1** laboratoire (TWU) · **L2** revendeur ·
**L3** test publié, presse · **L4** forum (signal seulement) · **MÉD** source
médicale ou étude publiée · **BASE** `src/data/`.
Statuts : **confirmé** · **divergent** (→ `tsa-core`) · **introuvable** · **signal**.

| # | Énoncé | Valeur | Niveau | Source (URL ouverte) | Consulté le | Extrait verbatim (25 mots au plus) | Recoupement | Base TSA | Statut |
|---|---|---|---|---|---|---|---|---|---|
| F1 | Wilson Blade 98 16x19 v10 : plan, tamis, poids non cordé, RA, swingweight cordé, équilibre non cordé | 16x19 · 98 in² · 305 g · RA 61 · SW 322 · 320 mm | BASE | `src/data/racquets-database.ts` (id `wilson-blade-98-16x19-v10`) ; provenance `src/data/racquet-additions-provenance.ts` (RA et SW : L1 TWU + L2) | 2026-12-11 | `stiffness: 61, weight: 305, headSize: 98, balance: 320, … stringPattern: '16x19', swingWeight: 322` | F3 (L1) | = | confirmé |
| F2 | Wilson Blade 98 18x20 v10 : mêmes champs | 18x20 · 98 in² · 305 g · RA 61 · SW 325 · 320 mm | BASE | `src/data/racquets-database.ts` (id `wilson-blade-98-18x20-v10`) ; provenance idem (RA et SW : L1 TWU + L2) | 2026-12-11 | `stiffness: 61, weight: 305, headSize: 98, balance: 320, … stringPattern: '18x20', swingWeight: 325` | F4 (L1) | = | confirmé |
| F3 | Mesure TWU, Blade 98 16x19 v10 : RA cordé (Flex Rating) et swingweight | Flex Rating 61 · Swing Weight 322 | L1 | https://www.tennis-warehouse.com/learning_center/racquet_reviews/WB9810review.html (page d'essai « June 2026 ») | 2026-12-11 | « Flex Rating 61 LOW Swing Weight 322 » | BASE F1 | RA 61, SW 322 | confirmé |
| F4 | Mesure TWU, Blade 98 18x20 v10 : RA cordé et swingweight | Flex Rating 61 · Swing Weight 325 | L1 | https://www.tennis-warehouse.com/learning_center/racquet_reviews/WB9818review.html (page d'essai « June 2026 ») | 2026-12-11 | « Flex Rating 61 LOW Swing Weight 325 MED » | BASE F2 | RA 61, SW 325 | confirmé. **Seule paire du dossier dont RA et SW sont mesurés L1 dans les deux plans.** Attention : le bloc « Tech Specs » de la même page donne un poids et un équilibre CORDÉS (« 11.4 oz / 323 g », « 13 in / 33.02 cm ») ; la base est en non cordé (305 g, 320 mm) : natures différentes, pas une divergence, ne jamais les mettre côte à côte |
| F5 | Wilson Blade Pro 98 v10, 16x19 / 18x20 | RA 61 / 60 · SW 337 / 341 · 305 g · 98 in² · équilibre 325 / 325 mm | BASE (valeurs relevées L2) | `src/data/racquets-database.ts` (ids `wilson-blade-pro-98-16x19-v10`, `-18x20-v10`) ; provenance : TW US + TWE seulement (`Stiffness: 61` / `60`, `Swingweight: 337` / `341`) | 2026-12-11 | `stiffness: f(60, L2(P.p9818.us, 'Stiffness: 60'), L2(P.p9818.eu, 'Stiffness: 60'))` | TW US et TWE : même groupe, non indépendants ; aucune mesure TWU consignée (page d'essai TWU non cherchée ce jour) | = | confirmé (base) ; **niveau L2 : RA et SW déclarés par le revendeur, non mesurés**. L'écart RA 61 → 60 repose sur une seule source de groupe : ne pas le présenter comme mesuré |
| F6 | Dunlop CX 200 (2027), 16x19 / 18x20 | RA 66 / 66 · SW 316 / 320 · 305 g · 98 in² · 315 / 315 mm | BASE (valeurs relevées L2) | `src/data/racquets-database.ts` (ids `dunlop-cx-200-16x19-2027`, `dunlop-cx-200-18x20-2027`) ; commentaire de la base : « RA : fiches produit TW US et TWE (même groupe), aucune mesure TWU publiée » | 2026-12-11 | `RA : fiches produit TW US et TWE (même groupe), aucune mesure TWU publiée` | même groupe | = | confirmé (base), **L2** ; génération datée 2027 (sortie annoncée début janvier 2027 selon la base) : F11, dater l'exemple |
| F7 | Babolat Pure Strike 98 (2024), 16x19 / 18x20 | RA 64 / 63 · 305 g · 98 in² ; SW et équilibre absents | BASE | `src/data/racquets-database.ts` (ids `babolat-pure-strike-98-16x19`, `-18x20`) | 2026-12-11 | `variant: '98 18x20', stiffness: 63, weight: 305, headSize: 98, stringPattern: '18x20'` | **aucune provenance consignée dans la base pour ces deux RA** ; non vérifiés ce jour | = | confirmé (valeur de base) ; source primaire introuvable dans le dépôt → signalé à `tsa-core` |
| F8 | Wilson Blade 98 v9, 16x19 / 18x20 | RA 64 / 62 · 305 g · 98 in² ; SW et équilibre absents | BASE | `src/data/racquets-database.ts` (ids `wilson-blade-98-16x19-v9`, `-18x20-v9`) | 2026-12-11 | `variant: '98 18x20 v9', stiffness: 62, weight: 305, headSize: 98, stringPattern: '18x20'` | aucune provenance consignée ; génération précédente (la v10 est sortie le 15/04/2026 selon la base) | = | confirmé (valeur de base), sans source primaire → `tsa-core` |
| F9 | Ce que vaut un point de RA dans l'indice (formule `calculateRCS`) | 0,343 point d'indice par point de RA, avant arrondi (= 2 × 30 × 0,4 / 70) ; 0,5 point par kg de tension | BASE (formule) | `src/data/strings-database.ts`, `calculateRCS` (l. 3815-3822) | 2026-12-11 | `const base = (racquetFactor * 0.4 + stringFactor * 0.4 + tensionFactor * 0.2) * 30; return Math.round(RCS_SCALE_GAIN * base + RCS_SCALE_OFFSET);` | — | — | confirmé (calcul à étiqueter comme tel) ; **le plan de cordage n'est pas un argument de la fonction** (`racquetStiffness, stringStiffness, tension`) |
| F10 | Médianes de la base au 2026-12-11 | polyester : 216,6 lb/in (103 fiches) ; multifilament : 162 lb/in (45 fiches) ; base : 180 cordages, 162 raquettes | BASE | `stringsDatabase` lu par le moteur (script de calcul du pigiste, `npx tsx`, `type === 'Polyester'` / `'Multifilament'`) | 2026-12-11 | sortie : `cordages 180 raquettes 162 poly n 103 med 216.6 multi n 45 med 162` | — | — | confirmé |
| F11 | Indices des paires au montage de référence (24 kg, cordage médian, sans hybride), moteur réel `setupFirmnessIndex` = `calculateRCS` | voir tableau Q-4 ; écart entre versions 16x19 et 18x20 : 0 ou 1 point, venu uniquement du RA de la fiche | BASE (calcul) | moteur du dépôt, worktree @ `5a4f4d1` | 2026-12-11 | sortie : `wilson-blade-pro-98-18x20-v10 … polyMed@24:29/29(Standard)` ; `wilson-blade-pro-98-16x19-v10 … polyMed@24:30/30(Ferme)` | — | — | confirmé ; voir points glissants (changement de palier par l'arrondi) |
| F12 | Phrase de l'article : « au montage de référence, RA 64 à 24 kg, le multifilament médian donne 25 … contre 31 … pour le polyester médian » | 25 (24,62 avant arrondi) et 31 (30,57) avec les médianes du 11/12 | BASE (calcul) | moteur du dépôt | 2026-12-11 | sortie : `babolat-pure-strike-98-16x19 … RA 64 … raw poly24 30.57 raw multi24 24.62` | — | — | confirmé ; toujours vrai au 11/12/2026 (médianes 216,6 et 162, contre 216,9 et 162 au 22/10) ; la date « état au 22 octobre 2026 » peut devenir « 11 décembre 2026 » |
| F13 | Seule étude de laboratoire TWU trouvée sur plan et effet : plans comparés | 16x19, 16x15, 16x16 diagonal, « spaghetti » ; **pas de 18x20** ; raquette tenue immobile, balle à ~28 m/s, ~40° | L1 | https://twu.tennis-warehouse.com/learning_center/spinpatterns.php (Rod Cross, Crawford Lindsey, « String Patterns And Spin », January 30, 2013) | 2026-12-11 | « The 16x15 Steam racquets were next, with about 10% more spin than the 16x19 polyesters and the Steams at 62 lb » | aucune autre mesure | — | confirmé pour ce qu'elle établit : **un plan plus ouvert que le 16x19 (16x15) donne environ 10 % d'effet en plus dans ces conditions**. Ne dit rien du 18x20 |
| F14 | Même étude : conclusion générale | hiérarchie : spaghetti > plans très ouverts (16x15) > polyester glissant contre nylon | L1 | idem F13 | 2026-12-11 | « (1) spaghetti-type patterns, (2) wide-open patterns like the 16x15 pattern, and (3) slippery vs sticky inter-string friction setups » | — | — | confirmé |
| F15 | Mécanisme proposé (montants qui glissent puis reviennent) | qualitatif | L1 (article de recherche TWU) | https://twu.tennis-warehouse.com/learning_center/stringpattern.php (Crawford Lindsey, « Spin and String Pattern », September 5, 2010) | 2026-12-11 | « An open pattern facilitates tangential stretching because there are fewer strings to add to interstring friction » | F13 | — | confirmé ; aucune donnée 18x20. Phrase sur l'angle (« The fewer the crosses and wider the spaces, the closer the rebound angle is to the horizontal ») exprimée dans un repère d'essai (balle oblique, raquette fixe) : **à ne pas transposer** en « trajectoire plus haute » sans l'auteur |
| F16 | Essai publié de la paire Blade 98 v10 : trajectoire et précision (testeurs) | 18x20 plus précis ; 16x19 trajectoire plus haute | L3 (avis de testeurs) | https://www.tennis-warehouse.com/learning_center/racquet_reviews/WB9818review.html (« June 2026 ») | 2026-12-11 | « this 18x20 is the more precise of the two, whereas the 16x19 version offers me a higher launch, easier depth » | même page (testeur Troy : « I noticed the lower launch angle, and I clipped the net ») et F17 : **même éditeur, non indépendant** | — | signal recoupé dans un seul groupe : **observation de testeurs, datée, attribuable** (« selon les testeurs de Tennis Warehouse, juin 2026 »), jamais une mesure ni une note du site (F5) |
| F17 | Même paire, page de la 16x19 | 18x20 plus précis | L3 | https://www.tennis-warehouse.com/learning_center/racquet_reviews/WB9810review.html (« June 2026 ») | 2026-12-11 | « I had better accuracy with the Blade 98 18x20 v10. » | F16, même éditeur | — | signal (même groupe) |
| F18 | Même paire : ressenti | 16x19 « plus doux » pour un testeur | L3 | WB9818review.html (F16) | 2026-12-11 | « The 16x19 version feels even plusher for me, but both felt more connected » | aucun | RA 61 / 61 (L1) | signal ; **contredit toute lecture « 18x20 plus rigide »** au sens du RA mesuré (F3, F4) : ressenti d'un testeur, pas une mesure |
| F19 | Guide du revendeur sur les plans | plan ouvert : profondeur, puissance, effet plus faciles | L3 (guide revendeur, non daté) | https://www.tennis-warehouse.com/learning_center/gear_guides/tennis_racquets/string_patterns_explained.html | 2026-12-11 | « The advantages of open string patterns are that is is easier to hit with depth, power and spin. » | aucun hors groupe TW | — | signal (page non datée : F11 ; aucune mesure citée ; rien sur la durabilité) |
| F20 | Durabilité (casse, usure) selon le plan | aucune mesure trouvée | — | F13, F15, F19 ouvertes : aucune ne traite la durabilité ; le guide F19 n'en parle pas | 2026-12-11 | — | — | — | **introuvable** (F3) |
| F21 | Espacement : calcul à plan régulier, même tamis | montants : 16 → 18 cordes, espacement × 16/18 = −11 % ; travers : 19 → 20, × 19/20 = −5 % ; croisements : 304 → 360 (+18,4 %) | calcul (pigiste) | hypothèse : cordes également espacées sur la même largeur et la même longueur de tamis | 2026-12-11 | — | — | — | **calcul, à étiqueter comme tel** (Q-5) ; aucune valeur en mm publiée trouvée |
| F22 | Aryna Sabalenka : cadre et plan | « endorses » Blade 98 v9 18/20, « uses » Blade v10 ; plan du cadre joué non dit | L3 | https://www.tennisnerd.net/?p=24697 (« Updated 4 April 2026 ») | 2026-12-11 | « Sabalenka endorses the Wilson Blade 98 V9 18/20 but uses the Wilson Blade V10 (coming in mid-April 2026). » | F23 (2023) ; cordage : « Luxilon Alu Power mains and Luxilon Ace cross » (même page) | — | **plan du cadre joué en 2026 : non établi** ; endossement de la Blade 98 18x20 v9 : confirmé par une source datée |
| F23 | Sabalenka et Djokovic jouent un 18x20 (2023) | 18x20 | L3 | https://www.tennis.com/news/articles/novak-djokovic-aryna-sabalenka-racquets-head-wilson-18x20-string-pattern (Jon Levey, September 12, 2023) | 2026-12-11 | « Novak Djokovic uses one. So does Aryna Sabalenka. » | F22 (indépendant, 2026) | — | confirmé **pour 2023** (deux sources indépendantes concordent sur le 18x20 associé à Sabalenka, à des dates différentes) ; aucun modèle ni génération nommé dans F23 ; réserve pro stock obligatoire. Signal contraire non ouvert : ses éditions limitées Wilson (« Fighter » v9, « Tiger » v10) sont vendues en 16x19 (extraits de moteur seulement, wilson.com consigné : non lu) |
| F25 | Étude TWU 2013 (F13) : cadres et cordages comparés pour le « 10 % » | les 16x15 sont des Wilson Steam (99S, 105S), le 16x19 de référence une Wilson Pro Open 100 in² ; le « 10 % » se rapporte aux 16x19 **cordés en polyester** ; raquette tenue à la main, immobile | L1 | https://twu.tennis-warehouse.com/learning_center/spinpatterns.php (relu au fact-check) | 2026-12-11 | « The racquet was held still rather than swinging it at the ball. » ; « The racquet was hand-held for all impacts. » | F13 | — | confirmé : **la comparaison 16x15 / 16x19 porte sur des cadres et des cordages différents** ; elle ne relève pas du « même cadre, deux plans » de l'article |
| F24 | Head Reflex MLT (signal de forum « 19/21 ou 20/19 ») : fiche de la base | multifilament, 159,4 lb/in, jauges 1.25 et 1.30 ; indice à RA 64, 24 kg : 24 (24,33), palier « Confortable » | BASE (calcul) | `stringsDatabase`, id `head-reflex-mlt` | 2026-12-11 | sortie : `reflex head-reflex-mlt Multifilament 159.4 [ '1.25', '1.30' ]` | — | — | confirmé ; le sens de « 19/21 ou 20/19 » reste **non documenté** (page de forum non ouverte, L4) |

### Introuvable

- **Mesure L1 de l'effet, de la puissance ou de l'angle sur un même cadre en 16x19 puis en 18x20** : aucune dans les pages ouvertes (F13 ne teste pas de 18x20 ; F15 n'a pas de 18x20 ; les pages d'essai TWU de la paire Blade 98 v10 ne publient que RA et swingweight).
- **Durabilité (casse, usure) selon le plan** : aucune mesure (F20). « Le 18x20 dure plus longtemps » est une règle répétée sans source primaire (F3).
- **Espacement en millimètres** d'un 98 in² en 16x19 et en 18x20 : aucune valeur publiée trouvée ; seul le calcul relatif F21 est permis.
- **Plan du cadre joué par Sabalenka en 2026** (F22, F23).
- **Joueur pro identifié sur une Pure Strike 98 18x20, une CX 200 18x20 (2027) ou une Blade Pro 98 18x20 v10** : non trouvé (recherche courte, une requête).
- **Provenance des RA des Pure Strike 98 et des Blade 98 v9** dans la base (F7, F8).
- **Sens de « 19/21 ou 20/19 »** (signal de forum) : la page n'a pas été ouverte (L4, signal seulement).
- **Google (SERP)** : non relevé par `tsa-acquisition` (F9).

### Divergences avec la base (pour `tsa-core`)

Aucune divergence de valeur établie ce jour : les RA et swingweights de la paire Blade 98 v10 lus chez TWU (L1) sont ceux de la base. Trois points de provenance, sans écart chiffré :

| Produit | Champ | Base | Source externe (niveau, URL) | Écart |
|---|---|---|---|---|
| Babolat Pure Strike 98 16x19 / 18x20 | `stiffness` | 64 / 63 | aucune lue ; aucune provenance consignée dans le dépôt | provenance absente (à sourcer, rien n'est changé) |
| Wilson Blade 98 16x19 v9 / 18x20 v9 | `stiffness` | 64 / 62 | aucune lue ; aucune provenance consignée | provenance absente |
| Wilson Blade 98 16x19 v9 | `proUsage` | « Stefanos Tsitsipas (custom) » | non vérifié ce jour | signal : affirmation de joueur sans source datée dans la base (F4 de la charte) |

### Points glissants repérés

- **Le palier peut changer sans que le plan y soit pour rien.** Blade Pro 98 v10 au polyester médian, 24 kg : 30 « Ferme » en 16x19, 29 « Standard » en 18x20 ; Pure Strike 98 et Blade 98 v9 au multifilament médian : 25 « Standard » contre 24 « Confortable ». L'écart vient d'un point de RA (0,34 point d'indice) qui fait passer l'arrondi d'un côté ; le RA 60 de la Blade Pro 18x20 est L2 (F5) et ceux des Pure Strike et v9 sans provenance (F7, F8). Écrire « le 18x20 fait changer de palier » serait faux.
- **Seuil 32** : à 26 kg et polyester médian, CX 200 2027 (les deux plans), Pure Strike 98 16x19 et Blade 98 v9 16x19 atteignent 32 (alerte bras sensible déclaré) ; Pure Strike 18x20 et v9 18x20 restent à 31. Même cause : un point de RA de fiche. Aucune version n'atteint 35 dans la grille calculée.
- **« Peut-on changer le plan ? Non »** (FAQ) et « ce plan est fixé par le cadre » (§1) contredisent le §4 du même article : Djokovic joue un 18x19 sur un moule de 18x20 (« ses préparateurs ont ouvert le plan d'un travers »). Un cordeur le contesterait. Formulation défendable : le plan est fixé par les œillets du cadre ; le modifier est un travail de préparation hors du cordage courant (source à trouver si le rédacteur veut aller plus loin : aucune ouverte ici).
- **Tableau du §2 (spectre)** : « casse vite », « tenue de tension plus faible » (16x18), « durabilité » (18x20) sont sans source (F20).
- **« Ouvert : spin, puissance et confort »** (conclusion) : « confort » sans source, et contraire au RA mesuré égal de la paire Blade 98 v10 (F3, F4) ; F7 de la charte : le confort se dit par l'indice.
- **Poids cordé contre non cordé** : la page TWU donne 323 g et 33,02 cm cordés, la base 305 g et 320 mm non cordés (F4).
- **Génération** : CX 200 « 2027 » est vendue avant sa sortie mondiale ; Blade v10 depuis le 15/04/2026 (dates de la base). Dater les exemples (F11).

---

## 3. Iconographie — `tsa-pigiste` (candidats) · `tsa-redacteur` (décision)

Voies (charte §4) : **1** photo à licence explicite · **2** visuel généré par
script · **3** illustration générée par l'outil MCP de Pierre (seulement s'il est
connecté). Le visuel qui sert le mieux le lecteur l'emporte. Pour la voie 3, le
rédacteur note ici le prompt employé, puis le recopie dans `CREDITS.md`.

| # | Emplacement | Voie | Page de l'image ou prompt | Auteur | Licence (lue le) | Obligations | Risques (marque, personne, texte incrusté) | Décision du rédacteur |
|---|---|---|---|---|---|---|---|---|
| I1 | couverture | 1 | inchangée : `public/blog/images/en-tete-plan-de-cordage.webp` (Pexels, crédit « Jill Rose / Pexels » affiché dans l'article) | Jill Rose (crédit affiché) | licence Pexels déjà consignée dans `CREDITS.md` ; **non relue ce jour** | crédit conservé | aucun nouveau risque relevé | **Retenue, inchangée** (2026-12-11). |
| I2 | corps, §3 « Le même cadre dans les deux plans » | 2 (script, recommandée) | graphique à barres groupées « même cadre, deux plans » : RA et swingweight cordé des paires Blade 98 v10 (L1, F3-F4), Blade Pro 98 v10 et CX 200 2027 (L2, F5-F6, à marquer « déclaré par le revendeur ») ; Pure Strike et v9 sans swingweight : absents, jamais comblés | Tennis String Advisor | sans objet | légende : source par barre (TWU, juin 2026 · revendeur, déc. 2026), « base au 11/12/2026 » | mélange L1 et L2 dans une même figure : distinguer visuellement (F2) ; ne pas tracer l'indice par plan (le plan n'entre pas dans l'indice) | **Retenue** (2026-12-11), voie 2 : `scripts/blog-covers/build-plan-cordage-figure.mts` lit `racquetsDatabase` (RA, swingweight, plan), échoue si une valeur manque ou diffère de celles que l'article cite ; SVG en ligne entre repères `figure-plan-cordage` (FR §3, EN §3), forme « points appariés » plutôt que barres (des barres tronquées exagèrent un écart de 0 à 4 points) ; marqueur plein = L1 TWU (Blade 98 v10), creux = déclaré par le revendeur (Blade Pro 98 v10, CX 200 2027) ; Pure Strike 98 et Blade 98 v9 absents (swingweight non publié), présents dans le tableau seulement ; indice non tracé. SVG en ligne plutôt qu'un fichier de `public/blog/images/`, comme les autres graphiques tirés de la base (thème clair et sombre par variables `--tsa-*`) ; crédit dans `CREDITS.md`, section « Graphiques générés depuis la base ». |
| I3 | corps, §4 (joueuse), optionnel | 1 | https://commons.wikimedia.org/wiki/File:Aryna_Sabalenka_at_2025_Miami_Open_04.jpg | Vbrunophotog (« Own work ») | CC BY-SA 4.0, lue le 2026-12-11 | crédit de l'auteur, lien vers https://creativecommons.org/licenses/by-sa/4.0, mention des modifications (recadrage), **partage à l'identique** de l'image modifiée | joueuse identifiable en match (Miami Open, 24/03/2025, Hard Rock Stadium) : voie 1 admise (décision du 23/11/2026) ; avertissement « droits de la personnalité » affiché par Commons ; raquette Wilson et bracelet probablement visibles (catégorie « People wearing Whoop bands ») : à contrôler à l'œil ; **la légende ne peut pas dire « 18x20 »** (plan du cadre joué non établi, F22-F23) ; seule photo ouverte : la n° 05 du même lot existe (non ouverte) | **Écartée** (2026-12-11) : la légende ne pourrait pas dire le plan joué (F22-F23), l'image n'éclaire pas la question 16×19 / 18×20 ; obligations CC BY-SA (partage à l'identique de l'image recadrée) sans bénéfice pour le lecteur. La joueuse reste citée au §4, sans photo. |

Avis du pigiste : I2 sert mieux le lecteur que I3 ; I3 n'a d'intérêt que si le rédacteur garde un exemple de joueuse, avec la réserve F22-F23.

---

## 4. Questions ouvertes

- **Q-1** · de `tsa-acquisition` à `tsa-pigiste` · 2026-12-11 — Pour chaque paire du §1 (Blade 98 v10, Blade Pro 98 v10, CX 200 2027, Pure Strike 98, Blade 98 v9) : plan, tamis, poids, RA, swingweight, équilibre, avec niveau (L0/L1/L2) et source datée. En particulier le niveau du swingweight 337/341 de la Blade Pro 98 et de toute la paire CX 200 2027. Tout écart avec la base → §2 « Divergences » (`tsa-core`).
  - **Réponse `tsa-pigiste` (2026-12-11) : confirmé, avec niveaux.** Blade 98 v10 : F1-F4, RA 61 / 61 et SW 322 / 325 **mesurés L1 (TWU, juin 2026)**, seule paire mesurée. Blade Pro 98 v10 : F5, RA 61 / 60 et SW 337 / 341 **L2** (TW US et TWE, même groupe), aucune mesure TWU consignée. CX 200 2027 : F6, toute la paire **L2**, « aucune mesure TWU publiée » (commentaire de la base). Pure Strike 98 et Blade 98 v9 : F7-F8, RA de la base **sans provenance** dans le dépôt, SW et équilibre absents. Poids et équilibre de la base : non cordés ; swingweight : cordé. Le tableau du §1 est juste, au niveau près : « L1 TWU » ne vaut que pour la Blade 98 v10. wilson.com (L0) non lu (hôte consigné). Aucune divergence de valeur ; trois points de provenance pour `tsa-core`.
- **Q-2** · de `tsa-acquisition` à `tsa-pigiste` · 2026-12-11 — Existe-t-il une mesure L1 (TWU : rigidité du tamis, potentiel d'effet, temps de contact, outil de comparaison de raquettes) ou un test L3 à méthode publiée qui compare 16×19 et 18×20 **sur le même cadre** ? Valeurs, conditions, date. Sinon : introuvable.
  - **Réponse : introuvable pour l'effet, la puissance et l'angle mesurés.** L1 sur le même cadre : RA et swingweight seulement (F3-F4 : 61 / 61, 322 / 325). L'étude TWU de 2013 (F13-F14) mesure l'effet de plans plus ouverts que le 16x19 (16x15 : environ 10 % d'effet en plus), sans 18x20. L3 sur le même cadre : avis des testeurs de Tennis Warehouse, juin 2026 (F16-F18) : 18x20 plus précis, 16x19 trajectoire plus haute ; observation de testeurs d'un seul éditeur, sans méthode chiffrée. Si la meta garde « effet » / « spin », le corps ne peut citer que F13 (plans plus ouverts) et F16 (testeurs), étiquetés.
- **Q-3** · de `tsa-acquisition` à `tsa-pigiste` · 2026-12-11 — Chaque ligne du tableau +/– du §3 actuel (effet, puissance, angle, contrôle, durabilité, confort) : source, ou « sans source » pour retrait. Durabilité : une donnée mesurée (casse, usure) existe-t-elle ?
  - **Réponse, ligne par ligne :**
    - Spin + / – : **sourcé partiellement** : F13 (L1, plan plus ouvert que 16x19 → environ 10 % d'effet en plus, conditions de labo) et F19 (guide revendeur, non daté) ; aucune mesure 16x19 contre 18x20.
    - Puissance + / – : **signal seulement** : F19 (« depth, power and spin », non daté) et F16 (« easier depth », testeur) : même groupe TW, aucune mesure → à reformuler en observation attribuée ou à retirer.
    - Angle de balle haut / bas : **sourcé L3** (F16 : deux testeurs de la même page, juin 2026) ; F15 n'est pas transposable.
    - Contrôle / régularité – / + : **sourcé L3** (F16, F17 : « more precise », « better accuracy », testeurs TW, juin 2026) ; « régularité » sans source.
    - Durabilité – / + : **sans source** → retrait (F20, introuvable).
    - Confort + / – : **sans source** → retrait ; la mesure L1 de la paire Blade 98 v10 donne le même RA (F3-F4) et le ressenti d'un testeur va même dans l'autre sens (F18) ; F7 : le confort se dit par l'indice, où le plan n'entre pas (F9).
- **Q-4** · de `tsa-acquisition` à `tsa-pigiste` (BASE, avec `tsa-core` si besoin) · 2026-12-11 — Indice RCS de chaque version des paires au montage de référence (24 kg, polyester médian et multifilament médian de la base), pour confirmer que l'écart ne vient que du RA de la fiche et dire s'il change un palier ou franchit 32 / 35.
  - **Réponse : confirmé, l'écart ne vient que du RA de la fiche** (le plan n'est pas un argument de `calculateRCS`, F9). Moteur réel (`setupFirmnessIndex`, identique à `calculateRCS` sans hybride), médianes du 11/12/2026 : polyester 216,6 lb/in, multifilament 162 lb/in (F10). Indice entier (valeur avant arrondi) :

    | Paire | RA 16x19 / 18x20 (niveau) | Polyester médian, 24 kg | Multifilament médian, 24 kg | Polyester médian, 26 kg |
    |---|---|---|---|---|
    | Blade 98 v10 | 61 / 61 (L1) | 30 / 30 (29,54) Ferme | 24 / 24 (23,59) Confortable | 31 / 31 |
    | Blade Pro 98 v10 | 61 / 60 (L2) | 30 Ferme / 29 Standard (29,54 / 29,20) | 24 / 23 Confortable | 31 / 30 |
    | CX 200 (2027) | 66 / 66 (L2) | 31 / 31 (31,26) Ferme | 25 / 25 (25,30) Standard | 32 / 32 |
    | Pure Strike 98 | 64 / 63 (base, sans provenance) | 31 / 30 (30,57 / 30,23) Ferme | 25 Standard / 24 Confortable (24,62 / 24,27) | 32 / 31 |
    | Blade 98 v9 | 64 / 62 (base, sans provenance) | 31 / 30 (30,57 / 29,89) Ferme | 25 Standard / 24 Confortable (24,62 / 23,93) | 32 / 31 |

    À 24 kg, aucune version n'atteint 32 ni 35. Deux changements de palier apparaissent (Blade Pro 98 au polyester, Pure Strike et v9 au multifilament), dus à l'arrondi d'un point de RA de fiche (0,34 point d'indice), pas au plan. À 26 kg, le seuil 32 (bras sensible déclaré) est atteint par les deux CX 200 et par les 16x19 de Pure Strike et de v9, pas par leurs 18x20 (31). Voir « Points glissants ».
- **Q-5** · de `tsa-acquisition` à `tsa-pigiste` · 2026-12-11 — Espacement moyen des montants et des travers (mm) d'un 98 in² en 16×19 et en 18×20 : source publiée, ou calcul explicite et étiqueté comme tel, cohérent avec le §1 de l'article.
  - **Réponse : source en mm introuvable ; calcul relatif permis (F21)**, à étiqueter « calcul TSA, cordes supposées également espacées, même tamis » : espacement des montants −11 % (16/18), des travers −5 % (19/20), croisements 304 → 360 (+18,4 %). Ce calcul n'en dit pas plus sur l'effet ou la durabilité. Cohérent avec le §1 de l'article (« taille des carrés »). Un espacement en mm exigerait la largeur et la longueur du tamis, non publiées dans les pages ouvertes.
- **Q-6** · de `tsa-acquisition` à `tsa-pigiste` · 2026-12-11 — Un ou deux joueurs qui jouent la version 18×20 ou 16×19 d'un cadre comparé (Blade 98, Blade Pro 98, CX 200, Pure Strike 98), deux sources indépendantes datées, réserve pro stock ; photo à licence explicite si possible (charte v1.5).
  - **Réponse : partielle.** Aryna Sabalenka : endosse la Blade 98 18x20 v9 et joue « la Blade v10 » (Tennisnerd, mis à jour le 4 avril 2026, F22) ; associée à un 18x20 par tennis.com (12 septembre 2023, F23). Deux sources indépendantes concordent sur le 18x20 **en 2023** et sur l'endossement de la 18x20 v9 ; **le plan du cadre qu'elle joue en 2026 n'est pas établi**, ses éditions limitées étant vendues en 16x19 (signal non ouvert, wilson.com consigné). Réserve pro stock obligatoire. Formulation défendable : elle endosse la version 18x20 (source, date), sans dire qu'elle la joue. Aucun joueur trouvé pour les autres cadres. Photo : I3 (Commons, CC BY-SA 4.0, Miami 2025), légende sans le plan.

---

## 5. Fact-check final — `tsa-pigiste`

### Valeurs produit (contrôle automatique)

Chaque valeur produit affichée par l'article, FR et EN, y compris dans les
tableaux, telle qu'elle est écrite. Champs : voir l'en-tête de
`scripts/redaction/verifier-valeurs.mts`.

```valeurs-produit
# sujet                                   | champ           | valeur citée | où
# Tableau §3 « Le même cadre dans les deux plans » (FR et EN), graphique I2, §3 texte, FAQ « lequel est le plus rigide ? »
raquette wilson-blade-98-16x19-v10        | ra              | 61           | FR+EN tableau §3, graphique, FAQ, chapeau
raquette wilson-blade-98-18x20-v10        | ra              | 61           | FR+EN tableau §3, graphique, FAQ
raquette wilson-blade-98-16x19-v10        | swingweight     | 322          | FR+EN tableau §3, texte §3 (« 322 → 325 »), graphique
raquette wilson-blade-98-18x20-v10        | swingweight     | 325          | idem
raquette wilson-blade-pro-98-16x19-v10    | ra              | 61           | FR+EN tableau §3, graphique
raquette wilson-blade-pro-98-18x20-v10    | ra              | 60           | idem
raquette wilson-blade-pro-98-16x19-v10    | swingweight     | 337          | idem
raquette wilson-blade-pro-98-18x20-v10    | swingweight     | 341          | idem
raquette dunlop-cx-200-16x19-2027         | ra              | 66           | idem
raquette dunlop-cx-200-18x20-2027         | ra              | 66           | idem
raquette dunlop-cx-200-16x19-2027         | swingweight     | 316          | idem
raquette dunlop-cx-200-18x20-2027         | swingweight     | 320          | idem
raquette babolat-pure-strike-98-16x19     | ra              | 64           | FR+EN tableau §3
raquette babolat-pure-strike-98-18x20     | ra              | 63           | idem
raquette babolat-pure-strike-98-16x19     | swingweight     | non publié   | FR « non publié » · EN « not published »
raquette babolat-pure-strike-98-18x20     | swingweight     | non publié   | idem
raquette wilson-blade-98-16x19-v9         | ra              | 64           | FR+EN tableau §3
raquette wilson-blade-98-18x20-v9         | ra              | 62           | idem
raquette wilson-blade-98-16x19-v9         | swingweight     | non publié   | idem
raquette wilson-blade-98-18x20-v9         | swingweight     | non publié   | idem
# « même tamis (98 in²) et même poids non cordé (305 g) » (§3, FR et EN ; EN « 305 g, 10.8 oz »)
raquette wilson-blade-98-16x19-v10        | tamis           | 98
raquette wilson-blade-98-18x20-v10        | tamis           | 98
raquette wilson-blade-pro-98-16x19-v10    | tamis           | 98
raquette wilson-blade-pro-98-18x20-v10    | tamis           | 98
raquette dunlop-cx-200-16x19-2027         | tamis           | 98
raquette dunlop-cx-200-18x20-2027         | tamis           | 98
raquette babolat-pure-strike-98-16x19     | tamis           | 98
raquette babolat-pure-strike-98-18x20     | tamis           | 98
raquette wilson-blade-98-16x19-v9         | tamis           | 98
raquette wilson-blade-98-18x20-v9         | tamis           | 98
raquette wilson-blade-98-16x19-v10        | poids           | 305
raquette wilson-blade-98-18x20-v10        | poids           | 305
raquette wilson-blade-pro-98-16x19-v10    | poids           | 305
raquette wilson-blade-pro-98-18x20-v10    | poids           | 305
raquette dunlop-cx-200-16x19-2027         | poids           | 305
raquette dunlop-cx-200-18x20-2027         | poids           | 305
raquette babolat-pure-strike-98-16x19     | poids           | 305
raquette babolat-pure-strike-98-18x20     | poids           | 305
raquette wilson-blade-98-16x19-v9         | poids           | 305
raquette wilson-blade-98-18x20-v9         | poids           | 305
# plans des paires (en-têtes de ligne du tableau §3 : « (16×19, 18×20) »)
raquette wilson-blade-98-16x19-v10        | plan            | 16x19
raquette wilson-blade-98-18x20-v10        | plan            | 18x20
raquette wilson-blade-pro-98-16x19-v10    | plan            | 16x19
raquette wilson-blade-pro-98-18x20-v10    | plan            | 18x20
raquette dunlop-cx-200-16x19-2027         | plan            | 16x19
raquette dunlop-cx-200-18x20-2027         | plan            | 18x20
raquette babolat-pure-strike-98-16x19     | plan            | 16x19
raquette babolat-pure-strike-98-18x20     | plan            | 18x20
raquette wilson-blade-98-16x19-v9         | plan            | 16x19
raquette wilson-blade-98-18x20-v9         | plan            | 18x20
# §5 : « sur la Blade 98 v10, le même polyester médian à 24 kg donne 30 en 16×19 comme en 18×20 »
# polyester médian de la base au 11/12/2026 = 216,6 lb/in = toroline-o-toro-tour (seule fiche à cette valeur, 52e des 103)
cordage toroline-o-toro-tour              | rigidite        | 216,6        | FR+EN §5 (« polyester médian (216,6 lb/in) »), comme médiane
rcs wilson-blade-98-16x19-v10 + toroline-o-toro-tour @ 24 | rcs | 30   | FR+EN §5
rcs wilson-blade-98-18x20-v10 + toroline-o-toro-tour @ 24 | rcs | 30   | FR+EN §5
# §5 : « montage de référence (RA 64, 24 kg) : multifilament médian (162 lb/in) 25, polyester médian 31 »
# RA 64 représenté par une fiche à RA 64 (babolat-pure-strike-98-16x19) ; multifilament médian 162 = tecnifibre-triax (l'une des trois fiches à 162)
cordage tecnifibre-triax                  | rigidite        | 162          | FR+EN §5, comme médiane
rcs babolat-pure-strike-98-16x19 + tecnifibre-triax @ 24     | rcs | 25 | FR+EN §5
rcs babolat-pure-strike-98-16x19 + toroline-o-toro-tour @ 24 | rcs | 31 | FR+EN §5
```

Sortie de `npm run redaction:valeurs -- docs/redaction/<slug-fr>.md` :

```
> tennis-string-advisor@2.10.0 redaction:valeurs
> npx --yes tsx scripts/redaction/verifier-valeurs.mts docs/redaction/plan-de-cordage-tennis-16x19-18x20.md

  OK    raquette wilson-blade-98-16x19-v10 | ra | 61
  OK    raquette wilson-blade-98-18x20-v10 | ra | 61
  OK    raquette wilson-blade-98-16x19-v10 | swingweight | 322
  OK    raquette wilson-blade-98-18x20-v10 | swingweight | 325
  OK    raquette wilson-blade-pro-98-16x19-v10 | ra | 61
  OK    raquette wilson-blade-pro-98-18x20-v10 | ra | 60
  OK    raquette wilson-blade-pro-98-16x19-v10 | swingweight | 337
  OK    raquette wilson-blade-pro-98-18x20-v10 | swingweight | 341
  OK    raquette dunlop-cx-200-16x19-2027 | ra | 66
  OK    raquette dunlop-cx-200-18x20-2027 | ra | 66
  OK    raquette dunlop-cx-200-16x19-2027 | swingweight | 316
  OK    raquette dunlop-cx-200-18x20-2027 | swingweight | 320
  OK    raquette babolat-pure-strike-98-16x19 | ra | 64
  OK    raquette babolat-pure-strike-98-18x20 | ra | 63
  OK    raquette babolat-pure-strike-98-16x19 | swingweight | non publié
  OK    raquette babolat-pure-strike-98-18x20 | swingweight | non publié
  OK    raquette wilson-blade-98-16x19-v9 | ra | 64
  OK    raquette wilson-blade-98-18x20-v9 | ra | 62
  OK    raquette wilson-blade-98-16x19-v9 | swingweight | non publié
  OK    raquette wilson-blade-98-18x20-v9 | swingweight | non publié
  OK    raquette … | tamis | 98        (10 lignes, une par fiche, toutes OK)
  OK    raquette … | poids | 305       (10 lignes, toutes OK)
  OK    raquette … | plan  | 16x19 / 18x20 (10 lignes, toutes OK)
  OK    cordage toroline-o-toro-tour | rigidite | 216,6
  OK    rcs wilson-blade-98-16x19-v10 + toroline-o-toro-tour @ 24 | rcs | 30
  OK    rcs wilson-blade-98-18x20-v10 + toroline-o-toro-tour @ 24 | rcs | 30
  OK    cordage tecnifibre-triax | rigidite | 162
  OK    rcs babolat-pure-strike-98-16x19 + tecnifibre-triax @ 24 | rcs | 25
  OK    rcs babolat-pure-strike-98-16x19 + toroline-o-toro-tour @ 24 | rcs | 31

56 valeur(s) contrôlée(s), 0 écart(s)
EXIT 0
```

(Les 30 lignes tamis / poids / plan sont résumées ici ; la sortie complète, ligne à ligne, a été lue : 56 OK. Lancé sur le worktree @ `e691112`, 2026-12-11.)

Autres contrôles : `npx tsx scripts/blog-covers/build-plan-cordage-figure.mts --check` → « OK public/blog/plan-de-cordage-tennis.html : graphique conforme à la base » et « OK public/en/blog/tennis-string-pattern.html : graphique conforme à la base ». Calculs non couverts par le script, refaits : swingweight +3 / +4 / +4 (« 3 à 4 points ») ; RA 18×20 − 16×19 = 0, −1, 0, −1, −2 (« égal, ou plus bas d'un à deux points ») ; espacement 16/18 = −11,1 %, 19/20 = −5 % (−4,8 à −5,3 % selon qu'on compte n−1 ou n+1 intervalles, « environ 5 % » tient ; montants −10,5 à −11,8 %, « environ 11 % » tient) ; croisements 16×19 = 304, 18×20 = 360 ; 0,343 point d'indice par point de RA (F9) ; 0,5 point par kg (F9) ; EN 305 g = 10,76 oz (« 10.8 oz ») ; 24 kg = 52,9 lb (« 53 lb ») ; 1 kg = 2,2 lb. Plans de la base : 98 raquettes sur 162 en 16x19 (60 %), 15 en 18x20, aucune sans plan.

### Affirmations

Conclusion : **7 corrections (C-1 à C-7), 7 observations (O-1 à O-7)**. Les valeurs produit, les indices, les médianes datées, la provenance « mesurée / déclarée / non consignée », l'étiquette du calcul d'espacement (F21), les testeurs attribués (F16-F17), Sabalenka (F22-F23, réserve écrite) et le renvoi santé (F7) sont conformes, FR et EN. Aucune phrase ne dit que le 18×20 fait changer de palier (contrôlé : la seule mention du palier l'attribue à l'arrondi du RA). Aucune métadonnée interne (F6), aucune chaîne présentée comme auteur d'une note (F5).

| # | Phrase de l'article (FR · EN) | Fait n° | Conforme | Correction demandée |
|---|---|---|---|---|
| **C-1** | FR §1, l. 250 : « un 16×19 sur 100 pouces est plus ouvert que le même 16×19 sur 95 pouces » | unité | **non** : un tamis se mesure en pouces **carrés** ; l'EN écrit « 100 in² » | « un 16×19 sur 100 pouces carrés (in²) est plus ouvert que le même 16×19 sur 95 ». Ancien texte, resté. |
| **C-2** | EN §4, l. 442 : « the top of the men's game, where these players use different densities » | F22-F23 | **non** : la liste compte désormais Aryna Sabalenka ; l'adaptation affirme un fait faux (le FR n'a pas cette phrase) | « the top of the professional game » (ou retirer la phrase, comme le FR). |
| **C-3** | EN, l. 471 : « The configurator suggests a racquet, a string and a tension range from your level, style and budget. » ; l. 539 : « The configurator suggests a racquet, a string and a tension range from your level, style and budget, with the RCS index of that setup. » | CLAUDE.md v2.3.36 (questionnaire EN retiré le 20/11/2026 ; `/en/configurator` rend le composant FR) ; `src/app/configurator/page.tsx` : aucune occurrence de « budget », « niveau », « style de jeu » | **non** : décrit le questionnaire supprimé ; le configurateur calcule l'indice d'un montage choisi par le visiteur | Aligner sur le FR (l. 556 FR, conforme) : « The configurator computes the firmness index of your racquet, string and tension; the pattern and the gauge do not enter it. » Ancien texte, resté. |
| **C-4** | Généralisation à partir d'une seule paire mesurée. FR chapeau : « Sur un même cadre, le 18×20 ne rend pas la raquette plus rigide » ; FR intro : « à cadre égal, le RA (l'indice de rigidité du cadre) ne monte pas avec le 18×20 » ; FR FAQ : « Aucun, au RA » · EN : « On the same frame, 18×20 does not make the racquet stiffer » ; « on the same frame, RA … does not go up with 18×20 » ; FAQ « Neither, by RA » | F3-F4 (une paire L1), F5-F8 (quatre paires L2 ou sans source) | **non** : énoncé général (« sur un même cadre », tout cadre), alors que la preuve est une paire mesurée et quatre valeurs déclarées ou sans source. Le corps du §3 le dit bien (« ils ne prouvent pas… seulement qu'il n'est pas mesuré plus rigide ») ; chapeau, intro et FAQ vont plus loin | Borner : chapeau « Sur la Wilson Blade 98 v10, mesurée dans ses deux plans, le 18×20 ne rend pas la raquette plus rigide : même RA, 61 » ; intro « sur les cinq cadres de la base vendus dans les deux plans, le RA ne monte pas avec le 18×20 (une seule paire mesurée) » ; FAQ « Aucun n'est mesuré plus rigide : la seule paire mesurée dans ses deux plans, la Blade 98 v10, donne 61 et 61 ». EN à l'identique. Le FAQPage JSON-LD suivra (Q-9). |
| **C-5** | « 16×15 : environ 10 % d'effet de plus que le 16×19 ». FR tableau §2 : « En laboratoire, le 16×15 a donné environ 10 % d'effet de plus que le 16×19 » ; FR §3 : « raquette tenue immobile, le 16×15 a donné environ 10 % d'effet de plus que le 16×19 » ; FR FAQ : « un plan plus ouvert que le 16×19 (16×15) a donné environ 10 % d'effet en plus (TWU, 2013) » · EN l. 237 (tableau), §3, FAQ, mêmes phrases | F13, **F25** (relu au fact-check) | **en partie** : chiffre exact, mais l'étude compare des **cadres et des cordages différents** (Wilson Steam 99S et 105S en 16×15 contre une Wilson Pro Open 100 in² en 16×19 ; le 10 % se rapporte aux 16×19 cordés en polyester ; raquette tenue à la main, immobile). Dans un article dont l'angle est « à cadre égal », le lecteur lira une comparaison à cadre égal | §3 : « …compare des plans plus ouverts, sur d'autres cadres : raquette tenue immobile, des Wilson Steam en 16×15 ont donné environ 10 % d'effet de plus qu'une Wilson en 16×19 cordée en polyester » ; tableau §2 et FAQ : ajouter « (cadres différents) » après « 16×19 ». EN à l'identique (« on different frames »). |
| **C-6** | FR §3 : « Si l'indice d'une paire diffère d'un point, ou change de palier, c'est l'arrondi d'un point de RA de fiche, pas le plan. » · EN : « that is the rounding of one RA point on the product page, not the pattern » | F9, Q-4 | **non**, au détail près : la paire Blade 98 v9 diffère de **deux** points de RA (64 / 62) | « …c'est l'écart de RA des fiches (un ou deux points), arrondi, pas le plan. » EN : « …the one- or two-point RA gap between the product pages, after rounding, not the pattern. » |
| **C-7** | FR §5 : « Vous voulez un montage moins ferme : le plan n'y change rien » ; FR intro : « c'est choisir une trajectoire et un tamis, pas une fermeté » · EN : « the pattern changes nothing there » ; « choosing a trajectory and a string bed, not a firmness » | F9 (le plan n'entre pas dans l'**indice**) ; F3-F4 (RA du **cadre**) ; F18 (ressenti contraire d'un testeur) ; aucune mesure de la rigidité du tamis cordé selon le plan (Introuvable) | **non** : « n'y change rien » affirme un fait physique sur la fermeté réelle du tamis, que rien ne mesure ici ; ce qui est établi, c'est que le plan n'entre pas dans l'indice et que le RA du cadre ne monte pas sur la paire mesurée | §5 : « le plan n'entre pas dans l'indice et aucune mesure trouvée ne chiffre son effet sur la fermeté du tamis ; ce sont le cordage et la tension… » ; intro : « …une trajectoire et un tamis : la fermeté du montage, telle que l'indice la calcule, se joue sur le cordage et la tension ». EN à l'identique. |
| O-1 | FR et EN, tableau §2 : « Le plan le plus courant » / « The most common pattern » (16×19) | BASE (calcul du fact-check) : 98 raquettes sur 162 en 16x19 au 11/12/2026 | conforme si on le rattache à la base | Facultatif : « le plus courant (98 des 162 raquettes de la base au 11 décembre 2026) ». Aucune source de marché ouverte. |
| O-2 | FR §3 : « Ce sont les comparaisons les plus propres : seul le plan change. » · EN « only the pattern changes » | F1-F8 | défendable pour les caractéristiques publiées (tamis, poids, équilibre égaux) ; le swingweight change, et rien ne dit que le moule est identique | « seul le plan change dans les caractéristiques publiées ». |
| O-3 | FR §3 : « il y a plus de corde dans le tamis » (explication du swingweight +3 / +4) · EN « there is more string in the head » | aucun | explication plausible, non sourcée ; deux des trois écarts sont des valeurs déclarées (L2) | « sans doute parce qu'il y a plus de corde dans le tamis ». |
| O-4 | FR et EN : « Babolat Pure Strike 98 (2024) » | base : `description` « Pure Strike 98 2024 » (sans source) ; nom de fiche sans année (F7) | génération lue dans un texte de la base, non sourcée ; le tableau dit déjà « source non consignée » pour le RA | Laisser (la provenance est dite) ou retirer « (2024) ». Signalé à `tsa-core` avec F7. |
| O-5 | FR et EN §4 : Djokovic « ses préparateurs ont ouvert le plan d'un travers pour faciliter l'effet sans trop perdre de contrôle » ; Alcaraz, Zverev | dossier du 22/10/2026 (non rouvert) | texte hérité, sources datées citées dans la phrase ; le **motif** (« pour faciliter l'effet… ») n'a pas été relu ce jour | Aucune, sauf si le rédacteur veut s'en tenir au fait (« a ouvert le plan d'un travers »). |
| O-6 | EN seulement, texte ancien sans source : l. 197 « Grommet placement moves the picture again, since manufacturers can bunch strings toward the centre and spread them at the edges, or the reverse. » ; §2 « the intermediate patterns exist precisely because most players don't want either extreme » ; §4 « Note what these setups have in common: nothing, other than being matched to the player's game » | aucun | affirmations de fait sans rattachement (les deux premières), absentes du FR | Retirer les deux premières, ou les ramener au FR (« la répartition des œillets » sans la mécanique). La troisième, avis, peut rester. |
| O-7 | FR et EN FAQ : « la technique et la vitesse de tête restent déterminantes » · « technique and racquet head speed still dominate » ; EN conclusion « where most of the feel you're chasing genuinely lives » ; EN §4 « one of the most reliable ways to end up with a racquet that fights you » | aucun | avis éditoriaux, non chiffrés ; pas des faits | Facultatif : « comptent aussi » au lieu de « restent déterminantes ». |

### Test de glissance

| Affirmation contestable | Par qui (fabricant · cordeur · médecin) | Défense (fait n°) ou « sans défense » |
|---|---|---|
| « Sur un même cadre, le 18×20 ne rend pas la raquette plus rigide » (chapeau, intro, FAQ, FR et EN) | fabricant (une paire où le 18×20 serait mesuré plus rigide suffit à la réfuter) | **sans défense tel quel** (généralisation) ; défendue une fois bornée à la Blade 98 v10 (F3-F4) et aux cinq paires de la base (C-4) |
| « le plan n'y change rien » (fermeté du montage) | cordeur (« un 18×20 se ressent plus ferme ») | **sans défense tel quel** : seul l'indice est établi (F9) ; aucune mesure de la rigidité du tamis selon le plan (C-7) |
| « le 16×15 a donné environ 10 % d'effet de plus que le 16×19 » | fabricant, physicien (cadres et cordages différents) | F13, F25 : défendu si « sur d'autres cadres » est écrit (C-5) |
| « 18×20 plus précis, 16×19 trajectoire plus haute » | fabricant | F16-F17 : observation de testeurs d'un seul éditeur, datée et attribuée dans la phrase ; défendue |
| « Le RA ne monte pas… égal ou plus bas d'un à deux points » (§3) | fabricant | BASE F1-F8, provenance dite par ligne ; défendue |
| Swingweight +3 à +4 en 18×20 | fabricant | BASE ; L1 pour la Blade 98 v10 (F3-F4), L2 dit pour les deux autres ; défendue (O-3 pour l'explication) |
| « Un point de RA ≈ 0,34 point d'indice » ; 25 / 31 au 11/12/2026 ; 30 / 30 Blade 98 v10 | cordeur | F9, F10-F12, `redaction:valeurs` 0 écart ; calcul étiqueté et daté ; défendue |
| Espacement −11 % / −5 %, 304 → 360 croisements | cordeur (espacement réel non uniforme) | F21 : « calcul TSA, cordes supposées également espacées » écrit dans la phrase ; défendue |
| « Le 18×20 dure plus longtemps… nous ne l'affirmons pas » | cordeur | F20 (introuvable) ; défendue |
| Sabalenka endosse la 18×20 v9, joue une v10, plan de 2026 non établi | fabricant, entourage | F22-F23, réserve pro stock écrite ; défendue |
| Djokovic 18×19 sur moule 18×20, motif « pour faciliter l'effet » | entourage du joueur | sources datées citées (dossier du 22/10) ; motif non relu (O-5) |
| « Une douleur au bras qui persiste relève d'un professionnel de santé » / « Arm pain that persists… » | médecin | renvoi, aucune allégation (F7) ; défendue |
| EN « The configurator suggests a racquet… from your level, style and budget » | lecteur | **sans défense** : fonction supprimée le 20/11/2026 (C-3) |
| EN « the top of the men's game » avec Sabalenka | lecteur | **sans défense** (C-2) |

Bilan : 14 affirmations contestables, **4 sans défense** en l'état (C-2, C-3, C-4, C-7), toutes corrigibles par une reformulation.

### Réponses du rédacteur (passe finale, 2026-12-11)

Toutes appliquées dans le corps FR et EN, aucune contestée. Aucune donnée touchée ; aucune valeur produit ajoutée ni modifiée.

| # | Décision | Texte publié (FR · EN) |
|---|---|---|
| C-1 | appliquée | « un 16 × 19 sur 100 pouces carrés (in²) est plus ouvert que le même 16 × 19 sur 95 in² » |
| C-2 | appliquée | EN « the top of the professional game » |
| C-3 | appliquée | EN encadré : « The configurator computes the firmness index of your racquet, string and tension; the pattern and the gauge do not enter it. » (le lien vers `rcs-calculator.html` de ce paragraphe part avec la phrase ; il reste au pied de page) ; bandeau final : « Restringing won't change your pattern; your string, gauge and tension are yours to change. The configurator computes the RCS firmness index of your racquet, string and tension. » |
| C-4 | appliquée, bornée | chapeau « Sur la Wilson Blade 98 v10, mesurée dans ses deux plans, le 18 × 20 ne rend pas la raquette plus rigide : même RA, 61. » · « On the Wilson Blade 98 v10, measured in both patterns, … same RA, 61. » ; intro « sur les cinq cadres de la base TSA vendus dans les deux plans, le RA … ne monte pas avec le 18 × 20, et une seule de ces paires est mesurée » ; FAQ « Aucun n'est mesuré plus rigide : la seule paire mesurée dans ses deux plans, la Wilson Blade 98 v10, donne un RA de 61 et 61 (TWU). » · « Neither is measured stiffer: the only pair measured in both patterns… ». Conclusion bornée de même : « Sur la Blade 98 v10, selon les testeurs de Tennis Warehouse, le 16 × 19 ouvre la trajectoire… » (même généralisation « à cadre égal », non relevée, corrigée par cohérence). Meta et og vérifiées : déjà bornées (« Les mêmes cadres dans les deux plans »), rien à demander. |
| C-5 | appliquée | §3 « …compare des plans plus ouverts, sur d'autres cadres : raquette tenue immobile, des Wilson Steam en 16 × 15 ont donné environ 10 % d'effet de plus qu'une Wilson en 16 × 19 cordée en polyester … ni à cadre égal » ; tableau §2 « …sur des cadres différents (voir §3) » ; FAQ « (16 × 15), sur des cadres différents, » · EN « on other frames », « on different frames ». |
| C-6 | appliquée | « c'est l'écart de RA des fiches (un ou deux points), arrondi, pas le plan » · « the one- or two-point RA gap between the product pages, after rounding, not the pattern » |
| C-7 | appliquée | §5 « le plan n'entre pas dans l'indice, et aucune mesure trouvée ne chiffre son effet sur la fermeté du tamis ; ce sont le cordage et la tension… » ; intro « La fermeté du montage, telle que l'indice RCS du configurateur la calcule, se joue sur le RA, le cordage et la tension : le plan n'y entre pas. » EN à l'identique. |
| O-1 | appliquée | « Le plan le plus courant dans la base TSA (98 raquettes sur 162 au 11 décembre 2026) » · « (98 of 162 racquets as of December 11, 2026) ». Chiffre du fact-check (calcul du pigiste sur la base), daté (F11) ; non couvert par `redaction:valeurs` (comptage, pas une valeur de fiche) : à revérifier au fact-check court. |
| O-2 | appliquée | « parmi les caractéristiques de construction publiées, seul le plan change » · « among the published construction specs, only the pattern changes » |
| O-3 | appliquée | « sans doute parce qu'il y a plus de corde dans le tamis » · « probably because there is more string in the head » |
| O-4 | appliquée : « (2024) » retiré | « Babolat Pure Strike 98 » (FR et EN) : la génération ne vient que d'une description sans source. |
| O-5 | appliquée : motif coupé | « ses préparateurs ont ouvert le plan d'un travers (TennisCompanion…) » · « his team opened the pattern by one cross (…) » : le motif n'a pas été relu, le fait reste. |
| O-6 | appliquée, étendue | EN, retirés : la phrase sur la répartition des œillets (« bunch strings toward the centre… »), « the intermediate patterns exist precisely because most players don't want either extreme », et, même défaut, « the intermediate patterns are where a lot of the modern market lives » (§2). Le paragraphe « Note what these setups have in common… racquet that fights you » est retiré aussi (avis sans défense, absent du FR ; O-7). « Grommet » reste dans l'encadré et la FAQ n° 5 EN, comme « la répartition des œillets » du FR. |
| O-7 | appliquée | FAQ « la technique et la vitesse de tête comptent aussi » · « technique and racquet head speed matter too » ; EN conclusion « where adjustments are cheap and reversible » (« where most of the feel… genuinely lives » retiré). |

---

- **Q-7** · de `tsa-redacteur` à `tsa-acquisition` · 2026-12-11 — FAQ visible réécrite (FR et EN) : Q1, Q2 (« Peut-on changer le plan ? » : « Pas en recordant… », Djokovic cité), Q3 (spin : aucune mesure 16×19 contre 18×20 ; 16×15 +10 % TWU 2013) et une question ajoutée « 16×19 ou 18×20 : lequel est le plus rigide ? » (brief). Le FAQPage JSON-LD et les dates du sitemap (`BLOG_ARTICLES`, `EN_BLOG_ARTICLES` : 2026-12-11) sont à reprendre mot pour mot à la passe on-page : `audit:jsonld` échoue d'ici là (10 constats, tous sur ces deux points). H1 FR et EN posés selon le brief (corps). Meta : « effet » / « spin » défendables (F13, F16, étiquetés au §3).
- **Q-8** · de `tsa-redacteur` à `tsa-acquisition` · 2026-12-11 — Lien entrant depuis `jauge-cordage-tennis` (FR) **non posé** : fichier modifié par la PR #186, ouverte. À poser après sa fusion (ancre « plan de cordage 16×19 ou 18×20 »). `tennis-string-gauge` (EN) : non touché non plus, par symétrie ; à vérifier au même moment.
- **Q-9** · de `tsa-pigiste` à `tsa-redacteur` (copie `tsa-acquisition`) · 2026-12-11 — Fact-check §5 : C-1 à C-7 à reprendre dans le corps FR et EN. C-4 (« Aucun, au RA » / « Neither, by RA ») et C-5 (« 16×15 … 10 % ») touchent des réponses de la FAQ visible : le FAQPage JSON-LD devra les suivre mot pour mot à la passe on-page (`audit:jsonld`). Si une meta ou un `og:description` reprend « le 18×20 ne rend pas la raquette plus rigide » sans borne, même correction.

---

### Revérification du 2026-12-11 (fact-check court, `e9ddc57`)

Périmètre : phrases touchées par `git diff 919649b..e9ddc57 -- public/ scripts/`, FR et EN. Lues dans les fichiers finaux.

| Point | Vérifié | Verdict |
|---|---|---|
| C-1 | FR « 100 pouces carrés (in²) … sur 95 in² » ; FAQ n° 5 FR « 100 in² » ; EN « 100 in² » | conforme |
| C-2 | EN « the top of the professional game » ; « men's game » : 0 occurrence | conforme |
| C-3 | EN « The configurator computes the firmness index of your racquet, string and tension… » ; « level, style », « budget » : 0 occurrence | conforme (`/en/configurator` rend le composant FR, CLAUDE.md v2.3.36) |
| C-4 | chapeau, intro, FAQ (visible et JSON-LD) bornés à la Blade 98 v10 et aux cinq paires, FR et EN ; « Sur un même cadre » (FR), « same frame » non borné (EN) : aucune occurrence restante hors « aucune mesure… sur un même cadre » | conforme (F3-F4, F5-F8) |
| C-5 | « sur d'autres cadres », « sur des cadres différents » (§3, tableau §2, FAQ), EN « on other frames », « on different frames » | conforme (F13, F25) |
| C-6 | « l'écart de RA des fiches (un ou deux points), arrondi » · « one- or two-point RA gap » | conforme (F9) |
| C-7 | §5 « le plan n'entre pas dans l'indice, et aucune mesure trouvée ne chiffre son effet… » ; intro « telle que l'indice RCS du configurateur la calcule » ; EN à l'identique ; « n'y change rien » / « changes nothing » : 0 occurrence | conforme (F9, Introuvable) |
| O-1 | « 98 raquettes sur 162 au 11 décembre 2026 » · « 98 of 162 … as of December 11, 2026 » | **conforme, recompté** : `racquetsDatabase` = 162 fiches, `stringPattern` 16x19 = 98 (tsx, worktree, 2026-12-11) |
| O-2, O-3 | « parmi les caractéristiques de construction publiées » ; « sans doute parce que » ; EN idem | conforme |
| O-4 | « Pure Strike 98 (2024) » : 0 occurrence FR et EN | conforme |
| O-5 | Djokovic : « ont ouvert le plan d'un travers (TennisCompanion… ; Tennisnerd…) », motif coupé, EN idem | conforme |
| O-6 | EN « bunch », « either extreme », « modern market », « fights you » : 0 occurrence | conforme |
| O-7 | FAQ « comptent aussi » · « matter too » ; EN conclusion « cheap and reversible » (avis, pas un fait) | conforme |
| Conclusions | FR « Sur la Blade 98 v10, selon les testeurs de Tennis Warehouse, le 16 × 19 ouvre la trajectoire… » ; EN « …without 18×20 being measured stiffer » : testeurs attribués (F16-F17), aucune chaîne auteur d'une note (F5), bornées comme C-4 | conforme |
| Titre accessible du graphique | « Sur ces trois cadres, le RA ne monte pas avec le 18 × 20 ; le swingweight gagne 3 à 4 points » · « On these three frames… » ; valeurs du titre (61/61, 61/60, 66/66 ; 322→325, 337→341, 316→320) = bloc `valeurs-produit`, natures dites (mesuré / déclaré par le revendeur) | conforme |
| 5ᵉ question FAQ FR (P3) | « Un même plan est-il identique sur toutes les raquettes ? » : réponse = §1 FR et FAQ n° 5 EN (taille du tamis, répartition des œillets, 100 / 95 in²), sans fait nouveau | conforme |
| Liens sortants (P2) | `/blog/guide-tension-cordage-tennis.html` et `/en/blog/how-to-choose-tennis-equipment.html` présents dans le dépôt ; les 10 liens `/racquets/<id>` du FR pointent vers des ids présents dans `racquets-database.ts` (route `src/app/racquets/[slug]`) | conforme (présence dans le dépôt, pas de requête en production) |
| FAQPage = FAQ visible | `npm run audit:jsonld` : « Conforme — 0 échec(s), 0 avertissement(s) » | conforme |

Hors périmètre, non revérifié ici : `redaction:valeurs` (56 contrôlées, 0 écart, sortie collée par le rédacteur au §7 ; aucune valeur produit nouvelle dans le diff, hors le comptage O-1, recompté ci-dessus).

**Bilan de la revérification : 0 correction nouvelle. Fact-check SOLDÉ.**

## 6. Revue SEO — `tsa-acquisition`

### Contrôle on-page

Passe du 2026-12-11, sur le commit du rédacteur `e691112`.

- [x] **title, meta, H1, slug** : title FR `Plan de cordage 16×19 ou 18×20 : ce que la densité change` (57), EN `16x19 vs 18x20: What String Pattern Density Changes` (51 ; écart au brief motivé : « …Changes, Same Frame » était bancal) ; meta FR (151) et EN (147) réécrites (Q-2 ci-dessous) ; og, twitter et `description` du JSON-LD alignés sur elles ; H1 du brief posés par le rédacteur ; slugs inchangés. Le title FR garde « 16×19 » sans espaces (avec, 61 caractères) ; la meta, elle, suit la charte §5 (« 16 × 19 », insécables).
- [x] **Q-2 tranchée, « effet » / « spin » retirés de la meta** : le brief annonçait « chiffres à l'appui : RA, swingweight, effet ». Le corps chiffre le RA et le swingweight des paires, mais n'a **aucune mesure d'effet** entre 16×19 et 18×20 (F13 porte sur le 16×15 ; F16 est un avis de testeurs sur la trajectoire). Mettre « effet » dans une liste de chiffres promettait ce que l'article ne tient pas. Remplacé par « trajectoire selon les testeurs » / « the trajectory testers report » (F16, attribué). Les anciennes og/twitter (« spin, contrôle, puissance et durabilité ») sont retirées : durabilité et puissance ont quitté le corps (F20).
- [x] **canonical ; hreflang** : `fr`, `en` et `x-default` (vers le FR) ajouté sur les deux pages, réciproques, vers deux URL qui existent ; codes `fr` / `en` comme le guide du matériel (#182), convention du blog.
- [x] **JSON-LD** : `@graph` `BreadcrumbList` + `Article` (`image`, `inLanguage`, `datePublished` inchangé, `dateModified` 2026-12-11, `headline` = H1) ; logo d'éditeur ajouté à l'EN (absent) ; `article:modified_time` 2026-12-11 ajouté (FR, EN) ; auteur laissé tel quel (FR : Person « Pierre Fermanian » ; EN : Organization) : les articles du blog sont partagés entre les deux, voir « Décision attendue ». **FAQPage** extrait du HTML affiché par script, mot pour mot : FR 4 questions, **EN 5** (la FAQ visible EN garde « Is the same pattern identical on every racquet? », absente du FR ; le balisage suit l'affichage).
- [x] **og:image et twitter:image** : `en-tete-plan-de-cordage.webp`, 1200 × 630 déclarés, `og:image:alt` et `twitter:image:alt` FR et EN.
- [ ] **index du blog FR et EN** : non touchés (PR #186 et #194 ouvertes). La carte devra reprendre le nouveau titre après leur fusion (à faire par moi). **Sitemap** : `BLOG_ARTICLES` et `EN_BLOG_ARTICLES` à 2026-12-11 (les deux slugs y étaient déjà).
- [ ] **maillage** : sortants vérifiés (10 fiches FR `/racquets/<id>` et 10 EN `/en/racquets/<id>.html`, toutes présentes dans la base ; `jauge-cordage-tennis` / `tennis-string-gauge`, `comparer-deux-montages…` / `compare-two-string-setups…`). Configurateur dans le corps : FR 7 liens `/configurator`, EN 6 liens `/en/configurator`, plus aucun `/en/configurator.html`, aucun `noreferrer` ni `referrerpolicy`. Liens vers `guide-tension-cordage-tennis` et `guide-materiel-tennis` absents (P2). Entrants existants : guide du matériel, comparer deux montages, point fort ou point faible, chaleur (FR et EN). **Entrants à poser après fusion de la PR #186 (Q-8)** : `jauge-cordage-tennis` → ancre « plan de cordage 16 × 19 ou 18 × 20 » ; `tennis-string-gauge` → « 16x19 vs 18x20 string pattern » (il ne lie pas l'article aujourd'hui, vérifié par grep).
- [x] **contrôles** (après `npm run build`, exit 0) : `audit:jsonld` **Conforme, 0 échec** (37 FAQ, 181 questions ; « sitemap construit : 41 <lastmod>, tous sur des articles et à leur vraie date ») ; `audit:blog-funnel` exit 0 (« instrument A3 intact ») ; `audit:blog-images` exit 0 (« images du blog conformes », 11 avertissements d'exceptions en cours, hors de ces deux articles).

### Propositions au rédacteur

| # | Où | Proposition | Motif SEO | Réponse du rédacteur |
|---|---|---|---|---|
| P1 | corps FR, partout (44 occurrences) | écrire « 16 × 19 », « 18 × 20 » avec espaces insécables, comme la charte §5 le demande dans le texte ; puis reprendre la FAQ FR et je resynchronise le FAQPage | typographie de la charte (vaut pour mes balises aussi) ; sans effet de recherche, les moteurs lisent les deux formes || **Acceptée** (2026-12-11), corps FR : 99 occurrences passées en « 16&nbsp;×&nbsp;19 » (entités `&nbsp;`), schéma du §2, sommaire et FAQ compris ; graphique du §3 régénéré (constantes `P16` / `P18` du script, texte FR seulement) ; FAQPage recalé (espaces U+00A0). **Exception** : le H1 garde « 16×19 ou 18×20 », identique au `headline` du JSON-LD et au title, qui sont à toi ; si tu passes le `headline` en « 16 × 19 », je suis le H1. EN : convention anglaise « 16×19 » gardée (la règle est dans la typographie française de la charte). |
| P2 | FR §5 « Quel plan pour vous ? » ; EN §5 | ajouter un lien vers `guide-tension-cordage-tennis` (FR, ancre « régler la tension de son cordage ») ; EN : vers `how-to-choose-tennis-equipment` (« how to choose a racquet, string and tension ») ; le guide FR `guide-materiel-tennis` pointe déjà ici | maillage prévu au brief (sortants) ; fait remonter deux piliers depuis une page de détail. `guide-tension-cordage-tennis` est touché par la PR #186 seulement pour ses liens sortants : un lien **vers** lui est sans conflit || **Acceptée** : FR, paragraphe après le renvoi santé du §5 : « Pour choisir la tension elle-même, voir comment [régler la tension de son cordage](/blog/guide-tension-cordage-tennis.html). » ; EN : « To choose the rest of the setup, see [how to choose a racquet, string and tension](/en/blog/how-to-choose-tennis-equipment.html). » Liens sortants seulement ; aucun fichier cible touché. |
| P3 | FAQ EN, 5ᵉ question | la garder (elle est juste et balisée) ou l'ajouter au FR pour la parité ; décision du rédacteur | parité FR/EN des FAQ ; aucune contrainte SEO || **Acceptée, parité par ajout au FR** : « Un même plan est-il identique sur toutes les raquettes ? » (réponse = §1 FR, avec in² de C-1). FAQ visible : 5 questions FR, 5 EN. |

**FAQPage recalé par le rédacteur (passe finale, 2026-12-11)** : C-4, C-5, O-7, P1 et P3 changent la FAQ visible ; sur autorisation de l'orchestrateur pour cette étape et ce seul bloc (`tsa-acquisition` ayant terminé), le FAQPage JSON-LD FR (5 questions) et EN (5) est régénéré par script depuis la FAQ affichée, mot pour mot ; rien d'autre du `<head>` n'est touché (`dateModified` déjà au 2026-12-11). `audit:jsonld` : conforme, 0 échec.

### Vérification en production (après fusion)

- À faire après le GO de Pierre et le déploiement : 200 sur les deux URL et l'image, canonical et hreflang servis, `<lastmod>` 2026-12-11 au sitemap. Aucune soumission à un moteur sans son consentement.

---

## 7. Journal

- 2026-12-11 · `tsa-acquisition` — brief SEO (§1) : requêtes FR/EN, durée de vie (mise à jour planifiée : sans objet), SERP Bing FR relevée (TSA absent du top 5 ; Bing EN sans résultat exploitable ; Google non relevé, F9), angle « même cadre, deux plans » (5 paires de la base), H1 FR et EN à changer, §3 à sourcer ou retirer, questions Q-1 à Q-6. RELAIS → `tsa-pigiste`.
- 2026-12-11 · `tsa-pigiste` — dossier de faits (§2) : 24 faits (F1-F24), 9 introuvables, aucune divergence de valeur, 3 points de provenance pour `tsa-core` ; iconographie (§3) : I1 inchangée, I2 graphique par script recommandé, I3 photo Commons CC BY-SA 4.0 optionnelle ; réponses à Q-1 à Q-6 (§4). Indices calculés avec le moteur du dépôt (`setupFirmnessIndex`, worktree @ `5a4f4d1`). Pages ouvertes : 2 TWU, 3 Tennis Warehouse, 1 Tennisnerd, 1 tennis.com, 3 Commons ; robots.txt lus (tennis-warehouse.com : aucune règle pour `*` sur ces pages ; twu, agents.md et llms.txt : 404). Aucun refus. RELAIS → `tsa-redacteur`.
- 2026-12-11 · `tsa-redacteur` — mise à jour FR et EN (corps) : chapeau et introduction qui répondent en deux phrases (RA égal à cadre égal, Blade 98 v10 L1) ; H1 du brief ; §2 (spectre) : « casse vite », « tenue de tension plus faible », « durabilité », « puissance » retirés (F20), lignes 16×15 et 16×19/18×20 rattachées à F13 et F16 ; **§3 réécrit** : tableau +/– supprimé (Durabilité et Confort retirés, Puissance réduite à l'observation attribuée « profondeur plus facile » de F16), tableau des cinq paires avec colonne de provenance (seule la Blade 98 v10 « mesurée » ; Blade Pro 98 v10 et CX 200 « déclarés par Tennis Warehouse » ; Pure Strike 98 et v9 « source non consignée »), calcul d'espacement étiqueté (F21), liste « mesuré / observé » (F13, F15, F16-F17, F20, F9 : un point de RA ≈ 0,34 point d'indice ; jamais « le 18×20 fait changer de palier »), lien vers la jauge ; §4 : Sabalenka ajoutée (F22-F23, sans dire qu'elle joue le 18×20) ; §5 : verdicts par le jeu, ligne « confort d'abord » devenue « montage moins ferme » par l'indice, médianes 25 / 31 datées au 11/12/2026 (F10, F12), exemple Blade 98 v10 (30 / 30, F11), lien configurateur dans le corps, renvoi santé (F7) ; FAQ : contradiction « Non » / Djokovic corrigée, question « lequel est le plus rigide ? » ajoutée ; conclusion sans « confort ». EN : mêmes faits, mêmes réserves ; « can never revisit » et « no stringer can change them » retirés ; paragraphe « Arm comfort… harsher combinations » retiré (F7) ; 5 liens `/en/configurator.html` → `/en/configurator` (substitution de la PR #191, à l'identique). Date visible et `dateModified` : 2026-12-11 (FR et EN ; chiffres datés). Visuel I2 (script `build-plan-cordage-figure.mts`, `--check` vert), I3 écartée. Bloc `valeurs-produit` du §5 laissé au pigiste. Contrôles : `build` exit 0 ; `audit:blog-images` conforme ; `audit:blog-funnel` intact ; `audit:jsonld` ÉCHEC attendu (FAQPage et sitemap, Q-7) ; aucun « À SOURCER ». RELAIS → `tsa-pigiste` (fact-check §5 : valeurs des cinq paires, phrases F13/F16/F22) et `tsa-acquisition` (passe on-page, Q-7, Q-8).
- 2026-12-11 · `tsa-acquisition` — passe on-page (§6) : `<head>` FR et EN refaits (title, meta, og, twitter, `x-default`, `article:modified_time`, Breadcrumb, logo EN), FAQPage mot pour mot (FR 4, EN 5), Q-2 tranchée (« effet » / « spin » retirés de la meta, faute de mesure 16 × 19 contre 18 × 20), sitemap au 2026-12-11 ; `audit:jsonld` conforme, `blog-funnel` et `blog-images` verts ; index du blog et liens entrants de `jauge-cordage-tennis` reportés après la PR #186 (Q-8). Propositions P1 à P3. RELAIS → `tsa-redacteur`.
- 2026-12-11 · `tsa-pigiste` — fact-check (§5), FR et EN, sur `e691112` : bloc `valeurs-produit` de 56 valeurs (RA, swingweight, tamis, poids, plan des dix fiches ; médianes 216,6 et 162 par leurs fiches ; indices 30 / 30, 25, 31) ; `redaction:valeurs` : 56 contrôlées, 0 écart, exit 0 ; `build-plan-cordage-figure.mts --check` vert FR et EN. Page TWU 2013 relue (F25 ajouté au §2 : 16×15 et 16×19 sur des cadres et cordages différents). **7 corrections** (C-1 unité « pouces » ; C-2 EN « men's game » avec Sabalenka ; C-3 EN configurateur « level, style and budget », fonction retirée le 20/11 ; C-4 généralisation « sur un même cadre » à partir d'une paire mesurée ; C-5 « 10 % » sans « cadres différents » ; C-6 « un point de RA » pour un écart de deux sur la v9 ; C-7 « le plan n'y change rien » sur la fermeté réelle), 7 observations, test de glissance : 14 affirmations, 4 sans défense en l'état. Q-9 ouverte (FAQPage à suivre C-4, C-5). RELAIS → `tsa-redacteur`.
- 2026-12-11 · `tsa-redacteur` — passe finale (étape 5) et contrôles (étape 6), sur `919649b`. Fact-check soldé : C-1 à C-7 appliquées, O-1 à O-7 appliquées (O-6 étendue à « where a lot of the modern market lives » et au paragraphe « Note what these setups have in common », O-4 : « (2024) » retiré, O-5 : motif de Djokovic coupé) ; conclusion FR et EN bornée à la Blade 98 v10 et aux testeurs (même défaut que C-4). Aucune contestation. P1 acceptée (FR, H1 excepté, voir §6), P2 acceptée (liens sortants vers `guide-tension-cordage-tennis` et `how-to-choose-tennis-equipment`), P3 acceptée (5ᵉ question ajoutée au FR). **Écart de périmètre autorisé** : FAQPage JSON-LD FR et EN régénéré depuis la FAQ visible (autorisation de l'orchestrateur, ce seul bloc du `<head>`). Script `build-plan-cordage-figure.mts` : typographie FR (`16 × 19` insécable), titre accessible borné « Sur ces trois cadres » / « On these three frames » ; graphique régénéré. Aucune donnée, aucun index, ni `jauge-cordage-tennis` ni `guide-tension-cordage-tennis` touchés. Contrôles (worktree, après `npm run build`) : `type-check` exit 0 ; `build` exit 0 ; `audit:jsonld` « Conforme — 0 échec(s), 0 avertissement(s) » (37 FAQ, 182 questions) ; `audit:blog-funnel` « instrument A3 intact » ; `audit:blog-images` « images du blog conformes » (11 avertissements d'exceptions, aucun sur ces pages) ; `audit:claims` « Conforme — 0 échec(s) » (10 avertissements, aucun sur ces pages) ; `audit:comptages` « Conforme — 0 échec(s) » (12 avertissements, aucun sur ces pages) ; `redaction:valeurs` « 56 valeur(s) contrôlée(s), 0 écart(s) », exit 0 ; `build-plan-cordage-figure.mts --check` OK FR et EN ; `grep -rn "À SOURCER" public/blog public/en/blog` vide. Rendu Playwright (`channel: 'chrome'`, `next start` port 3217, arrêté par PID) : FR et EN, 1280 et 390 px, clair et sombre (classe `html.dark` posée à la main) : HTTP 200, aucun débordement horizontal de page (scrollWidth = largeur), couverture chargée, 2 schémas, aucune requête en erreur ; à 390 px les tableaux FR défilent dans leur conteneur `overflow-x-auto` (comme avant). Captures relues : graphique FR sombre 390 px et EN clair 390 px lisibles, page FR 390 px entière. Non vérifié : ces deux pages ne chargent pas `/js/theme.js`, le thème sombre n'y est donc jamais posé en conditions réelles (la légende de figure claire sur fond blanc n'apparaît qu'en sombre forcé) ; le chiffre « 98 raquettes sur 162 » (O-1) n'est pas couvert par `redaction:valeurs`. RELAIS → `tsa-pigiste` (fact-check court des phrases touchées).
- 2026-12-11 · `tsa-pigiste` — fact-check court sur `e9ddc57` (phrases touchées, FR et EN) : C-1 à C-7 et O-1 à O-7 appliquées comme annoncé ; conclusions, titre accessible du graphique, 5ᵉ question FAQ FR, liens sortants P2 conformes ; « 98 raquettes sur 162 » recompté dans `src/data` (162 fiches, 98 en 16x19) ; `audit:jsonld` conforme, 0 échec. 0 correction nouvelle : **SOLDÉ**. RELAIS → orchestrateur (PR, étape 7).
