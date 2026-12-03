# Tension de cordage : choisir sa tension de départ pour sa raquette (mise à jour du guide)

| Champ | Valeur |
|---|---|
| Slug FR / EN | `guide-tension-cordage-tennis` / `tennis-string-tension-guide` (mise à jour, pas de nouvel article) |
| Circuit | complet (mise à jour d'un article existant ; ligne du comité : « circuit complet ») |
| Branche | `agent/redaction/guide-tension-cordage-tennis-depart`, partie de `main` @ `c3915eb` |
| Ouvert le | 2026-12-03, par l'orchestrateur |
| Demande d'origine | Ligne `2026-W49-1` de « TSA · Idées d'articles » (score 4,2, rang 1). Pierre, 03/12/2026 : « connecte toi à ma feuille google sheets TSA et traite le sujet le plus pertinent de la liste en utilisant les éléments qui te sont proposés » |
| Dossier précédent | `docs/redaction/guide-tension-cordage-tennis.md` (ligne W46-1, PR #158, en ligne le 12/11/2026) : écart montants-travers, tension demandée contre tension du tamis. Ce dossier-ci ne refait pas ce travail. |
| Statut | PR #179 ouverte le 2026-12-03 (https://github.com/PleneufMC/Tennis-String-Advisor/pull/179), en attente du GO de Pierre ; **réalignée sur la fiche `wilson-blade-100-v10` (RA 61) le 03/12/2026** après la fusion de la PR #180 (section 5, FAQ, « L'essentiel », graphique ; lignes v10 au §2 et au §5) |
| Mise à jour planifiée | **2027-09-30** (fixée par `tsa-acquisition`, 2026-12-03) : revoir les deux exemples (Wilson Blade 100 v10, Babolat Pure Drive de 11ᵉ génération) et les tensions de pros datées ; plus tôt si une nouvelle génération de l'un des deux cadres sort, ou si une source datée rapporte un changement de consigne d'Alcaraz ou de Sinner |

### Ligne du comité, recopiée (source : feuille « Idées », 2026-W49-1, proposée le 2026-12-02 16:23)

- **Question** : Comment choisir une tension de départ pour sa raquette et son cordage, sachant que le tamis perd de la tension après la pose ?
- **Pourquoi** : Quatre types de sources indépendants portent le sujet : Forums FR (1), Forums EN (3), Reddit (3) et 2 vidéos de testeurs sur 2 chaînes. Requêtes Google « tension cordage tennis » et « tennis string tension ». Deux questions reviennent : la tension de départ pour une Blade 100 V10 ou une Pure Drive 2024, et la perte de tension après la pose. Le guide traite déjà la tension du tamis et l'écart montants-travers : on le complète au lieu d'écrire un second article. Audience GA4 et Search Console : NON DOCUMENTÉ. Aucun testeur ne donne de tension chiffrée.
- **Signaux** (signaux, pas des sources) :
  - https://forum.tennisplayer.net/forum/tennisplayer/1154-the-mystery-of-fading-string-tension
  - https://tt.tennis-warehouse.com/index.php?threads/ranking-tension-combination-by-launch-angle.806515/latest
  - https://tt.tennis-warehouse.com/index.php?threads/controlled-low-tension-poly-thats-comfortable.806561/latest
  - https://reddit.com/r/tennisracquets/comments/1xwhrre/wilson_blade_100_v10_string_and_tension/
  - https://reddit.com/r/10s/comments/1xyrgud/a5_vs_sync_strings_which_has_better_tension/
  - https://reddit.com/r/10s/comments/1y8q7o9/tension_rec_for_going_from_poly_to_syn_gut/
  - https://forums.tennis-classim.net/topic/49813-quel-tension-pour-babolat-pure-drive-2024/
  - Google : Quelle tension utilise Alcaraz ? ; Quelle est la tension de cordage de Roger Federer ? ; … de Rafael Nadal ? ; What is the best string tension for tennis? ; What tension does Carlos Alcaraz use? ; Is 55lbs tension a lot in tennis?
  - Testeurs YouTube (L3, intérêts déclarés) : @Tennisnerd https://www.youtube.com/watch?v=uB3uXPW5O3U (codes promo) ; @TennCom https://www.youtube.com/watch?v=E1Pl5d_8dC4 (affilié et vendeur Toroline) ; @RacketsRunnersVancouver https://www.youtube.com/watch?v=8BJq6dZXZUI (revendeur)
- **Avis du comité** : Acquisition 3/5, risque 4/5 — ajouter une section « tension de départ par raquette » (Blade 100 V10, Pure Drive 2024) exprimée en indice RCS, et la tenue de tension après la pose, en renvoyant vers combien-de-temps-dure-un-cordage. Pigiste 3/5, risque 3/5. Contradicteur 4/5, risque 2/5 — tension demandée, tension résiduelle et fermeté : établir un point de départ puis tester une seule variable ; afficher l'indice et son palier pour chaque montage calculable ; exclure une tension universelle et toute conversion automatique.
- **Garde-fous** : Pas de tension universelle ni de valeur par raquette sans source : partir de l'indice de fermeté et de son palier, tester une seule variable. Distinguer consigne, tension du tamis et sensation. Montants-travers : « aucune règle chiffrée n'existe ». Pas de conversion entre familles. Basse tension : aucune promesse pour le bras ; douleur persistante, voir un professionnel de santé. Pros : deux sources indépendantes, pas de pro stock comme repère. Forums : signaux. Testeurs L3 : chaîne, lien et intérêts, jamais une mesure. A5 contre Sync : NON DOCUMENTÉ.
- **Questions pour le pigiste** :
  - Quelle perte de tension après la pose est mesurée (TWU ou autre source primaire), par famille de cordage et sur quelle durée ?
  - Existe-t-il une tension de départ publiée par Wilson pour la Blade 100 V10 et par Babolat pour la Pure Drive 2024 (plage fabricant) ?
  - Quels indices RCS et paliers le configurateur donne-t-il pour ces deux cadres aux tensions de la plage fabricant ?
  - Les tensions d'Alcaraz et de Sinner sont-elles confirmées par deux sources indépendantes, et sur quel cadre ?
  - Existe-t-il une mesure comparable de tenue de tension entre Toroline A5 et un cordage Sync en full bed ?
- **Durée de vie** : Plusieurs années. Seuls les exemples de raquettes se datent à chaque génération.
- **Note de l'orchestrateur** : la base contient `wilson-blade-100-v9` et `babolat-pure-drive-standard` (génération à vérifier), pas de Blade 100 V10 nommée. Toute fiche à créer ou corriger relève de `tsa-core`, pas de cette PR.

> Règles : `docs/redaction/CHARTE.md`. Déroulé : `docs/redaction/README.md`.
> On n'écrit que dans ses sections ; on répond aux questions qui nous sont
> adressées au §4 ; chaque passage laisse une entrée au §7.

---

## 1. Brief SEO — `tsa-acquisition`

> Brief du 2026-12-03, `tsa-acquisition`. Périmètre : **mise à jour** de la paire en ligne, slugs inchangés. Seules les sections ajoutées ou modifiées sont décrites ; le reste du guide (version du 12/11/2026, PR #158) ne bouge pas. Les chiffres marqués « indicatif » sont des calculs de l'acquisition pour cadrer le brief : **ils ne s'écrivent pas avant d'être établis par le pigiste** (Q4, Q5).

### Requête et intention

- Requête principale FR : **« tension cordage tennis »** (inchangée : c'est la requête qui porte déjà la page, indice Google du 31/08/2026).
- Requête principale EN : **« tennis string tension »** (inchangée).
- Requêtes secondaires (nouvelles, celles que vise la mise à jour) :
  - FR : « quelle tension pour ma raquette », « tension de départ cordage », « tension Blade 100 », « tension Pure Drive », « quelle tension pour Babolat Pure Drive » (titre du fil Tennis-Classim de la ligne du comité), « tension cordage Alcaraz », « tension cordage Sinner » ;
  - EN : « what tension should I string my racquet », « Blade 100 v10 string tension », « Pure Drive string tension », « what tension does Alcaraz use », « is 55 lbs tension a lot » (questions Google relevées par le comité).
- Intention, en une phrase : **le joueur qui vient d'acheter ou de faire recorder une raquette précise veut savoir quelle tension demander la première fois, et comment l'ajuster ensuite sans se perdre**, sachant que le tamis ne gardera pas la consigne.

### Durée de vie (evergreen d'abord, charte §1)

- Durée de vie attendue : **des années** pour la méthode (plage du fabricant, indice de fermeté, une seule variable) ; **une génération de raquette** (deux à trois ans) pour les deux exemples ; **quelques mois** pour les tensions de pros, datées à la source.
- Pourquoi : la question « quelle tension pour ma raquette » se repose à chaque achat et à chaque recordage ; seuls les exemples vieillissent. Les deux cadres nommés sont les plus demandés dans les signaux du comité et parmi les plus vendus ; ils servent d'exemple, l'article ne devient pas une page produit.
- Année dans le titre ou le slug : **non**. Mais des générations entrent dans le texte (Blade 100 v10, Pure Drive de 11ᵉ génération) → **date de mise à jour planifiée fixée en en-tête : 2027-09-30**, et plus tôt à la sortie d'une nouvelle génération de l'un des deux cadres ou au prochain changement de cadre ou de tension d'Alcaraz ou de Sinner rapporté par une source datée.

### SERP observée

**Relevé impossible sur Bing et Google le 2026-12-03** : `bing.com/search?q=tension+cordage+tennis` renvoie une page « Aucun résultat » au client automatisé, `google.com/search` une page de restriction d'accès, `html.duckduckgo.com` (dérivé de Bing) une page anti-robot. Arrêt à la première réponse, sans nouvelle tentative (charte F9). **À refaire à la main par Pierre**, ou dès que Bing Webmaster Tools et Search Console seront branchés. Faute de mieux, relevé par l'outil de recherche de la session (moteur non nommé, résultats américains) : **un indice, pas une SERP de Bing ni de Google.**

| Moteur | Date | Requête exacte | Rang | Résultat | Ce qu'il couvre | Ce qu'il rate |
|---|---|---|---|---|---|---|
| Bing | 2026-12-03 | tension cordage tennis | — | refus (« Aucun résultat ») | — | — |
| Google | 2026-12-03 | tension cordage tennis | — | refus (page de restriction) | — | — |
| outil de session | 2026-12-03 | tension cordage tennis | 1 | wilson.com/fr-fr, « Quelle tension de cordage dois-je utiliser sur ma raquette de tennis ? » | conseil de fabricant | **URL en 404 à l'ouverture** le même jour : le premier résultat est mort |
| outil de session | 2026-12-03 | tension cordage tennis | 2 | decathlon.fr, « Quelle tension choisir pour le cordage de sa raquette » | fourchette 22-25 kg selon profil et cordage (extrait) | ni le cadre, ni la perte après pose, ni la fermeté du montage |
| outil de session | 2026-12-03 | tension cordage tennis | 3 | tecnifibre.com, « Quelle tension pour votre cordage : nos conseils » | conseil de fabricant de cordage | idem, et intérêt de vendeur |
| outil de session | 2026-12-03 | tension cordage tennis | 4 | Wikipedia, « Strings (tennis) » | encyclopédique | aucune méthode de choix |
| outil de session | 2026-12-03 | tension cordage tennis | 5 | tennismajors.com, « Les tests de Seb #3 : la tension du cordage » | test d'un joueur | une sensation, pas une méthode |
| outil de session | 2026-12-03 | tennis string tension guide what tension should I string my racquet | 1-5 | wilson.com (5 versions locales), Tennis Warehouse « How to Choose Tennis String Tension », tenniscompanion.org, Cross « StringTension.pdf », LTA | TW, non daté : **partir du milieu de la plage du cadre, polyester 2 lb plus bas** ; plus bas = puissance, plus haut = contrôle | TW ne parle ni de la perte après pose ni du bras ; personne ne relie la tension à la fermeté du **montage complet** (cadre et cordage) |
| outil de session | 2026-12-03 | Wilson Blade 100 v10 string tension recommended | 1-5 | Tennis Express (×3), Sports Basement, Tennis Warehouse | la plage du fabricant (47-57 lb) sur des fiches de revendeur | aucune page ne dit quoi faire à l'intérieur de la plage |
| outil de session | 2026-12-03 | quelle tension pour Babolat Pure Drive 2024 cordage | 1-5 | babolat.com (pages catalogue), Tennis Express (×4) | catalogue | **aucune réponse éditoriale en français** : la requête du fil Tennis-Classim n'a pas de page qui y réponde |

Lecture : la SERP répète deux règles (« milieu de la plage », « polyester un peu plus bas ») et une fourchette générique de 22-25 kg ; les requêtes par cadre ne ramènent que des fiches de revendeurs. **L'espace libre est la réponse par raquette, chiffrée en fermeté.**

### Angle différenciant

1. **La plage du fabricant comme point de départ, l'indice RCS comme lecture.** Pour chaque cadre d'exemple : la plage imprimée (sourcée), son milieu, et l'indice RCS et son palier aux bornes et au milieu, avec deux ou trois cordages de la base (le polyester médian proposé en 1,25 déjà publié dans le guide, un multifilament, un polyester souple). Personne dans la SERP ne montre que **le même milieu de plage ne donne pas la même fermeté** d'un cadre à l'autre. Indicatif, à établir (Q4) : polyester médian (215,5 lb/in) à 22 kg → indice ≈ 30 sur la fiche Blade 100 v9 (RA 67), ≈ 31 sur la Pure Drive 2025 (RA 69) ; à 24 kg la Pure Drive atteint ≈ 32, le seuil d'alerte bras sensible. Si c'est confirmé, c'est un constat à écrire tel quel (charte F7), montage nommé, sans conseil de santé.
2. **La méthode « un point de départ, puis une seule variable »**, déjà amorcée dans la conclusion du guide, devient une section : consigne de départ, trois séances, une seule modification (tension **ou** cordage), noter la consigne, pas la sensation de la veille. Renvoi vers le protocole de `comparer-deux-montages-cordage-tension#protocole` pour qui veut mesurer.
3. **Les pros nommés, datés et lus correctement** (charte §1 et F4 v1.3, décision de Pierre du 23/11/2026) : Alcaraz et Sinner en accroche du « point de départ », avec la date de chaque source, leur désaccord quand il existe (Sinner 28 ou 29 kg selon la source au 12/11/2026, F35-F36 du dossier précédent) et la réserve « pro stock » pour le cadre. Le message : leur consigne est un point de départ **pour leur cadre**, comme la vôtre pour le vôtre.
4. **Ce que la SERP affirme sans source** et que le guide ne reprend pas : « polyester 2 lb plus bas » (TW, revendeur, non daté) s'écrit comme l'usage d'un revendeur, attribué, jamais comme une règle (F3) ; la fourchette 22-25 kg universelle ne s'écrit pas.

**Arbitrage de règle, signalé** : le garde-fou du comité dit « Pros : deux sources indépendantes ». La charte v1.3 (23/11/2026) dit « une source datée suffit ». **La charte prime** (elle est postérieure et validée par Pierre) ; le rédacteur suit F4 v1.3 : une source datée, et le désaccord dit s'il y en a deux.

### Cannibalisation

| Article existant | Requête proche | Décision (lier · fusionner · différencier) |
|---|---|---|
| `guide-tension-cordage-tennis` / `tennis-string-tension-guide` | tension cordage tennis | **c'est la page mise à jour** ; aucun nouvel article (décision du comité, confirmée) |
| `combien-de-temps-dure-un-cordage` §6 `#cordage-neuf` / `how-long-do-tennis-strings-last` §6 `#new-strings` | perte de tension après la pose ; faut-il corder plus tendu | **différencier et lier.** Le §6 traite déjà en détail les trois tensions, les trois moments, la compensation introuvable, le pré-étirage et polyester contre multifilament. Le guide n'en reprend **aucun chiffre nouveau** : deux phrases (vous jouez toujours sur un tamis qui a déjà perdu une partie de la consigne ; la tension de départ en tient donc déjà compte, aucune compensation chiffrée n'existe) et un lien vers `#cordage-neuf`. Le guide garde ce qu'il a déjà (−30 / −40 % à la pose, §2). Le guide répond à « quelle consigne demander », l'article durée à « ce qui arrive ensuite ». |
| `comparer-deux-montages-cordage-tension` / `compare-two-string-setups-same-tension` | même tension, fermeté différente ; changer un paramètre à la fois | **différencier et lier.** Il possède le protocole de mesure (`#protocole`) et la perception des écarts (`#perception`). Le guide donne la méthode courte du joueur sans instrument et renvoie au protocole. **Écart à corriger** : sa FAQ dit « Nous ne publions aucune tension de joueur sans deux sources indépendantes », contraire à la charte v1.3 et à ce que le guide va publier. Proposition au rédacteur : corriger cette phrase dans la même PR (FR et EN), sinon les deux pages se contredisent. |
| `tension-cordage-hiver` / `tennis-string-tension-cold-weather` | tension cordage hiver | **lier** seulement (la saison ajuste un point de départ, elle ne le fixe pas) |
| `cordage-tennis-chaleur` / `tennis-strings-heat-tension` | tension et chaleur | **lier** seulement ; aucun chiffre repris (garde-fou du dossier précédent) |
| `cordage-tennis-elbow`, `cordage-polyester-tennis-elbow` (et EN) | tension et bras | **lier** depuis la phrase de mise en garde existante ; aucune tension « pour le bras » |
| `challengers-sinner-alcaraz-2026` (et pendant EN, s'il existe) | matériel d'Alcaraz et de Sinner | **lier** dans les deux sens ; vérifier que les tensions citées concordent (Q7) |

### Balises proposées

Le title actuel FR fait 96 caractères et l'EN 89 : les deux dépassent 60 et sont tronqués. La mise à jour est l'occasion de les ramener sous 60 en gardant la requête en tête. Slugs, canonical et URL **inchangés**.

| | FR | EN |
|---|---|---|
| title (60 caractères au plus) | `Tension cordage tennis : quelle tension pour votre raquette` (59) | `Tennis String Tension: Where to Start for Your Racquet` (54) |
| meta description (155 au plus) | `Tension cordage tennis : partez de la plage de votre raquette, lisez la fermeté avec l’indice RCS, changez une chose à la fois. Blade 100, Pure Drive.` (150) | `Tennis string tension: start from your racquet’s range, read firmness with the RCS index, change one thing at a time. Examples: Blade 100, Pure Drive.` (150) |
| H1 | `Tension de cordage : quelle tension de départ pour votre raquette, et comment l'ajuster` | `Tennis String Tension: Where to Start for Your Racquet, and How to Adjust It` |
| slug | `guide-tension-cordage-tennis` (inchangé) | `tennis-string-tension-guide` (inchangé) |

Note on-page pour l'étape 4b : le `<head>` actuel porte `hreflang="fr"` et `"en"` sans `x-default` ; à aligner (`fr-FR`, `en-US`, `x-default` vers le FR) à la passe on-page. La description du JSON-LD, `og:` et `twitter:` suivent la meta.

### Plan proposé (H2, H3) — sections ajoutées ou modifiées seulement

0. **Sommaire et « L'essentiel »** (modifiés) : une puce de plus en tête, qui donne la réponse en deux phrases (charte §1) : partir du milieu de la plage imprimée sur votre cadre, lire l'indice de fermeté de ce montage, puis changer une seule chose ; les pros font pareil, avec leur propre cadre. La puce « Les tensions des pros ne se transposent pas » est réécrite (pros nommés, datés).
1. **H2 nouveau, après le §4 actuel : « 5. Votre tension de départ, raquette par raquette »**
   - H3 5.1 « Partez de la plage imprimée sur votre cadre » : où la lire (col ou cœur du cadre, fiche du fabricant) ; l'usage du milieu de plage et celui « polyester un peu plus bas », attribués à leur auteur (TW, revendeur), pas comme une règle.
   - H3 5.2 « Deux exemples : Wilson Blade 100 v10 et Babolat Pure Drive » : tableau par cadre — plage du fabricant (lb et kg), son milieu, RA de la fiche du site, indice RCS et palier aux bornes et au milieu pour deux ou trois cordages de la base. Une phrase de lecture par cadre (constat F7). Si la Blade 100 v10 n'est pas dans la base à la rédaction : le tableau porte la fiche du site (v9) **en le disant**, la plage v10 en texte, et rien qui prête à la v10 le RA de la v9 (Q3).
   - H3 5.3 « Puis une seule variable à la fois » : la méthode en quatre temps ; lien vers le protocole de mesure (`comparer-deux-montages…#protocole`) et vers le configurateur.
   - H3 5.4 « Et la tension perdue après la pose ? » : deux ou trois phrases, renvoi vers `combien-de-temps-dure-un-cordage#cordage-neuf` (voir cannibalisation). Aucun nouveau chiffre de perte.
   - H3 5.5 « Les tensions d'Alcaraz et de Sinner : un point de départ, pour leur cadre » : consigne, cordage, date et source de chacun ; désaccord dit ; réserve pro stock ; aucune transposition.
2. **FAQ (devient 6)** — modifiée : la question « Faut-il copier la tension d'un joueur pro ? » est réécrite (joueurs nommés, datés, réponse « non, mais elle illustre la méthode ») ; **deux questions ajoutées** : « Quelle tension pour une Wilson Blade 100 ? » et « Quelle tension pour une Babolat Pure Drive ? » (réponse en deux phrases : plage, milieu, indice et palier avec le cordage de référence). FAQPage FR et EN mis à jour mot pour mot.
3. **Conclusion** (modifiée) : une première puce « Vous découvrez votre raquette ».
4. **Transparence et sources** (modifiées) : sources des plages, des tensions de pros, date du relevé.

Limite de taille : une modification d'article existant reste sous la limite de 400 lignes par PR (`CLAUDE.md` §5 ter) ; si la paire FR + EN la dépasse, le rédacteur le dit dans la PR.

### Maillage

- **Entrants** (posés par le rédacteur) :
  - `combien-de-temps-dure-un-cordage.html`, §6, fin du passage « Faut-il corder plus tendu pour compenser ? » → ancre « choisir sa tension de départ » vers `guide-tension-cordage-tennis.html#tension-depart` ; EN `how-long-do-tennis-strings-last.html#new-strings` → « choosing your starting tension » vers `#starting-tension` ;
  - `comparer-deux-montages-cordage-tension.html`, FAQ « La tension d'un joueur professionnel vaut-elle pour ma raquette ? » (réponse à corriger, voir cannibalisation) → « les tensions d'Alcaraz et de Sinner, datées » vers `#tension-depart` ; EN idem ;
  - `challengers-sinner-alcaraz-2026.html` (et EN s'il existe) → « leur tension de cordage » vers la section 5.5.
- **Sortants** :
  - **configurateur dans le corps, en 5.2 et 5.3** : FR `href="/configurator"`, EN `href="/en/configurator"` (jamais `.html`, jamais `rel="noreferrer"` ni `referrerpolicy`, règle A3) ;
  - fiches : `/racquets/wilson-blade-100-v9` (ou la v10 si `tsa-core` l'a créée), `/racquets/babolat-pure-drive-standard` ; EN `/en/racquets/<id>.html` ; fiches des cordages du tableau ;
  - articles : `combien-de-temps-dure-un-cordage#cordage-neuf`, `comparer-deux-montages-cordage-tension#protocole`, `tension-cordage-hiver`, `challengers-sinner-alcaraz-2026` ; pendants EN.
- Ancres à créer : `id="tension-depart"` (FR), `id="starting-tension"` (EN) sur le nouveau H2.

### Questions de faits pour le pigiste

Celles du comité, reprises et précisées ; les deux premières sont bloquantes pour 5.2.

- **Q1. Plage du fabricant, Blade 100 v10.** Wilson (L0) publie-t-il une plage pour la Blade 100 v10 ? Tennis Warehouse (L2, fiche WB1001, lue le 2026-12-03) écrit « Tension range 47 to 57 pounds, optimum 52 pounds » et « Stiffness: 61 ». Confirmer au fabricant si possible ; dire d'où vient l'« optimum ». Date de sortie de la v10.
- **Q2. Plage du fabricant, Pure Drive.** La « Pure Drive 2024 » des forums est-elle la Pure Drive de 11ᵉ génération vendue comme « 2025 » (fiche du site : `babolat-pure-drive-standard`, « Standard (2025) », RA 69) ? Plage Babolat (L0) ; TW et TW Europe (L2) écrivent 46-55 lb, 20-24 kg (extraits de moteur, **pages non ouvertes** : à ouvrir).
- **Q3. Base contre v10 (pour `tsa-core`).** La base n'a pas de Blade 100 v10 ; la fiche v9 porte RA 67, TW donne 61 pour la v10. Écart à signaler à `tsa-core` (création de fiche hors de cette PR). En attendant, quelle fiche le tableau peut-il porter, et sous quel libellé ?
- **Q4. Indices RCS.** Pour chaque cadre retenu (fiche de la base), indice et palier aux deux bornes et au milieu de la plage du fabricant (arrondis au kg et en lb), avec : le polyester médian proposé en 1,25 (215,5 lb/in, F32-F33 du dossier précédent), un multifilament de la base (au choix du pigiste, rigidité alignée TWU de préférence, marqué †) et le Yonex Poly Tour Air. Lignes `valeurs-produit` prêtes pour `npm run redaction:valeurs`. Position par rapport aux seuils 32 et 35, relus dans `src/lib/advanced-rcs.ts`.
- **Q5.** L'usage « milieu de la plage ; polyester ou kevlar 2 lb plus bas ; poly d'un hybride ≈ 5 % plus bas » (TW, « How to Choose Tennis String Tension », non daté, L2) : existe-t-il une source primaire (fabricant, TWU) ? Sinon, statut **signal**, écrit comme l'usage d'un revendeur. Wilson conseille déjà ≈ 1 kg (2 lb) de moins pour le polyester (fait du dossier `combien-de-temps-dure-un-cordage`) : même règle, deux auteurs, aucune mesure ?
- **Q6. Tensions d'Alcaraz et de Sinner** (charte F4 v1.3 : une source datée suffit, le désaccord se dit). Valeur, cordage, cadre, tournoi, date, source. Partir de F35-F37 du dossier précédent (Tennisnerd 25/08/2026 ; Puntodebreak 02/02/2026) et chercher plus récent (Tennisnerd, aperçu matériel des ATP Finals, `tennisnerd.net/?p=70621`, qui donnerait Alcaraz « around 24 kg », extrait non ouvert). Alcaraz : RPM Blast ou RPM Team ? Réserve pro stock pour les deux cadres.
- **Q7.** Les tensions citées dans `challengers-sinner-alcaraz-2026` concordent-elles avec Q6 ? Sinon, signaler l'écart (correction dans cette PR ou circuit court).
- **Q8. Perte de tension après la pose** (question 1 du comité). Aucun nouveau fait n'est demandé : le guide renvoie au §6 de l'article durée. Confirmer seulement que les deux phrases de 5.4 sont couvertes par les faits déjà publiés (Cross et Bower ; compensation introuvable au 21/11/2026).
- **Q9. Toroline A5 contre Sync** (question 5 du comité) : NON DOCUMENTÉ selon le comité ; ne pas chercher davantage. L'article n'en parle pas.
- **Q10. Testeurs YouTube** de la ligne du comité : aucun ne donne de tension chiffrée (comité). Ne pas les citer, sauf fait daté utile ; jamais comme mesure.

### Visuels suggérés

- **Couverture** : **inchangée** (`en-tete-tension-cordeur.webp`, Pexels).
- **Corps (nouveau, obligatoire : les deux pages figurent dans `scripts/qa-blog-images.exceptions.json`, et l'exception tombe dès que l'article est modifié)** : un graphique généré par script (`scripts/blog-covers/`, voie 2), « même milieu de plage, deux fermetés » : pour chaque cadre, une barre horizontale de la plage du fabricant (kg), avec l'indice RCS du polyester médian aux bornes et au milieu, sur le fond des paliers (Confortable, Standard, Ferme, Très ferme) et les lignes 32 et 35. Chaque chiffre vient de Q1, Q2 et Q4. FR et EN, thème clair et sombre.
- **Option** : photo de joueur sous licence (Wikimedia Commons) pour 5.5, Alcaraz ou Sinner en match, légende qui, où, quand (charte §4, voie 1). Jamais une image générée d'un joueur.

---

## 2. Dossier de faits — `tsa-pigiste`

Niveaux : **L0** constructeur · **L1** laboratoire (TWU) · **L2** revendeur ·
**L3** test publié, presse · **L4** forum (signal seulement) · **MÉD** source
médicale ou étude publiée · **BASE** `src/data/`.
Statuts : **confirmé** · **divergent** (→ `tsa-core`) · **introuvable** · **signal**.

> Dossier du 2026-12-03, `tsa-pigiste`. Base lue au commit `e749736`. Les faits
> F1 à F38 du dossier précédent (`guide-tension-cordage-tennis.md` §2) restent
> valables sauf mention contraire ci-dessous ; ce dossier ne les recopie pas et
> s'y réfère par « D1-Fn ». Numérotation propre à ce dossier : T1 à T33.

### Réponses aux questions du brief (synthèse)

| Q | Réponse | Statut | Faits |
|---|---|---|---|
| **Q1** Plage Blade 100 v10 | **47-57 lb, « optimum 52 lb »** chez Tennis Warehouse (L2, page ouverte), qui ne dit pas d'où vient l'optimum. **Wilson (L0) non lu** : wilson.com a répondu 429 (arrêt, F9). Un extrait de moteur prête à la page Wilson NZ « 50-60 lb, optimum 55 » : **non ouvert, donc signal**, mais il suffit à ne pas écrire 47-57 comme « la plage Wilson ». Sortie de la gamme v10 : **15/04/2026** (communiqué Wilson). | **divergent** (L2 confirmé, L0 introuvable, signal contraire) | T1-T5 |
| **Q2** Plage Pure Drive | La « Pure Drive 2024 » des forums n'a pas de fiche à ce nom : la génération courante est la **Gen11**, vendue « 2025 » par TW (« This model is version 11 »). **Babolat (L0, page ouverte) : 21-25 kg / 46-55 lb**, cordage conseillé RPM Blast / RPM Power. TW : 46-55 lb, « optimum 51 ». Concordance L0-L2. Babolat annonce **RA 72 ± 3** ; TW et la base : 69. | **confirmé** (plage) ; RA : divergence documentée | T6-T10 |
| **Q3** Base contre v10 | Pas de Blade 100 v10 dans la base (seulement `wilson-blade-100-v9`, RA 67). TW : RA 61 pour la v10. Le tableau 5.2 peut porter la fiche v9 **libellée « fiche du site : Blade 100 v9, RA 67 »** et la plage v10 en texte, sans prêter le RA 67 à la v10. Écart à `tsa-core` (tableau Divergences). | **divergent** → `tsa-core` | T4, T11 |
| **Q4** Indices RCS | Calculés (T12-T19). Lecture courte : **au milieu de la plage, le polyester proche de la médiane donne 31 (Ferme) sur la fiche Blade v9 à 52 lb et 32 (Ferme, seuil bras sensible atteint) sur la Pure Drive à 23 kg** ; multifilament X-One Biphase † 26 (Standard) sur les deux ; Poly Tour Air † 25 (Standard). Le seuil 35 n'est atteint par aucun de ces trois cordages dans les plages. | **confirmé** (BASE) | T12-T19 |
| **Q5** « Milieu de plage ; poly 2 lb plus bas ; hybride −5 % » | Page TW ouverte : **les trois consignes y sont, sans date, sans auteur nommé (« Tennis Warehouse Staff »), sans mesure** ; seule justification : la raideur du polyester. Wilson donne « 2 lb (1 kg) de moins » pour le polyester, motif la raideur (D-durée F18). Deux auteurs, aucune mesure, aucune source primaire (TWU, fabricant avec essai). | **signal** (usage de revendeur et de fabricant, attribué) | T20-T21 |
| **Q6** Alcaraz, Sinner | **Alcaraz** : RPM Team 1,30, « around 25/23 kg » (Tennisnerd, 25/08/2026) ; même cordage et 25/23 kg dans le tableau de l'aperçu des ATP Finals (Tennisnerd, 12/11/2026), cadre Pure Aero 98 ; 25 kg à l'Open d'Australie 2026 (Puntodebreak, 02/02/2026, d'après un compte X). **Sinner** : Hawk Touch, 28 kg (Tennisnerd, 25/08/2026 et profil mis à jour le 04/05/2026 : « around 28 kg or 61 lbs ») ; **29 kg** à l'Open d'Australie 2026 (Puntodebreak). Sinner absent de l'aperçu ATP Finals (« sidelined »). **RPM Team, pas RPM Blast**, pour Alcaraz depuis au moins le 25/08/2026. | **confirmé** (une source datée, F4 v1.3) ; **désaccord dit** pour Sinner (28/29) | T22-T28 |
| **Q7** Concordance `challengers-sinner-alcaraz-2026` | L'article (FR et EN) **ne donne aucune tension de Sinner ni d'Alcaraz** : seulement celles des six challengers (« 59/56 lbs », « 24/25 kg »…), sans source visible. Pas de contradiction avec Q6. Hors périmètre : ces tensions de challengers ne sont pas vérifiées ici (signal). | **confirmé** (pas d'écart) ; signal hors périmètre | T29 |
| **Q8** Perte après la pose | Les deux phrases de 5.4 sont couvertes : chute de 30 % (nylon) à 40 % (polyester) juste après la pose (D1-F1, D1-F2 ; dossier durée F4) ; **compensation chiffrée introuvable** au 21/11/2026 (dossier durée F20). Ancres `#cordage-neuf` et `#new-strings` présentes. Aucun fait nouveau. | **confirmé** | T30 |
| **Q9** A5 contre Sync | NON DOCUMENTÉ (comité) ; non cherché, sur consigne. | **introuvable** (non cherché) | — |
| **Q10** Testeurs YouTube | Non rouverts : aucun fait daté utile au plan du brief. Ne pas citer. | — | — |

### Faits

| # | Énoncé | Valeur | Niveau | Source (URL ouverte) | Consulté le | Extrait verbatim (25 mots au plus) | Recoupement | Base TSA | Statut |
|---|---|---|---|---|---|---|---|---|---|
| T1 | Plage de tension de la Wilson Blade 100 v10, et « optimum » | 47-57 lb ; optimum 52 lb | L2 (Tennis Warehouse, fiche WB1001, non datée) | https://www.tennis-warehouse.com/Wilson_Blade_100_v10/descpage-WB1001.html | 2026-12-03 | « Tension range 47 to 57 pounds, optimum 52 pounds. » ; tableau : « String Tension: 47-57 pounds » | L0 non lu (T3) ; second revendeur refusé (T5) ; la page ne dit pas d'où vient l'optimum (moyenne arithmétique de 47 et 57) | aucune plage de tension n'est stockée pour les raquettes | **confirmé L2 seulement** ; à écrire « selon Tennis Warehouse », jamais « plage Wilson » |
| T2 | Specs TW de la Blade 100 v10 (identifient la génération) | 100 in² ; 318 g cordée ; 4 pts HL ; swingweight 319 ; **RA 61** ; 16 × 19 | L2 (idem T1) | idem T1 | 2026-12-03 | « Stiffness: 61 » ; « For 2026, Wilson adds StableFeel+ technology » | — | fiche v9 : RA 67, 300 g, 16 × 19 | confirmé (L2) ; **génération v10 établie** (« For 2026 », StableFeel+) |
| T3 | Page Wilson (L0) de la Blade 100 v10 | — | L0 | https://www.wilson.com/en-us/products/blade-100-v10-tennis-racket-wr20820 ; https://nz.wilson.com/products/blade-100-v10-tennis-racket ; https://au.wilson.com/products/blade-100-v10-tennis-racket (adresses trouvées par moteur) | 2026-12-03 | — | — | — | **introuvable : HTTP 429 sur les trois**, arrêt sans nouvelle tentative (F9). À relire à la main par Pierre, ou sur l'étiquette du cœur du cadre |
| T4 | Extrait de moteur sur la page Wilson NZ : plage « 50 to 60 lb, 55 lb optimum » ; page AU de la Blade 100L v10 : même plage, 52 lb par défaut | 50-60 lb ; 55 | L4 de fait (extrait de moteur, page non ouverte) | — (pages en 429, T3) | 2026-12-03 | — (pas d'extrait lu sur la page) | contredit T1 de 3 lb aux deux bornes | — | **signal** : empêche d'attribuer 47-57 à Wilson ; ne s'écrit pas |
| T5 | Second revendeur pour la plage Blade 100 v10 | — | L2 | https://www.merchantoftennis.com/collections/newest/products/wilson-blade-100-v10 (429) ; https://tennisexpress.com/products/blade-100-v10-tennis-racquet (403) | 2026-12-03 | — | — | — | **refus d'accès** (F9), arrêt |
| T6 | Sortie de la gamme Blade v10 | 15/04/2026 ; huit modèles dont la Blade 100 ; 289 à 299 $ | L0 (communiqué Wilson, PR Newswire, Chicago) | https://www.prnewswire.com/news-releases/wilson-introduces-blade-v10--the-most-played-racket-on-tour-302742439.html | 2026-12-03 | « Blade v10 will be available in-store and online at wilson.com starting today » (daté « CHICAGO, April 15, 2026 ») | T2 (« For 2026 ») | — | confirmé ; le communiqué ne donne **aucune spec** de la Blade 100 |
| T7 | Plage de tension Babolat de la Pure Drive Gen11, cordage conseillé | **21-25 kg / 46-55 lb** ; RPM Blast / RPM Power | L0 (babolat.com, fiche « Pure Drive Gen11 Unstrung » 101553) | https://www.babolat.com/us/pure-drive-gen11-unstrung/101553.html | 2026-12-03 | « Tension Recommended » « 21-25 Kg / 46-55 Lbs » ; « Recommended String » « RPM Blast / RPM Power » | T8 (même plage en lb) | — | **confirmé** |
| T8 | Plage et « optimum » TW de la Pure Drive 2025 | 46-55 lb ; optimum 51 lb | L2 (TW, fiche BPD25R) | https://www.tennis-warehouse.com/Babolat_Pure_Drive_2025/descpage-BPD25R.html | 2026-12-03 | « Tension range 46 to 55 pounds, optimum 51 pounds. » | T7 | — | confirmé ; optimum = valeur TW, non Babolat |
| T9 | La « 2025 » de TW est la 11ᵉ génération ; specs TW | « version 11 » ; 100 in² ; 318 g cordée ; swingweight 317 ; **RA 69** ; 16 × 19 | L2 (idem T8) | idem T8 | 2026-12-03 | « This model is version 11 » ; « For 2025, Babolat enhances comfort with an updated version of NF2 Tech » | T7 (Gen11) | fiche `babolat-pure-drive-standard` « Standard (2025) », RA 69, 300 g, 16 × 19 | confirmé : **la « Pure Drive 2024 » des forums n'est pas une génération établie** ; la fiche du site est la Gen11 |
| T10 | RA déclaré par Babolat pour la Pure Drive Gen11 | **72 ± 3** ; 300 g ± 7 non cordée ; 320 mm ± 7 | L0 (idem T7) | idem T7 | 2026-12-03 | « Stiffness (RA) » « 72 +/- 3 » | T9 : 69 (TW) ; commentaire de la base : « RA 72 -> 69 (révisé par TWE le 02/04/2025) » | 69 | **divergent documenté** (la base a choisi la valeur relevée par le revendeur ; 69 est dans la tolérance déclarée) → `tsa-core` pour information |
| T11 | Fiche de la base pour la Blade 100 | seule fiche : `wilson-blade-100-v9`, RA 67, 300 g, 100 in², 16 × 19 ; **aucune v10** | BASE | `src/data/racquets-database.ts` | 2026-12-03 (`e749736`) | — | T2 : RA 61 pour la v10 | oui | **divergent** → `tsa-core` (création de fiche hors de cette PR) |
| T12 | Formule, paliers et seuils relus | inchangés depuis D1-F31 : `calculateRCS` (+0,5 pt par kg) ; paliers < 20 / 20-24 / 25-29 / 30-34 / ≥ 35 ; `ARM_ALERT_RCS = { sensitive: 32, standard: 35 }` | BASE | `src/data/strings-database.ts` ; `src/lib/advanced-rcs.ts` | 2026-12-03 (`e749736`) | — | D1-F31 | oui | confirmé |
| T13 | Polyesters de la base qui proposent la jauge 1,25 : quartiles de la rigidité de fiche | **76 fiches** ; Q1 205,0 · **médiane 215,25** · Q3 230,1 lb/in | BASE (calcul) | `src/data/strings-database.ts` | 2026-12-03 (`e749736`) | — | D1-F32 donnait 75 fiches et 215,5 le 12/11 : **la base a gagné une fiche** | — | confirmé ; **le guide en ligne cite 215,5** (une occurrence en FR, une en EN) : à mettre à 215,25 s'il garde la médiane (point glissant) ; les indices de la médiane n'en changent pas sur les montages de D1-F33 |
| T14 | Cordages retenus pour le tableau 5.2 | polyester proche de la médiane : **Luxilon 4G Soft 217,2 †** (Hyper-G 218,3 † donne les mêmes indices) ; multifilament : **Tecnifibre X-One Biphase 166,9 †** ; polyester souple : **Yonex Poly Tour Air 154,9 †** | BASE | `src/data/strings-database.ts` ; `src/data/string-stiffness-provenance.ts` (statut `appliquee` pour les trois) | 2026-12-03 | — | — | oui | confirmé ; † = rigidité alignée sur TWU, « mesuré » permis (F7). La médiane (215,25) n'est pas un produit : `redaction:valeurs` ne la contrôle pas, d'où le cordage nommé |
| T15 | Indices, fiche Blade 100 v9 (RA 67), plage TW 47-57 lb (21,3 / 23,6 / 25,9 kg) | médiane 215,25 : **30 / 31 / 32** · 4G Soft † : **30 / 31 / 33** · X-One Biphase † : **25 / 26 / 27** · Poly Tour Air † : **24 / 25 / 26** | BASE (calcul `calculateRCS`) | idem T12 | 2026-12-03 | — | `redaction:valeurs` (bloc ci-dessous) | oui | confirmé. Paliers : médiane et 4G Soft Ferme partout ; X-One Standard ; Poly Tour Air Confortable à 47 lb, Standard ensuite |
| T16 | Même fiche, aux kilos ronds 21 / 22 / 23 / 24 / 26 | médiane : 30 / 30 / 31 / 31 / 32 · 4G Soft † : 30 / 31 / 31 / **32** / 33 · X-One † : 25 / 25 / 26 / 26 / 27 · Poly Tour Air † : 23 / 24 / 24 / 25 / 26 | BASE (calcul) | idem | 2026-12-03 | — | idem | oui | confirmé ; **piège d'arrondi** : le milieu 52 lb (23,6 kg) donne 31 avec la 4G Soft, mais « 24 kg » donne 32. Écrire la tension exacte du calcul |
| T17 | Indices, fiche Pure Drive Gen11 (RA 69), plage Babolat 21 / 23 / 25 kg | médiane : **31 / 32 / 33** · 4G Soft † : **31 / 32 / 33** · X-One † : **25 / 26 / 27** · Poly Tour Air † : **24 / 25 / 26** | BASE (calcul) | idem | 2026-12-03 | — | mêmes valeurs aux bornes en lb (46 / 50,5 / 55 lb) | oui | confirmé. Polyester proche de la médiane : Ferme sur toute la plage ; **seuil bras sensible (32) atteint dès le milieu de plage**, dépassé à 25 kg (33) ; seuil 35 non atteint |
| T18 | Même fiche, aux kilos ronds 22 et 24 | médiane et 4G Soft : 31 et 32 · X-One : 26 et 27 · Poly Tour Air : 25 et 26 | BASE (calcul) | idem | 2026-12-03 | — | indicatif du brief (« ≈ 31 à 22 kg », « ≈ 32 à 24 kg ») : **confirmé** | oui | confirmé |
| T19 | « Même milieu de plage, deux fermetés » : à **la même tension**, les deux fiches diffèrent de 0 à 1 point (RA 67 contre 69 : +0,68 pt avant arrondi) ; leurs milieux de plage ne sont **pas** la même tension (23,6 kg pour la Blade selon TW, 23 kg pour la Pure Drive selon Babolat) | à 23 kg : Blade v9 31 / Pure Drive 32 (médiane) ; à 24 kg : 31 / 32 | BASE (calcul) | idem | 2026-12-03 | — | — | oui | confirmé ; le titre de graphique « même milieu de plage » est **inexact** : écrire « même tension, deux fermetés » ou « chaque cadre à son milieu de plage » |
| T20 | Usage de revendeur : milieu de la plage ; polyester ou kevlar 2 lb sous le milieu ; poly d'un hybride ≈ 5 % plus bas | consignes | L2 (TW, « How to Choose Tennis String Tension », « Tennis Warehouse Staff », non daté) | https://www.tennis-warehouse.com/learning_center/gear_guides/tennis_string/what_tension_do_I_string_my_tennis_racquet_at.html | 2026-12-03 | « Start at the middle of the recommended tension range that's printed on your racquet. » ; « String 2 lbs below the middle of the recommended tension range » | T21 (Wilson, 2 lb, même motif) ; aucune mesure | — | **signal** : usage attribué, jamais une règle (F3). La page dit aussi que la tension est « really a matter of personal preference » |
| T21 | Wilson : polyester ≈ 1 kg (2 lb) plus bas que le nylon, pour sa raideur | −2 lb (−1 kg) | L0 (Wilson, blog mis à jour le 09/05/2024) | https://www.wilson.com/en-de/blogs/blog/what-string-tension-should-i-use-in-my-tennis-racket (ouverte le 21/11/2026 par le dossier `combien-de-temps-dure-un-cordage`, F18 ; **non rouverte** ce jour : wilson.com en 429) | 2026-11-21 | « Because polyester is a stiffer material, string 2lbs (1kg) looser than nylon » | T20 : même chiffre, même motif ; aucune mesure | — | confirmé comme **consigne de fabricant**, pas une mesure ; vrai au 21/11/2026 |
| T22 | Alcaraz : cordage et tension | Babolat RPM Team 1,30 ; « around 25/23 kg » | L3 (Tennisnerd, J. Eriksson, 25/08/2026 ; feuilles de cordage, cordeurs, messages de joueurs) | https://www.tennisnerd.net/?p=68882 | 2026-12-03 | « Carlos Alcaraz has moved off RPM Blast onto Babolat RPM Team 1.30, generally strung around 25/23 kg in this data. » | T23, T24 | RPM Team dans la base : `babolat-rpm-team`, 280,6 † | confirmé (F4 v1.3) ; **le RPM Blast n'est plus son cordage** selon cette source |
| T23 | Alcaraz à Turin (aperçu des ATP Finals 2026) : cadre, cordage, tension | Babolat Pure Aero 98 ; RPM Team 1,30, 25/23 kg ; « around 24 kg » dans le texte | L3 (Tennisnerd, J. Eriksson, 12/11/2026) | https://www.tennisnerd.net/?p=70621 | 2026-12-03 | « Tiafoe at 19 kg is the loosest of the known setups, Alcaraz the tightest at around 24 kg. » | T22 (même auteur : **pas indépendant**) | — | confirmé ; « around 24 kg » = moyenne de 25/23 (même donnée) ; source la plus récente |
| T24 | Alcaraz à l'Open d'Australie 2026 | 25 kg (cordage non nommé) | L3 relayant L4 (Puntodebreak, P. de Pablos, 02/02/2026, d'après @TennisLegende, X, 01/02/2026) | https://www.puntodebreak.com/en/2026/02/02/this-is-the-tension-to-which-alcaraz-and-sinner-tighten | 2026-12-03 | « The Italian player used a tension of 29 kg, while the world number one won the tournament with a tension of 25 kg. » | T22 : concorde sur 25 kg aux montants | — | confirmé (source datée) ; origine : un compte X |
| T25 | Sinner : cordage et tension | HEAD Hawk Touch ; 28 kg | L3 (Tennisnerd, 25/08/2026) | https://www.tennisnerd.net/?p=68882 | 2026-12-03 | « Meanwhile Sinner is up at 28 kg with HEAD Hawk Touch » | T26 (même auteur) ; T24 : 29 kg | Hawk Touch dans la base : `head-hawk-touch`, 215 (sans provenance TWU) | **désaccord** avec T24 |
| T26 | Sinner : profil matériel (cadre pro stock, cordage, tension) | Hawk Touch 1,30 « around 28 kg or 61 lbs » ; cadre peint en Speed MP Auxetic, dessous un HEAD TGT 301.4 personnalisé | L3 (Tennisnerd, J. Eriksson, publié le 03/10/2020, **mis à jour le 04/05/2026**) | https://tennisnerd.net/gear/racquets/pro-player-racquets/jannik-sinners-racquet/23204 | 2026-12-03 | « Sinner uses a full bed of HEAD Hawk Touch 1.30 at a pretty high tension around 28 kg or 61 lbs. » | T25 | — | confirmé ; **fonde la réserve pro stock** (F4) pour Sinner |
| T27 | Sinner absent de l'aperçu ATP Finals 2026 | « sidelined » | L3 (idem T23) | idem T23 | 2026-12-03 | « sidelined » (mot relevé ; la phrase entière n'a pas été extraite) | — | — | signal ; pas de tension de Sinner plus récente que le 25/08/2026 |
| T28 | Réserve pro stock d'Alcaraz | un profil Tennisnerd dit qu'il « allegedly » joue une Pure Aero 98 du commerce | L3 (extrait de moteur seulement) | — (https://www.tennisnerd.net/gear/racquets/pro-player-racquets/carlos-alcaraz-racquet/26903 **non ouverte**) | 2026-12-03 | — | — | — | **signal** : ne rien écrire sur le cadre d'Alcaraz au-delà de « Pure Aero 98 selon Tennisnerd (12/11/2026) » et de la réserve générale F4 |
| T29 | Tensions dans `challengers-sinner-alcaraz-2026` (FR et EN, `dateModified` 2026-10-22) | aucune tension de Sinner ni d'Alcaraz ; tensions de cinq challengers (« 59/56 lbs », « 24/25 kg », « ~50 lbs », « 60/57 lbs », « ~50 lbs (22.5 kg) ») | BASE (page du site) | `public/blog/challengers-sinner-alcaraz-2026.html` ; `public/en/blog/challengers-sinner-alcaraz-2026.html` | 2026-12-03 | — | — | — | Q7 : **pas d'écart** ; tensions de challengers sans source visible : signal pour un circuit court ultérieur, hors de cette PR |
| T30 | Couverture de la section 5.4 par l'article durée | chute ≈ 30 % (nylon) à 40 % (polyester) à la pose ; compensation chiffrée introuvable (21/11/2026) ; ancres `#cordage-neuf` (FR), `#new-strings` (EN) | BASE (pages du site et dossier `combien-de-temps-dure-un-cordage.md`, F4 et F20) | `public/blog/combien-de-temps-dure-un-cordage.html` ; dossier cité | 2026-12-03 | — | D1-F1, D1-F2 | — | confirmé |
| T31 | FAQ de `comparer-deux-montages-cordage-tension` contraire à la charte v1.3 | **deux** phrases FR : « Nous ne publions aucune tension de joueur sans deux sources indépendantes. » (FAQ, et JSON-LD) et, dans les sources, « les premières ne sont pas confirmées par deux sources indépendantes » | BASE (page du site) | `public/blog/comparer-deux-montages-cordage-tension.html` (lignes 537 et 561 du texte) | 2026-12-03 | — | brief §1, cannibalisation | — | confirmé ; le rédacteur corrige **les deux** passages, FR et EN, et le FAQPage |
| T32 | Sources du guide en ligne sur les pros | le guide cite déjà Tennisnerd (2026) et Puntodebreak (2026) comme « tensions de pros divergentes » | BASE (page du site) | `public/blog/guide-tension-cordage-tennis.html` | 2026-12-03 | « tensions de pros divergentes » | T22-T25 | — | confirmé ; à remplacer par les dates exactes (25/08/2026, 12/11/2026, 02/02/2026) |
| T33 | Hors brief, utile : la plage Babolat conseille RPM Blast ; Alcaraz, joueur Babolat, est passé au RPM Team (280,6 †, Très ferme à toute tension de la plage sur la fiche Pure Drive : 38 à 40) | constat | BASE + T7 + T22 | idem | 2026-12-03 | — | — | oui | confirmé ; ne pas en tirer un conseil (le cadre d'Alcaraz n'est pas la fiche du site) |

### Lignes `valeurs-produit` prêtes (Q4)

À recopier au §5 pour chaque valeur que l'article affichera ; contrôlées ce jour (sortie ci-dessous). Tensions exactes : 47 lb = 21,319 kg ; 52 lb = 23,587 kg ; 57 lb = 25,855 kg ; 46 lb = 20,865 kg ; 50,5 lb = 22,906 kg ; 55 lb = 24,948 kg.

```valeurs-produit
# sujet                                                   | champ    | valeur | où (prévu)
raquette wilson-blade-100-v9                              | ra       | 67     | 5.2 tableau
raquette babolat-pure-drive-standard                      | ra       | 69     | 5.2 tableau
cordage luxilon-4g-soft                                   | rigidite | 217,2  | 5.2
cordage tecnifibre-x-one-biphase                          | rigidite | 166,9  | 5.2
cordage yonex-poly-tour-air                               | rigidite | 154,9  | 5.2
# Blade 100 v9 (RA 67), plage TW 47 / 52 / 57 lb
rcs wilson-blade-100-v9 + luxilon-4g-soft @ 21,319         | rcs | 30 | 5.2
rcs wilson-blade-100-v9 + luxilon-4g-soft @ 23,587         | rcs | 31 | 5.2
rcs wilson-blade-100-v9 + luxilon-4g-soft @ 25,855         | rcs | 33 | 5.2
rcs wilson-blade-100-v9 + tecnifibre-x-one-biphase @ 21,319 | rcs | 25 | 5.2
rcs wilson-blade-100-v9 + tecnifibre-x-one-biphase @ 23,587 | rcs | 26 | 5.2
rcs wilson-blade-100-v9 + tecnifibre-x-one-biphase @ 25,855 | rcs | 27 | 5.2
rcs wilson-blade-100-v9 + yonex-poly-tour-air @ 21,319     | rcs | 24 | 5.2
rcs wilson-blade-100-v9 + yonex-poly-tour-air @ 23,587     | rcs | 25 | 5.2
rcs wilson-blade-100-v9 + yonex-poly-tour-air @ 25,855     | rcs | 26 | 5.2
# Blade 100 v9, kilos ronds
rcs wilson-blade-100-v9 + luxilon-4g-soft @ 21             | rcs | 30 | 5.2
rcs wilson-blade-100-v9 + luxilon-4g-soft @ 24             | rcs | 32 | 5.2
rcs wilson-blade-100-v9 + luxilon-4g-soft @ 26             | rcs | 33 | 5.2
rcs wilson-blade-100-v9 + luxilon-4g-soft @ 23             | rcs | 31 | 5.2 / graphique
# REMPLACÉ le 03/12/2026 : les lignes v9 ci-dessus ne sont plus citées par l'article (sauf 4G Soft @ 23,587 = 31, repère v9 en 5.2) ;
# fiche wilson-blade-100-v10 ajoutée par la PR #180 (RA 61, TW L2, src/data/racquet-additions-provenance.ts)
raquette wilson-blade-100-v10                              | ra       | 61     | 5.2 tableau
rcs wilson-blade-100-v10 + luxilon-4g-soft @ 21,319         | rcs | 28 | 5.2
rcs wilson-blade-100-v10 + luxilon-4g-soft @ 23,587         | rcs | 29 | 5.2
rcs wilson-blade-100-v10 + luxilon-4g-soft @ 25,855         | rcs | 31 | 5.2
rcs wilson-blade-100-v10 + tecnifibre-x-one-biphase @ 21,319 | rcs | 23 | 5.2
rcs wilson-blade-100-v10 + tecnifibre-x-one-biphase @ 23,587 | rcs | 24 | 5.2
rcs wilson-blade-100-v10 + tecnifibre-x-one-biphase @ 25,855 | rcs | 25 | 5.2
rcs wilson-blade-100-v10 + yonex-poly-tour-air @ 21,319     | rcs | 21 | 5.2
rcs wilson-blade-100-v10 + yonex-poly-tour-air @ 23,587     | rcs | 23 | 5.2
rcs wilson-blade-100-v10 + yonex-poly-tour-air @ 25,855     | rcs | 24 | 5.2
rcs wilson-blade-100-v10 + luxilon-4g-soft @ 23             | rcs | 29 | 5.2 / graphique
rcs wilson-blade-100-v10 + luxilon-4g-soft @ 24             | rcs | 30 | 5.2 note
# Pure Drive Gen11 (RA 69), plage Babolat 21 / 23 / 25 kg
rcs babolat-pure-drive-standard + luxilon-4g-soft @ 21     | rcs | 31 | 5.2
rcs babolat-pure-drive-standard + luxilon-4g-soft @ 23     | rcs | 32 | 5.2
rcs babolat-pure-drive-standard + luxilon-4g-soft @ 25     | rcs | 33 | 5.2
rcs babolat-pure-drive-standard + tecnifibre-x-one-biphase @ 21 | rcs | 25 | 5.2
rcs babolat-pure-drive-standard + tecnifibre-x-one-biphase @ 23 | rcs | 26 | 5.2
rcs babolat-pure-drive-standard + tecnifibre-x-one-biphase @ 25 | rcs | 27 | 5.2
rcs babolat-pure-drive-standard + yonex-poly-tour-air @ 21 | rcs | 24 | 5.2
rcs babolat-pure-drive-standard + yonex-poly-tour-air @ 23 | rcs | 25 | 5.2
rcs babolat-pure-drive-standard + yonex-poly-tour-air @ 25 | rcs | 26 | 5.2
# Pure Drive, bornes en lb (46 / 50,5 / 55)
rcs babolat-pure-drive-standard + luxilon-4g-soft @ 20,865 | rcs | 31 | EN
rcs babolat-pure-drive-standard + luxilon-4g-soft @ 22,906 | rcs | 32 | EN
rcs babolat-pure-drive-standard + luxilon-4g-soft @ 24,948 | rcs | 33 | EN
```

Valeurs hors outil (pas un produit) : médiane des 76 polyesters en 1,25 (215,25 lb/in) et ses indices (T13, T15-T18), recalculés par script depuis `src/data/strings-database.ts` au commit `e749736`.

Sortie de `npm run redaction:valeurs -- docs/redaction/guide-tension-cordage-tennis-depart.md` (2026-12-03, base `e749736`) : `30 valeur(s) contrôlée(s), 0 écart(s)`, code de sortie 0 (les 30 lignes en OK).

### Introuvable

- **La plage Wilson (L0) de la Blade 100 v10** : wilson.com en 429 (T3) ; un extrait de moteur prête à Wilson NZ 50-60 lb (T4), contraire à TW (47-57). Tant qu'elle n'est pas lue, la plage s'écrit « selon Tennis Warehouse ».
- L'origine des « optimums » TW (52 lb Blade, 51 lb Pure Drive) : la page ne la donne pas ; pour la Blade, c'est la moyenne arithmétique de la plage.
- Une source primaire (mesure, TWU, fabricant avec essai) pour « polyester 2 lb plus bas » et « poly d'un hybride 5 % plus bas » (T20, T21).
- Une tension de Sinner postérieure au 25/08/2026 (T27).
- Une « Pure Drive 2024 » comme génération : aucune fiche Babolat ni TW à ce nom (T9).
- Q9 (A5 contre Sync) : non cherché, sur consigne.

### Divergences avec la base (pour `tsa-core`)

| Produit | Champ | Base | Source externe (niveau, URL) | Écart |
|---|---|---|---|---|
| Wilson Blade 100 v10 | fiche entière | **absente** (seule `wilson-blade-100-v9`, RA 67, 300 g) | TW, L2 : RA 61, 318 g cordée, 16 × 19, sortie « For 2026 » (T2) ; communiqué Wilson du 15/04/2026 (T6) ; specs Wilson L0 non lues (429, T3) | génération manquante ; création de fiche hors de cette PR. **Le RA 67 de la v9 ne doit pas être prêté à la v10** |
| Babolat Pure Drive « Standard (2025) » | `stiffness` (RA) | 69 | Babolat, L0 : « 72 +/- 3 » (T10) ; TW, L2 : 69 (T9) | écart **déjà documenté** dans le commentaire de la fiche (choix de la valeur relevée) ; pour information, aucune action demandée par le pigiste |
| Polyesters proposant la jauge 1,25 | effectif et médiane (dérivés) | 76 fiches, médiane 215,25 lb/in | D1-F32 (12/11/2026) : 75 fiches, 215,5 | pas une divergence de source : **la base a changé** ; à signaler si `tsa-core` publie ces quartiles quelque part |

### Points glissants repérés

- **« Plage du fabricant » pour la Blade 100 v10** : seule une plage de revendeur est lue (T1) et un signal la contredit (T4). Écrire « 47-57 lb selon Tennis Warehouse » et inviter à lire la plage imprimée sur le cadre ; jamais « Wilson recommande 47-57 ».
- **Libellé de la ligne Blade du tableau** : « fiche du site : Blade 100 v9 (RA 67) ». La v10 mesure 61 chez TW : à 61, les indices seraient d'environ 2 points plus bas ; ce chiffre n'est pas publiable (règle 3) mais justifie de dire que l'indice de la v10 n'est pas calculé.
- **« Même milieu de plage, deux fermetés »** (titre de graphique proposé) : les milieux diffèrent (23,6 et 23 kg) et l'écart d'indice à tension égale est de 0 à 1 point (T19). Formulation défendable : « à 23 kg, 31 sur la Blade v9, 32 sur la Pure Drive : le même polyester franchit le seuil bras sensible sur l'une et pas sur l'autre ».
- **Arrondi kg / lb** : 52 lb = 23,6 kg donne 31 (4G Soft), « 24 kg » donne 32 (T16). La tension écrite doit être celle du calcul.
- **Seuil 32 sur la Pure Drive** : constat (F7) seulement, montage nommé ; aucun conseil conditionné par le bras.
- **Alcaraz et le RPM Blast** : toute mention « Alcaraz joue RPM Blast » est périmée (T22, T23). La fiche Pure Drive conseille RPM Blast (T7), ce qui n'a rien à voir avec Alcaraz (cadre Pure Aero).
- **Sinner 28 ou 29 kg** : dire le désaccord et les dates (T24, T25) ; la source à 29 relaie un compte X.
- **Indépendance** : T22, T23, T25, T26 sont du même auteur (Tennisnerd). F4 v1.3 n'exige qu'une source datée ; ne pas écrire « confirmé par deux sources » pour Alcaraz.
- **Article `comparer-deux-montages`** : deux passages à corriger, pas un (T31).
- **Médiane polyester 215,5 et « 75 fiches »** dans le guide en ligne (si cités) : la base dit aujourd'hui 215,25 et 76 (T13).

---

## 3. Iconographie — `tsa-pigiste` (candidats) · `tsa-redacteur` (décision)

Voies (charte §4) : **1** photo à licence explicite · **2** visuel généré par
script · **3** illustration générée par l'outil MCP de Pierre (seulement s'il est
connecté). Le visuel qui sert le mieux le lecteur l'emporte. Pour la voie 3, le
rédacteur note ici le prompt employé, puis le recopie dans `CREDITS.md`.

| # | Emplacement | Voie | Page de l'image ou prompt | Auteur | Licence (lue le) | Obligations | Risques (marque, personne, texte incrusté) | Décision du rédacteur |
|---|---|---|---|---|---|---|---|---|
| I1 | couverture | 1 (existante) | `en-tete-tension-cordeur.webp` (Pexels), inchangée selon le brief | voir `public/blog/images/CREDITS.md` | non relue ce jour (image déjà publiée et créditée) | inchangées | aucun nouveau | **Gardée, inchangée.** |
| I2 | corps, 5.2 (**recommandé, obligatoire** : l'exception de `qa-blog-images.exceptions.json` tombe) | 2 (script, `scripts/blog-covers/`, ou SVG écrit dans la page) | Graphique « deux cadres, même cordage, la tension en abscisse » : pour la fiche Blade 100 v9 (RA 67) et la fiche Pure Drive Gen11 (RA 69), une barre de la plage (Blade : 21,3-25,9 kg **selon TW** ; Pure Drive : 21-25 kg **selon Babolat**), le milieu marqué (23,6 et 23 kg), et l'indice de la Luxilon 4G Soft † aux bornes et au milieu (Blade 30 / 31 / 33 ; Pure Drive 31 / 32 / 33) ; fond des paliers (Standard 25-29, Ferme 30-34, Très ferme ≥ 35) ; lignes 32 et 35. Option : seconde série X-One Biphase † (25 / 26 / 27 sur les deux). Chaque chiffre : T15, T17, lignes `valeurs-produit` | Tennis String Advisor (schéma) | sans objet | légende « Schéma Tennis String Advisor, indices calculés le … avec le configurateur » ; plage Blade attribuée à TW dans la légende | **titre « même milieu de plage » inexact** (T19) : préférer « même cordage, deux cadres » ; ne pas écrire « Blade 100 v10 » sur la barre de la fiche v9 ; aucun logo ni nom de marque stylisé | **Retenu, 2026-12-03.** Graphique SVG en ligne produit par `scripts/blog-covers/build-tension-depart-figure.mts` (lit `src/data/`, `ARM_ALERT_RCS` ; échoue si les indices cités changent ; `--check`). Titre « Même cordage, deux cadres » (T19). Courbe en escalier de l'indice du Luxilon 4G Soft † sur chaque plage (FR en kg, EN en lb), bornes et milieu marqués, fonds des paliers, lignes 32 et 35. Barre libellée « Fiche du site : Wilson Blade 100 v9, RA 67 » + « plage de la Blade 100 v10 selon Tennis Warehouse ». Série X-One non tracée (lisibilité) : elle est dans les tableaux. |
| I3 | corps, 5.5 (option) | 1 | https://commons.wikimedia.org/wiki/File:Carlos_Alcaraz_-_Roland_Garros_2025_-_serving.jpg : Alcaraz au service, 1er tour contre Giulio Zeppieri, Roland-Garros, 26/05/2025 | « Kuberzog » (téléverseur) ; **les métadonnées disent « Martin Terrien »** | CC BY-SA 4.0 (lue le 2026-12-03) | crédit visible, lien de licence, mention « recadrée » si recadrage, partage à l'identique de l'image dérivée | **auteur ambigu** : créditer « Kuberzog (Martin Terrien selon les métadonnées) » ou écarter ; marque du cadre et de la tenue probablement lisible (non vérifiée : l'image n'a pas été vue) → contrôle visuel du rédacteur obligatoire ; légende : qui, où, quand, sans lien avec un produit de nos liens | **Écartée** : auteur ambigu ; I2 suffit. |
| I4 | corps, 5.5 (option) | 1 | https://commons.wikimedia.org/wiki/File:Jannik_Sinner_vs_Richard_Gasquet,_2025_Roland_Garros,_2025-05-29_(1068).jpg : Sinner contre Gasquet, court Philippe-Chatrier, 29/05/2025 | « Like tears in rain » (Wikimedia Commons) | CC BY-SA 4.0 (lue le 2026-12-03) | idem I3 | photo prise au téléphone depuis les tribunes (Galaxy S24 Ultra, 4000 × 3000) : joueur probablement petit dans le cadre ; marques de court et de tenue possibles ; contrôle visuel obligatoire | **Écartée** : joueur petit dans le cadre, gain faible pour le lecteur ; I2 suffit. |
| I5 | corps, 5.5 (option, **déconseillé**) | 1 | https://commons.wikimedia.org/wiki/File:Jannik_Sinner_2025_US_Open.jpg | « The White House » | domaine public (œuvre du gouvernement américain), Public Domain Mark 1.0 (lue le 2026-12-03) | aucune obligation légale ; crédit conseillé | **la page se contredit** : résumé « President Donald Trump attends the US Open », nom de fichier « Jannik Sinner at the 2025 US Open » ; scène officielle hors jeu, risque de lecture politique : écarter | **Écartée** (avis du pigiste suivi). |

Recommandation du pigiste : I2 suffit à lever l'exception et sert mieux le lecteur qu'une photo (charte §4). I3 ou I4 seulement si le rédacteur veut une accroche joueur ; aucune image générée d'un joueur (charte §4).

---

## 4. Questions ouvertes

- **Q-1** · de `<agent>` à `<agent>` · AAAA-MM-JJ — …
  - → `<agent>`, AAAA-MM-JJ : … (fait n° …)
- **Q-2** · de `tsa-pigiste` à l'orchestrateur (pour Pierre) · 2026-12-03 — wilson.com refuse l'accès automatisé (429, T3). Pierre peut-il ouvrir à la main la fiche Blade 100 v10 (par exemple https://www.wilson.com/en-us/products/blade-100-v10-tennis-racket-wr20820) et relever la plage de tension et le RA affichés ? Un extrait de moteur prête à la fiche NZ « 50-60 lb » (T4), contre 47-57 chez TW (T1). Sans réponse, le rédacteur écrit « 47-57 lb selon Tennis Warehouse » et renvoie à la plage imprimée sur le cadre. Non bloquant.
- **Q-4** · de `tsa-redacteur` à `tsa-acquisition` · 2026-12-03 — le `<head>` n'est pas à moi : (a) FAQPage du guide FR et EN à aligner mot pour mot sur la FAQ visible (deux questions ajoutées en tête, « Quelle tension pour une Wilson Blade 100 ? » / « … Babolat Pure Drive ? », et réponse « Faut-il copier la tension d'un joueur pro ? » réécrite) ; (b) FAQPage de `comparer-deux-montages-cordage-tension` (FR ligne 108, EN ligne 116) : la phrase « Nous ne publions aucune tension de joueur sans deux sources indépendantes » / « We publish no player tension… » est retirée du corps (T31), à retirer du JSON-LD ; (c) title, meta, og, twitter, headline JSON-LD selon le brief (le H1 du corps est posé) ; (d) `article:modified_time` éventuel. `dateModified` (3/12) et sitemap (3/12) déjà posés.
  - → `tsa-acquisition`, 2026-12-03 : fait. (a) FAQPage FR et EN régénérés depuis la FAQ visible (8 questions chacun, même ordre, texte copié de la page) ; (b) phrase « deux sources indépendantes » retirée des FAQPage de `comparer-deux-montages-cordage-tension` et `compare-two-string-setups-same-tension`, remplacée par la fin de réponse visible ; (c) title, meta, og, twitter, headline selon le brief (headline = H1) ; (d) `article:modified_time` 2026-12-03 posé FR et EN. `npm run audit:jsonld` : 0 échec (4 échecs avant la passe). Détail au §6.
- **Q-5** · de `tsa-redacteur` à l'orchestrateur · 2026-12-03 — lien entrant depuis `challengers-sinner-alcaraz-2026` (FR et EN) non posé : ces deux pages sont dans `qa-blog-images.exceptions.json`, toute modification fait tomber l'exception. À faire avec leur visuel de corps (circuit court), ou sur décision de renouveler l'exception.
- **Q-3** · de `tsa-pigiste` à `tsa-core` · 2026-12-03 — fiche Blade 100 v10 absente de la base (tableau « Divergences » du §2, T2, T6, T11). Création hors de cette PR ; le tableau 5.2 porte la fiche v9, libellée comme telle.

---

## 5. Fact-check final — `tsa-pigiste`

### Valeurs produit (contrôle automatique)

Chaque valeur produit affichée par l'article, FR et EN, y compris dans les
tableaux, telle qu'elle est écrite. Champs : voir l'en-tête de
`scripts/redaction/verifier-valeurs.mts`.

> Fact-check du 2026-12-03, `tsa-pigiste`, sur le commit `fd69a79` (pages FR et EN
> du guide : section 5, « L'essentiel », FAQ visible, conclusion, sources,
> transparence ; deux pages `comparer-deux-montages` ; deux pages durée ;
> graphique). Le `<head>` (title, meta, JSON-LD) n'est pas relu ici (en cours
> chez `tsa-acquisition`) ; seule remarque au point C6.

```valeurs-produit
# sujet                                                     | champ    | valeur citée | où
raquette wilson-blade-100-v9                                | ra       | 67    | REMPLACÉE le 03/12 par la v10 ; reste citée : 5.2 texte, repère v9 (FR, EN)
raquette babolat-pure-drive-standard                        | ra       | 69    | 5.2 texte, titre du tableau, FAQ, graphique (FR, EN)
cordage luxilon-4g-soft                                     | rigidite | 217,2 | 5.2 tableaux, graphique (FR, EN)
cordage tecnifibre-x-one-biphase                            | rigidite | 166,9 | 5.2 tableaux (FR, EN)
cordage yonex-poly-tour-air                                 | rigidite | 154,9 | 5.2 tableaux (FR, EN)
# Tableau Blade 100 v9, 47 / 52 / 57 lb — REMPLACÉ le 03/12/2026 par le bloc v10 ci-dessous ; seule la ligne 4G Soft @ 23,587 reste citée (repère v9, 5.2 texte)
rcs wilson-blade-100-v9 + luxilon-4g-soft @ 21,319           | rcs | 30 | 5.2, graphique
rcs wilson-blade-100-v9 + luxilon-4g-soft @ 23,587           | rcs | 31 | 5.2, essentiel, FAQ, graphique
rcs wilson-blade-100-v9 + luxilon-4g-soft @ 25,855           | rcs | 33 | 5.2, lecture, graphique
rcs wilson-blade-100-v9 + tecnifibre-x-one-biphase @ 21,319  | rcs | 25 | 5.2
rcs wilson-blade-100-v9 + tecnifibre-x-one-biphase @ 23,587  | rcs | 26 | 5.2, FAQ
rcs wilson-blade-100-v9 + tecnifibre-x-one-biphase @ 25,855  | rcs | 27 | 5.2
rcs wilson-blade-100-v9 + yonex-poly-tour-air @ 21,319       | rcs | 24 | 5.2
rcs wilson-blade-100-v9 + yonex-poly-tour-air @ 23,587       | rcs | 25 | 5.2, lecture (« +6 »)
rcs wilson-blade-100-v9 + yonex-poly-tour-air @ 25,855       | rcs | 26 | 5.2
# Note sous le tableau et lecture « à 23 kg » — REMPLACÉES le 03/12/2026 (bloc v10)
rcs wilson-blade-100-v9 + luxilon-4g-soft @ 24               | rcs | 32 | note sous le tableau (FR ; EN 52,9 lb)
rcs wilson-blade-100-v9 + luxilon-4g-soft @ 23               | rcs | 31 | lecture, légende du graphique (FR ; EN 50,7 lb)
# Réalignement du 03/12/2026 (tsa-redacteur, circuit court) : fiche wilson-blade-100-v10, plage TW 47 / 52 / 57 lb, FR et EN
raquette wilson-blade-100-v10                               | ra       | 61    | 5.2 texte, titre du tableau, FAQ, lecture, graphique (FR, EN)
rcs wilson-blade-100-v10 + luxilon-4g-soft @ 21,319          | rcs | 28 | 5.2, lecture, graphique
rcs wilson-blade-100-v10 + luxilon-4g-soft @ 23,587          | rcs | 29 | 5.2, essentiel, FAQ, lecture, repère v9, graphique
rcs wilson-blade-100-v10 + luxilon-4g-soft @ 25,855          | rcs | 31 | 5.2, lecture, graphique
rcs wilson-blade-100-v10 + tecnifibre-x-one-biphase @ 21,319 | rcs | 23 | 5.2, lecture
rcs wilson-blade-100-v10 + tecnifibre-x-one-biphase @ 23,587 | rcs | 24 | 5.2, FAQ, lecture
rcs wilson-blade-100-v10 + tecnifibre-x-one-biphase @ 25,855 | rcs | 25 | 5.2, lecture
rcs wilson-blade-100-v10 + yonex-poly-tour-air @ 21,319      | rcs | 21 | 5.2, lecture
rcs wilson-blade-100-v10 + yonex-poly-tour-air @ 23,587      | rcs | 23 | 5.2, lecture (« +6 »)
rcs wilson-blade-100-v10 + yonex-poly-tour-air @ 25,855      | rcs | 24 | 5.2, lecture
rcs wilson-blade-100-v10 + luxilon-4g-soft @ 24              | rcs | 30 | note sous le tableau (FR ; EN 52,9 lb)
rcs wilson-blade-100-v10 + luxilon-4g-soft @ 23              | rcs | 29 | lecture « à 23 kg », légende du graphique (FR ; EN 50,7 lb)
# Tableau Pure Drive FR, 21 / 23 / 25 kg
rcs babolat-pure-drive-standard + luxilon-4g-soft @ 21       | rcs | 31 | 5.2 FR, graphique FR
rcs babolat-pure-drive-standard + luxilon-4g-soft @ 23       | rcs | 32 | 5.2 FR, essentiel, FAQ, lecture, graphique
rcs babolat-pure-drive-standard + luxilon-4g-soft @ 25       | rcs | 33 | 5.2 FR, lecture, graphique
rcs babolat-pure-drive-standard + tecnifibre-x-one-biphase @ 21 | rcs | 25 | 5.2 FR
rcs babolat-pure-drive-standard + tecnifibre-x-one-biphase @ 23 | rcs | 26 | 5.2 FR, FAQ FR
rcs babolat-pure-drive-standard + tecnifibre-x-one-biphase @ 25 | rcs | 27 | 5.2 FR
rcs babolat-pure-drive-standard + yonex-poly-tour-air @ 21   | rcs | 24 | 5.2 FR
rcs babolat-pure-drive-standard + yonex-poly-tour-air @ 23   | rcs | 25 | 5.2 FR, lecture (« +7 »)
rcs babolat-pure-drive-standard + yonex-poly-tour-air @ 25   | rcs | 26 | 5.2 FR
# Tableau Pure Drive EN, 46 / 50,5 / 55 lb (20,865 / 22,906 / 24,948 kg)
rcs babolat-pure-drive-standard + luxilon-4g-soft @ 20,865   | rcs | 31 | 5.2 EN, graphique EN
rcs babolat-pure-drive-standard + luxilon-4g-soft @ 22,906   | rcs | 32 | 5.2 EN, key points, FAQ EN, lecture EN
rcs babolat-pure-drive-standard + luxilon-4g-soft @ 24,948   | rcs | 33 | 5.2 EN, lecture EN
rcs babolat-pure-drive-standard + tecnifibre-x-one-biphase @ 20,865 | rcs | 25 | 5.2 EN
rcs babolat-pure-drive-standard + tecnifibre-x-one-biphase @ 22,906 | rcs | 26 | 5.2 EN, FAQ EN
rcs babolat-pure-drive-standard + tecnifibre-x-one-biphase @ 24,948 | rcs | 27 | 5.2 EN
rcs babolat-pure-drive-standard + yonex-poly-tour-air @ 20,865 | rcs | 24 | 5.2 EN
rcs babolat-pure-drive-standard + yonex-poly-tour-air @ 22,906 | rcs | 25 | 5.2 EN
rcs babolat-pure-drive-standard + yonex-poly-tour-air @ 24,948 | rcs | 26 | 5.2 EN
```

Sortie de `npm run redaction:valeurs -- docs/redaction/guide-tension-cordage-tennis-depart.md` :

```
64 valeur(s) contrôlée(s), 0 écart(s)   (code de sortie 0, 2026-12-03 ; 30 lignes du §2 + 34 lignes du §5, toutes OK)
```

Hors outil, recalculé par script le 2026-12-03 depuis `src/data/` (`fd69a79`) :
- médiane des polyesters proposant la 1,25 : **76 fiches, 215,25 lb/in** (tableau §4 et note 5.2, FR et EN) ; ses indices au montage RA 64 (V-Core 98) : 28 / 29 / 30 / 31 à 20 / 22 / 24 / 26 kg, **inchangés** (bruts 28,42 / 29,42 / 30,42 / 31,42) : « ses indices ne changent pas » est vrai ;
- le reste du tableau §4, re-daté « 3 décembre 2026 » : `npm run redaction:valeurs -- docs/redaction/guide-tension-cordage-tennis.md` → « 37 valeur(s) contrôlée(s), 0 écart(s) », code 0 ;
- `npx tsx scripts/blog-covers/build-tension-depart-figure.mts --check` : « graphique conforme à la base » FR et EN, code 0 ; seules les plages (T1, T7) y sont saisies à la main, et elles sont exactes ;
- conversions EN (les nôtres, voir C3) : 47 / 52 / 57 lb = 21,3 / 23,6 / 25,9 kg ; 46 / 50,5 / 55 lb = 20,9 / 22,9 / 24,9 kg ; 24 kg = 52,9 lb ; 23 kg = 50,7 lb ; 25 kg = 55,1 lb ; 28 kg = 61,7 lb ; 29 kg = 63,9 lb : **toutes exactes** à 0,1 près. Tennisnerd écrit lui-même « 28 kg or 61 lbs » (T26) : 61,7 est plus précis que la source, sans la contredire ;
- seuil d'alerte : `setupFirmnessIndex` compare l'**entier arrondi** à 32 / 35 (`src/lib/advanced-rcs.ts`) : le configurateur affiche bien l'alerte « atteint » à 32 sur la fiche Pure Drive à 23 kg. Libellé de la case FR relu (`ARM_SENSITIVE_LABEL`) : « Bras sensible ou douleur au coude / à l'épaule », identique à l'article.

Valeurs brutes avant arrondi (pour la glissance) : 4G Soft sur la fiche Blade v9 à 23 / 23,587 kg : 31,17 / 31,46 ; sur la fiche Pure Drive à 22,906 / 23 kg : 31,80 / 31,85 ; Poly Tour Air sur la Pure Drive à 20,865 / 22,906 kg : 23,99 / 25,01.

### Affirmations

| # | Phrase de l'article (FR · EN) | Fait n° | Conforme | Correction demandée |
|---|---|---|---|---|
| A1 | Essentiel, 5, 5.3 : « demandez le milieu de la plage … imprimée sur votre cadre » · « ask for the middle of the tension range printed on your frame » | T20, T21 | oui : 5.1 le présente comme un usage attribué | — |
| A2 | Essentiel FR : « Le même milieu de plage ne donne pas la même fermeté : … 31 … (52 lb, soit 23,6 kg) et de 32 … (23 kg) » · EN « The middle of the range does not give the same firmness on every frame » | T15, T17, T19 | chiffres oui ; formulation FR **non** (EN juste) | **C1** |
| A3 | 5.1 : TW « milieu ; 2 lb sous le milieu avec polyester ou kevlar ; environ 5 % pour le polyester d'un hybride » ; « préférence personnelle » | T20 | oui | — |
| A4 | 5.1 : Wilson, polyester 2 lb (1 kg) plus bas qu'un nylon ; « tous deux invoquent la raideur ; aucun ne cite de mesure » | T21, T20 | oui (page datée dans les sources, ouverte le 21/11) | — |
| A5 | 5.2 : Blade v10 sortie le 15/04/2026 (communiqué) ; TW 47-57 lb, « optimum » 52 = milieu, origine non dite ; fiche Wilson non lue ; RA 61 chez TW, « ses indices seraient plus bas » | T1, T2, T3, T6 | oui (« plus bas » découle de la formule, aucun chiffre avancé) | — |
| A6 | 5.2 : « Pure Drive 2024 » sans fiche à ce nom ; Gen11 vendue « 2025 » ; Babolat 21-25 kg / 46-55 lb ; RPM Blast et RPM Power ; RA 72 ± 3, fiche à 69 « relevée par un revendeur » · EN « **measured** by a retailer » | T7, T9, T10 | FR oui ; EN **non** | **C2** |
| A7 | 5.2 tableaux, note, graphique, FAQ (FR et EN) : indices et paliers | bloc ci-dessus | oui, 0 écart | — |
| A8 | 5.2 lecture : « Changer de cordage déplace l'indice plus que se déplacer dans la plage » · « Changing string moves the index more than moving within the range » | T15, T17 | vrai pour les trois cordages du tableau, **pas en général** (deux polyesters voisins bougent moins que la plage) | **C4** |
| A9 | 5.2 : alerte « dès 35, ou dès 32 si vous cochez … » ; « ces seuils … ne disent rien de l'état de votre bras … consultez un professionnel de santé » | T12, code relu | oui (F7 : constat, renvoi médical) | — |
| A10 | 5.3 : « c'est à la pose et sur les premières frappes que la tension baisse le plus vite (section 2) » | section 2 du guide (TWU, D1) | oui | — |
| A11 | 5.4 : ≈ 30 %, 40 % en polyester (Cross et Bower, 2001) ; aucune compensation chiffrée au 21/11/2026 | T30, D1-F1, D1-F2 | oui, identique à la section 2 | — |
| A12 | 5.5 : « environ 25/23 kg (**montants/travers**) » ; « elles s'accordent sur 25 kg (**aux montants**, chez Tennisnerd) » · EN « mains/crosses », « on the mains » | T22-T24 | valeur oui ; **l'ordre n'est pas écrit par la source** : aperçu ATP Finals rouvert ce jour (https://www.tennisnerd.net/?p=70621), colonnes « Player · Frame · Strings (where known) », ligne « Babolat RPM Team 1.30 25/23 kg », notation jamais expliquée | **C5** |
| A13 | 5.5 tableau : sources et dates (12/11, 25/08, 02/02, profil du 04/05) ; Puntodebreak « d'après un compte X » ; Sinner 28/29, désaccord dit ; rien après le 25/08 | T22-T27 | oui | — |
| A14 | 5.5 : cadre de Sinner peint en Speed MP Auxetic sur TGT 301.4 ; Alcaraz Pure Aero 98 selon Tennisnerd (12/11/2026) ; ni specs ni indice prêtés | T26, T23, T28 | oui (F4) | — |
| A15 | Essentiel et FAQ « pros » FR : Alcaraz RPM Team 25/23 kg (12/11/2026) ; Sinner Hawk Touch 28 kg (25/08/2026) ou 29 kg (Puntodebreak, OA 2026) | T22-T25 | oui | — |
| A16 | EN key points et FAQ « pros » : « 55.1/50.7 lb (25/23 kg) », « 61.7 lb (28 kg) », « 63.9 lb (29 kg) » | conversions | exactes ; **dites « ours » seulement sous le tableau 5.5** | **C3** |
| A17 | FAQ ajoutées (Blade, Pure Drive) FR et EN | T1, T7, bloc | oui | — |
| A18 | Sources : URL et dates | T1-T26 | oui : les 11 URL sont celles du §2 ; « page ouverte le 21 novembre 2026 » pour le blog Wilson exact | — |
| A19 | Transparence : 215,5 → 215,25, 75 → 76, « ses indices ne changent pas » ; règle « une source datée » depuis le 23/11/2026 | T13, recalcul, charte F4 | oui (pas une métadonnée d'évaluation au sens F6) | — |
| A20 | `comparer-deux-montages` FR/EN : deux passages corrigés (FAQ, sources) | T31 | oui : plus de « deux sources » dans le corps ; liens vers `#tension-depart` / `#starting-tension` (ancres présentes) | JSON-LD : Q-4 (`tsa-acquisition`) |
| A21 | `combien-de-temps-dure` / `how-long…` : phrase de lien ajoutée | T30 | oui ; ancres présentes | — |
| A22 | Liens internes : `/configurator`, `/en/configurator` (sans `.html`), fiches, `#protocole` / `#protocol`, `#cordage-neuf` / `#new-strings`, challengers FR et EN | — | oui, toutes les cibles existent | — |

### Corrections au rédacteur

- **C1 (non bloquante, recommandée — glissance)** · « L'essentiel » FR : « Le même milieu de plage ne donne pas la même fermeté » dit que les deux milieux sont une même tension ; ils ne le sont pas (23,6 et 23 kg, T19), et l'écart d'un point tient à l'arrondi (31,46 contre 31,85 bruts). Aligner sur l'EN : « Le milieu de plage ne donne pas la même fermeté d'un cadre à l'autre : … ».
- **C2 (non bloquante, fait)** · 5.2 EN : « the value **measured** by a retailer » → « **reported** by a retailer » (FR « relevée » ; T10 : la base dit « révisé par TWE », aucune mesure établie au dossier).
- **C3 (non bloquante)** · EN, key points et réponse FAQ « pros » : les livres converties (55.1/50.7, 61.7, 63.9 lb) n'y sont pas dites converties par nous ; la mention n'est que sous le tableau 5.5. Ajouter « (our conversion from kg) » dans chacun des deux passages : la FAQ est reprise seule dans les résultats enrichis.
- **C4 (non bloquante, glissance cordeur)** · 5.2 lecture FR et EN : borner au tableau : « **Ici**, changer de cordage déplace l'indice plus que… » / « **Here**, changing string moves… ».
- **C5 (non bloquante, fait)** · 5.5 FR et EN : la source écrit « 25/23 kg » sans dire l'ordre. Écrire « 25/23 kg (notation usuelle : montants/travers) » ou retirer la précision ; remplacer « elles s'accordent sur 25 kg (aux montants, chez Tennisnerd) » par « Puntodebreak donne 25 kg, Tennisnerd 25/23 kg ».
- **C6 (pour `tsa-acquisition`, signalé seulement)** · le FAQPage FR/EN devra reprendre mot pour mot les réponses visibles finales, C3 compris (déjà couvert par Q-4 a).

Aucune correction **bloquante**. Après C1-C5 (circuit court, aucune valeur produit touchée), l'article est **conforme**.

**Fact-check soldé** (`tsa-redacteur`, 2026-12-03, étape 5) : C1 à C5 **appliquées**, aucune refusée. C1 « L'essentiel » FR aligné sur l'EN ; C2 EN « reported by a retailer » ; C3 « (pounds: our conversion from kg) » ajouté aux key points et à la réponse FAQ « pros » EN ; C4 « Ici, … » / « Here, … » en 5.2 ; C5 5.5 FR/EN : « notation usuelle : montants/travers » et « Puntodebreak donne 25 kg, Tennisnerd 25/23 kg ». C6 : la réponse FAQ EN modifiée par C3 est recopiée mot pour mot dans le FAQPage JSON-LD (correction mécanique déléguée par l'orchestrateur, rien d'autre du `<head>` touché) ; `npm run audit:jsonld` 0 échec. `redaction:valeurs` après corrections : 64 contrôlées, 0 écart.

### Test de glissance

| Affirmation contestable | Par qui (fabricant · cordeur · médecin) | Défense (fait n°) ou « sans défense » |
|---|---|---|
| « Pour une première pose, demandez le milieu de la plage » | cordeur | usage attribué (TW, T20 ; Wilson, T21), dit « des usages, pas des règles » en 5.1 ; aucune tension universelle : la consigne suit la plage de chaque cadre |
| Plage Blade 100 v10 : 47-57 lb | fabricant (Wilson) | T1, attribuée à TW ; « nous n'avons pas pu lire la fiche de Wilson : vérifiez la plage imprimée » ; signal contraire T4 non écrit |
| RA 69 de la Pure Drive contre 72 ± 3 chez Babolat | fabricant | T10, dit dans l'article, dans la tolérance déclarée ; EN « measured » → C2 |
| « Pure Drive 2024 » n'est pas une génération | fabricant, joueur | T9 (« version 11 », « For 2025 »), T7 (Gen11) |
| Seuil 32 atteint sur la Pure Drive à 23 kg, pas sur la Blade v9 | fabricant (Babolat) | constat F7 sur l'entier arrondi (31,85 → 32), exactement ce qu'affiche le configurateur ; l'article dit « l'écart … est faible » ; libellé FR de « L'essentiel » → C1 |
| « Changer de cordage déplace l'indice plus que la plage » | cordeur | vrai dans le tableau (2-3 points contre 6-7, T15, T17) ; en général **sans défense** → C4 |
| Aucun effet santé prêté au matériel ; seuils = fermeté ; douleur persistante → professionnel de santé | médecin | conforme F7 : ni « protège » ni « ménage », aucun avis conditionné par la santé ; la seule mention du bras est le libellé de la case du configurateur, cité tel quel |
| Pas de tension universelle | cordeur | dit en tête ; aucune fourchette générique 22-25 kg |
| Pas de conversion entre familles | cordeur | aucune équivalence de tension polyester / multifilament ; les « 2 lb plus bas » sont attribués et dits sans mesure (T20, T21, F3) ; les tableaux comparent des indices, pas des tensions équivalentes |
| Montants-travers | cordeur | inchangé : « aucune source primaire ne fixe de chiffre » ; seule nouveauté, l'ordre « 25/23 » prêté à Tennisnerd → C5 |
| Tensions d'Alcaraz et de Sinner | joueur, équipe | une source datée chacune (F4 v1.3), désaccord Sinner dit, relais d'un compte X dit, « datées, pas mesurées » ; jamais « deux sources » prétendu (T22-T27) |
| Cadres des pros | fabricant | réserve F4 écrite ; ni specs ni indice prêtés (T26, T28) |
| Compensation de la perte après pose | cordeur | « aucune règle publiée qui chiffre une compensation » au 21/11/2026 (T30) |

Bilan : 13 affirmations contestables ; 1 sans défense en l'état (C4), 2 à reformuler pour rester défendues (C1, C5).

### Fact-check du réalignement v10, 03/12/2026

> `tsa-pigiste`, circuit court, sur `3f3bfb5`. Périmètre : les seules valeurs et
> phrases touchées par le passage de la fiche Blade 100 v9 à la fiche
> `wilson-blade-100-v10` (PR #180), FR et EN, et les deux chiffres de
> `guide-materiel-tennis.html`. Le reste du §5 ci-dessus n'est pas rouvert ; la
> ligne « Seuil 32 … pas sur la Blade v9 » du test de glissance est remplacée par
> le tableau G ci-dessous.

**Contrôles outillés**

- `npm run redaction:valeurs -- docs/redaction/guide-tension-cordage-tennis-depart.md` :
  « 88 valeur(s) contrôlée(s), 0 écart(s) », code de sortie 0 (les 12 lignes v10
  du §2 et les 12 du §5 comprises).
- `npx tsx scripts/blog-covers/build-tension-depart-figure.mts --check` : « graphique
  conforme à la base » FR et EN, code 0 ; EXPECTED `wilson-blade-100-v10` [28, 29, 31],
  `babolat-pure-drive-standard` [31, 32, 33].
- `npm run audit:comptages` : conforme, 0 échec, 0 avertissement (140 raquettes /
  180 cordages ; blog : 40 pages, aucun total divergent).
- FAQPage JSON-LD, question Blade : réponse identique mot pour mot à la réponse
  visible, FR et EN (comparaison après normalisation des espaces insécables).

**Recalcul indépendant** (script du pigiste, `calculateRCS` et
`getStringRecommendation` de `src/data/strings-database.ts`, RA lu dans
`racquets-database.ts` ; fiche v10 RA 61, source L2 Tennis Warehouse US et EU dans
`racquet-additions-provenance.ts`, `addedOn` 2026-12-03). Valeur brute → indice affiché :

| Fiche | Cordage | 21,319 kg (47 lb) | 23 kg | 23,587 kg (52 lb) | 24 kg | 25,855 kg (57 lb) |
|---|---|---|---|---|---|---|
| Blade 100 v10, RA 61 | 4G Soft (217,2) | 28,27 → 28 Standard | 29,11 → 29 Standard | 29,40 → 29 Standard | 29,61 → 30 Ferme | 30,54 → 31 Ferme |
| Blade 100 v10 | X-One Biphase (166,9) | 22,78 → 23 Confortable | 23,62 → 24 | 23,91 → 24 Confortable | 24,12 → 24 | 25,05 → 25 Standard |
| Blade 100 v10 | Poly Tour Air (154,9) | 21,47 → 21 Confortable | 22,31 → 22 | 22,61 → 23 Confortable | 22,81 → 23 | 23,74 → 24 Confortable |
| Blade 100 v9, RA 67 (repère) | 4G Soft | 30,33 → 30 | 31,17 → 31 | 31,46 → 31 Ferme | 31,67 → 32 | 32,59 → 33 |
| Pure Drive Standard, RA 69 | 4G Soft | — | 31,85 → 32 Ferme | — | — | — |

Seuils de palier sur la fiche v10 avec le 4G Soft : Ferme dès 23,78 kg (52,43 lb),
seuil d'alerte 32 seulement à 27,78 kg (61,25 lb), hors de la plage 47-57 lb.

**Affirmations touchées**

| # | Phrase (FR · EN) | Vérification | Conforme |
|---|---|---|---|
| V1 | 5.2 tableau Blade 100 v10 : 28/29/31 · 23/24/25 · 21/23/24 et paliers, FR et EN | recalcul ci-dessus ; `redaction:valeurs` | oui |
| V2 | Note sous le tableau : « 23,6 kg donnent 29, palier Standard, et 24 kg donnent 30, palier Ferme » · « 52 lb (23.6 kg) gives 29 … 52.9 lb (24 kg) gives 30 » | bruts 29,40 et 29,61 : le piège d'arrondi est réel et change de palier | oui |
| V3 | « L'essentiel » / « Key points » : 29 (Standard) au milieu sur la Blade v10 (52 lb, 23,6 kg), 32 sur la Pure Drive (23 kg · 50.5 lb, 22.9 kg) | 29,40 → 29 ; 31,85 / 31,80 → 32 | oui |
| V4 | FAQ Blade (visible et FAQPage) : 47-57 lb (21,3-25,9 kg) ; RA 61 ; 4G Soft 29 Standard ; X-One Biphase 24 Confortable | recalcul ; JSON-LD = visible, FR et EN | oui |
| V5 | Repère v9 : « notre fiche Blade 100 v9 est à RA 67 : à 52 lb avec le Luxilon 4G Soft, elle donne 31 (palier Ferme) au lieu de 29 » (FR, EN) | RA 67 en base ; 31,46 → 31 Ferme | oui |
| V6 | Lecture : « la fiche Blade 100 v10 [ferme] seulement au-dessus du milieu de la sienne … 28 puis 29 (Standard) jusqu'au milieu (52 lb), 31 (Ferme) à 57 lb : il n'atteint pas le seuil de 32 dans la plage » | Ferme dès 52,43 lb, donc strictement au-dessus du milieu ; 32 à 61,25 lb, hors plage ; 35 nulle part | oui |
| V7 | Lecture : « à 23 kg, le 4G Soft donne 29 (Standard) sur la Blade 100 v10 … et 32 (Ferme) sur la Pure Drive » ; écart « net » · « clear » | 29,11 contre 31,85 bruts (2,74), 3 points affichés et deux paliers différents : « net » est défendu par l'indice affiché et le changement de palier | oui |
| V8 | Lecture : X-One Biphase Confortable jusqu'au milieu (23, 24) puis Standard à 57 lb (25) ; Poly Tour Air confortable sur toute la plage (21 à 24) ; Pure Drive confortable en bas (24) puis Standard (25, 26) | recalcul ; F7 : palier, indice et montage nommés dans la phrase | oui |
| V9 | « 2 ou 3 points » de la borne basse à la haute ; « +6 » Blade v10 / « +7 » Pure Drive au milieu | v10 : 3, 2, 3 ; Pure Drive : 2, 2, 2 ; 29 − 23 = 6 ; 32 − 25 = 7 | oui |
| V10 | Graphique et légende : 28, 29, 31 à 21,3 / 23,6 / 25,9 kg (47 / 52 / 57 lb) ; « à 23 kg [50,7 lb], 29 sur la première et 32 sur la seconde » | `--check` OK ; recalcul | oui |
| V11 | 5.2 texte : RA 61, « la valeur que publie Tennis Warehouse » ; liens `/racquets/wilson-blade-100-v10` et `/en/racquets/wilson-blade-100-v10.html` | provenance L2 TW US et EU ; la page EN existe dans `public/en/racquets/` | oui |
| V12 | Transparence : « Le même jour, la fiche Wilson Blade 100 v10 (RA 61) est entrée au catalogue » · « The same day … » | `addedOn: '2026-12-03'` ; PR #180 fusionnée le 2026-12-03 (`2ca5455`) | oui |
| V13 | `guide-materiel-tennis.html` l. 707 : « le RA va de 57 à 72 (il est publié pour 109 des 140 raquettes, médiane 64, état au 3 décembre 2026) » | `racquetsDatabase` : 140 fiches, 109 avec RA, min 57, max 72, médiane (55e valeur sur 109) 64 | oui |
| V14 | `guide-materiel-tennis.html` l. 915 : « plus de 130 raquettes » | 140 ; borne basse vraie ; `audit:comptages` conforme ; date visible, `dateModified` et sitemap au 3/12 | oui |

Aucune trace de l'ancien sens (« ferme sur toute la plage » pour la Blade,
« écart faible », « pas encore de fiche ») dans les deux pages.

**Test de glissance (G), phrases dont le sens a changé**

| Affirmation | Par qui | Défense |
|---|---|---|
| G1 · Écart « net » à 23 kg (29 contre 32) | fabricant (Babolat), cordeur | indice affiché et palier différents (Standard / Ferme) ; brut 2,74 points, l'article ne cite que les entiers, comme le configurateur |
| G2 · Blade v10 ferme « seulement au-dessus du milieu », n'atteint pas 32 | fabricant (Wilson) | Ferme dès 52,43 lb, 32 à 61,25 lb hors plage ; la note d'arrondi dit que 24 kg donne déjà 30 Ferme : le lecteur qui tend un peu au-dessus du milieu est prévenu |
| G3 · X-One Biphase et Poly Tour Air au palier Confortable sur la Blade | cordeur | palier de la grille publiée, indice et montage nommés (F7) ; aucune promesse au-delà du palier |
| G4 · Le même cordage atteint le seuil bras sensible sur une fiche et pas sur l'autre | médecin | constat sur l'entier arrondi, sans conseil ni condition de santé (F7) ; renvoi au professionnel de santé inchangé en 5.2 |
| G5 · RA 61 de la Blade v10 | fabricant | valeur attribuée à Tennis Warehouse dans la phrase ; fiche Wilson non lue, dite |
| G6 · Aucun effet santé prêté au matériel | médecin | aucun « protège », « ménage », « réduit la charge » dans les phrases réécrites ; le seuil 32 est un constat de fermeté |

Bilan : 6 affirmations contestables, 0 sans défense.

**Corrections**

Aucune. Pas de R1 : ni bloquante ni non bloquante. **Fact-check du réalignement
v10 soldé** : conforme.

---

## 6. Revue SEO — `tsa-acquisition`

### Contrôle on-page

> Passe du 2026-12-03, `tsa-acquisition`, sur `fd69a79`. Seuls le `<head>`, les JSON-LD et les index du blog ont été touchés.

- [x] title, meta, H1 et slug FR et EN conformes au brief : title FR 59 caractères (« Tension cordage tennis : quelle tension pour votre raquette », espace insécable avant « : », charte §5), EN 54 ; meta 150 et 150 (texte du brief, apostrophe droite comme le reste du site) ; H1 posés par le rédacteur, identiques au brief ; slugs inchangés. Ancien title FR 96 caractères, EN 89 : plus de troncature. `keywords` réécrits sur les requêtes secondaires du brief (sans effet de classement connu ; gardés par cohérence avec le site).
- [x] canonical inchangé ; hreflang `fr` / `en` réciproques + **`x-default` vers le FR ajouté** sur les deux pages. **Écart motivé** au prompt (`fr-FR`, `en-US`) : les 41 paires du blog écrivent `fr` / `en` ; la paire suit la convention du site, une harmonisation se ferait sur tout le blog, hors de cette PR.
- [x] JSON-LD FR et EN refait en `@graph` (modèle de `combien-de-temps-dure-un-cordage`) : `Organization` (logo `apple-touch-icon.png`, existant), `WebSite`, **`BreadcrumbList` ajouté** (absent avant ; noms = fil d'Ariane visible), `Article` avec `headline` = H1, `image`, `description` = meta, `inLanguage`, `datePublished` (FR 2025-12-19, EN 2026-08-14), `dateModified` 2026-12-03, `breadcrumb`, `mainEntityOfPage`. Auteur : **l'organisation, inchangé** ; les pages du guide n'affichent aucun signataire, et attribuer l'article à une personne sans signature visible serait une donnée que la page ne porte pas. Les cinq blocs JSON-LD des deux pages se lisent (`json.loads`).
- [x] FAQPage FR et EN régénérés depuis la FAQ visible, mot pour mot (Q-4 a) ; FAQPage de `comparer-deux-montages-cordage-tension` (FR, l. 108) et `compare-two-string-setups-same-tension` (EN, l. 116) : la phrase « deux sources indépendantes » / « two independent sources » remplacée par la fin de réponse visible, texte du lien compris (Q-4 b). La mention « deux sources indépendantes » qui reste dans les deux guides est l'historique de la révision du 12/11/2026 (corps, exact) : laissée.
- [x] og:image et twitter:image : couverture inchangée, 1200 × 630 déclarés, `og:image:alt` présent ; ajoutés : `twitter:image:alt`, `twitter:title` et `twitter:description` (EN n'en avait pas ; FR en avait d'anciens), `og:locale`, `og:site_name` (EN), `article:modified_time` 2026-12-03 (FR et EN), `article:published_time` (EN).
- [x] index du blog : carte FR (titre et accroche du nouveau H1, 13 → 17 min) ; carte EN « Featured » (titre, accroche, 12 → 16 min) ; **carte de la section « More Articles (French) » de l'index EN corrigée** : elle était libellée « 🇫🇷 French » mais pointait vers la page EN, déjà listée plus haut ; elle pointe désormais vers la page FR (`hreflang="fr"`). Sitemap : `modified: '2026-12-03'` des deux guides posé par le rédacteur, conforme au `dateModified` (contrôle SITEMAP de `audit:jsonld` vert).
- [x] maillage : entrants posés depuis `combien-de-temps-dure-un-cordage` / `how-long-do-tennis-strings-last` et `comparer-deux-montages-cordage-tension` / `compare-two-string-setups-same-tension` vers `#tension-depart` / `#starting-tension` (ancres présentes, une fois chacune) ; sortants présents : `#cordage-neuf` / `#new-strings`, `#protocole` / `#protocol`, fiches Blade 100 v9 et Pure Drive Standard, fiches des cordages du tableau, `challengers-sinner-alcaraz-2026` ; configurateur dans le corps en 5.2 et 5.3 (FR `/configurator`, EN `/en/configurator`, sans `noreferrer`). **Manque** : `tension-cordage-hiver` / `tennis-string-tension-cold-weather` (proposition P1). **Entrant depuis `challengers-sinner-alcaraz-2026` non posé, décision de l'orchestrateur (Q-5)** : la page perdrait son exception d'image ; **suite à donner** : poser le lien « leur tension de cordage » vers `#tension-depart` / `#starting-tension` dans le circuit court qui donnera à cette page (FR et EN) son visuel de corps.
- [x] contrôles après la passe : `npm run audit:jsonld` **0 échec** (4 avant : FAQPage des deux guides et des deux « comparer ») ; `npm run audit:blog-funnel` « instrument A3 intact » (1 avertissement préexistant : `next-gen-tennis-racquets-fonseca-mensik-cobolli-jodar` sans lien configurateur, hors PR) ; `npm run audit:blog-images` conforme (11 avertissements d'exceptions préexistantes) ; `npm run audit:claims` 0 échec. Non lancé : `npm run build` (le contrôle du sitemap construit reste en AVERT dans `audit:jsonld`).
- Taille : la PR dépasse déjà 400 lignes (807 au commit `fd69a79`, + ma passe) : à signaler dans la PR (`CLAUDE.md` §5 ter).

### Propositions au rédacteur

| # | Où | Proposition | Motif SEO | Réponse du rédacteur |
|---|---|---|---|---|
| P1 | FR 5.3 ou 5.1 ; EN idem | Un lien vers `tension-cordage-hiver.html` / `tennis-string-tension-cold-weather.html`, par exemple sur « la saison » ou « par temps froid », là où la méthode parle d'ajuster le point de départ | lien sortant prévu au brief (cannibalisation : « la saison ajuste un point de départ, elle ne le fixe pas ») ; absent du corps | **Acceptée**, en 5.3, FR et EN, après le renvoi au protocole : « Si vous jouez dehors l'hiver, la saison ajuste ce point de départ, elle ne le fixe pas : voir la tension de cordage en hiver » / « If you play outdoors in winter, the season adjusts this starting point; it does not set it: see string tension in cold weather ». Aucun fait nouveau (formule du brief, §1 cannibalisation). Correction du constat : le corps liait déjà ces pages en 2.1 (« Effet de la température »), mais pas là où la méthode pose le point de départ. |
| P2 | EN, liens de gabarit (4 occurrences dans la page : navigation l. ~147 et suivantes) | `href="/en/configurator.html"` → `href="/en/configurator"` | l'ancienne URL redirige en 301 depuis le 20/11/2026 (PR #160) ; un saut de redirection en moins pour les robots. Le lien du corps est déjà juste ; si le gabarit est commun à tout le blog EN, à traiter hors de cette PR | **Acceptée**, page EN seulement : les 4 occurrences de la page (navigation, corps de la section 4, bandeau final, pied de page) passent à `/en/configurator`. L'occurrence de la section 4 était dans le **corps**, pas dans le gabarit. Les autres articles EN gardent leur gabarit : à traiter sur tout le blog EN, hors de cette PR. |

### Suites à donner (hors de cette PR)

- Lien entrant depuis `challengers-sinner-alcaraz-2026` (FR et EN) vers la section 5.5 : avec le visuel de corps de cette page (Q-5, décision de l'orchestrateur).
- Harmoniser les hreflang du blog en `fr-FR` / `en-US` si Pierre le souhaite (convention du prompt) ou corriger le prompt (convention du site) : ni l'une ni l'autre ne change l'indexation.
- Relevé SERP Bing et Google à refaire à la main (brief, §1).

### Vérification en production (après fusion)

- …

---

## 7. Journal

- AAAA-MM-JJ · `<agent>` — ce qui a été fait. RELAIS → …
- 2026-12-03 · `tsa-acquisition` — brief SEO (§1) écrit. Relevé SERP : Bing, Google et DuckDuckGo refusent l'accès automatisé (arrêt à la première réponse, charte F9) ; indice pris avec l'outil de recherche de la session, à refaire à la main. Décisions : mise à jour de la paire, slugs inchangés ; title FR et EN ramenés sous 60 caractères ; nouveau H2 « tension de départ, raquette par raquette » (plage du fabricant, indice RCS, une seule variable, pros datés) ; perte après la pose = renvoi vers `combien-de-temps-dure-un-cordage#cordage-neuf`, sans redite ; FAQ de `comparer-deux-montages` à corriger (règle des deux sources périmée depuis la charte v1.3). Charte F4 v1.3 appliquée de préférence au garde-fou « deux sources » du comité. Écart signalé : pas de Blade 100 v10 dans la base (v9 RA 67, TW donne 61 pour la v10) → `tsa-core`. Mise à jour planifiée fixée au 2027-09-30. RELAIS → `tsa-pigiste` : Q1 à Q10.
- 2026-12-03 · `tsa-pigiste` — dossier de faits (§2, T1-T33) et iconographie (§3, I1-I5). Pages ouvertes : TW (Blade 100 v10, Pure Drive 2025, guide des tensions), Babolat (Pure Drive Gen11), communiqué Wilson (PR Newswire), Tennisnerd (×3), Puntodebreak, Wikimedia Commons (×3 fiches). Refus d'accès, arrêt sans nouvelle tentative (F9) : wilson.com (US, NZ, AU : 429), Merchant of Tennis (429), Tennis Express (403). Q1 divergent (plage TW lue, plage Wilson non lue, signal contraire) ; Q2 confirmé (Babolat 21-25 kg, Gen11 = fiche du site) ; Q3 → `tsa-core` ; Q4 calculé, `redaction:valeurs` 30 contrôlées, 0 écart ; Q5 signal ; Q6 confirmé avec désaccord Sinner 28/29 ; Alcaraz sur RPM Team 1,30 ; Q7 aucun écart ; Q8 couvert. Constats : médiane polyester 1,25 = 215,25 (76 fiches), le guide en ligne écrit 215,5 ; titre de graphique « même milieu de plage » inexact. Q-2 (Pierre, plage Wilson) et Q-3 (`tsa-core`) ouvertes au §4. RELAIS → `tsa-redacteur`.
- 2026-12-03 · `tsa-redacteur` — étape 3. FR et EN : nouvelle section 5 « Votre tension de départ, raquette par raquette » (`#tension-depart`, `#starting-tension`) : 5.1 plage imprimée (usages TW et Wilson attribués, T20-T21) ; 5.2 deux tableaux (fiche Blade 100 v9 sur la plage v10 selon TW, fiche Pure Drive Standard (2025) sur la plage Babolat ; 4G Soft †, X-One Biphase †, Poly Tour Air † ; T14-T17), graphique I2, constats F7 ; 5.3 méthode en quatre temps ; 5.4 renvoi `#cordage-neuf` / `#new-strings` (T30) ; 5.5 Alcaraz et Sinner datés, désaccord Sinner 28/29 dit, réserve pro stock (T22-T28 ; rien sur le cadre d'Alcaraz au-delà de « Pure Aero 98 selon Tennisnerd »). H1 et sous-titre selon le brief ; « L'essentiel » (réponse en deux phrases, puce « même milieu de plage », puce pros réécrite) ; FAQ : deux questions ajoutées, question pros réécrite ; conclusion ; sources ; transparence (révision du 3/12). Médiane 1,25 → 215,25 et 76 fiches (T13), indices inchangés vérifiés. Écarts au brief : la médiane n'est pas dans les tableaux 5.2 (non contrôlable par `redaction:valeurs`, T14) mais citée en note ; le guide **n'était pas** dans `qa-blog-images.exceptions.json` (il a déjà le schéma snapback) : I2 est ajouté pour le lecteur, pas pour lever une exception. EN : tensions de pros converties en lb par nos soins (dit sous le tableau). Hors guide : deux passages de `comparer-deux-montages-cordage-tension` corrigés FR et EN (T31, corps seulement, Q-4 pour le JSON-LD) ; lien entrant posé dans `combien-de-temps-dure-un-cordage` / `how-long-do-tennis-strings-last` ; dates du sitemap et des cartes de l'index au 3/12 (consigne de l'orchestrateur). Contrôles : `redaction:valeurs` 30 contrôlées, 0 écart ; `audit:blog-images` conforme (11 avertissements d'exceptions préexistantes) ; `audit:blog-funnel` « instrument A3 intact » ; `build-tension-depart-figure.mts --check` OK ×2 ; aucun « À SOURCER » ; rendu statique (Chrome, serveur de fichiers) FR 390 px et EN 1280 px : 0 px de débordement ; graphique vu en clair et sombre, 800 et 358 px. Non fait : `npm run build`, rendu `next start` complet (étape 6). RELAIS → `tsa-pigiste` (§5) ET `tsa-acquisition` (§6, Q-4).
- 2026-12-03 · `tsa-acquisition` — étape 4b, passe on-page (§6). `<head>` des deux guides : title (59 / 54), meta, og, twitter (alt, title, description), `article:modified_time`, hreflang `x-default` ; JSON-LD en `@graph` avec `BreadcrumbList` ajouté, headline = H1, auteur organisation inchangé ; FAQPage FR et EN régénérés sur la FAQ visible ; FAQPage des deux « comparer » alignés (Q-4 répondue). Index FR et EN mis à jour, carte « French » de l'index EN redirigée vers la page FR. Q-5 : lien entrant depuis `challengers-sinner-alcaraz-2026` non posé (décision de l'orchestrateur), consigné en suite à donner. Contrôles : `audit:jsonld` 0 échec (4 avant), `audit:blog-funnel` A3 intact, `audit:blog-images` conforme, `audit:claims` 0 échec. Propositions P1 (lien hiver) et P2 (URL configurateur EN du gabarit). RELAIS → `tsa-redacteur`.
- 2026-12-03 · `tsa-pigiste` — fact-check final (§5) sur `fd69a79`. `redaction:valeurs` 64 contrôlées, 0 écart (34 lignes recopiées au §5, FR et EN, colonnes en lb comprises) ; dossier précédent 37 / 0 (tableau §4 re-daté) ; médiane 1,25 recalculée (76, 215,25 ; indices inchangés) ; `build-tension-depart-figure.mts --check` OK ; conversions EN exactes ; liens et ancres présents ; aperçu ATP Finals de Tennisnerd rouvert (notation 25/23 non expliquée). Aucune correction bloquante ; C1-C5 non bloquantes (essentiel FR « même milieu de plage », EN « measured », conversions EN non dites hors du tableau 5.5, « changer de cordage » à borner, ordre montants/travers non sourcé) ; C6 pour `tsa-acquisition` (FAQPage). Glissance : 13 affirmations, 1 sans défense (C4). `<head>` non relu. RELAIS → `tsa-redacteur` (C1-C5, circuit court).
- 2026-12-03 · `tsa-redacteur` — étapes 5 et 6. **Passe finale** : C1-C5 appliquées FR et EN (§5, fact-check soldé, aucune refusée) ; C6 : réponse FAQ EN « pros » recopiée dans le FAQPage (seul changement du `<head>`) ; P1 acceptée (lien hiver en 5.3, FR et EN ; le corps liait déjà ces pages en 2.1) ; P2 acceptée (4 liens `/en/configurator.html` → `/en/configurator` sur la page EN, dont un dans le corps). Aucune affirmation coupée au-delà de C4 (test de glissance : la seule phrase sans défense est bornée au tableau). **Contrôles** : `redaction:valeurs` 64 contrôlées, 0 écart ; `npx tsx scripts/blog-covers/build-tension-depart-figure.mts --check` OK FR et EN ; `audit:blog-images` conforme (11 avertissements d'exceptions préexistantes, aucune sur les pages touchées) ; `audit:blog-funnel` « instrument A3 intact » (1 avertissement préexistant, `next-gen-tennis-racquets-…`) ; `audit:jsonld` 0 échec, 0 avertissement après build (sitemap construit vérifié) ; `audit:claims` 0 échec (10 avertissements, aucun sur les pages touchées) ; « À SOURCER » : aucun dans `public/blog` et `public/en/blog` ; `npm run build` OK. **Rendu** : Chrome (Playwright, `channel: 'chrome'`) sur `next start` port 3187, FR et EN, 1280 et 390 px, clair et sombre : HTTP 200, `scrollWidth` = largeur de la fenêtre dans les 8 cas (aucun débordement de page ; à 390 px les tableaux FR défilent dans leur conteneur `overflow-x-auto`), 0 image cassée, 0 erreur JS, 3 figures ; graphique lisible à 1280 et 390 px. Réserve : les deux guides ne chargent pas `/js/theme.js`, ils restent donc en thème clair pour tout lecteur ; le « sombre » a été rendu en forçant `html.dark` : le graphique (`tsa-schema`) y est lisible, la légende passe en gris clair sur fond clair, cas qui ne se produit pas en ligne. Serveur arrêté par son PID (10060).
- 2026-12-03 · `tsa-redacteur` — circuit court, **réalignement sur la fiche Blade 100 v10** (PR #180 fusionnée ; Pierre, 03/12/2026 : « Il faut évidemment d'urgence rajouter la gamme Wilson Blade V10 », puis « Oui fusionne et n'oublie pas d'inclure le nouvel article »). FR et EN : section 5.2 (texte, titre et cellules du tableau, note d'arrondi, quatre puces de lecture), « L'essentiel » / « Key points », FAQ visible et FAQPage JSON-LD (réponse recopiée mot pour mot), transparence ; la conclusion ne citait pas la Blade (inchangée). Indices recalculés avec `calculateRCS` (RA 61) : 4G Soft 28 / 29 / 31 (Standard, Standard, Ferme ; v9 : 30 / 31 / 33, tous Ferme) ; X-One Biphase 23 / 24 / 25 (Confortable, Confortable, Standard ; v9 : 25 / 26 / 27 Standard) ; Poly Tour Air 21 / 23 / 24 (tous Confortable ; v9 : 24 / 25 / 26). Sens changé : la Blade n'est plus « ferme sur toute la plage » (Standard jusqu'au milieu, valeur brute 29,40 à 23,587 kg) et n'atteint plus le seuil 32 ; l'écart à 23 kg avec la Pure Drive passe de 1 à 3 points (29 contre 32 ; bruts 29,11 et 31,85) : « faible » devient « net » ; le piège d'arrondi demeure et change de palier (23,6 kg → 29 Standard, 24 kg → 30 Ferme ; brut 29,61). Inchangés : « 2 ou 3 points » de la borne basse à la haute, « +6 » / « +7 » au milieu. La v9 reste citée une fois en 5.2 comme repère (RA 67, fiche du site : 31 à 52 lb avec le 4G Soft). Graphique : `build-tension-depart-figure.mts` lit `wilson-blade-100-v10`, EXPECTED [28, 29, 31], axe des indices abaissé à 26,5 pour loger le 28 ; titre et légende sans « pas encore de fiche ». Hors guide : `guide-materiel-tennis.html`, « 100 des 129 raquettes … état au 21 octobre 2026 » re-daté « 109 des 140 raquettes, médiane 64, état au 3 décembre 2026 » (recalculé depuis `src/data/` à `7452c29` : 109 RA publiés, 57 à 72, médiane usuelle 64) ; « base de 129 raquettes » → « plus de 130 raquettes » (borne basse, règle de `audit:comptages`) ; date visible et `dateModified` au 3/12. Aucune page EN équivalente (pas de hreflang). Lignes `valeurs-produit` v10 ajoutées au §2 et au §5, lignes v9 marquées « REMPLACÉ ». RELAIS → `tsa-pigiste` : fact-check des seules valeurs v10 (§5, bloc du 03/12) et des chiffres RA de `guide-materiel-tennis.html` ; `tsa-acquisition` : `lastmod` du sitemap et carte de l'index pour `guide-materiel-tennis` (date du 3/12), si sa règle le demande.
- 2026-12-03 · `tsa-pigiste` — fact-check en circuit court du réalignement Blade 100 v10 (§5, « Fact-check du réalignement v10, 03/12/2026 »), sur `3f3bfb5`. `redaction:valeurs` 88 contrôlées, 0 écart, code 0 ; `build-tension-depart-figure.mts --check` OK FR et EN (EXPECTED [28, 29, 31]) ; `audit:comptages` conforme. Recalcul indépendant avec `calculateRCS` : tableau v10, note d'arrondi (29,40 → 29 Standard ; 29,61 → 30 Ferme), « L'essentiel » / « Key points », FAQ Blade (visible = FAQPage, FR et EN), repère v9 (31,46 → 31), graphique : tous exacts. Phrases au sens changé vérifiées : Ferme sur la v10 dès 52,43 lb, seuil 32 à 61,25 lb (hors plage), écart à 23 kg 29 / 32 (bruts 29,11 / 31,85) ; X-One Biphase et Poly Tour Air au palier Confortable conformes. `guide-materiel-tennis.html` : 109 RA publiés sur 140 fiches, 57 à 72, médiane 64 ; « plus de 130 » vrai. Glissance : 6 affirmations, 0 sans défense ; F7 respecté. Aucune correction (pas de R1). Soldé. RELAIS → orchestrateur.
