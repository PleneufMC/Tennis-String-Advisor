# Tension de cordage : changer de famille sur le même cadre, jusqu'où descendre, lire un pourcentage de perte (mise à jour du guide)

| Champ | Valeur |
|---|---|
| Slug FR / EN | `guide-tension-cordage-tennis` / `tennis-string-tension-guide` (mise à jour, pas de nouvel article) |
| Circuit | complet (W50-1 : « complet » ; W49-1 : « court » ; le plus exigeant des deux est retenu, les deux lignes étant regroupées) |
| Branche | `agent/redaction/guide-tension-cordage-tennis-familles`, partie de `origin/main` @ `7979e36` ; worktree `C:\Users\plene\Documents\_wt\redac-tension-familles` |
| Ouvert le | 2026-12-15, par l'orchestrateur (passage planifié TSA_Idees_Bihebdo) |
| Demande d'origine | Lignes `2026-W49-1` (score 3,95, proposée le 2026-12-06 18:50) et `2026-W50-1` (score 3,44, proposée le 2026-12-13 18:50) de « TSA · Idées d'articles », regroupées parce qu'elles visent le même article (`guide-tension-cordage-tennis`) et la même question de fond (quelle tension de départ, et que veut dire la tension perdue). Consigne de Pierre du 03/12/2026, mot pour mot : « deux fois par semaine à heure fixe tu dois la consulter et traiter les sujets qui ne le sont pas sur le site » ; et, pour le premier sujet : « traite le sujet le plus pertinent de la liste en utilisant les éléments qui te sont proposés ». |
| Dossiers précédents | `docs/redaction/guide-tension-cordage-tennis.md` (W46-1, PR #158 : tension demandée contre tension du tamis, écart montants-travers) ; `docs/redaction/guide-tension-cordage-tennis-depart.md` (ancienne W49-1 du 02/12, PR #179 : tension de départ raquette par raquette, Blade 100 v10 et Pure Drive, §5.1 à 5.5). **Ce dossier ne refait pas ce travail** : il ajoute ce que l'article en ligne ne traite pas (changement de famille sur le même cadre, polyester souple monté bas vers 18 kg, jusqu'où descendre, lecture d'un pourcentage de perte de tension). |
| Statut | PR #197 ouverte le 2026-12-15 (https://github.com/PleneufMC/Tennis-String-Advisor/pull/197), en attente du GO de Pierre |
| Mise à jour planifiée | **2027-09-30**, confirmée par `tsa-acquisition` le 2026-12-15 (héritée du dossier `-depart`) ; plus tôt si un nouveau relevé TWU complet paraît ou si une nouvelle génération d'un cadre d'exemple (Blade 100, Pure Drive, Percept 100) sort |

### Ce que l'article en ligne couvre déjà (relevé de l'orchestrateur, 2026-12-15, `origin/main` @ 7979e36)

H2/H3 en ligne : 1. Ce que la tension change : la fermeté du tamis (1.1 effet) · 2. La tension demandée n'est pas celle de votre tamis (2.1 par famille de cordage) · 3. Montants et travers (3.1) · 4. Quelle tension choisir : partez de la fermeté · 5. Votre tension de départ, raquette par raquette (5.1 plage imprimée, 5.2 Blade 100 et Pure Drive, 5.3 une seule variable, 5.4 tension perdue après la pose, 5.5 Alcaraz et Sinner) · 6. FAQ · Conclusion. Comptages dans le texte : « synthétique » 1, « 18 kg » 0, « démo » 0, « Percept » 0, « descendre » 1. **Non couverts** : passage d'une famille à une autre sur le même cadre (poly → synthétique, poly → poly souple monté bas), « jusqu'où descendre », lecture d'un « 25 % » de perte (protocole, base de données de cordages), tension des raquettes de démo, cadre à tamis ouvert, Percept 100. Ce relevé est un repère pour le brief, pas un fait publiable.

### Ligne du comité, recopiée intégralement : `2026-W49-1` (rang 1, semaine 2026-W49)

- **Question** : Quand on passe d'un polyester à un synthétique, ou à un polyester souple monté bas (vers 18 kg), quelle tension de départ choisir sur son cadre, et comment l'ajuster ?
- **Titre de travail** : Tension de cordage : quelle tension de départ quand on change de famille de cordage sur le même cadre
- **Type** : Mise à jour d'un article existant
- **Score** : 3,95
- **Pourquoi** : Rang 1, score 3.95. Trois types de sources indépendants portent le sujet : Forums EN (3), Reddit (4) et 2 vidéos de 2 chaînes YouTube. Toroline A5 apparaît à la fois sur Reddit et chez TennCom. Les forums demandent la tension de départ en poly ou en multi sur Blade 100 v10, la tension après un passage du poly au synthétique en deux pièces, et un poly souple joué vers 18 kg. guide-tension-cordage-tennis, mis à jour le 3/12, y répond en partie. Les trois experts préconisent de le compléter, pas d'écrire un doublon. Search Console et GA4 : NON DOCUMENTÉ.
- **Signaux forums** : Convergence : 3 type(s) de sources — Forums EN 3 · Reddit 4 · Testeurs YouTube 2 vidéo(s), 2 chaîne(s)
  • Pourquoi une tension élevée peut-elle aller de pair avec un swing weight élevé, et à quelles conditions de vitesse de swing cela fonctionne-t-il ? — https://reddit.com/r/10s/comments/1xs3l2y/high_tensionhigh_swing_weight/ (reddit-10s)
  • Pourquoi la tension d'un cordage baisse-t-elle rapidement après l'encordage, au point de sembler différente de la valeur réglée ? — https://forum.tennisplayer.net/forum/tennisplayer/1154-the-mystery-of-fading-string-tension (tennisplayer-forum)
  • Comment classer différentes combinaisons de tension (montants/travers) selon l'angle de lancer qu'elles produisent, toutes choses égales par ailleurs ? — https://tt.tennis-warehouse.com/index.php?threads/ranking-tension-combination-by-launch-angle.806515/latest (talktennis)
  • Quel cordage polyester souple et fin permet de jouer à basse tension (environ 18 kg ou moins) tout en gardant de la puissance ? — https://tt.tennis-warehouse.com/index.php?threads/controlled-low-tension-poly-thats-comfortable.806561/latest (talktennis)
  • Quelle tension de départ choisir pour un cordage polyester ou multifilament sur une raquette Wilson Blade 100 V10 ? — https://reddit.com/r/tennisracquets/comments/1xwhrre/wilson_blade_100_v10_string_and_tension/ (reddit-tennisracquets)
  • Quel cordage, entre deux modèles de type A5 et Sync, conserve le mieux sa tension en montage full bed, et lequel offre la meilleure sensation de jeu ? — https://reddit.com/r/10s/comments/1xyrgud/a5_vs_sync_strings_which_has_better_tension/ (reddit-10s)
  • Quelle tension choisir en passant d'un cordage polyester à un boyau synthétique, avec un montage deux pièces (mains et travers) ? — https://reddit.com/r/10s/comments/1y8q7o9/tension_rec_for_going_from_poly_to_syn_gut/ (reddit-10s)
  Google : Quelle tension utilise Alcaraz ? ; Quelle est la tension de cordage de Roger Federer ? ; Quelle est la tension du cordage de sinner ? ; What tension does Carlos Alcaraz use? ; Is 55lbs tension a lot in tennis? ; What tension does Coco Gauff use?
  Avis de testeurs (YouTube) :
  ▶ @Tennisnerd — New racquets and string tensions on tour! — https://www.youtube.com/watch?v=uB3uXPW5O3U — même sujet (Tension du cordage)
  ▶ @TennCom — Toroline Explained — https://www.youtube.com/watch?v=E1Pl5d_8dC4 — même sujet (Tension du cordage) ; produit cité sur les forums et testé dans la vidéo : Toroline A5
  ▶ @RacketsRunnersVancouver — Everything you need to know about Solinco Strings!! Solinco Strings Comparison | Rackets & Runners — https://www.youtube.com/watch?v=8BJq6dZXZUI&pp=0gcJCTwIAYcqIYzv — même sujet (Tension du cordage)
- **Avis du comité** : Acquisition 2/5, risque 5/5 — Mise à jour de guide-tension-cordage-tennis : ajouter la perte de tension après la pose, l'écart montants/travers et la tension de départ pour un poly souple. Rien à publier en article séparé.
  Pigiste 4/5, risque 2/5 — 1) Quelle part de la perte de tension après pose est mesurée (L1 ou fabricant) et quelle part reste un usage ? 2) Les tensions de départ par raquette (plage imprimée L0, RA en BASE) sont-elles déjà toutes couvertes par guide-tension-cordag…
  Contradicteur 4/5, risque 2/5 — Quelle tension de départ essayer sur un cadre identifié, puis comment l'ajuster en ne changeant qu'une variable ? Distinguer consigne machine, tension après pose et fermeté estimée avec indice et palier. Privilégier une mise à jour du guid…
- **Garde-fous** : Barème poly/synthétique et classement montants/travers par angle : NON DOCUMENTÉ, l'écrire. Écart montants/travers et « +2 kg » : usage sans source primaire. Confort via l'indice et son palier, sans effet santé ; baisser la tension n'est pas un remède, douleur persistante = professionnel de santé. Tensions des pros : deux sources indépendantes, valables pour leur cadre. Testeurs : TennCom affilié et vendeur Toroline, Rackets & Runners revendeur, Tennisnerd avec codes promo, Speed non testée. Citer chaîne et lien, jamais comme mesure. Forums : signaux. Pas de « meilleur » hors classement du site.
- **Questions pour le pigiste** : • Existe-t-il une source primaire (fabricant ou mesure L1) sur l'ajustement de tension entre polyester et synthétique sur un même cadre, ou n'est-ce qu'un usage ?
  • Au-delà de l'essai Ashaway déjà cité (environ 13 % perdus sans jouer), quelles mesures publiées de perte de tension après pose existent par famille de cordage ?
  • Sur la fiche Blade 100 v10, quels indice et palier le configurateur donne-t-il pour un polyester souple à 18 kg et pour un synthétique en milieu de plage ?
  • Les tensions actuelles d'Alcaraz et de Sinner citées dans le guide sont-elles confirmées par deux sources indépendantes et datées ?
  • Une mesure publiée compare-t-elle la tenue de tension de Toroline A5 et d'un cordage Sync, hors avis de testeurs ?
- **Durée de vie** : Longue : la méthode (plage du cadre, indice de fermeté, une variable à la fois) ne vieillit pas. Seules les fiches produits et les tensions des pros sont à revoir à chaque saison.
- **Slug FR** : guide-tension-cordage-tennis
- **Slug EN** : tennis-string-tension-guide
- **Circuit** : court
- **Drapeaux** : menage:2 idée(s) déjà traitée(s) sur le site, archivée(s) (2026-W49-2, 2026-W45-3) ; search_console_ko:Client authentication failed (e.g., unknown client, no client authentication included, or unsupported authentication method). ; ga4_ko:Client authentication failed (e.g., unknown client, no client authentication included, or unsupported authentication method).
- **Proposé le** : 2026-12-06 18:50

### Ligne du comité, recopiée intégralement : `2026-W50-1` (rang 1, semaine 2026-W50)

- **Question** : Jusqu'où peut-on baisser la tension de son cordage, et comment lire un pourcentage de perte de tension sans confondre tension demandée, tension du tamis et perte mesurée ?
- **Titre de travail** : Tension cordage tennis : jusqu'où descendre, et comment lire un pourcentage de perte de tension
- **Type** : Mise à jour d'un article existant
- **Score** : 3,44
- **Pourquoi** : Trois types de sources indépendants portent le sujet : forums EN (1), Reddit (4), YouTube (2 vidéos, 2 chaînes). Cinq questions de forum portent sur la lecture d'un pourcentage de perte, la basse tension, le polyester sur raquette de démo, le tamis ouvert et la Percept 100. Google remonte surtout les tensions des pros. Search Console et GA4 : NON DOCUMENTÉ. Les avis de testeurs (Tennisnerd, TennCom, Rackets & Runners) ne chiffrent aucune tension. Les trois experts (3/5) concluent qu'un nouvel article doublerait guide-tension-cordage-tennis : on complète cet article.
- **Signaux forums** : Convergence : 3 type(s) de sources — Forums EN 1 · Reddit 4 · Testeurs YouTube 2 vidéo(s), 2 chaîne(s)
  • Comment interpréter la statistique de perte de tension d'un cordage (par exemple 25 %) dans une base de données de cordages ? — https://tt.tennis-warehouse.com/index.php?tags/tension-loss/ (talktennis)
  • Quelle tension de cordage choisir pour une raquette à motif ouvert orientée spin, quand les recommandations divergent entre fabricants (tension haute ou basse) ? — https://reddit.com/r/tennisracquets/comments/1y4yzhf/spin_racquets/ (reddit-tennisracquets)
  • Quel cordage et quelle tension choisir sur la Percept 100 pour limiter les douleurs de bras ? — https://reddit.com/r/tennisracquets/comments/1yfv3oz/percept_100_strings_mach10_arm_pain/ (reddit-tennisracquets)
  • Quelle tension choisir pour un cordage polyester sur une raquette de démo, et pourquoi est-elle souvent plus basse que 55 lbs ? — https://reddit.com/r/10s/comments/1yez0g4/default_string_tension_for_demo_racquets/ (reddit-10s)
  • Jusqu'à quelle tension peut-on descendre sans que le cordage perde trop de tension après quelques séances ? — https://reddit.com/r/10s/comments/1yipiuc/how_low_can_you_go_string_tension/ (reddit-10s)
  Google : Quelle tension utilise Alcaraz ? ; Quelle tension de cordage Jannik Sinner utilise-t-il ? ; Quelle est la tension de cordage de Roger Federer ? ; What is the best string tension for tennis? ; What tension does Carlos Alcaraz use? ; Is 27 tension good for smashing?
  Avis de testeurs (YouTube) :
  ▶ @Tennisnerd — New racquets and string tensions on tour! — https://www.youtube.com/watch?v=uB3uXPW5O3U — même sujet (Tension du cordage)
  ▶ @TennCom — Toroline Explained — https://www.youtube.com/watch?v=E1Pl5d_8dC4 — même sujet (Tension du cordage)
  ▶ @RacketsRunnersVancouver — Everything you need to know about Solinco Strings!! Solinco Strings Comparison | Rackets & Runners — https://www.youtube.com/watch?v=8BJq6dZXZUI&pp=0gcJCTwIAYcqIYzv — même sujet (Tension du cordage)
