# Tension de cordage : choisir sa tension de départ pour sa raquette (mise à jour du guide)

| Champ | Valeur |
|---|---|
| Slug FR / EN | `guide-tension-cordage-tennis` / `tennis-string-tension-guide` (mise à jour, pas de nouvel article) |
| Circuit | complet (mise à jour d'un article existant ; ligne du comité : « circuit complet ») |
| Branche | `agent/redaction/guide-tension-cordage-tennis-depart`, partie de `main` @ `c3915eb` |
| Ouvert le | 2026-12-03, par l'orchestrateur |
| Demande d'origine | Ligne `2026-W49-1` de « TSA · Idées d'articles » (score 4,2, rang 1). Pierre, 03/12/2026 : « connecte toi à ma feuille google sheets TSA et traite le sujet le plus pertinent de la liste en utilisant les éléments qui te sont proposés » |
| Dossier précédent | `docs/redaction/guide-tension-cordage-tennis.md` (ligne W46-1, PR #158, en ligne le 12/11/2026) : écart montants-travers, tension demandée contre tension du tamis. Ce dossier-ci ne refait pas ce travail. |
| Statut | brief |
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

| # | Énoncé | Valeur | Niveau | Source (URL ouverte) | Consulté le | Extrait verbatim (25 mots au plus) | Recoupement | Base TSA | Statut |
|---|---|---|---|---|---|---|---|---|---|
| F1 | | | | | | | | | |

### Introuvable

- …

### Divergences avec la base (pour `tsa-core`)

| Produit | Champ | Base | Source externe (niveau, URL) | Écart |
|---|---|---|---|---|

### Points glissants repérés

- …

---

## 3. Iconographie — `tsa-pigiste` (candidats) · `tsa-redacteur` (décision)

Voies (charte §4) : **1** photo à licence explicite · **2** visuel généré par
script · **3** illustration générée par l'outil MCP de Pierre (seulement s'il est
connecté). Le visuel qui sert le mieux le lecteur l'emporte. Pour la voie 3, le
rédacteur note ici le prompt employé, puis le recopie dans `CREDITS.md`.

| # | Emplacement | Voie | Page de l'image ou prompt | Auteur | Licence (lue le) | Obligations | Risques (marque, personne, texte incrusté) | Décision du rédacteur |
|---|---|---|---|---|---|---|---|---|
| I1 | couverture | | | | | | | |

---

## 4. Questions ouvertes

- **Q-1** · de `<agent>` à `<agent>` · AAAA-MM-JJ — …
  - → `<agent>`, AAAA-MM-JJ : … (fait n° …)

---

## 5. Fact-check final — `tsa-pigiste`

### Valeurs produit (contrôle automatique)

Chaque valeur produit affichée par l'article, FR et EN, y compris dans les
tableaux, telle qu'elle est écrite. Champs : voir l'en-tête de
`scripts/redaction/verifier-valeurs.mts`.

```valeurs-produit
# sujet                                   | champ           | valeur citée | où
```

Sortie de `npm run redaction:valeurs -- docs/redaction/<slug-fr>.md` :

```
(coller la sortie)
```

### Affirmations

| # | Phrase de l'article (FR · EN) | Fait n° | Conforme | Correction demandée |
|---|---|---|---|---|

### Test de glissance

| Affirmation contestable | Par qui (fabricant · cordeur · médecin) | Défense (fait n°) ou « sans défense » |
|---|---|---|

---

## 6. Revue SEO — `tsa-acquisition`

### Contrôle on-page

- [ ] title, meta, H1 et slug FR et EN conformes au brief, ou écart motivé
- [ ] canonical ; hreflang réciproques sur la paire FR/EN
- [ ] JSON-LD Article valide (`image`, `datePublished`, `dateModified`) ; Breadcrumb ; FAQPage seulement si une FAQ visible lui correspond
- [ ] og:image et twitter:image en 1200 × 630, avec `og:image:alt`
- [ ] index du blog FR et EN ; sitemap (`BLOG_SLUGS`, `EN_BLOG_SLUGS`)
- [ ] maillage : liens entrants posés, sortants présents, lien vers le configurateur dans le corps (A3)
- [ ] `npm run audit:blog-funnel` et `npm run audit:blog-images` verts

### Propositions au rédacteur

| # | Où | Proposition | Motif SEO | Réponse du rédacteur |
|---|---|---|---|---|

### Vérification en production (après fusion)

- …

---

## 7. Journal

- AAAA-MM-JJ · `<agent>` — ce qui a été fait. RELAIS → …
- 2026-12-03 · `tsa-acquisition` — brief SEO (§1) écrit. Relevé SERP : Bing, Google et DuckDuckGo refusent l'accès automatisé (arrêt à la première réponse, charte F9) ; indice pris avec l'outil de recherche de la session, à refaire à la main. Décisions : mise à jour de la paire, slugs inchangés ; title FR et EN ramenés sous 60 caractères ; nouveau H2 « tension de départ, raquette par raquette » (plage du fabricant, indice RCS, une seule variable, pros datés) ; perte après la pose = renvoi vers `combien-de-temps-dure-un-cordage#cordage-neuf`, sans redite ; FAQ de `comparer-deux-montages` à corriger (règle des deux sources périmée depuis la charte v1.3). Charte F4 v1.3 appliquée de préférence au garde-fou « deux sources » du comité. Écart signalé : pas de Blade 100 v10 dans la base (v9 RA 67, TW donne 61 pour la v10) → `tsa-core`. Mise à jour planifiée fixée au 2027-09-30. RELAIS → `tsa-pigiste` : Q1 à Q10.