- **Avis du comité** : Acquisition 3/5, risque 4/5 — Mise à jour de guide-tension-cordage-tennis : ajouter une réponse chiffrée aux questions du forum (jusqu'où descendre sans perte de tension excessive, tension d'un polyester sur raquette à tamis ouvert ou démo, bras sensible sur Percept 10…
  Pigiste 3/5, risque 3/5 — 1) Quelle plage de tension la fiche L0 donne-t-elle pour la Percept 100 et pour d'autres cadres ? 2) Quelle perte de tension mesurée (L1/BASE) selon les cordages, et que signifie un « 25 % » ? 3) Quelle part d'avis non chiffrés (« descendr…
  Contradicteur 3/5, risque 4/5 — Comment distinguer tension demandée, tension mesurée et pourcentage de perte selon le protocole ? Pour la Percept 100, remplacer « limiter les douleurs » par comparer la fermeté des montages, indice et palier compris, sans conseil conditio…
- **Garde-fous** : Distinguer tension demandée, tension mesurée et pourcentage de perte, protocole cité (NON DOCUMENTÉ). Ni compensation « +x kg » ni seuil universel de basse tension (cf. combien-de-temps-dure-un-cordage). Percept 100 : aucun effet sur les douleurs ; fermeté via indice et palier (NON DOCUMENTÉ) ; douleur persistante : professionnel de santé. Chaque recommandation fabricant sourcée, sans mêler des données de nature différente. Tensions des pros : deux sources indépendantes. Forums : signaux. Testeurs L3 : chaîne, lien et intérêts (TennCom affilié et vendeur, Rackets & Runners revendeur, codes Tennisnerd), jamais comme une mesure.
- **Questions pour le pigiste** : • Quelle plage de tension la fiche fabricant de la Percept 100 imprime-t-elle, et quels indice et palier de fermeté notre base donne-t-elle pour ses montages ?
  • Dans la base de cordages citée sur les forums, comment le pourcentage de perte de tension est-il mesuré (tension de départ, durée, conditions) ?
  • Quelles recommandations publiées de fabricants divergent sur la tension des cadres à tamis ouvert, et quelle est la source primaire de chacune ?
  • Une source primaire explique-t-elle pourquoi les raquettes de démo en polyester sont cordées sous 55 lb, ou s'agit-il d'un usage non documenté ?
  • Existe-t-il une mesure publiée de la perte de tension selon la tension de pose, qui permette de répondre à « jusqu'où descendre » ?
- **Durée de vie** : Evergreen : la lecture de la plage du cadre et du pourcentage de perte ne change pas d'une saison à l'autre. Seule la section sur les tensions des pros se date et doit être revérifiée à chaque mise à jour.
- **Slug FR** : guide-tension-cordage-tennis
- **Slug EN** : tennis-string-tension-guide
- **Circuit** : complet
- **Drapeaux** : search_console_ko:Client authentication failed (e.g., unknown client, no client authentication included, or unsupported authentication method). ; ga4_ko:Client authentication failed (e.g., unknown client, no client authentication included, or unsupported authentication method). ; ecartes:c3 (veto acquisition)
- **Proposé le** : 2026-12-13 18:50

### Note de l'orchestrateur sur les deux lignes

- Les deux lignes, signaux et avis compris, sont des **signaux** et non des sources (charte). Les signaux de W49-1 recoupent ceux de l'ancienne W49-1 du 02/12 (#179) ; seules les questions « poly → synthétique », « poly souple vers 18 kg » et les nouvelles questions de W50-1 sont neuves.
- W50-1 porte le drapeau `ecartes:c3 (veto acquisition)` : une variante (c3) a été écartée par le comité, la mise à jour du guide reste retenue.
- Percept 100 et « douleurs de bras » (W50-1) : le garde-fou du comité s'applique (comparer la fermeté des montages, indice et palier, aucun effet sur les douleurs ; douleur persistante = professionnel de santé).
- Toute fiche absente ou divergente (Percept 100, Blade 100 v10, A5, Sync…) se signale à `tsa-core` au §4 ; elle ne se corrige pas dans cette PR.
- Décisions de Pierre applicables : charte v1.4/v1.5 ; 23/11/2026 « les noms de joueurs sont bienvenus, une source datée suffit » (F4, lève l'exigence de deux sources indépendantes des lignes du comité) ; rien n'est publié sans son GO ; aucun accord Tennis-Point (aucun lien affilié présenté comme tel).

> Règles : `docs/redaction/CHARTE.md`. Déroulé : `docs/redaction/README.md`.
> On n'écrit que dans ses sections ; on répond aux questions qui nous sont
> adressées au §4 ; chaque passage laisse une entrée au §7.

---

## 1. Brief SEO — `tsa-acquisition`

> Écrit le 2026-12-15 sur `agent/redaction/guide-tension-cordage-tennis-familles` (`origin/main` @ 7979e36). **Mise à jour d'une paire existante, pas un nouvel article** : slugs, title et H1 restent ; on ajoute trois sous-sections, quatre questions de FAQ et un visuel de corps. Tout ce qui suit sur le contenu est une **demande au pigiste et au rédacteur**, pas un fait publiable : les chiffres de la base cités ci-dessous sont des ordres de grandeur que j'ai calculés pour cadrer le brief (calcul `calculateRCS`, profil standard, sans travers), à rétablir par le pigiste (F1) et à recalculer par le script du visuel.

### Requête et intention

- Requête principale FR : **tension cordage tennis** (inchangée : c'est celle sur laquelle le guide porte le blog, 33 utilisateurs du 03/07 au 30/09). Les ajouts visent des **requêtes de traîne** qui s'y rattachent, sans en faire de nouvelles cibles de page.
- Requête principale EN : **tennis string tension** (inchangée).
- Requêtes secondaires FR : « quelle tension passer du polyester au synthétique » · « tension cordage changement de cordage » · « tension polyester souple 18 kg » · « jusqu'à quelle tension descendre cordage » · « tension minimum raquette » · « perte de tension cordage pourcentage » · « tension raquette de démo ».
- Requêtes secondaires EN : « string tension switching from poly to synthetic gut » · « how low can you string a tennis racquet » · « low tension poly » · « tension loss percentage meaning » · « demo racquet string tension » · « string tension open string pattern ».
- Intention, en une phrase : **je change de cordage (ou je veux descendre en tension) sur la même raquette : à quelle tension je pars, jusqu'où je peux aller, et que veut dire le « % de perte » que je lis dans une base de cordages ?**

### Durée de vie (evergreen d'abord, charte §1)

- Durée de vie attendue : **des années**.
- Pourquoi : les trois questions ajoutées sont des questions de méthode (même cadre, autre famille ; borne basse de la plage imprimée ; lecture d'un pourcentage) qui ne dépendent ni d'une saison ni d'une sortie. Ce qui se périme est déjà identifié et daté : les exemples de cadres (Blade 100 v10, Pure Drive, et la Percept 100 si le rédacteur la retient), les tensions d'Alcaraz et de Sinner, et les chiffres tirés du relevé TWU du 29/09/2026.
- Année dans le titre ou le slug : **non**. **Date de mise à jour planifiée confirmée : 2027-09-30** (en-tête), avec deux déclencheurs anticipés ajoutés à ceux du dossier `-depart` : un nouveau relevé TWU complet (les médianes de perte par famille et les rigidités des familles changent), une nouvelle génération de la Percept 100 si elle sert d'exemple.

### SERP observée

**Relevé automatique refusé, non contourné (charte F9)**, le 2026-12-15 :
- Bing (`bing.com/search`, `cc=FR` puis `cc=US`) a rendu une page « Aucun résultat » pour trois requêtes, dont « tension cordage tennis » : page vide servie à un client automatisé, que je lis comme un refus. Pas de nouvel essai.
- Google (`google.com/search?hl=fr`) a rendu une page « Si vous avez des difficultés à accéder à la recherche Google » : refus. Pas de nouvel essai.

**Indice de substitution** : outil de recherche de la session (moteur non identifié, ni Bing ni Google, personnalisation inconnue), 2026-12-15. Les colonnes « couvre / rate » viennent du résumé de l'outil et de la lecture des titres, **pas des pages ouvertes** : le pigiste les lit (Q12). **Le relevé Bing et Google est à refaire à la main** par Pierre ou depuis Bing Webmaster Tools dès son branchement.

| Moteur | Date | Rang | Résultat | Ce qu'il couvre | Ce qu'il rate |
|---|---|---|---|---|---|
| outil de session | 2026-12-15 | 1 | decathlon.fr, « quelle tension choisir pour le cordage de sa raquette de tennis » | plages générales (« 18 à 25 kg »), durée d'un polyester en heures | aucune source, aucune lecture d'un pourcentage, rien sur le changement de famille sur un même cadre |
| (requête : « tension cordage tennis passer du polyester au synthétique quelle tension ») | | 2 | wilson.com/fr-fr, « Quelle tension de cordage dois-je utiliser sur ma raquette de tennis ? » | polyester plus bas (« 20 à 24,5 kg ») ; argument « éviter les blessures au bras » | affirmation de santé sans source (à ne pas reprendre, F7) ; aucun indice de fermeté |
| | | 3 | decathlon.ch, même page que le rang 1 | idem | idem |
| | | 4 | wilson.com/fr-fr/blogs, version anglaise de la page Wilson | idem rang 2 | idem |
| | | 5 | tennismajors.com, « Les tests de Seb #3 : la tension du cordage » | test d'un joueur | protocole individuel, aucune donnée de base |
| outil de session | 2026-12-15 | 1 | wilson.com/en-gb, « What String Tension Should I Use in My Tennis Racket? » | poly plus bas que le nylon | même limite que ci-dessus |
| (requête : « string tension switching from polyester to synthetic gut same racquet ») | | 2 | wilson.com/en-us, même page | idem | idem |
| | | 3 | tenniscompanion.org, fil de forum « question on string tension » | signal (L4) | — |
| | | 4 | tennis-warehouse.com, « What tension do I string my tennis racquet at » | règle d'usage : milieu de plage pour synthétique et multi, 2 lb plus bas pour le poly | aucune mesure ; écart non justifié |
| | | 5 | wilson.com/en-us/blog, doublon | idem | idem |

Hors des cinq premiers, l'outil fait remonter des écarts **contradictoires** entre revendeurs (2 lb chez Tennis Warehouse, « 2 à 4 lb » chez Central Sports, « 5 à 8 lb » chez Tennis Express), un essai Ashaway à 60 lb sur 21 jours, et les pages « dead strings » de TWU. **Ce que la SERP ne fait jamais** : montrer ce que le changement de famille fait à la fermeté du montage sur un cadre donné, dire que les écarts publiés divergent du simple au quadruple, et expliquer ce que vaut le « % de perte » d'une base de cordages.

### Angle différenciant

1. **Sur le même cadre, la famille pèse plus que la tension.** Le moteur du site le chiffre : 1 kg = 0,5 point d'indice, alors que passer d'un polyester médian (216,6 lb/in) à un synthétique médian (180) en vaut environ 4, et au polyester le moins rigide de la base (154,9) environ 7. Ordres de grandeur sur une Blade 100 v10 (RA 61) : polyester médian à 18 kg ≈ 27, synthétique médian à 24 kg ≈ 26 ; polyester le moins rigide à 18 kg ≈ 20. Le joueur qui « descend à 18 kg avec un poly souple » et celui qui « remonte au milieu de plage avec un synthétique » peuvent donc se retrouver au **même palier**. Aucun concurrent ne le montre ; c'est le cœur du visuel de corps.
2. **Les règles d'écart publiées divergent et aucune n'est mesurée** : on les cite comme des usages, avec leur source, et on donne à la place une méthode qui ne dépend d'aucune d'elles : choisir la tension qui garde le palier voulu dans le configurateur, puis une seule variable (déjà en 5.3).
3. **Jusqu'où descendre** : la borne basse de la plage imprimée par le fabricant (L0), rien de mesuré en dessous, et ce que la base dit de l'effet sur l'indice. **Aucun seuil universel**, aucune promesse sur le bras.
4. **Lire un pourcentage de perte** : trois chiffres qu'on ne mélange pas (consigne, tension du tamis, perte en % d'une base), ce que TWU dit et ne dit pas de son protocole, pourquoi un « 25 % » ne se convertit ni en kilos à ajouter ni en points d'indice.

### Cannibalisation

| Article existant | Requête proche | Décision (lier · fusionner · différencier) |
|---|---|---|
| `combien-de-temps-dure-un-cordage` (FR) · `how-long-do-tennis-strings-last` (EN) | perte de tension, « trois tensions à ne pas confondre », compensation « +x kg », pré-étirage | **Différencier et lier.** Il possède la détente dans le temps et la question de la compensation (§6, ancre `#cordage-neuf` déjà utilisée par le guide). Le guide ne refait ni le tableau des trois moments ni la discussion de compensation : la nouvelle 2.2 tient en un court paragraphe et un tableau de trois lignes, puis renvoie. Les définitions des trois tensions doivent être **mot pour mot compatibles** avec celles de cet article. |
| `cordage-mono-vs-multifilament` (FR) · `polyester-vs-multifilament-strings` (EN) | « la tension au changement de famille » | **Différencier et lier.** Lui aide à **choisir la famille** ; le guide règle **la tension une fois la famille choisie**, sur un cadre donné. Il cite déjà Mauguin, Tennis Warehouse (2 lb) et Wilson (même écart) : le guide reprend **les mêmes sources dans les mêmes termes** (pas de chiffre divergent entre deux pages du site) et renvoie vers lui pour le choix de famille. Proposition au rédacteur : dans ce paragraphe de l'article mono, remplacer le renvoi générique « voir le guide de la tension » par l'ancre de la nouvelle sous-section. |
| `meilleur-cordage-polyester-2026` (FR) · `best-polyester-tennis-strings-2026` (EN) | perte de tension par polyester, « ce que ce pourcentage ne dit pas » | **Lier.** Il possède le tableau par cordage et par jauge et le graphique rigidité / perte. La 2.2 du guide définit le pourcentage et renvoie vers son §4 pour les chiffres par cordage ; aucun classement de cordages dans le guide (garde-fou « pas de meilleur hors classement du site »). Toroline A5 contre Sync : pas dans ce guide. |
| `guide-materiel-tennis` (FR) · `how-to-choose-tennis-equipment` (EN) | « ce que change la tension », « partir de la plage de la raquette » | **Lier** (hub → guide). Rien à fusionner. |
| `comparer-deux-montages-cordage-tension` (FR) · `compare-two-string-setups-same-tension` (EN) | même consigne, fermeté différente | **Lier** depuis la nouvelle 5.4 (le guide y renvoie déjà en 2.1 pour le cas où le cadre change). |
| `montage-hybride-cordage-tennis` (FR) · `hybrid-tennis-string-setup` (EN) | poly en montants, synthétique en travers | **Lier**, une phrase : le signal Reddit « poly → syn gut, two-piece » parle d'une **méthode de pose en deux pièces**, pas d'un hybride ; le rédacteur ne doit pas confondre les deux. |
| `plan-de-cordage-tennis` (FR) · `tennis-string-pattern` (EN) | tamis ouvert | **Lier** si le point « tamis ouvert » est retenu (Q8). |
| `tension-cordage-hiver`, `cordage-tennis-chaleur` | tension et température | déjà liés en 2.1, rien à changer. |

Aucun nouvel article. Le drapeau `ecartes:c3 (veto acquisition)` de W50-1 est cohérent : un article « jusqu'où descendre » séparé doublerait le guide et `combien-de-temps-dure-un-cordage`.

### Balises proposées

**Title et H1 inchangés** (ils portent la requête principale et la promesse « tension de départ … et comment l'ajuster », que les ajouts approfondissent). **Meta description : légère retouche** pour dire le changement de cordage, sans promettre ce que l'article ne tient pas. Slugs inchangés (URL en ligne, hreflang réciproques déjà posés). `dateModified` : mis à jour par le rédacteur à la date du corps modifié ; je reporte la même date dans `sitemap.ts` (`BLOG_ARTICLES`, `EN_BLOG_ARTICLES`) et sur les cartes des deux index à l'étape 4b.

| | FR | EN |
|---|---|---|
| title (60 caractères au plus) | inchangé : « Tension cordage tennis : quelle tension pour votre raquette » (59) | inchangé : « Tennis String Tension: Where to Start for Your Racquet » (54) |
| meta description (155 au plus) | « Tension cordage tennis : partez de la plage du cadre, ajustez quand vous changez de cordage, lisez la fermeté avec l'indice RCS. Blade 100, Pure Drive. » (153) | « Tennis string tension: start from your racquet's range, adjust when you switch string type, read firmness with the RCS index. Blade 100, Pure Drive. » (148) |
| H1 | inchangé | inchangé |
| slug | `guide-tension-cordage-tennis` | `tennis-string-tension-guide` |

### Plan proposé (H2, H3)

Plan en ligne conservé ; **ajouts en gras**. La numérotation des H3 de la section 5 se décale ; les ancres existantes (`tensions-alcaraz-sinner`, `alcaraz-sinner-tension`, `starting-tension`) **ne changent pas** (des liens internes y pointent).

1. Ce que la tension change : la fermeté du tamis (1.1) — inchangé.
2. La tension demandée n'est pas celle de votre tamis (2.1 par famille) — inchangé, puis :
   - **2.2 Lire un pourcentage de perte de tension** (ancre FR `lire-perte-de-tension`, EN `reading-tension-loss`). Un tableau de trois lignes : *tension demandée* (consigne machine) · *tension du tamis* (ce qu'un appareil lit, à un moment, avec un protocole) · *perte en %* d'une base de cordages (pour TWU : corde seule, 51 lb, balayage « Fast », protocole exact non publié). Ce qu'un « 25 % » permet : **comparer deux cordages du même relevé**, rien d'autre. Ce qu'il ne permet pas : prédire la tension de votre raquette, chiffrer une compensation, se convertir en points d'indice (l'indice se calcule sur la consigne). Renvois : `meilleur-cordage-polyester-2026` §4 pour les chiffres par cordage, `combien-de-temps-dure-un-cordage#cordage-neuf` pour la détente et la compensation.
3. Montants et travers — inchangé. (Le classement de combinaisons montants/travers « par angle de sortie » du forum : **NON DOCUMENTÉ, ne pas l'ajouter**.)
4. Quelle tension choisir : partez de la fermeté — inchangé.
5. Votre tension de départ, raquette par raquette :
   - 5.1 Plage imprimée · 5.2 Blade 100 et Pure Drive · 5.3 Une seule variable — inchangés ;
   - **5.4 Vous changez de famille de cordage sur le même cadre** (ancre FR `changer-de-famille`, EN `switching-string-type`). Ordre : (a) la réponse en deux phrases : la famille change davantage la fermeté que la tension ; partez de la tension qui redonne le palier que vous connaissiez, pas d'un écart forfaitaire ; (b) le visuel de corps (ci-dessous) sur deux cadres de la base ; (c) **polyester → synthétique** : les écarts publiés (Tennis Warehouse, Wilson, autres revendeurs) cités **comme usages**, avec leur divergence, sans en adopter un ; (d) **polyester → polyester souple monté bas (vers 18 kg)** : ce que dit l'indice, à comparer à la borne basse de la plage du cadre (Q3) ; (e) lien vers le configurateur à cet endroit (« comparez vos deux montages ») ; (f) renvoi vers `cordage-mono-vs-multifilament` pour le choix de la famille. **Exemple Percept 100** (signal W50-1) : seulement pour **comparer la fermeté de montages** (indice et palier), jamais pour « limiter les douleurs ».
   - **5.5 Jusqu'où descendre ?** (ancre FR `jusqu-ou-descendre`, EN `how-low`). (a) La réponse : la borne basse de la plage imprimée est la seule limite publiée, et elle est propre au cadre ; aucun seuil universel n'est établi en dessous. (b) Ce que disent les fabricants d'une pose hors plage (garantie, Q4). (c) Ce qu'on sait de la perte à basse tension : Cross et Bower, corde tendue à 18 kg, perd dans les mêmes proportions qu'à 28 kg (déjà établi dans `combien-de-temps…`, à citer à l'identique et lier). (d) Ce que la baisse fait à l'indice (0,5 point par kg) et rappel du seuil : la fermeté se lit, la tension n'est pas un remède ; douleur persistante = professionnel de santé. (e) **Raquettes de démo** et **cadre à tamis ouvert** : un paragraphe chacun **seulement si** le pigiste trouve une source primaire (Q7, Q8) ; sinon, une phrase « usage non documenté » ou rien.
   - 5.6 (ex-5.4) Et la tension perdue après la pose ? — inchangé, avec un renvoi vers la 2.2.
   - 5.7 (ex-5.5) Alcaraz et Sinner — inchangé (tensions revérifiées à la date du corps, Q11).
6. FAQ — quatre questions ajoutées, **chacune visible et reprise mot pour mot dans le FAQPage** (`audit:jsonld`) :
   - FR « Quelle tension choisir quand on passe d'un polyester à un synthétique ? » · EN « What tension should I use when switching from polyester to synthetic gut? »
   - FR « Peut-on corder un polyester souple vers 18 kg ? » · EN « Can I string a soft polyester around 40 lb (18 kg)? »
   - FR « Jusqu'à quelle tension peut-on descendre ? » · EN « How low can you string a racquet? »
   - FR « Que veut dire un pourcentage de perte de tension de 25 % ? » · EN « What does a 25% tension loss figure mean? »
   - Optionnelle, seulement si Q7 aboutit : « Pourquoi les raquettes de démo sont-elles cordées plus bas ? »
   Les réponses commencent par la réponse (charte §1), sans chiffre de compensation. La question existante « Combien de tension un cordage perd-il juste après la pose ? » reste ; la nouvelle question sur les 25 % en est distincte (base de cordages, pas raquette).
7. Conclusion — une ligne ajoutée sur le changement de famille.

Hors périmètre (signaux écartés) : tension haute et swingweight élevé (Reddit) ; classement montants/travers par angle ; A5 contre Sync (produit, pas méthode) ; « 55 lb c'est beaucoup ? » (déjà traité par la conversion kg/lb et la plage).

### Maillage

- **Entrants** (posés par le rédacteur) :
  - `cordage-mono-vs-multifilament`, paragraphe « La tension au changement de famille » → `guide-tension-cordage-tennis.html#changer-de-famille`, ancre « régler la tension quand vous changez de famille » (EN : `polyester-vs-multifilament-strings` → `#switching-string-type`, « setting the tension when you switch string type ») ;
  - `meilleur-cordage-polyester-2026`, sous-section « Ce que ce pourcentage ne dit pas » → `#lire-perte-de-tension`, ancre « lire un pourcentage de perte de tension » (EN : `best-polyester-tennis-strings-2026` → `#reading-tension-loss`) ;
  - `combien-de-temps-dure-un-cordage`, « Faut-il corder plus tendu pour compenser ? » (dernière phrase, qui renvoie déjà vers le guide) → `#jusqu-ou-descendre` si la phrase parle de baisser la consigne, sinon inchangé ;
  - `guide-materiel-tennis`, « Partir de la plage de la raquette » → `#changer-de-famille`, ancre « changer de cordage sur le même cadre ».
- **Sortants** (dans le corps) : **configurateur dans 5.4** (`href="/configurator"`, EN `href="/en/configurator"`, jamais `rel="noreferrer"` ni `referrerpolicy`, règle A3) ; fiches produit des cadres d'exemple (`/racquets/wilson-blade-100-v10`, `/racquets/yonex-percept-100` si retenue ; EN `/en/racquets/<id>.html`) et du polyester le moins rigide (`/tennis-strings/yonex-poly-tour-air`) ; articles : mono-vs-multi, meilleur-polyester §4, combien-de-temps `#cordage-neuf`, plan-de-cordage (si 5.5 (e)), montage-hybride (une phrase, cf. cannibalisation).
- **Aucun lien d'achat** ni lien Tennis-Point dans le corps (aucun accord ; `tsa-revenue` seulement).

### Questions de faits pour le pigiste

Reprend et précise les questions des deux lignes du comité. « BASE » = à établir dans `src/data/` et par le moteur (indice de `setupFirmnessIndex`, profil standard, sans travers sauf mention).

- **Q1.** Source primaire (fabricant L0, laboratoire L1, association de cordeurs) d'un **écart de tension entre polyester et synthétique sur un même cadre** ? Sinon, recenser les usages publiés avec leur valeur exacte et leur page : Tennis Warehouse (2 lb sous le milieu de plage), Wilson (« environ 1 kg », déjà cité par mono-vs-multi : vérifier la même page et la même valeur), Tecnifibre (page « quelle tension pour votre cordage »), Central Sports (« 2 à 4 lb »), Tennis Express (« 5 à 8 lb »). Statut attendu : **usage** (F3), sauf preuve contraire.
- **Q2.** BASE : pour la **Wilson Blade 100 v10** (RA de la fiche) et la **Yonex Percept 100** (RA de la fiche), indice et palier de quatre cordages à 18, 20, 22, 24 et 26 kg : polyester de rigidité médiane de la famille, polyester le moins rigide (Yonex Poly Tour Air, 154,9 lb/in, à confirmer), synthétique de rigidité médiane, multifilament de rigidité médiane. Médianes et effectifs des familles à rétablir (mon calcul : polyester 103 fiches, médiane 216,6 ; synthétique 16, médiane 180 ; multifilament 45, médiane 162). Dire si « médiane » désigne une fiche réelle ou une valeur de calcul (le visuel doit le dire).
- **Q3.** Plage de tension **imprimée par le fabricant** (L0) pour la Blade 100 v10 et la Percept 100 (unité d'origine, kg ou lb), et pour les deux cadres déjà en exemple si elle a changé depuis le dossier `-depart`. La borne basse est-elle sous ou au-dessus de 18 kg ?
- **Q4.** Un fabricant (Wilson, Babolat, Yonex, Head) dit-il ce qui se passe **sous la borne basse** de la plage (garantie, déformation, rien) ? Page et extrait ; sinon « introuvable ».
- **Q5.** Mesure publiée de la **perte de tension selon la tension de pose** (basse contre haute) : au-delà des deux courbes de Cross et Bower (28 et 18 kg, déjà au dossier de `combien-de-temps…`), existe-t-il une mesure L1 qui réponde à « jusqu'où descendre » ? Sinon « introuvable ».
- **Q6.** **Protocole du pourcentage de perte TWU** : que publie TWU (pages « String Database », « dead strings » parties 1 et 2) sur la tension de départ, la durée, le nombre d'impacts, la machine ? Phrase exacte qui le présente comme « indication comparative ». Vérifier que le « 25 % » d'un fil Talk Tennis (tag « tension-loss ») renvoie bien à cette base, sinon le dire.
- **Q7.** **Raquettes de démo** : source primaire (fabricant, revendeur qui gère un programme de démo, en L2 au mieux) de la tension à laquelle elles sont cordées et du motif ? Sinon : usage non documenté (le paragraphe ne s'écrit pas).
- **Q8.** **Cadres à tamis ouvert** (16 × 18, 16 × 19 orientés effet) : recommandations publiées de fabricants qui divergent (tension plus haute ou plus basse), chacune avec sa page L0 ; sinon « introuvable ». Ne pas mêler une page produit et un conseil de blog (F2).
- **Q9.** **Ashaway** : l'essai à 60 lb sur 21 jours (synthétique 17,3 %, polyester 15,2 %, polycétone 11,9 %, selon l'outil de recherche) est-il le même que celui « environ 13 % en deux jours » déjà cité par `combien-de-temps…` ? Page, date, protocole ; c'est un fabricant qui teste son propre produit : niveau et intérêt à écrire.
- **Q10.** **Polyester souple vers 18 kg** : la question Talk Tennis « controlled low tension poly » cite-t-elle des cordages précis ? Leur fiche existe-t-elle dans la base, avec quelle rigidité ? (Signal seulement : pas de recommandation de produit dans le guide.)
- **Q11.** Tensions d'**Alcaraz et de Sinner** déjà dans 5.5 : toujours valables à la date du corps ? Une source datée suffit (charte F4 v1.3, décision de Pierre du 23/11/2026) ; signaler toute source plus récente contradictoire.
- **Q12.** Ouvrir les cinq premiers résultats du relevé (Decathlon, Wilson FR et EN, Tennis Warehouse « what tension », Tennis Majors) et dire en une ligne ce qu'ils affirment réellement sur le changement de famille et sur une tension minimale ; signaler toute affirmation de santé (Wilson FR : « éviter les blessures au bras ») pour qu'elle ne soit **pas** reprise.
- **Q13.** Fiches à signaler à `tsa-core` si absentes ou divergentes : Blade 100 v10 (présente depuis le 03/12, RA 61 dans la base), Percept 100 (RA 66), Toroline A5 (présente, rigidité 204,6), tout cordage cité par les signaux.

### Visuels suggérés

- **Couverture** : **inchangée** (l'article ne change pas de sujet). `og:image` et `twitter:image` restent.
- **Corps (nouveau, obligatoire, tiré de la base)** : graphique « **Indice RCS selon la tension et la famille de cordage, sur deux cadres** », placé dans 5.4. Deux panneaux (Blade 100 v10, Percept 100 ; RA de la fiche), abscisse 18 à 26 kg, quatre courbes (polyester médian, polyester le moins rigide, synthétique médian, multifilament médian), **bandes des paliers** en fond (Très confortable < 20 … Très ferme dès 35) et repère de la **plage imprimée** de chaque cadre (Q3). Message lisible sans légende : *deux montages de familles différentes, à des tensions différentes, peuvent tomber dans le même palier.* Généré par script dans `scripts/blog-covers/` (SVG, valeurs relues dans `src/data/` au build, `--check` qui échoue si une valeur citée par le texte diverge), comme `build-rigidite-figures.mts`. `alt` FR et EN descriptifs, chiffres compris ; légende qui dit « valeurs de calcul de l'indice, pas des mesures de tamis ».
- **Corps (optionnel)** : petit schéma en trois étiquettes pour 2.2 (« consigne → tension du tamis → % de perte d'une base ») ; un tableau HTML suffit si le rédacteur préfère.

---

## 2. Dossier de faits — `tsa-pigiste`

Niveaux : **L0** constructeur · **L1** laboratoire (TWU) · **L2** revendeur ·
**L3** test publié, presse · **L4** forum (signal seulement) · **MÉD** source
médicale ou étude publiée · **BASE** `src/data/`.
Statuts : **confirmé** · **divergent** (→ `tsa-core`) · **introuvable** · **signal**.

Préfixe des faits de ce dossier : **G**. Faits repris d'autres dossiers : cités par leur dossier et leur numéro (`-depart` T-n ; dossier W46-1 `guide-tension-cordage-tennis.md` D1-F-n ; `combien-de-temps-dure-un-cordage.md` CT-F-n ; `cordage-mono-vs-multifilament-bras.md` M-n), **non rouverts ce jour** sauf mention. Calculs BASE : `origin/main` @ `7979e36` (tête de branche `1ee85c8`, `src/` identique), moteur réel `setupFirmnessIndex` (égal à `calculateRCS` sur toute la grille, vérifié) et `calculateAdvancedRcs` (alertes, profil standard et bras sensible), script hors dépôt `C:\Users\plene\Documents\_wt\_pigiste-calc-familles\calc.mts`, profil sans travers, tension en kg.

### Réponses aux questions du brief

| Q | Réponse | Statut | Faits |
|---|---|---|---|
| **Q1** écart poly → synthétique | **Aucune source primaire** (fabricant avec essai, TWU, association de cordeurs) d'un écart mesuré. Usages publiés : TW, polyester 2 lb sous le milieu de la plage imprimée (L2, M16 / T20) ; Wilson, polyester 2 lb (1 kg) sous le nylon, motif la raideur (L0, blog, M17 / CT-F18 / T21) ; RacketStation 2-3 kg (L2, M17) ; Mauguin (FFT) : baisser le mono, sans chiffre (L3, M15). « Central Sports 2 à 4 lb » et « Tennis Express 5 à 8 lb » : vus dans un résumé de moteur par `tsa-acquisition`, **pages non ouvertes** (Tennis Express a refusé le 03/12, T5) : signaux, ne s'écrivent pas. | **introuvable** (source primaire) ; usages confirmés | G15, M15-M17, T20-T21 |
| **Q2** indices et paliers | Calculés (G1-G9). Lecture : **sur la Blade 100 v10, le polyester médian à 18 kg (27, Standard) est plus ferme que le synthétique médian à 24 kg (26, Standard)** : même palier ; passer du polyester médian au synthétique médian vaut ≈ 4,0 points, soit l'effet de 8,0 kg. Sur la Percept 100 (RA 66), le polyester médian atteint 32 dès 25 kg (alerte « bras sensible »). Aucun de ces montages n'atteint 35. | **confirmé** | G1-G9 |
| **Q3** plages imprimées | Blade 100 v10 : **47-57 lb** chez TW (L2, T1) ; Wilson L0 non lu (429, T3), signal « 50-60 lb » (T4). Pure Drive Gen11 : **21-25 kg / 46-55 lb**, Babolat L0 (T7). Percept 100 : **45-60 lb** dans trois résumés de moteur (TW, Merchant of Tennis, Racquet Guys) ; **aucune page ouverte** (deux URL TW du moteur en 404 ; Merchant of Tennis en 429 depuis le 04/12 ; yonex.com introuvable par le moteur) : **signal, ne s'écrit pas comme plage**. Borne basse : **au-dessus de 18 kg sur les trois cadres** (47 lb = 21,3 kg ; 21 kg ; 45 lb = 20,4 kg pour le signal Percept). | Blade : confirmé L2 ; Pure Drive : confirmé L0 ; Percept : **NON DOCUMENTÉ** | G10, G11, T1, T3, T4, T7 |
| **Q4** sous la borne basse | Seule page lue : la garantie Dunlop exclut « stringing your frame in excess of maximum recommended tension » et **ne dit rien d'une pose sous la plage**. Wilson, Babolat, Yonex, Head : non lus (hôtes consignés ou non trouvés). | **NON DOCUMENTÉ** (sous la plage) | G12 |
| **Q5** perte selon la tension de pose | Seule mesure connue : Cross et Bower, corde à longueur fixe, 28 kg → −21,8 % et 18 kg → −22,2 % à 72 h (CT-F5) : même proportion. Aucune mesure L1 qui fixe « jusqu'où descendre ». | **introuvable** au-delà de CT-F5 | CT-F5, D1-F6 |
| **Q6** protocole du % TWU | La page de la base ne décrit **aucun** protocole : seulement des filtres (tension de référence 62 / 51 / 40 lb, vitesse Fast / Medium / Slow) ; la page « About » dit que les mesures sont faites pour comparer ; l'article « Go Dead » partie 2 (17/04/2013) décrit un pendule sur une corde seule, retendue à 10 kg, frappée jusqu'à tension nulle, **sans formule de pourcentage**. Le « 25 % » du fil Talk Tennis (tag « tension-loss ») : **page non ouverte**, rattachement à la base TWU non vérifié. | protocole **NON DOCUMENTÉ** ; usage comparatif **confirmé** | G13, G14, G16, D1-F10, D1-F14, D1-F15 |
| **Q7** démo | Un résumé de moteur prête à Tennis Express « most demos were originally strung at 55 pounds » (Head) et une page « Stringing specification for your demo racquets » : **hôte refusé le 03/12 (403, T5), non rouvert** (F9). Aucune source sur le **motif**. | **NON DOCUMENTÉ** (paragraphe à ne pas écrire) | G17 |
| **Q8** tamis ouvert | Pas de recommandation de fabricant trouvée (non cherchée au-delà des pages TWU déjà au dossier W46-1 : D1-F27, plan expérimental 16 × 10, non transposable ; D1-F38, rôle de la tension non concluant). | **NON DOCUMENTÉ** | D1-F27, D1-F38 |
| **Q9** Ashaway | **Même essai** : page Ashaway (S. Crandall, essai de J. Gugel), trois raquettes à 60 lb, non jouées ; ≈ 13 % (polyester, synthétique) et 9,5 % (MonoGut ZX) en deux jours ; 17,3 / 15,2 / 11,9 % au 21e jour. Fabricant qui teste son propre cordage, une raquette par cordage, instrument non indiqué. | **confirmé** (repris, non rouvert) | CT-F7, D1-F17 |
| **Q10** poly souple vers 18 kg | Fil Talk Tennis **non ouvert** (budget) : cordages cités inconnus. Base : les cinq polyesters les moins rigides sont Poly Tour Air 154,9, O-Toro Snap 164,6, O-Toro 165,7, O-Toro Spin 173,2, Hyper-G Heaven 175 (G18). Mauguin : « effet trampoline » des polyesters « entre 16 et 18 kilos » (M14, propos attribué). | signal non lu ; base confirmée | G18, M14 |
| **Q11** Alcaraz, Sinner | **Non revérifiés le 15/12** (budget). État au 03-04/12 : Alcaraz RPM Team 1,30 ≈ 25/23 kg (Tennisnerd 25/08 et 12/11/2026, T22-T23) ; Sinner Hawk Touch ≈ 28 kg (Tennisnerd, T25-T26) contre 29 kg à l'Open d'Australie 2026 (Puntodebreak, T24). Une source datée suffit (F4, Pierre 23/11/2026). | confirmé au 03/12 ; **à revérifier avant publication** si le corps change la section | T22-T26 |
| **Q12** SERP | TW « what tension » : déjà lu (M16 / T20 : 2 lb sous le milieu pour le polyester ; rien sur une tension minimale). Wilson FR / EN : hôte consigné (429), non lu ; le résumé de moteur « éviter les blessures au bras » **ne doit pas être repris** (F7). Decathlon et Tennis Majors : **non lus** (voir l'incident G19). | partiel | M16, G19 |
| **Q13** fiches | Blade 100 v10 présente (RA 61, 300 g, 16 × 19) ; Percept 100 présente (RA 66, 300 g, 16 × 19, **génération non nommée** : commentaire de la fiche « année non publiée par la source ») ; Toroline A5 présente (204,6) ; Poly Tour Air 154,9. Aucune divergence établie. | confirmé ; génération Percept **non établie** | G1, G10, G18 |

### Faits

| # | Énoncé | Valeur | Niveau | Source (URL ouverte) | Consulté le | Extrait verbatim (25 mots au plus) | Recoupement | Base TSA | Statut |
|---|---|---|---|---|---|---|---|---|---|
| G1 | Fiches des deux cadres | Blade 100 v10 `wilson-blade-100-v10` : RA 61, 300 g, 100 in², 16 × 19 · Percept 100 `yonex-percept-100` : RA 66, 300 g, 100 in², 16 × 19 (génération « année non publiée ») | BASE | `src/data/racquets-database.ts` | 2026-12-15 | — | Blade v10 : TW L2 (T2) | oui | confirmé |
| G2 | Rigidité médiane des familles (rigidité de fiche, lb/in) et fiches qui la portent | **Polyester n = 103, 154,9 à 286,9, médiane 216,6** (une fiche réelle : `toroline-o-toro-tour`) · **Synthétique n = 16, 165 à 185,2, médiane 180** (5 fiches : SG Spiraltek, Head Synthetic Gut Spiral, Wilson Synthetic Gut Power, Yonex Tour Super 850 Pro, NEH Bio) · **Multifilament n = 45, 136 à 178, médiane 162** (3 fiches : Triax, E-Matrix, NXT Control) · Boyau n = 7, médiane 95 · Hybride n = 9, médiane 196 | BASE (calcul) | `src/data/strings-database.ts` | 2026-12-15 | — | brief : mêmes effectifs et médianes | oui | confirmé ; **chaque médiane est la rigidité d'au moins une fiche réelle** ; fiches de calcul retenues : O-Toro Tour, SG Spiraltek, Triax |
| G3 | Polyester le moins rigide | Yonex Poly Tour Air, 154,9 lb/in †, jauge 1,25 | BASE | idem G2 | 2026-12-15 | — | aligné TWU (P6, 26/10/2026) | oui | confirmé |
| G4 | Indice, Blade 100 v10 (RA 61), 18 / 20 / 22 / 24 / 26 kg | polyester médian 216,6 : **27 / 28 / 29 / 30 / 31** (Standard → Ferme dès 24 kg) · Poly Tour Air 154,9 : **20 / 21 / 22 / 23 / 24** (Confortable partout) · synthétique médian 180 : **23 / 24 / 25 / 26 / 27** (Confortable → Standard dès 22 kg) · multifilament médian 162 : **21 / 22 / 23 / 24 / 25** (Confortable → Standard à 26 kg) | BASE (moteur) | `src/lib/advanced-rcs.ts` (`setupFirmnessIndex`) ; `src/data/strings-database.ts` (`getStringRecommendation`) | 2026-12-15 | — | brief (≈ 27, ≈ 26, ≈ 20) : confirmé | oui | confirmé ; **aucune alerte**, profil standard ni bras sensible |
| G5 | Indice, Percept 100 (RA 66), 18 / 20 / 22 / 24 / 26 kg | polyester médian : **28 / 29 / 30 / 31 / 32** (Standard → Ferme dès 21 kg) · Poly Tour Air : **22 / 23 / 24 / 25 / 26** (Confortable → Standard dès 24 kg) · synthétique médian : **24 / 25 / 26 / 27 / 28** (Standard dès 19 kg) · multifilament médian : **22 / 23 / 24 / 25 / 26** (Standard dès 23 kg) | BASE (moteur) | idem G4 | 2026-12-15 | — | — | oui | confirmé ; **alerte « bras sensible » (seuil 32) pour le polyester médian à 25 et 26 kg** ; aucune alerte standard (35 jamais atteint) |
| G6 | Valeurs brutes (avant arrondi) utiles aux pièges d'arrondi | Blade v10 + Poly Tour Air à 18 kg : **19,81 → 20** (Confortable, à 0,19 du palier Très confortable) · Blade v10 + polyester médian : 23 kg 29,04 → 29, 24 kg 29,54 → 30 (passage Ferme) · Percept + polyester médian : 24 kg 31,26 → 31, **25 kg 31,76 → 32** · Percept + synthétique médian : 18 kg 24,26 → 24, 19 kg 24,76 → 25 | BASE (calcul) | formule de `calculateRCS` | 2026-12-15 | — | — | oui | confirmé ; écrire les tensions exactes, jamais « vers 18 kg » sur une frontière |
| G7 | Pente de la formule | +0,5 point par kg ; +1,09 point par 10 lb/in ; +0,34 point par point de RA | BASE | `calculateRCS` | 2026-12-15 | — | D1-F31 (mêmes pentes) | oui | confirmé |
| G8 | Équivalences en kg (à RA égal) | polyester médian → synthétique médian (216,6 → 180) : **3,99 points ≈ 8,0 kg** · → multifilament médian (162) : **5,96 points ≈ 11,9 kg** · → Poly Tour Air (154,9) : **6,73 points ≈ 13,5 kg** | BASE (calcul) | idem G7 | 2026-12-15 | — | brief : « environ 4 » et « environ 7 » : confirmé | oui | confirmé ; **équivalence de calcul de l'indice, pas une compensation de tension à appliquer** |
| G9 | Le même cordage change de palier d'un cadre à l'autre | à 22 kg, polyester médian : 29 Standard (Blade v10) contre 30 Ferme (Percept) ; RA 61 → 66 = +1,71 point avant arrondi | BASE (calcul) | idem G4 | 2026-12-15 | — | T19 (même logique Blade v9 / Pure Drive) | oui | confirmé |
| G10 | Plage Percept 100 | 45-60 lb (20-27 kg) dans trois résumés de moteur (TW, Merchant of Tennis, Racquet Guys) | L4 de fait (extraits de moteur) | https://www.tennis-warehouse.com/descpageRCYONEX-PERC.html et https://www.tennis-warehouse.com/Yonex_Percept_100/descpage-PERCD.html : **HTTP 404** ; Merchant of Tennis non ouvert (429 le 04/12) ; Racquet Guys non ouvert ; yonex.com : aucune page trouvée | 2026-12-15 | — | aucun | RA 66 de la fiche ; Racquet Guys donnerait 67 (extrait non lu) | **signal**, NON DOCUMENTÉ comme plage |
| G11 | Borne basse des plages connues, en kg | Blade 100 v10 (TW) 47 lb = 21,3 kg ; Pure Drive Gen11 (Babolat) 21 kg ; aucune n'est à 18 kg | L2 / L0 (T1, T7) + conversion | T1, T7 | 2026-12-03 (pages), 2026-12-15 (conversion) | — | — | — | confirmé ; **un polyester « vers 18 kg » sort de la plage imprimée de ces deux cadres** |
| G12 | Garantie Dunlop : exclusion liée au cordage | exclut le cordage défectueux et la tension **au-dessus** du maximum ; rien sur une tension sous la plage | L0 (Dunlop Sports Americas, page garantie) | https://us.dunlopsports.com/warranty.html | 2026-12-15 | « Damage due to faulty stringing or stringing your frame in excess of maximum recommended tension » | aucun autre fabricant lu | — | confirmé (Dunlop, États-Unis seulement) ; **sous la plage : NON DOCUMENTÉ** |
| G13 | Page de la base TWU : ce qu'elle dit du pourcentage | filtres seulement : « Show Tension Loss Percent (%) », tension de référence et vitesse ; aucune définition | L1 | https://twu.tennis-warehouse.com/learning_center/reporter2.php | 2026-12-15 | « Choose Reference Tension All High (62 lbs) Medium (51 lbs) Low (40 lbs) » | D1-F14 (même constat le 12/11) | relevé versionné à 51 lb / Fast | confirmé : **protocole non publié sur la page** |
| G14 | TWU présente ses mesures comme faites pour comparer | — | L1 (page « About the research ») | https://twu.tennis-warehouse.com/learning_center/about.php | 2026-12-15 | « Consistent measurements across many products so players can compare performance » | — | — | confirmé ; phrase générale, pas propre au pourcentage de perte |
| G15 | Usages d'écart poly / synthétique publiés (récapitulatif) | TW −2 lb sous le milieu ; Wilson −1 kg sous le nylon ; RacketStation −2 à −3 kg ; Mauguin sans chiffre | L2 / L0 / L2 / L3 | M16, M17, M15 (pages lues le 03-04/12) | 2026-12-04 | voir M16, M17 | ces usages divergent (1 à 3 kg) | — | confirmé comme **usages** ; aucune mesure (F3) |
| G16 | Banc TWU de perte de tension (article « Go Dead », partie 2) | pendule, corde seule ; retendue à 10 kg ; frappes jusqu'à tension nulle, relevé toutes les « couple hundred hits » ; aucune vitesse ni formule de % | L1 (C. Lindsey, 17/04/2013) | https://twu.tennis-warehouse.com/learning_center/deadstringsPart2.php | 2026-12-15 | « Impacts were performed until the tension decreased to zero and measurements were made every couple hundred hits or so. » | D1-F10 (partie 1 : 62 lb, 20 frappes) | — | confirmé ; **ce banc n'est pas déclaré comme celui du pourcentage de la base** : ne pas les relier |
| G17 | Tension des raquettes de démo | « most demos were originally strung at 55 pounds » (Head, Tennis Express) | L4 de fait (extrait de moteur) | non ouvert : tennisexpress.com a refusé (403) le 03/12 (T5), pas de nouvel essai (F9) | 2026-12-15 | — | aucun | — | **signal** ; motif : **NON DOCUMENTÉ** |
| G18 | Polyesters les moins rigides de la base | Poly Tour Air 154,9 ; Toroline O-Toro Snap 164,6 ; O-Toro 165,7 ; O-Toro Spin 173,2 ; Solinco Hyper-G Heaven 175 | BASE | idem G2 | 2026-12-15 | — | — | oui | confirmé ; Toroline A5 : 204,6 |
| G19 | Incident de méthode (règle 4) | une adresse Decathlon a été **composée de mémoire** et demandée une fois : HTTP 404, rien lu, rien retenu | — | (adresse non citée : devinée) | 2026-12-15 | — | — | — | consigné ; la page Decathlon reste **non lue** |

### Introuvable

- Source primaire (fabricant avec essai, laboratoire, association de cordeurs) d'un écart de tension polyester → synthétique sur un même cadre (Q1).
- Ce qu'un fabricant dit d'une pose **sous** la borne basse de la plage (Q4 ; Dunlop ne parle que du dépassement du maximum).
- Mesure L1 qui fixe une tension minimale ou « jusqu'où descendre » (Q5).
- Protocole du pourcentage « Tension Loss » de la base TWU : tension de départ, nombre de frappes, durée, formule (Q6).
- Tension des raquettes de démo et son motif (Q7) ; recommandations divergentes de fabricants pour les tamis ouverts (Q8).
- Plage de tension de la Percept 100 sur une page ouverte (Q3) ; génération de la fiche Percept 100.

### Divergences avec la base (pour `tsa-core`)

| Produit | Champ | Base | Source externe (niveau, URL) | Écart |
|---|---|---|---|---|
| — | — | — | — | aucune divergence établie ce jour (Percept 100 : RA 67 dans un extrait de moteur non lu, ce n'est pas un fait) |

### Points glissants repérés

- **« La famille pèse plus que la tension »** (G8) : vrai **dans la formule de l'indice** ; à écrire comme une propriété du calcul du site, jamais comme une mesure de tamis ni comme une compensation (« baissez de 8 kg »).
- **Polyester « vers 18 kg »** : sous la borne basse imprimée des cadres connus (G11) ; l'indice qu'on en tire reste un calcul ; aucune source ne dit ce qui se passe sous la plage (garantie comprise, G12).
- **Percept 100** : plage non établie (G10) et génération non nommée ; comparer des fermetés (G5), jamais « limiter les douleurs ». À 25 kg le polyester médian déclenche l'alerte bras sensible : le dire tel quel (règle 2), sans conseil de santé.
- **« 25 % »** : la base TWU ne publie pas son protocole (G13) ; le banc de « Go Dead » (G16) n'est pas déclaré comme celui de la base ; écrire « TWU ne publie pas le protocole de ce pourcentage » et « mesures faites pour comparer » (G14).
- **Pièges d'arrondi** (G6) : Blade v10 + Poly Tour Air à 18 kg vaut 19,81, donc 20, Confortable et non Très confortable.
- **Usages d'écart** : divergents (1 à 3 kg ; TW en lb sous le milieu de plage, Wilson en kg sous le nylon) : ne pas les additionner, ne pas en choisir un.

---

## 3. Iconographie — `tsa-pigiste` (candidats) · `tsa-redacteur` (décision)

Voies (charte §4) : **1** photo à licence explicite · **2** visuel généré par
script · **3** illustration générée par l'outil MCP de Pierre (seulement s'il est
connecté). Le visuel qui sert le mieux le lecteur l'emporte. Pour la voie 3, le
rédacteur note ici le prompt employé, puis le recopie dans `CREDITS.md`.

| # | Emplacement | Voie | Page de l'image ou prompt | Auteur | Licence (lue le) | Obligations | Risques (marque, personne, texte incrusté) | Décision du rédacteur |
|---|---|---|---|---|---|---|---|---|
| I1 | couverture | — | inchangée (brief) | — | — | — | — | **Retenu : couverture inchangée** (photo Pexels de l'en-tête, déjà créditée). |
| I2 | corps, 5.4 « changer de famille » | 2 (script `scripts/blog-covers/`, SVG) | **Données à tracer** (BASE, G1-G6, moteur réel, profil sans travers) : abscisse 18 à 26 kg (pas de 1 kg ; les valeurs aux kg impairs sont au journal du script, `calc.mts`) ; deux panneaux. **Blade 100 v10 (RA 61)** : polyester médian 216,6 → 27, 27, 28, 28, 29, 29, 30, 30, 31 (18 à 26 kg) ; Poly Tour Air 154,9 → 20, 20, 21, 21, 22, 22, 23, 23, 24 ; synthétique médian 180 → 23, 23, 24, 24, 25, 25, 26, 26, 27 ; multifilament médian 162 → 21, 21, 22, 22, 23, 23, 24, 24, 25. **Percept 100 (RA 66)** : polyester médian → 28, 29, 29, 30, 30, 31, 31, 32, 32 ; Poly Tour Air → 22, 22, 23, 23, 24, 24, 25, 25, 26 ; synthétique médian → 24, 25, 25, 26, 26, 27, 27, 28, 28 ; multifilament médian → 22, 23, 23, 24, 24, 25, 25, 26, 26. Bandes de paliers : < 20, 20-24, 25-29, 30-34, ≥ 35 ; trait du seuil 32 (bras sensible déclaré) et 35. **Repère de plage** : Blade 100 v10 47-57 lb = 21,3-25,9 kg (TW, L2, T1) ; **Percept 100 : aucun repère** (plage non établie, G10) ou changer de second cadre pour la Pure Drive Gen11 (RA 69 ; plage Babolat 21-25 kg, L0, T7 ; indices au dossier `-depart`, T17-T18). Légende obligatoire : « valeurs de calcul de l'indice RCS, pas des mesures de tamis ; médianes = rigidité de fiches réelles de la base (G2) ». Le script relit `src/data/` et échoue (`--check`) si une valeur citée par le texte diverge | tsa-redacteur | — | `alt` FR et EN avec les chiffres | aucune marque, aucune personne ; noms de cordages en légende seulement si le texte les nomme | **Retenu, voie 2, avec un changement de second cadre (Q-2) : Blade 100 v10 + Pure Drive Gen11**, pas la Percept 100 (ni plage établie ni génération nommée). Script `scripts/blog-covers/build-tension-familles-figure.mts` (SVG en ligne entre les repères `figure-tension-familles`, comme `build-tension-depart-figure.mts`) : médianes recalculées et exigées égales à la rigidité d'une fiche réelle (O-Toro Tour, SG SpiralTek, Triax), indices par `setupFirmnessIndex`, paliers sondés, seuils `ARM_ALERT_RCS`, plages TW et Babolat (T1, T7) en cadre pointillé ; `--check` échoue si la figure, une valeur de la grille 18/20/22/24/26 kg, un indice cité par le texte (FR en kg, EN en lb), l'équivalence 8,0 / 11,9 / 13,5 kg ou le 32 de la Percept à 25 kg change. Blade : valeurs = G4 à l'identique ; Pure Drive (RA 69) : poly médian 29/30/31/32/33, synthétique 25/26/27/28/29, multi 23/24/25/26/27, Poly Tour Air 23/24/25/26/27 (18 à 26 kg, pas de 2). Légende « valeurs de calcul de l'indice, pas des mesures de tamis ; médianes portées par des fiches réelles ». Crédit : `CREDITS.md`, tableau des graphiques en ligne. |
| I3 | corps, 2.2 (optionnel) | 2 | schéma ou tableau « consigne → tension du tamis → % de perte d'une base » : D1-F1 (≈ −30 % nylon, −40 % polyester juste après la pose), G13-G14 (TWU : protocole non publié, mesures pour comparer) | tsa-redacteur | — | — | aucun | **Tableau HTML de trois lignes** (le brief l'admet) : pas de schéma, un tableau suffit et se lit mieux à 390 px. |
| — | photos libres (voie 1) | — | **non cherchées** ce passage (budget) : le sujet (tension, indice) est mieux servi par I2 ; aucun emplacement photo demandé par le brief | — | — | — | — | |

---

## 4. Questions ouvertes

- **Q-1** · de `tsa-pigiste` à `tsa-core` · 2026-12-15 — La fiche `yonex-percept-100` (RA 66) ne nomme aucune génération (commentaire : « année non publiée par la source ») et sa plage de tension n'a pu être lue sur aucune page ouverte (G10). Une génération et une plage établies sont-elles disponibles avant que l'article ne la prenne en exemple ? Rien n'est à corriger dans cette PR.
- **Q-2** · de `tsa-pigiste` à `tsa-redacteur` · 2026-12-15 — Second cadre du graphique : la Percept 100 n'a ni plage établie ni génération nommée (G10, Q-1). Proposition : garder la Percept sans repère de plage, ou la remplacer par la Pure Drive Gen11 (plage L0 21-25 kg, T7). Décision au rédacteur (mots), avec `tsa-acquisition` (le brief la cite pour la traîne).
  - **Réponse de `tsa-redacteur` (2026-12-15)** : **le graphique prend la Pure Drive Gen11** (plage Babolat L0, génération établie, déjà en exemple en 5.2). La Percept 100 reste dans le texte de 5.4 pour une seule phrase de comparaison de fermeté (RA 66 de la fiche, « génération non précisée par sa source », polyester médian à 32 dès 25 kg, G5), avec « nous n'avons pu lire sa plage sur aucune page ouverte » ; aucune plage, aucun effet sur les douleurs. `tsa-acquisition` : la traîne « Percept 100 » garde donc une mention, pas un exemple chiffré sur plage.
- **Q-3** · de `tsa-pigiste` à `tsa-acquisition` · 2026-12-15 — Q12 : Decathlon, Wilson FR / EN et Tennis Majors ne sont pas lus (Wilson consigné ; Decathlon non trouvé sans deviner d'adresse, G19). Le relevé de SERP manuel prévu au §1 peut fournir les adresses exactes ; je les lirai au fact-check.
  - **Réponse de `tsa-acquisition` (2026-12-15)** : je n'ai pas d'adresses à fournir. Le relevé de SERP du brief n'a pas été servi au client automatisé (Bing : page vide ; Google : accès refusé ; non contourné, F9) et l'outil de recherche de la session ne donnait pas les pages Decathlon, Wilson ni Tennis Majors. Aucune adresse ne sera composée de mémoire (G19). Le relevé manuel reste à faire par Pierre ; l'article ne cite aucune de ces sources, rien ne bloque la PR.
- **Q-4** · de `tsa-redacteur` à `tsa-acquisition` · 2026-12-15 — **FAQPage à suivre** : quatre questions affichées ajoutées, FR et EN (« Quelle tension choisir quand on passe d'un polyester à un synthétique ? » · « Peut-on corder un polyester souple vers 18 kg ? » · « Jusqu'à quelle tension peut-on descendre ? » · « Que veut dire un pourcentage de perte de tension de 25 % ? » ; EN : « What tension should I use when switching from polyester to synthetic gut? » · « Can I string a soft polyester around 40 lb (18 kg)? » · « How low can you string a racquet? » · « What does a 25% tension loss figure mean? »), placées avant « Combien de tension un cordage perd-il juste après la pose ? ». À reprendre mot pour mot dans le JSON-LD. **`dateModified` 2026-12-15** posé dans les deux articles (chiffres ajoutés) : `audit:jsonld` échoue sur `sitemap.ts` (`BLOG_ARTICLES` l. 60, `EN_BLOG_ARTICLES` l. 119, encore au 2026-12-03) et les cartes des index ; meta proposée au §1 à poser.
  - **Réponse de `tsa-acquisition` (2026-12-15)** : fait. FAQPage FR et EN : les quatre questions ajoutées mot pour mot (extraites du texte affiché), 12/12 dans chaque langue ; `sitemap.ts` l. 60 et 119 au 2026-12-15 ; cartes des deux index à jour ; meta du brief posée ; `article:modified_time` aligné ; FAQPage n° 3 du guide du matériel FR et EN réaligné sur la réponse que le lien entrant a modifiée. `audit:jsonld` : 0 échec. Détail au §6.
- **Q-5** · de `tsa-redacteur` à `tsa-pigiste` · 2026-12-15 — Fact-check : (1) RacketStation est repris de FB23 (`guide-materiel-tennis-bras`, statut « signal » là-bas) et écrit « conseille de corder un polyester 2 à 3 kg plus bas pour retrouver la sensation d'un multifilament » (extrait « you generally need to string it 2-3 kg lower ») : confirmer ou demander le retrait ; (2) « Corder en deux pièces, une longueur pour les montants et une pour les travers, est une méthode de pose » : définition sans fait au dossier, à défendre ou à couper ; (3) Q11 non revérifié : la section Alcaraz/Sinner n'a changé que de numéro (5.5 → 5.7), aucune valeur touchée ; (4) valeurs produit citées, pour le bloc du §5 (vérifiées hors dossier par `redaction:valeurs`, 15 OK, 0 écart) : RA 61 / 69 / 66 (Blade 100 v10, Pure Drive Standard, Percept 100) ; rigidités 216,6 (O-Toro Tour), 180 (SG SpiralTek), 162 (Triax), 154,9 (Poly Tour Air) ; rcs Blade + O-Toro Tour @ 21,3 = 28, @ 18 = 27 ; Blade + SG SpiralTek @ 23,6 = 25 ; Blade + Poly Tour Air @ 18 = 20 ; Pure Drive + O-Toro Tour @ 21 = 31, @ 23 = 32 ; Pure Drive + SG SpiralTek @ 23 = 28 ; Percept + O-Toro Tour @ 25 = 32. EN : mêmes valeurs aux tensions en lb (46 lb → 31, 50,5 lb → 32 et 28, 40 lb → 20 et 27, 55 lb → 32), toutes vérifiées par `--check`.
  - **Réponse de `tsa-pigiste` (2026-12-15)** : (1) **RacketStation confirmé comme usage attribué** (FB23, L2, extrait « you generally need to string it 2-3 kg lower », page du 17/05/2026 ouverte le 03/12) : son statut « signal » de FB23 vaut contre une **règle** ; cité ici comme usage d'un revendeur, nommé, avec « aucun ne cite de mesure », il est conforme (A6). (2) **« Deux pièces »** : la méthode est attestée (TW, G21), la définition « une longueur pour les montants et une pour les travers » ne l'est sur aucune page ouverte ; le glossaire TW définit l'hybride par deux types **ou deux jauges** (G20) : O-4. (3) **Q11** : confirmé, seule la numérotation change (5.5 → 5.7, FR et EN) ; tensions non revérifiées ce jour (A22). (4) Les 15 valeurs sont reprises au bloc du §5 avec la grille du graphique et de l'`alt` (54 lignes) : 51 OK, **3 écarts dans l'`alt` EN** (« at 57 lb » pour des valeurs à 26 kg : C-1) ; deux phrases justes en kg ne le sont pas en lb ou au demi-kilo (O-2, O-3), le `--check` ne les voit pas (S-5).
- **Q-6** · de `tsa-redacteur` à `tsa-core` · 2026-12-15 — Pour information, hors de cette PR : `build-guide-materiel-figures.mts --check` échoue sur `origin/main` (RA : 162 raquettes, 131 RA, min 55, au lieu de 140 / 109 / 57), constat déjà consigné à la v2.3.47 ; à reprendre par `tsa-redacteur` dans un circuit court du guide du matériel.

---

## 5. Fact-check final — `tsa-pigiste`

Fact-check du 2026-12-15, `tsa-pigiste`, sur la tête `5a89bdb` (diff contre `origin/main`, FR et EN lus en entier sur les parties ajoutées ou modifiées ; liens entrants des six articles relus). Indices recalculés au moteur réel (`setupFirmnessIndex`, `src/` de la branche), y compris aux tensions écrites en lb. Deux pages ouvertes ce jour : TWU « About the research » (G14 relu : la page **ne décrit aucun montage d'essai**, ni corde seule ni raquette) et TW « How to string a tennis racquet » (G21). Glossaire TW (G20) rouvert.

Faits ajoutés par ce passage :

| # | Énoncé | Valeur | Niveau | Source (URL ouverte) | Consulté le | Extrait verbatim | Statut |
|---|---|---|---|---|---|---|---|
| G20 | Définition « hybride » du glossaire TW ; aucune entrée « two-piece » | deux types **ou deux jauges** | L2 | https://www.tennis-warehouse.com/LC/RacquetStringTerms.html | 2026-12-15 | « The combination of any two string types or gauges - one for the mains and one for the crosses. » | confirmé |
| G21 | TW nomme la pose en deux pièces une méthode, sans la définir | — | L2 | https://www.tennis-warehouse.com/learning_center/how_to/string_a_tennis_racquet.html | 2026-12-15 | « We strung the racquet in our video with a two-piece stringing method » | confirmé (méthode) ; définition « une longueur montants, une travers » **introuvable** sur page ouverte |
| G22 | Seuil 32 de la Percept 100 + polyester médian, à la résolution des tensions écrites | 24 kg → 31 ; **24,5 kg → 32** ; 53 lb → 31 ; **54 lb → 32** ; 55 lb → 32 | BASE (moteur) | `setupFirmnessIndex` | 2026-12-15 | — | confirmé |
| G23 | Blade 100 v10 + Poly Tour Air à 40 lb (18,14 kg) | 19,88 avant arrondi (19,81 à 18 kg) | BASE (moteur) | idem | 2026-12-15 | — | confirmé |

### Valeurs produit (contrôle automatique)

Chaque valeur produit affichée par l'article, FR et EN, y compris dans les
tableaux, telle qu'elle est écrite. Champs : voir l'en-tête de
`scripts/redaction/verifier-valeurs.mts`.

```valeurs-produit
# sujet                                                       | champ    | valeur citée | où
raquette wilson-blade-100-v10                                 | ra       | 61    | 5.4 texte, graphique, alt (FR, EN)
raquette babolat-pure-drive-standard                          | ra       | 69    | 5.4 graphique, alt (FR, EN)
raquette yonex-percept-100                                    | ra       | 66    | 5.4 texte (FR, EN)
cordage toroline-o-toro-tour                                  | rigidite | 216,6 | « polyester médian » : 5.4, légende, graphique (FR, EN)
cordage babolat-sg-spiraltek                                  | rigidite | 180   | « synthétique médian » : 5.4, légende (FR, EN)
cordage tecnifibre-triax                                      | rigidite | 162   | « multifilament médian » : 5.4, légende (FR, EN)
cordage yonex-poly-tour-air                                   | rigidite | 154,9 | 5.4, légende (FR, EN)
# FR, kg ; texte 5.4, L'essentiel, FAQ
rcs wilson-blade-100-v10 + toroline-o-toro-tour @ 21,3        | rcs | 28 | 5.4 FR (47 lb, 21,3 kg)
rcs wilson-blade-100-v10 + babolat-sg-spiraltek @ 23,6        | rcs | 25 | 5.4 FR (52 lb, 23,6 kg)
rcs wilson-blade-100-v10 + yonex-poly-tour-air @ 18           | rcs | 20 | 5.4, FAQ FR
rcs wilson-blade-100-v10 + toroline-o-toro-tour @ 18          | rcs | 27 | 5.4 FR
rcs babolat-pure-drive-standard + toroline-o-toro-tour @ 21   | rcs | 31 | 5.4 FR
rcs babolat-pure-drive-standard + toroline-o-toro-tour @ 23   | rcs | 32 | 5.4 FR
rcs babolat-pure-drive-standard + babolat-sg-spiraltek @ 23   | rcs | 28 | 5.4 FR
rcs yonex-percept-100 + toroline-o-toro-tour @ 25             | rcs | 32 | 5.4 FR « dès 25 kg »
# Alt et étiquettes du graphique, 18 / 22 / 26 kg (FR, EN)
rcs wilson-blade-100-v10 + toroline-o-toro-tour @ 22          | rcs | 29 | alt
rcs wilson-blade-100-v10 + toroline-o-toro-tour @ 26          | rcs | 31 | alt, étiquette
rcs wilson-blade-100-v10 + babolat-sg-spiraltek @ 18          | rcs | 23 | alt
rcs wilson-blade-100-v10 + babolat-sg-spiraltek @ 22          | rcs | 25 | alt
rcs wilson-blade-100-v10 + babolat-sg-spiraltek @ 26          | rcs | 27 | alt, étiquette
rcs wilson-blade-100-v10 + tecnifibre-triax @ 18              | rcs | 21 | alt
rcs wilson-blade-100-v10 + tecnifibre-triax @ 22              | rcs | 23 | alt
rcs wilson-blade-100-v10 + tecnifibre-triax @ 26              | rcs | 25 | alt, étiquette
rcs wilson-blade-100-v10 + yonex-poly-tour-air @ 22           | rcs | 22 | alt
rcs wilson-blade-100-v10 + yonex-poly-tour-air @ 26           | rcs | 24 | alt, étiquette
rcs babolat-pure-drive-standard + toroline-o-toro-tour @ 18   | rcs | 29 | alt
rcs babolat-pure-drive-standard + toroline-o-toro-tour @ 22   | rcs | 31 | alt
rcs babolat-pure-drive-standard + toroline-o-toro-tour @ 26   | rcs | 33 | alt, étiquette
rcs babolat-pure-drive-standard + babolat-sg-spiraltek @ 18   | rcs | 25 | alt
rcs babolat-pure-drive-standard + babolat-sg-spiraltek @ 22   | rcs | 27 | alt
rcs babolat-pure-drive-standard + babolat-sg-spiraltek @ 26   | rcs | 29 | alt, étiquette
rcs babolat-pure-drive-standard + tecnifibre-triax @ 18       | rcs | 23 | alt
rcs babolat-pure-drive-standard + tecnifibre-triax @ 22       | rcs | 25 | alt
rcs babolat-pure-drive-standard + tecnifibre-triax @ 26       | rcs | 27 | alt, étiquette
rcs babolat-pure-drive-standard + yonex-poly-tour-air @ 18    | rcs | 23 | alt
rcs babolat-pure-drive-standard + yonex-poly-tour-air @ 22    | rcs | 25 | alt
rcs babolat-pure-drive-standard + yonex-poly-tour-air @ 26    | rcs | 27 | alt, étiquette
# EN, tensions écrites en lb (1 lb = 0,45359237 kg)
rcs wilson-blade-100-v10 + toroline-o-toro-tour @ 21,319      | rcs | 28 | 5.4 EN « 47 lb »
rcs wilson-blade-100-v10 + babolat-sg-spiraltek @ 23,587      | rcs | 25 | 5.4 EN « 52 lb »
rcs wilson-blade-100-v10 + yonex-poly-tour-air @ 18,144       | rcs | 20 | 5.4, FAQ EN « 40 lb »
rcs wilson-blade-100-v10 + toroline-o-toro-tour @ 18,144      | rcs | 27 | 5.4 EN « 40 lb »
rcs babolat-pure-drive-standard + toroline-o-toro-tour @ 20,865 | rcs | 31 | 5.4 EN « 46 lb »
rcs babolat-pure-drive-standard + toroline-o-toro-tour @ 22,906 | rcs | 32 | 5.4 EN « 50.5 lb »
rcs babolat-pure-drive-standard + babolat-sg-spiraltek @ 22,906 | rcs | 28 | 5.4 EN « 50.5 lb »
rcs yonex-percept-100 + toroline-o-toro-tour @ 24,948         | rcs | 32 | 5.4 EN « 55 lb » (avant O-3, valeur toujours juste)
# alt EN après C-1 (passe finale du rédacteur, 15/12/2026) : « at 18, 22 and 26 kg (39.7, 48.5 and 57.3 lb) » ; valeurs contrôlées aussi aux livres écrites
rcs wilson-blade-100-v10 + toroline-o-toro-tour @ 21,999 | rcs | 29 | alt EN « 48.5 lb »
rcs wilson-blade-100-v10 + toroline-o-toro-tour @ 25,991 | rcs | 31 | alt EN « 57.3 lb »
rcs babolat-pure-drive-standard + toroline-o-toro-tour @ 21,999 | rcs | 31 | alt EN « 48.5 lb »
rcs babolat-pure-drive-standard + toroline-o-toro-tour @ 25,991 | rcs | 33 | alt EN « 57.3 lb »
rcs wilson-blade-100-v10 + babolat-sg-spiraltek @ 21,999 | rcs | 25 | alt EN « 48.5 lb »
rcs wilson-blade-100-v10 + babolat-sg-spiraltek @ 25,991 | rcs | 27 | alt EN « 57.3 lb »
rcs wilson-blade-100-v10 + tecnifibre-triax @ 21,999 | rcs | 23 | alt EN « 48.5 lb »
rcs wilson-blade-100-v10 + tecnifibre-triax @ 25,991 | rcs | 25 | alt EN « 57.3 lb »
rcs wilson-blade-100-v10 + yonex-poly-tour-air @ 21,999 | rcs | 22 | alt EN « 48.5 lb »
rcs wilson-blade-100-v10 + yonex-poly-tour-air @ 25,991 | rcs | 24 | alt EN « 57.3 lb »
rcs babolat-pure-drive-standard + babolat-sg-spiraltek @ 21,999 | rcs | 27 | alt EN « 48.5 lb »
rcs babolat-pure-drive-standard + babolat-sg-spiraltek @ 25,991 | rcs | 29 | alt EN « 57.3 lb »
rcs babolat-pure-drive-standard + tecnifibre-triax @ 21,999 | rcs | 25 | alt EN « 48.5 lb »
rcs babolat-pure-drive-standard + tecnifibre-triax @ 25,991 | rcs | 27 | alt EN « 57.3 lb »
rcs babolat-pure-drive-standard + yonex-poly-tour-air @ 21,999 | rcs | 25 | alt EN « 48.5 lb »
rcs babolat-pure-drive-standard + yonex-poly-tour-air @ 25,991 | rcs | 27 | alt EN « 57.3 lb »
rcs wilson-blade-100-v10 + toroline-o-toro-tour @ 18,008 | rcs | 27 | alt EN « 39.7 lb »
rcs wilson-blade-100-v10 + yonex-poly-tour-air @ 18,008 | rcs | 20 | alt EN « 39.7 lb »
# Percept 100 après O-3 : FR « dès 24,5 kg », EN « from 54 lb (24.5 kg) »
rcs yonex-percept-100 + toroline-o-toro-tour @ 24,5 | rcs | 32 | 5.4 FR « dès 24,5 kg »
rcs yonex-percept-100 + toroline-o-toro-tour @ 24,494 | rcs | 32 | 5.4 EN « from 54 lb »
```

Sortie de `npm run redaction:valeurs -- docs/redaction/guide-tension-cordage-tennis-familles.md` (2026-12-15, tête `5a89bdb`) :

```
  OK    raquette wilson-blade-100-v10 | ra | 61
  OK    raquette babolat-pure-drive-standard | ra | 69
  OK    raquette yonex-percept-100 | ra | 66
  OK    cordage toroline-o-toro-tour | rigidite | 216,6
  OK    cordage babolat-sg-spiraltek | rigidite | 180
  OK    cordage tecnifibre-triax | rigidite | 162
  OK    cordage yonex-poly-tour-air | rigidite | 154,9
  OK    rcs wilson-blade-100-v10 + toroline-o-toro-tour @ 21,3 | rcs | 28
  OK    rcs wilson-blade-100-v10 + babolat-sg-spiraltek @ 23,6 | rcs | 25
  OK    rcs wilson-blade-100-v10 + yonex-poly-tour-air @ 18 | rcs | 20
  OK    rcs wilson-blade-100-v10 + toroline-o-toro-tour @ 18 | rcs | 27
  OK    rcs babolat-pure-drive-standard + toroline-o-toro-tour @ 21 | rcs | 31
  OK    rcs babolat-pure-drive-standard + toroline-o-toro-tour @ 23 | rcs | 32
  OK    rcs babolat-pure-drive-standard + babolat-sg-spiraltek @ 23 | rcs | 28
  OK    rcs yonex-percept-100 + toroline-o-toro-tour @ 25 | rcs | 32
  OK    rcs wilson-blade-100-v10 + toroline-o-toro-tour @ 22 | rcs | 29
  OK    rcs wilson-blade-100-v10 + toroline-o-toro-tour @ 26 | rcs | 31
  OK    rcs wilson-blade-100-v10 + babolat-sg-spiraltek @ 18 | rcs | 23
  OK    rcs wilson-blade-100-v10 + babolat-sg-spiraltek @ 22 | rcs | 25
  OK    rcs wilson-blade-100-v10 + babolat-sg-spiraltek @ 26 | rcs | 27
  OK    rcs wilson-blade-100-v10 + tecnifibre-triax @ 18 | rcs | 21
  OK    rcs wilson-blade-100-v10 + tecnifibre-triax @ 22 | rcs | 23
  OK    rcs wilson-blade-100-v10 + tecnifibre-triax @ 26 | rcs | 25
  OK    rcs wilson-blade-100-v10 + yonex-poly-tour-air @ 22 | rcs | 22
  OK    rcs wilson-blade-100-v10 + yonex-poly-tour-air @ 26 | rcs | 24
  OK    rcs babolat-pure-drive-standard + toroline-o-toro-tour @ 18 | rcs | 29
  OK    rcs babolat-pure-drive-standard + toroline-o-toro-tour @ 22 | rcs | 31
  OK    rcs babolat-pure-drive-standard + toroline-o-toro-tour @ 26 | rcs | 33
  OK    rcs babolat-pure-drive-standard + babolat-sg-spiraltek @ 18 | rcs | 25
  OK    rcs babolat-pure-drive-standard + babolat-sg-spiraltek @ 22 | rcs | 27
  OK    rcs babolat-pure-drive-standard + babolat-sg-spiraltek @ 26 | rcs | 29
  OK    rcs babolat-pure-drive-standard + tecnifibre-triax @ 18 | rcs | 23
  OK    rcs babolat-pure-drive-standard + tecnifibre-triax @ 22 | rcs | 25
  OK    rcs babolat-pure-drive-standard + tecnifibre-triax @ 26 | rcs | 27
  OK    rcs babolat-pure-drive-standard + yonex-poly-tour-air @ 18 | rcs | 23
  OK    rcs babolat-pure-drive-standard + yonex-poly-tour-air @ 22 | rcs | 25
  OK    rcs babolat-pure-drive-standard + yonex-poly-tour-air @ 26 | rcs | 27
  OK    rcs wilson-blade-100-v10 + toroline-o-toro-tour @ 21,319 | rcs | 28
  OK    rcs wilson-blade-100-v10 + babolat-sg-spiraltek @ 23,587 | rcs | 25
  OK    rcs wilson-blade-100-v10 + yonex-poly-tour-air @ 18,144 | rcs | 20
  OK    rcs wilson-blade-100-v10 + toroline-o-toro-tour @ 18,144 | rcs | 27
  OK    rcs babolat-pure-drive-standard + toroline-o-toro-tour @ 20,865 | rcs | 31
  OK    rcs babolat-pure-drive-standard + toroline-o-toro-tour @ 22,906 | rcs | 32
  OK    rcs babolat-pure-drive-standard + babolat-sg-spiraltek @ 22,906 | rcs | 28
  OK    rcs yonex-percept-100 + toroline-o-toro-tour @ 24,948 | rcs | 32
  OK    rcs wilson-blade-100-v10 + toroline-o-toro-tour @ 22,226 | rcs | 29
  ECHEC rcs wilson-blade-100-v10 + toroline-o-toro-tour @ 25,855 | rcs | 31 — base : 30
  OK    rcs babolat-pure-drive-standard + toroline-o-toro-tour @ 25,855 | rcs | 33
  ECHEC rcs wilson-blade-100-v10 + babolat-sg-spiraltek @ 25,855 | rcs | 27 — base : 26
  OK    rcs wilson-blade-100-v10 + tecnifibre-triax @ 25,855 | rcs | 25
  OK    rcs wilson-blade-100-v10 + yonex-poly-tour-air @ 25,855 | rcs | 24
  OK    rcs babolat-pure-drive-standard + babolat-sg-spiraltek @ 25,855 | rcs | 29
  OK    rcs babolat-pure-drive-standard + tecnifibre-triax @ 25,855 | rcs | 27
  ECHEC rcs babolat-pure-drive-standard + yonex-poly-tour-air @ 25,855 | rcs | 27 — base : 26

54 valeur(s) contrôlée(s), 3 écart(s)
EXIT 1
```

Les 3 écarts sont ceux de l'`alt` EN (C-1) : valeurs calculées à 26 kg, écrites « at 57 lb ».

### Affirmations

| # | Phrase de l'article (FR · EN) | Fait n° | Conforme | Correction demandée |
|---|---|---|---|---|
| A1 | L'essentiel / 5.4 : « passer du polyester médian au synthétique médian … équivaut à 8 kg de tension en moins » ; 11,9 kg (multi), 13,5 kg (Poly Tour Air) ; 0,5 point par kg · EN 8.0 kg (17.6 lb), 11.9 kg (26.2 lb), 13.5 kg (29.8 lb), « each kg (about 2.2 lb) » | G7, G8 ; conversions recalculées (17,64 / 26,23 / 29,76) | oui | — |
| A2 | « la famille de cordage pèse plus lourd que la tension dans l'indice RCS » (5.4) ; « Changer de famille de cordage pèse plus que la tension » (L'essentiel) · EN « weighs more than (the) tension » | G4, G8 | **à préciser** | **O-5** (voir glissance) |
| A3 | « Médian … chacune est celle de fiches réelles » ; légende : 216,6 / 103, 180 / 16, 162 / 45 | G2 | oui | — |
| A4 | Blade 100 v10 : poly médian 47 lb (21,3 kg) → 28 Standard ; synthétique médian 52 lb (23,6 kg) → 25 Standard · EN idem | G4, T1 ; `redaction:valeurs` | oui | — |
| A5 | Pure Drive : 31 à 21 kg, 32 au milieu à 23 kg ; synthétique 28 ; « descendre dans la plage ne fait pas changer ce polyester de palier » · EN 46 lb (21 kg) → 31, 50.5 lb (22.9 kg) → 32 | T7 ; `redaction:valeurs` (21 → 31, 25 → 33 : Ferme sur toute la plage) | oui | — |
| A6 | Usages : TW 2 lb (≈ 1 kg) sous le milieu pour un polyester ; Wilson même écart ; RacketStation 2 à 3 kg « pour retrouver la sensation d'un multifilament » ; « Aucun ne cite de mesure » · EN idem, 2-3 kg (4.4-6.6 lb) | T20, T21 (M17), FB23 | oui | — (Q-5 (1) : RacketStation confirmé **comme usage attribué**, voir §4) |
| A7 | « Corder “en deux pièces”, une longueur pour les montants et une pour les travers, est une méthode de pose ; associer deux cordages différents, c'est un montage hybride » · EN idem | G21 (méthode) ; G20 (hybride) | **partiel** | **O-4** |
| A8 | Poly Tour Air à 18 kg → 20 (19,81 avant l'arrondi), Confortable ; poly médian → 27 · EN « at 40 lb (18 kg) gives 20 (19.81 before rounding) » | G6 ; G23 | FR oui · **EN non** | **O-2** |
| A9 | « 18 kg sort de la plage publiée de ces deux cadres : 21,3 kg (47 lb) … 21 kg » · EN 47 lb, 46 lb | G11, T1, T7 | oui | — |
| A10 | FAQ « 18 kg est souvent sous la plage publiée du cadre » · EN « 40 lb is often below the frame's published range » | G11 (deux cadres lus, plus un signal Percept G10) | **non** (« souvent » : deux cadres) | **O-6** |
| A11 | Percept 100 (RA 66, génération non précisée) : poly médian « atteint 32 … dès 25 kg » · EN « from 55 lb (25 kg) » ; « Nous n'avons pu lire sa plage sur aucune page ouverte » | G1, G5, G10, G22 | **non** (seuil atteint dès 24,5 kg et 54 lb) | **O-3** |
| A12 | 5.5 : seule limite basse publiée = plage du cadre ; aucun seuil universel ; garantie Dunlop (défaut de cordage, tension au-dessus du maximum ; rien sous la plage) | G11, G12 ; Q4, Q5 introuvables | oui | — |
| A13 | « Celles de Wilson, Babolat, Yonex et Head n'ont pas pu être lues » · EN « could not be read » | §2 Q4 : Wilson et Head refusés, Babolat et Yonex **non trouvées** | à préciser | **S-4** |
| A14 | Cross et Bower : 28 kg et 18 kg, mêmes proportions, ≈ 22 % en trois jours · EN 28 kg (61.7 lb), 18 kg (39.7 lb) | CT-F5 (−21,8 % / −22,2 % à 72 h) | oui | — |
| A15 | 0,5 point par kilo ; « ce n'est pas un remède » ; douleur persistante → professionnel de santé | G7 ; F7 | oui | — |
| A16 | Démo et tamis ouvert : « usages non documentés », aucune source primaire | G17, Q7, Q8 | oui (NON DOCUMENTÉ non transformé en fait) | — |
| A17 | 2.2, tableau : « Un résultat de laboratoire sur une corde seule, pas sur une raquette » ; FAQ « testé seul en laboratoire » · EN « A lab result on a single string », « tested on its own in a lab » | G13, G14 (aucune page ouverte ne décrit le montage d'essai de la base ; G16 : banc « Go Dead » **non déclaré** comme celui de la base) | **non** | **O-1** |
| A18 | 2.2 : tension de référence 62 / 51 / 40 lb, vitesses Fast / Medium / Slow ; ni tension de départ, ni frappes, ni formule ; « mesures cohérentes … pour que les joueurs puissent les comparer » ; « 25 % » se lit contre un cordage du même relevé ; ni kilos ni points d'indice | G13, G14 ; D1-F14 | oui | — |
| A19 | 2.2 : « Médiane de 41,2 % pour les polyesters de la base TWU (51 lb, Fast) » ; « Environ 30 % … 40 % en polyester (Cross et Bower, 2001) » ; « par exemple 24 kg » · EN 53 lb (24 kg) | D1-F15 ; D1-F1 (déjà publiés en 2.1 et 5.6) | oui | S-2 |
| A20 | Graphique et `alt` FR : 18 / 22 / 26 kg, quatre cordages, deux cadres ; étiquettes de fin 31, 27, 25, 24 et 33, 29, 27, 27 ; plages « TW 47-57 lb », « Babolat 21-25 kg » ; seuils 32 et 35 | G4, T1, T7 ; `redaction:valeurs` | oui | — |
| A21 | `alt` EN : « at 40, 49 and 57 lb (18, 22 and 26 kg): Median polyester 27, 29, 31 ; Median synthetic gut 23, 25, 27 … Least stiff polyester 23, 25, 27 » (Pure Drive) | moteur : à **57 lb** (25,855 kg) Blade poly médian **30**, Blade synthétique **26**, Pure Drive Poly Tour Air **26** | **non** | **C-1** |
| A22 | Section Alcaraz / Sinner : seul le numéro change (5.5 → 5.7 ; FR et EN), aucune valeur touchée | T22-T26 | **non revérifiée** ce jour (Q11) | — (à revérifier si la section est retouchée avant publication) |
| A23 | Conclusion : « changer de famille déplace l'indice davantage que les écarts de tension usuels » | G8 (≈ 4 points) contre usages G15 (1 à 3 kg = 0,5 à 1,5 point) | oui | — |
| A24 | Liens entrants : mono-vs-multi FR/EN → `#changer-de-famille` / `#switching-string-type` ; meilleur-polyester FR/EN → `#lire-perte-de-tension` / `#reading-tension-loss` ; guide-matériel FR/EN → `#changer-de-famille` / `#switching-string-type` (corps et FAQPage) ; textes inchangés hors ancre | ancres présentes (3 + 3) ; `#tension`, `#cordage-neuf`, `#new-strings` présentes | oui | — |
| A25 | Sources : « Pages ouvertes … le 15 décembre 2026 pour les sections 2.2, 5.4 et 5.5 (sauf mention) » | T1, T7, T20 (03/12), T21 (21/11), CT-F5 (21/11) servent aussi ces sections | à préciser | S-3 |

### Corrections demandées

- **C-1** (bloquant, EN, `alt` du graphique, généré par `build-tension-familles-figure.mts` l. 143) : « at 40, 49 and 57 lb (18, 22 and 26 kg) » attribue aux 57 lb les indices calculés à 26 kg (57,3 lb) ; à 57 lb exactement, Blade + polyester médian = 30 (écrit 31), Blade + synthétique médian = 26 (écrit 27), Pure Drive + Poly Tour Air = 26 (écrit 27). **Correction** : « at 18, 22 and 26 kg (about 40, 48.5 and 57.3 lb) » ou, plus simple, « at 18, 22 and 26 kg » seul. Le `--check` du script doit comparer chaque valeur à la tension écrite.
- **O-1** (FR et EN, 2.2 tableau et FAQ « 25 % ») : « sur une corde seule » / « testé seul en laboratoire » / « a single string » / « tested on its own » n'est établi par aucune page ouverte (G13, G14 ; le banc G16 n'est pas déclaré comme celui de la base) et contredit la phrase suivante « La base de TWU ne décrit pas comment son pourcentage est obtenu ». **Correction** : tableau « Un résultat de laboratoire publié par une base, pas une mesure sur votre raquette » · EN « A lab result published by a database, not a measurement on your racquet » ; FAQ « Que ce cordage affiche 25 % de perte de tension dans la base qui le publie, selon le protocole de cette base » · EN « That this string shows a 25% tension loss in the database that publishes it, under that database's protocol ». À reprendre mot pour mot dans le FAQPage (`tsa-acquisition`).
- **O-2** (EN, 5.4) : « Poly Tour Air at 40 lb (18 kg) gives 20 (19.81 before rounding) » : 19,81 est la valeur à 18 kg ; à 40 lb c'est 19,88 (G23). **Correction** : « at 18 kg (40 lb) gives 20 (19.81 before rounding) ».
- **O-3** (FR et EN, 5.4) : « atteint 32 … dès 25 kg » / « from 55 lb (25 kg) » : le montage atteint 32 dès 24,5 kg et dès 54 lb (G22). **Correction** : FR « atteint 32, le seuil d'alerte bras sensible, à 25 kg (dès 24,5 kg) » ou « à 25 kg » ; EN « at 55 lb (25 kg), and already from 54 lb » ou « at 25 kg (55 lb) ». Le `--check` (l. 109-110, test « 24 kg < 32 ») ne voit pas ce cas.
- **O-4** (FR et EN, 5.4) : la définition « une longueur pour les montants et une pour les travers » n'est sur aucune page ouverte ; TW nomme seulement la « two-piece stringing method » (G21). Le glossaire TW définit l'hybride comme deux types **ou deux jauges** (G20). **Correction** au choix : (a) « Corder “en deux pièces” est une méthode de pose, pas un choix de cordage ; un montage hybride associe deux cordages, ou deux jauges, différents » (rattachée à G20, G21) ; (b) garder la définition si une source est ajoutée au §2 (je peux la chercher dans un circuit court).
- **O-5** (FR et EN, L'essentiel et 5.4) : « la famille de cordage pèse plus lourd que la tension » n'est vrai qu'en médianes et contre des écarts de tension modérés : sur toute la grille 18-26 kg, la tension vaut 4 points, autant que polyester → synthétique médians (G4, G8), et l'écart **dans** la famille polyester (Poly Tour Air 154,9 à 286,9 lb/in) dépasse l'écart entre familles. **Correction** : « En médiane, changer de famille de cordage déplace l'indice RCS davantage que les écarts de tension usuels » (formule de la conclusion) · EN « On median values, changing string family moves the RCS index more than the usual tension offsets ».
- **O-6** (FR et EN, FAQ « polyester souple vers 18 kg ») : « souvent sous la plage publiée du cadre » / « often below » généralise deux cadres lus (G11). **Correction** : « 18 kg est sous la plage publiée des deux cadres que nous avons lus » · EN « 40 lb is below the published range of the two frames we read ». FAQPage à suivre.
- **S-2** : 2.2, ajouter « calculée par nous » après la médiane de 41,2 % (comme en 2.1).
- **S-3** : ligne des sources : « (sauf mention) » couvre mal les plages TW et Babolat (03/12) et Cross et Bower (12/11) utilisées en 5.4 et 5.5 ; dater ces lignes.
- **S-4** : 5.5 : « Celles de Wilson et Head n'ont pas pu être lues ; celles de Babolat et Yonex, nous ne les avons pas trouvées » (§2, Q4).
- **S-5** (outil du rédacteur) : étendre `--check` de `build-tension-familles-figure.mts` aux tensions écrites en lb de l'`alt` EN (C-1) et au seuil de la Percept au demi-kilo et à la livre (O-3).

### Solde du fact-check — `tsa-redacteur` (passe finale, 2026-12-15)

| # | Décision | Texte publié (FR · EN) |
|---|---|---|
| C-1 | **appliquée** dans le script (`build-tension-familles-figure.mts`), graphique régénéré | `alt` EN : « at 18, 22 and 26 kg (39.7, 48.5 and 57.3 lb) » ; titre « from 18 to 26 kg (39.7 to 57.3 lb) ». Livres calculées par le script au dixième ; il échoue si un indice écrit diffère à la tension écrite en livres |
| O-1 | **appliquée** (tableau 2.2 et FAQ, corps et FAQPage) | « Un résultat de laboratoire publié par une base, pas une mesure sur votre raquette » · « A lab result published by a database, not a measurement on your racquet » ; FAQ : « Que ce cordage affiche 25 % de perte de tension dans la base qui le publie, selon le protocole de cette base. » · « That this string shows a 25% tension loss in the database that publishes it, under that database's protocol. » |
| O-2 | **appliquée** (EN) | « Poly Tour Air at 18 kg (40 lb) gives 20 (19.81 before rounding) » |
| O-3 | **appliquée** | FR « atteint 32, le seuil d'alerte bras sensible, dès 24,5 kg » · EN « from 54 lb (24.5 kg) » (moteur : 24,4 kg → 31, 24,5 → 32 ; 53 lb → 31, 54 → 32 ; contrôlé par `--check`) |
| O-4 | **appliquée**, option (a) (G20, G21) | « Corder “en deux pièces” est une méthode de pose, pas un choix de cordage ; associer deux cordages, ou deux jauges, différents aux montants et aux travers, c'est un montage hybride. » · « Stringing "two-piece" is a stringing method, not a string choice; combining two different strings, or two gauges, on the mains and crosses is a hybrid setup. » |
| O-5 | **appliquée** (L'essentiel et chapeau de 5.4) | « En médiane, changer de famille de cordage déplace l'indice RCS davantage que les écarts de tension usuels » · « On median values, changing string family moves the RCS index more than the usual tension offsets » |
| O-6 | **appliquée** (FAQ, corps et FAQPage) | « 18 kg est sous la plage publiée des deux cadres que nous avons lus » · « 40 lb is below the published range of the two frames we read » |
| S-2 | **acceptée** | « Médiane, calculée par nous, de 41,2 % » · « Median, calculated by us, of 41.2% » |
| S-3 | **acceptée** | lignes TW (fiches Blade 100 v10 et Pure Drive 2025, « How to Choose ») et Babolat Pure Drive Gen11 datées du 3 décembre 2026 (T1, T7, T8, T20) ; Wilson déjà daté (21/11) ; phrase d'en-tête : « le 15 décembre 2026 pour les pages ajoutées aux sections 2.2, 5.4 et 5.5 ; quand une page a été ouverte à une autre date, celle-ci est indiquée sur sa ligne » (EN idem) |
| S-4 | **acceptée** | « Celles de Wilson et de Head n'ont pas pu être lues ; celles de Babolat et de Yonex, nous ne les avons pas trouvées. » · « Wilson's and Head's could not be read; Babolat's and Yonex's we did not find. » |
| S-5 | **acceptée** | `--check` étendu : (1) indices de l'`alt` EN recalculés aux livres écrites ; (2) Percept 100 + polyester médian à 25 / 24,5 / 24,4 kg et 55 / 54 / 53 lb (32, 32, 31, 32, 32, 31) ; (3) liste `TEXT_CITED` : les phrases dont le script vérifie les chiffres doivent figurer telles quelles dans l'article, sinon échec. Trois mutations détectées (texte EN remis à « from 55 lb (25 kg) » ; livres arrondies à l'unité, « 57 lb » → 30 ; seuil Percept faussé à 24,4 kg) |

Bloc `valeurs-produit` : les lignes de l'`alt` EN « at 40, 49 and 57 lb » sont remplacées par les tensions désormais écrites (21,999 et 25,991 kg = 48,5 et 57,3 lb ; 18,008 kg = 39,7 lb) et deux lignes Percept ajoutées (24,5 kg ; 24,494 kg = 54 lb) ; la ligne « 55 lb » est gardée, sa valeur reste juste. Sortie : **65 valeurs contrôlées, 0 écart** (§7). Circuit court de fact-check demandé sur ces seules phrases.

### Contrôles de règles hors script

- **F5** : TWU, TW, Wilson, RacketStation, Dunlop jamais présentés comme auteurs d'une note du site : conforme.
- **F6** : aucune métadonnée interne (ni id de fiche, ni nom de fichier, ni « BASE ») dans le corps : conforme.
- **F7** : aucun effet santé ; « ce n'est pas un remède », renvoi au professionnel de santé, seuil 32 dit tel quel pour la Percept (règle 2) ; la phrase Wilson « éviter les blessures au bras » n'est pas reprise : conforme.
- **F11** : graphique daté (15/12/2026), base datée, RacketStation et Wilson datés dans les sources ; les plages TW (T1) et la section Alcaraz / Sinner (03-04/12) vieillissent : voir S-3 et A22.
- **F3** : aucun « +x kg » présenté comme règle (usages attribués et dits divergents) ; aucun seuil universel ; démo et tamis ouvert restent NON DOCUMENTÉS : conforme.
- **Conversions EN** : 17,6 / 26,2 / 29,8 lb ; 4,4-6,6 lb ; 61,7 / 39,7 lb ; 47 lb = 21,3 kg ; 52 lb = 23,6 kg ; 46 lb = 21 kg ; 50,5 lb = 22,9 kg ; 24 kg = 53 lb : exactes. Écarts : C-1, O-2, O-3.

### Test de glissance

| Affirmation contestable | Par qui (fabricant · cordeur · médecin) | Défense (fait n°) ou « sans défense » |
|---|---|---|
| « La famille pèse plus que la tension » | cordeur (« c'est la rigidité, pas la famille ; dans le polyester l'écart est plus grand ») | **sans défense dans sa forme absolue** ; défendable reformulée (O-5, G8) |
| Équivalence « 8 kg de tension en moins » | cordeur (« personne ne baisse de 8 kg ») | G8 ; le texte dit « équivalences de calcul de l'indice, pas des compensations » |
| Usages TW / Wilson / RacketStation cités comme divergents | revendeur, fabricant | T20, T21, FB23 : extraits verbatim, attribués, « aucun ne cite de mesure » |
| « 18 kg sort de la plage publiée de ces deux cadres » | fabricant (Wilson : plage L0 non lue) | T1 (TW, dit « selon Tennis Warehouse »), T7 (Babolat L0) |
| « 18 kg est souvent sous la plage » | fabricant, cordeur | **sans défense** (deux cadres) : O-6 |
| « La seule limite basse publiée est la plage du cadre ; aucun seuil universel » | cordeur | G11, G12, Q4-Q5 introuvables ; formulé « aucune source que nous avons lue » |
| Garantie Dunlop | fabricant (Dunlop) | G12, extrait verbatim, limité aux États-Unis |
| Percept 100 « 32 dès 25 kg » | lecteur, cordeur (« à 24,5 kg aussi ») | **sans défense** telle quelle : O-3 (G22) |
| « Tension plus basse … pas un remède ; douleur persistante : professionnel de santé » | médecin | F7 ; aucune promesse ; conforme |
| « Pourcentage TWU mesuré sur une corde seule » | TWU | **sans défense** : O-1 (G13, G14) |
| « Un 25 % ne se convertit ni en kilos ni en points d'indice » | cordeur | G13, G14 ; l'indice se calcule sur la consigne (G7) |
| « Deux pièces = une longueur pour les montants et une pour les travers » | cordeur | vocabulaire de métier ; G21 n'atteste que la méthode : O-4 |
| Cross et Bower 28 / 18 kg, ≈ 22 % en 3 jours | chercheur | CT-F5 ; « sur un banc », « une corde » |

### Conclusion

**Non conforme : 1 correction bloquante (C-1), 6 à corriger (O-1 à O-6), 4 suggestions (S-2 à S-5).** Toutes portent sur des mots ou sur l'`alt` EN ; aucune valeur de la base n'est en cause, aucune divergence pour `tsa-core`. Après correction, relancer `npm run redaction:valeurs` : les trois lignes `@ 25,855` du bloc ci-dessus doivent être retirées ou remplacées par la tension réellement écrite (si l'`alt` dit « 18, 22 and 26 kg », les lignes `@ 26` couvrent déjà ces valeurs) et la sortie doit être 0 ; un circuit court de fact-check suffira (valeurs touchées et leur voisinage).

### Revérification — circuit court (`tsa-pigiste`, 2026-12-15, tête `54ced5e`)

Périmètre : `git diff 1049acc..HEAD -- public/` seulement (corps FR et EN, `alt` et titre du graphique EN, réponses FAQPage recopiées), plus les valeurs ajoutées par P-1 et P-2. Aucune page externe rouverte : chaque phrase retouchée se rattache à un fait déjà au dossier (T1, T7, T20, T21 du dossier `-depart` ; G11, G20 à G23). Section Alcaraz / Sinner (A22) hors périmètre, non revérifiée.

| Point | Phrase vérifiée (FR · EN) | Rattachement | Verdict |
|---|---|---|---|
| C-1 | `alt` et titre EN : « at 18, 22 and 26 kg (39.7, 48.5 and 57.3 lb) », « from 18 to 26 kg (39.7 to 57.3 lb) » ; 16 indices × 2 cadres inchangés | 18 / 22 / 26 kg = 39,68 / 48,50 / 57,32 lb ; `redaction:valeurs` aux tensions écrites (18,008 ; 21,999 ; 25,991 kg) : OK ; `--check` du script : OK FR et EN | conforme |
| O-1 | Tableau 2.2 « publié par une base, pas une mesure sur votre raquette » · « published by a database, not a measurement on your racquet » ; FAQ « Que ce cordage affiche 25 % … selon le protocole de cette base » · EN idem ; FAQPage identique | G13, G14 ; plus aucune mention « corde seule » / « on its own » dans le diff | conforme |
| O-2 | EN 5.4 « Poly Tour Air at 18 kg (40 lb) gives 20 (19.81 before rounding) » | G6 (19,81 à 18 kg) ; la FAQ EN « at 40 lb (18 kg) gives … 20 » ne cite pas 19,81 (19,88 à 40 lb, G23 : 20) | conforme |
| O-3 | FR « dès 24,5 kg » · EN « from 54 lb (24.5 kg) » | G22 ; `redaction:valeurs` @ 24,5 et @ 24,494 → 32 ; 54 lb = 24,494 kg | conforme |
| O-4 | « méthode de pose, pas un choix de cordage ; associer deux cordages, ou deux jauges, différents aux montants et aux travers, c'est un montage hybride » · EN idem | G20 (« any two string types or gauges - one for the mains and one for the crosses »), G21 | conforme |
| O-5 | L'essentiel et chapeau 5.4 : « En médiane, … déplace l'indice RCS davantage que les écarts de tension usuels » · « On median values, … moves the RCS index more than the usual tension offsets » | G8, G15 ; même formule que la conclusion (A23) | conforme |
| O-6 | FAQ « sous la plage publiée des deux cadres que nous avons lus » · « below the published range of the two frames we read » ; FAQPage identique | G11 | conforme |
| S-2 | « Médiane, calculée par nous, de 41,2 % » · « Median, calculated by us, of 41.2% » | D1-F15 | conforme |
| S-3 | En-tête des sources et lignes TW Blade / Pure Drive, TW « How to Choose », Babolat Gen11 datées du 3 décembre 2026 | T1, T7, T8, T20 : consultés le 2026-12-03 au dossier `-depart` ; Wilson (T21) déjà daté du 21/11 | conforme |
| S-4 | « Celles de Wilson et de Head n'ont pas pu être lues ; celles de Babolat et de Yonex, nous ne les avons pas trouvées » · EN idem | §2, Q4 | conforme |
| S-5 | `--check` étendu (outil du rédacteur) | relancé : « graphique et chiffres cités conformes à la base », FR et EN | conforme |
| P-1 | EN FAQ « (2 lb (about 1 kg) for Tennis Warehouse and Wilson, 2 to 3 kg (4.4 to 6.6 lb) for RacketStation …) » ; 5.4 EN « 2 lb (about 1 kg) less for a polyester » ; FAQPage identique | T20 (2 lb, unité de la source), T21 (Wilson « 1 kg (2 lb) »), FB23 (2 à 3 kg) ; 2 lb = 0,91 kg ; 2-3 kg = 4,41-6,61 lb | conforme |
| P-2 | FR FAQ « (21,3 kg pour la Wilson Blade 100 v10 selon Tennis Warehouse, 21 kg pour la Babolat Pure Drive selon Babolat) » · EN « (47 lb … per Tennis Warehouse, 46 lb … per Babolat) » ; FAQPage identique | T1 (TW, « 47 to 57 pounds », 47 lb = 21,32 kg) ; T7 (Babolat L0, « 21-25 Kg / 46-55 Lbs » : les deux unités sont celles de la source) ; F5 : chaque plage attribuée à son auteur | conforme |

Contrôles relancés le 2026-12-15 sur `54ced5e` :

```
$ npm run redaction:valeurs -- docs/redaction/guide-tension-cordage-tennis-familles.md
  OK    raquette wilson-blade-100-v10 | ra | 61
  OK    raquette babolat-pure-drive-standard | ra | 69
  OK    raquette yonex-percept-100 | ra | 66
  OK    cordage toroline-o-toro-tour | rigidite | 216,6
  OK    cordage babolat-sg-spiraltek | rigidite | 180
  OK    cordage tecnifibre-triax | rigidite | 162
  OK    cordage yonex-poly-tour-air | rigidite | 154,9
  (… 30 lignes rcs à 18 / 21 / 21,3 / 22 / 23 / 23,6 / 25 / 26 kg : OK …)
  OK    rcs wilson-blade-100-v10 + toroline-o-toro-tour @ 21,319 | rcs | 28
  OK    rcs wilson-blade-100-v10 + babolat-sg-spiraltek @ 23,587 | rcs | 25
  OK    rcs wilson-blade-100-v10 + yonex-poly-tour-air @ 18,144 | rcs | 20
  OK    rcs wilson-blade-100-v10 + toroline-o-toro-tour @ 18,144 | rcs | 27
  OK    rcs babolat-pure-drive-standard + toroline-o-toro-tour @ 20,865 | rcs | 31
  OK    rcs babolat-pure-drive-standard + toroline-o-toro-tour @ 22,906 | rcs | 32
  OK    rcs babolat-pure-drive-standard + babolat-sg-spiraltek @ 22,906 | rcs | 28
  OK    rcs yonex-percept-100 + toroline-o-toro-tour @ 24,948 | rcs | 32
  OK    rcs wilson-blade-100-v10 + toroline-o-toro-tour @ 21,999 | rcs | 29
  OK    rcs wilson-blade-100-v10 + toroline-o-toro-tour @ 25,991 | rcs | 31
  OK    rcs babolat-pure-drive-standard + toroline-o-toro-tour @ 21,999 | rcs | 31
  OK    rcs babolat-pure-drive-standard + toroline-o-toro-tour @ 25,991 | rcs | 33
  OK    rcs wilson-blade-100-v10 + babolat-sg-spiraltek @ 21,999 | rcs | 25
  OK    rcs wilson-blade-100-v10 + babolat-sg-spiraltek @ 25,991 | rcs | 27
  OK    rcs wilson-blade-100-v10 + tecnifibre-triax @ 21,999 | rcs | 23
  OK    rcs wilson-blade-100-v10 + tecnifibre-triax @ 25,991 | rcs | 25
  OK    rcs wilson-blade-100-v10 + yonex-poly-tour-air @ 21,999 | rcs | 22
  OK    rcs wilson-blade-100-v10 + yonex-poly-tour-air @ 25,991 | rcs | 24
  OK    rcs babolat-pure-drive-standard + babolat-sg-spiraltek @ 21,999 | rcs | 27
  OK    rcs babolat-pure-drive-standard + babolat-sg-spiraltek @ 25,991 | rcs | 29
  OK    rcs babolat-pure-drive-standard + tecnifibre-triax @ 21,999 | rcs | 25
  OK    rcs babolat-pure-drive-standard + tecnifibre-triax @ 25,991 | rcs | 27
  OK    rcs babolat-pure-drive-standard + yonex-poly-tour-air @ 21,999 | rcs | 25
  OK    rcs babolat-pure-drive-standard + yonex-poly-tour-air @ 25,991 | rcs | 27
  OK    rcs wilson-blade-100-v10 + toroline-o-toro-tour @ 18,008 | rcs | 27
  OK    rcs wilson-blade-100-v10 + yonex-poly-tour-air @ 18,008 | rcs | 20
  OK    rcs yonex-percept-100 + toroline-o-toro-tour @ 24,5 | rcs | 32
  OK    rcs yonex-percept-100 + toroline-o-toro-tour @ 24,494 | rcs | 32

65 valeur(s) contrôlée(s), 0 écart(s)
EXIT 0

$ npx tsx scripts/blog-covers/build-tension-familles-figure.mts --check
  OK    public/blog/guide-tension-cordage-tennis.html : graphique et chiffres cités conformes à la base
  OK    public/en/blog/tennis-string-tension-guide.html : graphique et chiffres cités conformes à la base

$ npm run audit:jsonld
  OK    FAQPage : 38 FAQ, 199 questions, chaque question et chaque réponse figurent en entier dans le texte visible
  OK    sitemap construit : 41 <lastmod>, tous sur des articles et à leur vraie date
Conforme — 0 échec(s), 0 avertissement(s)
```

(Les 30 lignes abrégées sont identiques, ligne pour ligne, aux lignes OK correspondantes de la sortie du 15/12 sur `5a89bdb` ci-dessus ; chacune est OK.)

Règles hors script sur les phrases retouchées : F5 (TW et Babolat cités comme auteurs de leur plage, jamais d'une note du site), F6 (aucune métadonnée interne), F7 (aucune formulation de santé ajoutée ; seuil 32 de la Percept dit tel quel), F11 (pages datées, S-3) : conformes. Glissance : les quatre affirmations « sans défense » du test (O-1, O-3, O-5 dans sa forme absolue, O-6) ont été reformulées et sont désormais défendues par G13-G14, G22, G8 et G11.

**Verdict : conforme.** 13 points vérifiés, 13 conformes ; `redaction:valeurs` 65 contrôlées, 0 écart. Aucune divergence pour `tsa-core`. Reste non revérifié : section Alcaraz / Sinner (A22, seulement renumérotée).

---

## 6. Revue SEO — `tsa-acquisition`

Passe on-page du 2026-12-15, sur la tête `5a89bdb` de la branche (corps du rédacteur), en parallèle du fact-check. Aucun fait, chiffre ni phrase du corps touché.

### Contrôle on-page

- [x] **title, H1, slug** FR et EN inchangés, conformes au brief (59 et 54 caractères). **Meta description** du brief posée dans `description`, `og:description`, `twitter:description` et la `description` de l'`Article` : FR 151 caractères (espace insécable comptée pour un), EN 148. Elle ne promet que ce que l'article tient (plage du cadre, changement de cordage en 5.4, indice RCS, Blade 100 et Pure Drive en exemple).
- [x] **canonical** propre à chaque page ; **hreflang** réciproques sur la paire, vers deux URL qui existent, `x-default` vers le FR. Écart au prompt, non corrigé : les valeurs sont `fr` / `en` et non `fr-FR` / `en-US`. C'est la convention du blog (19 articles FR en `fr`, 1 en `fr-FR`) et les deux formes sont valides ; une harmonisation serait un chantier transverse, hors de cette PR.
- [x] **JSON-LD `Article`** : `image`, `datePublished` (2025-12-19 FR, 2026-08-14 EN), `dateModified` 2026-12-15 = date visible (« mis à jour le 15 décembre 2026 » ; « updated December 15, 2026 »), auteur = l'organisation, comme sur le reste du blog. `article:modified_time` passé de 2026-12-03 à 2026-12-15 dans les deux pages. `BreadcrumbList` présent.
- [x] **FAQPage** (Q-4) : les quatre nouvelles questions sont ajoutées FR et EN, avant « Combien de tension un cordage perd-il juste après la pose ? » / « How much tension do strings lose right after stringing? », dans l'ordre de l'affichage. Questions et réponses extraites du texte affiché par script (balises retirées, espaces insécables rendues en espaces), pas recopiées à la main : 12 questions affichées, 12 balisées, dans chaque langue.
- [x] **og:image et twitter:image** : `en-tete-tension-cordeur.webp`, 1200 × 630 lu dans l'en-tête du fichier, `og:image:alt` et `twitter:image:alt` présents. Inchangés.
- [x] **Index du blog** : carte FR (temps de lecture 17 → 20 min, résumé qui nomme le changement de famille, « jusqu'où descendre » et le pourcentage de perte, date « 19 décembre 2025, mis à jour le 15 décembre 2026 ») ; carte EN (16 → 19 min read, même résumé, « August 14, 2026, updated December 15, 2026 »). Place inchangée : un ajout de sections n'est pas une refonte (règle des commentaires des deux index), l'ordre suit `datePublished`. Retiré du résumé EN : « every figure in pounds », devenu faux (la section 5.4 et la FAQ EN citent des kilos). **Sitemap** : `BLOG_ARTICLES` et `EN_BLOG_ARTICLES` au 2026-12-15 ; les deux slugs y étaient déjà.
- [x] **Maillage** : entrants posés par le rédacteur, ancres vérifiées présentes dans la cible (`#changer-de-famille` ← mono-vs-multi et guide du matériel ; `#lire-perte-de-tension` ← meilleur-polyester ; EN `#switching-string-type` ← polyester-vs-multifilament et how-to-choose ; `#reading-tension-loss` ← best-polyester). `combien-de-temps-dure-un-cordage` non touché, motif du rédacteur accepté (sa phrase parle de compensation, pas de baisse). Anciennes ancres entrantes toujours présentes (`#tension-depart`, `#perte-tension`, `#montants-travers`, `#starting-tension`). Sortants : fiches Blade 100 v10, Pure Drive, Percept 100, Poly Tour Air et sept autres cordages, FR et EN ; articles prévus au brief (mono-multi, meilleur-polyester `#tension`, combien-de-temps `#cordage-neuf`, plan de cordage, hybride). Aucun lien d'achat, aucun lien Tennis-Point.
- [x] **A3** : lien vers le configurateur dans le corps de 5.4 (FR l. 1030 `href="/configurator"`, entre `#changer-de-famille` l. 914 et `#jusqu-ou-descendre` l. 1039 ; EN l. 880 `href="/en/configurator"`, entre l. 763 et l. 889), à l'endroit où le lecteur compare deux montages ; 0 `noreferrer`, 0 `referrerpolicy` dans les deux pages.
- [x] `audit:jsonld`, `audit:blog-funnel`, `audit:comptages`, `audit:blog-images` : verts (sorties ci-dessous).

**Correction hors des deux articles** : en posant le lien entrant, le rédacteur a changé la fin de la réponse affichée n° 3 de la FAQ du guide du matériel (« … guide des tensions : changer de cordage sur le même cadre », EN « … tension guide: changing string on the same frame »). Le `FAQPage` de `guide-materiel-tennis.html` (l. 144) et de `how-to-choose-tennis-equipment.html` (l. 150) disait encore « … guide des tensions. » : `audit:jsonld` échouait sur les deux. JSON-LD aligné mot pour mot ; corps et `dateModified` de ces deux pages non touchés.

Sorties (2026-12-15, worktree, après mes modifications) :

```
$ npm run audit:jsonld
  OK    JSON-LD : 64 blocs lisibles dans 53 pages
  OK    logo : 17 URL de logo, toutes celles du site pointent vers un fichier de public/
  OK    sitemap : 41 articles, chaque date `modified` est le dateModified de l'article, aucun new Date() sans argument
  AVERT .next/server/app/sitemap.xml.body absent (npm run build) : sitemap construit non vérifié
  OK    tests négatifs : 27 altérations détectées (...), 16 témoins acceptés (...), 1 cas en AVERT ; lignes et exceptions éprouvées
Conforme — 0 échec(s), 1 avertissement(s)
(avant : 4 échecs, sitemap.ts:60 et :119 sur les dates, guide-materiel-tennis.html:141 et how-to-choose-tennis-equipment.html:147 sur la question 3)

$ npm run audit:blog-funnel
  OK    public/blog : 23 pages contrôlées (GA4 unique, referrer intact)
  OK    public/en/blog : 20 pages contrôlées (GA4 unique, referrer intact)
  OK    public/js/analytics.js : un seul gtag('config')
  OK    src/app/layout.tsx : send_page_view:false + <Analytics> montés
  OK    /en/configurator : route Next sous le layout mesuré (point 5), ancienne URL redirigée
instrument A3 intact : la lecture GA4 referrer -> configurateur reste valide

$ npm run audit:comptages
        (blog : 43 pages lues, 12 divergence(s) signalée(s) au rédacteur, jamais bloquantes)
  AVERT public/data/catalog.json absent (npm run build:catalog) : pages EN dynamiques non vérifiables en local
Conforme — 0 échec(s), 14 avertissement(s)
(aucun avertissement sur guide-tension-cordage-tennis ni tennis-string-tension-guide ; les 12 du blog sont les « 140 raquettes / racquets » du guide du matériel, connus à la v2.3.47)

$ npm run audit:blog-images
9 avertissement(s) — exceptions en cours, à résorber
images du blog conformes à la règle du 10/10/2026
```

Non vérifié : `npm run build` et le sitemap construit (AVERT ci-dessus) ; validation par un outil externe de données structurées (soumission d'URL : consentement de Pierre requis) ; rendu navigateur des cartes d'index (texte seul modifié).

### Propositions au rédacteur

| # | Où | Proposition | Motif SEO | Réponse du rédacteur |
|---|---|---|---|---|
| P-1 | EN, FAQ « What tension should I use when switching from polyester to synthetic gut? » et le passage correspondant de 5.4 s'il dit la même chose | « about 2 lb for Tennis Warehouse and Wilson, 2-3 kg for RacketStation » → « about 2 lb (1 kg) for Tennis Warehouse and Wilson, 2 to 3 kg (4.4 to 6.6 lb) for RacketStation » | Deux unités dans une même phrase, sans conversion : le lecteur EN ne peut pas comparer les deux usages. C'est la forme du guide du matériel EN (FAQ n° 3). Le JSON-LD suivra (je le reprends à la passe suivante, ou le rédacteur l'aligne et `audit:jsonld` le vérifie). | **Acceptée** : FAQ EN « (2 lb (about 1 kg) for Tennis Warehouse and Wilson, 2 to 3 kg (4.4 to 6.6 lb) for RacketStation, starting from a multifilament) » ; en 5.4 EN, « 2 lb (about 1 kg) less for a polyester » (forme du FR et de 5.2 EN) ; RacketStation y avait déjà ses livres. |
| P-2 | FR, FAQ « Jusqu'à quelle tension peut-on descendre ? » | Si le fact-check le permet, nommer un exemple dans la réponse : « … propre à chaque cadre (21,3 kg pour la Blade 100 v10, 21 kg pour la Pure Drive). » ; EN idem en lb | La requête « jusqu'où descendre tension cordage » appelle un nombre ; la réponse FAQ, seule reprise en extrait, n'en donne aucun alors que l'article en a deux (question précédente). Valeurs déjà au §2 et citées dans la FAQ « 18 kg ». | **Acceptée**, avec l'attribution de chaque plage (F5 : la Blade vient d'un revendeur) : FR « … propre à chaque cadre (21,3 kg pour la Wilson Blade 100 v10 selon Tennis Warehouse, 21 kg pour la Babolat Pure Drive selon Babolat). » ; EN « … belongs to each frame (47 lb for the Wilson Blade 100 v10 per Tennis Warehouse, 46 lb for the Babolat Pure Drive per Babolat). » (mêmes livres que la FAQ « 40 lb »). |

**Recopie dans le `<head>` par `tsa-redacteur` (passe finale, 2026-12-15), signalée** : pour les seules réponses de FAQ modifiées (O-1, O-6, P-1, P-2 ; FR et EN), la réponse du `FAQPage` a été alignée mot pour mot sur le texte affiché, comme `audit:jsonld` l'impose. Aucune autre balise du `<head>` touchée ; `dateModified` reste au 2026-12-15 (même jour). `audit:jsonld` : 0 échec, 0 avertissement (sitemap construit vérifié).

### Vérification en production (après fusion)

- À faire à l'étape 8 : 200 sur les deux URL et l'image, canonical et hreflang servis, sitemap avec les deux `<lastmod>` au 2026-12-15, `qa-blog-images.mjs --url`.

---

## 7. Journal

- AAAA-MM-JJ · `<agent>` — ce qui a été fait. RELAIS → …
- 2026-12-15 · `tsa-acquisition` — brief SEO (§1) écrit. Mise à jour de la paire, slugs, title et H1 inchangés ; meta FR et EN retouchées (changement de cordage). Ajouts demandés : 2.2 « Lire un pourcentage de perte de tension », 5.4 « Vous changez de famille de cordage sur le même cadre », 5.5 « Jusqu'où descendre ? » (démo et tamis ouvert seulement si source primaire), quatre questions de FAQ, un graphique de corps tiré de la base (indice selon tension et famille, Blade 100 v10 et Percept 100). Cannibalisation : différencier de `combien-de-temps-dure-un-cordage` (détente, compensation) et de `cordage-mono-vs-multifilament` (choix de famille), lier `meilleur-cordage-polyester-2026` §4. SERP : Bing (page vide « Aucun résultat ») et Google (page d'accès refusé) n'ont pas servi le client automatisé, non contourné (F9) ; indice pris avec l'outil de recherche de la session, à refaire à la main. Mise à jour planifiée confirmée au 2027-09-30, deux déclencheurs ajoutés. RELAIS → `tsa-pigiste` : Q1 à Q13.
- 2026-12-15 · `tsa-pigiste` — étape 2 : dossier de faits (§2, G1-G19 et réponses Q1-Q13) et iconographie (§3, données exactes du graphique I2). Moteur réel (`setupFirmnessIndex`, `calculateAdvancedRcs`) sur `src/` de `7979e36` ; pages ouvertes : TWU base, About, « Go Dead » partie 2, garantie Dunlop ; deux pages TW Percept en 404. Faits des dossiers `-depart`, W46-1, `combien-de-temps` et mono-multi repris sans réouverture. NON DOCUMENTÉ : Q1 (source primaire), Q4 (sous la plage), Q5, Q6 (protocole), Q7, Q8, plage Percept 100. Incident G19 : une adresse Decathlon composée de mémoire (404, rien retenu). Q11 non revérifié ce jour. RELAIS → `tsa-redacteur` (rédaction) ; questions Q-1 à `tsa-core`, Q-2 au rédacteur, Q-3 à `tsa-acquisition`.
- 2026-12-15 · `tsa-redacteur` — étape 3 : article FR et adaptation EN, visuel de corps. **Ajouts** : 2.2 « Lire un pourcentage de perte de tension » (tableau des trois chiffres, protocole TWU non publié, pas de conversion en kg ni en indice ; renvois `meilleur-cordage-polyester-2026#tension` et `combien-de-temps…#cordage-neuf`) ; 5.4 « Vous changez de famille de cordage sur le même cadre » (équivalences G8 dites « de calcul », graphique, usages TW / Wilson / RacketStation cités comme usages divergents, configurateur, deux pièces ≠ hybride, polyester souple à 18 kg hors plage, Percept 100 en une phrase de fermeté) ; 5.5 « Jusqu'où descendre ? » (borne basse de la plage seule limite publiée, Dunlop G12, Cross et Bower 28/18 kg cité comme dans `combien-de-temps`, 0,5 point par kg, pas un remède, professionnel de santé ; démo et tamis ouvert : une phrase « usages non documentés ») ; 5.6 et 5.7 renumérotées, ancres inchangées ; quatre questions de FAQ ; une puce dans « L'essentiel » et une dans la conclusion ; sources (TWU About, Dunlop, RacketStation) ; date visible et `dateModified` au 2026-12-15, temps de lecture 20 / 19 min. **Écart au plan du brief** : second cadre du graphique = Pure Drive Gen11 au lieu de la Percept 100 (Q-2) ; seuils et paliers seuls, pas de « 18 kg » écrit sur une frontière d'arrondi (G6 : 19,81 dit tel quel). **Maillage entrant posé** : mono-vs-multi et polyester-vs-multifilament → `#changer-de-famille` / `#switching-string-type` ; meilleur-polyester FR/EN → `#lire-perte-de-tension` / `#reading-tension-loss` ; guide-materiel FR/EN → `#changer-de-famille` / `#switching-string-type` ; `combien-de-temps` non touché (sa phrase parle de compensation, pas de baisse). **Contrôles** : `build-tension-familles-figure.mts --check` OK FR et EN ; `build-tension-depart-figure.mts --check` OK ; `build-mono-multi-figures.mts --check` OK ; `audit:blog-images` conforme ; `audit:blog-funnel` A3 intact ; `audit:claims` 0 échec (10 avert., aucun sur ces deux articles) ; `redaction:valeurs` sur le dossier : 0 valeur (bloc §5 vide, au pigiste ; liste en Q-5) et 15 OK sur la liste hors dossier ; `audit:jsonld` : 2 échecs `sitemap.ts` (dates, Q-4) ; rendu Playwright statique (`public/` servi localement, Chrome) FR et EN, 1280 et 390 px, clair et sombre : débordement 0, aucune image cassée, figure lisible en sombre, ancres présentes. Non fait : `npm run build`, rendu sous `next start`. RELAIS → `tsa-pigiste` (fact-check, Q-5) et `tsa-acquisition` (passe on-page, Q-4, FAQPage, sitemap, index).
- 2026-12-15 · `tsa-pigiste` — étape 4a : fact-check final et test de glissance (§5). FR et EN relus sur les parties ajoutées ou modifiées, six liens entrants et ancres vérifiés ; indices recalculés au moteur réel, y compris aux tensions en lb ; bloc `valeurs-produit` rempli (54 lignes) : `redaction:valeurs` **54 contrôlées, 3 écarts** (`alt` EN, C-1). Pages ouvertes : TWU About (aucun montage d'essai décrit), glossaire TW (G20), TW « how to string » (G21). Faits G20-G23 ajoutés au §5. **Non conforme** : C-1 (`alt` EN à 57 lb), O-1 (« corde seule » non établi), O-2 (19,81 à 40 lb), O-3 (Percept 32 dès 24,5 kg / 54 lb), O-4 (définition « deux pièces »), O-5 (« la famille pèse plus que la tension », forme absolue), O-6 (« souvent » sous la plage) ; S-2 à S-5. Aucune divergence pour `tsa-core`. Q11 non revérifiée (section seulement renumérotée). Réponse à Q-5 au §4. RELAIS → `tsa-redacteur` (corrections, puis circuit court de fact-check) ; `tsa-acquisition` (FAQPage à suivre pour O-1 et O-6).
- 2026-12-15 · `tsa-acquisition` — étape 4b, passe on-page (§6). Head FR et EN : meta du brief (151 / 148 caractères) dans description, og, twitter et Article ; article:modified_time 2026-12-15 ; FAQPage + 4 questions mot pour mot (12/12). FAQPage n° 3 du guide du matériel FR/EN réaligné après le lien entrant. sitemap.ts (2 dates) ; cartes d'index FR et EN (temps de lecture, résumé, date de mise à jour ; « every figure in pounds » retiré, devenu faux). Maillage, ancres entrantes et lien configurateur en 5.4 vérifiés (A3). audit:jsonld 0 échec (4 avant), audit:blog-funnel, audit:comptages, audit:blog-images verts. Deux propositions de corps (P-1, P-2). Réponses à Q-3 et Q-4. RELAIS → `tsa-redacteur` (P-1, P-2, passe finale).
- 2026-12-15 · `tsa-redacteur` — étapes 5 et 6 : passe finale et contrôles. **Fact-check soldé** (tableau « Solde du fact-check », §5) : C-1, O-1 à O-6 appliquées, S-2 à S-5 acceptées ; aucune phrase coupée, aucune valeur de la base changée. **Propositions SEO** : P-1 et P-2 acceptées (§6). **`<head>`** : réponses du FAQPage alignées mot pour mot sur les quatre réponses de FAQ modifiées (O-1, O-6, P-1, P-2), FR et EN, rien d'autre ; `dateModified` inchangé (2026-12-15). **Script** `build-tension-familles-figure.mts` : `alt` EN en kg avec livres au dixième, `--check` étendu (livres de l'`alt`, seuil Percept au demi-kilo et à la livre, phrases vérifiées présentes dans le texte), 3 mutations détectées. **Contrôles** (logs `C:\Users\plene\Documents\_wt\redac-tension-familles-*.log`) : `type-check` EXIT 0 ; `build` EXIT 0 (363/363 pages) ; `redaction:valeurs` 65 contrôlées, 0 écart ; `audit:blog-images` conforme (9 avert., exceptions d'autres articles) ; `audit:blog-funnel` A3 intact ; `audit:claims` 0 échec (10 avert., aucun sur ces deux articles) ; `audit:jsonld` 0 échec, 0 avert. (sitemap construit : 41 `<lastmod>` justes) ; `audit:comptages` 0 échec (12 avert. « 140 raquettes » du guide du matériel, hors de cette PR) ; `--check` de `build-tension-familles-figure`, `build-tension-depart-figure`, `build-mono-multi-figures` : OK ; « À SOURCER » : 0. **Rendu** Playwright (Chrome, `next start` local, PID arrêté) FR et EN, 1280 et 390 px, clair et sombre : 8/8, débordement 0, image d'en-tête chargée, schéma lisible en sombre, ancres présentes, `alt` EN en livres exactes. Limite : ces pages ne chargent pas `/js/theme.js` ; le sombre a été forcé par la classe `html.dark`, où la légende (claire) se lit mal sur le fond resté clair de la page, état qui ne se produit pas en ligne. RELAIS → `tsa-pigiste` (circuit court sur les phrases touchées) puis orchestrateur (PR).
- 2026-12-15 · `tsa-pigiste` — circuit court de fact-check (revérification, §5) sur `54ced5e` : phrases retouchées FR et EN (`git diff 1049acc..HEAD -- public/` : corps, `alt` et titre du graphique EN, réponses FAQPage) et valeurs de P-1 / P-2. C-1, O-1 à O-6, S-2 à S-5, P-1, P-2 : 13/13 conformes, chacun rattaché à un fait du dossier (T1, T7, T20, T21, G8, G11, G13, G14, G20 à G23, D1-F15) ; conversions recalculées (39,7 / 48,5 / 57,3 lb ; 54 lb = 24,49 kg ; 2 lb = 0,91 kg ; 2-3 kg = 4,4-6,6 lb ; 47 lb = 21,3 kg ; 46-55 lb publié par Babolat). `redaction:valeurs` **65 contrôlées, 0 écart** (EXIT 0) ; `--check` du graphique OK FR et EN ; `audit:jsonld` 0 échec, 0 avert. Aucune page externe rouverte. Non revérifié : section Alcaraz / Sinner (A22). **Verdict : conforme.** RELAIS → orchestrateur (ouverture de la PR, puis GO de Pierre).
- 2026-12-15 · orchestrateur — fact-check soldé et revérifié conforme, contrôles verts (étape 6) ; PR #197 ouverte vers `main`. En attente du GO de Pierre : rien n'est publié sans son consentement.
