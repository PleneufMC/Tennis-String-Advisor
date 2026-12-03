# Guide du matériel : choisir raquette, cordage et tension en partant du bras (révision FR + version anglaise)

| Champ | Valeur |
|---|---|
| Slug FR / EN | `guide-materiel-tennis` (mise à jour, slug inchangé) / EN **à créer**, slug à trancher par `tsa-acquisition` (le comité propose `how-to-choose-tennis-gear`, `how-to-choose-tennis-equipment` et `tennis-equipment-guide`) |
| Circuit | complet (révision d'un article existant + adaptation anglaise ; lignes du comité : « complet ») |
| Branche | `agent/redaction/guide-materiel-tennis-bras`, partie de `main` @ `5751bcc` |
| Ouvert le | 2026-12-03, par l'orchestrateur |
| Demande d'origine | Lignes `2026-W49-1` (score 3,9, la plus haute de l'onglet « Idées »), `2026-W49-3` (3,2), `2026-W49-2` (3,3) et `2026-W45-3` (2,8) de « TSA · Idées d'articles », regroupées parce qu'elles visent toutes `guide-materiel-tennis`. Pierre, 03/12/2026 : « continue avec un prochain sujet proposé de la feuille google sheet » ; consigne permanente du même jour : « deux fois par semaine à heure fixe tu dois la consulter et traiter les sujets qui ne le sont pas sur le site ». |
| Statut | PR #182 ouverte le 2026-12-03 (https://github.com/PleneufMC/Tennis-String-Advisor/pull/182), en attente du GO de Pierre |
| Mise à jour planifiée | **2027-06-03** (fixée par `tsa-acquisition` le 2026-12-03 : modèles cités, décompte de la base et réglages de pros datés ; voir §1 « Durée de vie ») |

### Note de l'orchestrateur (cadrage)

- **Ordre imposé par le comité (W49-2, garde-fous)** : réviser d'abord le guide français, puis l'adapter en anglais sans traduction mot à mot. La version anglaise n'existe pas : `public/blog/guide-materiel-tennis.html` n'a aucun `hreflang`.
- **Révision FR, deux volets** : (a) section cordages (W49-1) : remplacer les étoiles de confort par famille par l'indice de fermeté et son palier, tirés de la base, en cohérence avec `cordage-mono-vs-multifilament` ; (b) section raquette (W49-3) : faire entrer le bras, la RA et l'indice de fermeté, sans répéter `meilleures-raquettes-tennis-2026`.
- **À auditer dans le guide FR (W49-2)** : étoiles par famille, seuil « RA 68+ », effets systématiques prêtés à la jauge, définition restrictive de l'hybride, exemples de pros (Head Speed Pro, Pro Staff 97). Chaque chiffre est sourcé ou retiré.
- **État de la base au 03/12/2026** : 140 raquettes (gamme Wilson Blade v10 ajoutée par la PR #180). Le guide affiche déjà « 109 des 140 raquettes, médiane 64 » (PR #179).
- **Lignes voisines non retenues ici** : `2026-W48-2` / `W47-2` (mono contre multifilament, mise à jour de `cordage-mono-vs-multifilament`) et `W48-1` / `W45-2` / `W47-1` (perte de tension, déjà largement couverte par `combien-de-temps-dure-un-cordage` §5-6 et le guide des tensions §2). La révision du guide renvoie vers ces articles sans les recopier.
- **Toute fiche à créer ou à corriger relève de `tsa-core`**, pas de cette PR.

### Ligne du comité, recopiée : `2026-W49-1` (score 3,9, rang 1, proposée le 2026-12-03 17:11, type « Mise à jour d'un article existant », circuit « complet »)

- **Titre de travail** : Comment choisir son cordage de tennis selon son bras, son jeu et la fermeté du montage
- **Question** : Quel cordage choisir selon son bras, son niveau d'effet, sa fréquence de casse et l'indice de fermeté RCS du montage visé ?
- **Pourquoi** : 8 questions de forum et 2 requêtes Google (« quel cordage tennis choisir », « best tennis strings ») portent sur ce choix. Trois types de sources indépendants le portent : forums EN (7), Reddit (8) et testeurs YouTube. Trois produits apparaissent dans plusieurs types : Toroline A5, O-Toro et ReString Zero. Search Console et GA4 : NON DOCUMENTÉ. Les trois experts notent 3/5 et signalent un risque de cannibalisation. La section cordages de guide-materiel-tennis répond déjà à la question, mais avec des étoiles par famille et sans indice RCS. La compléter évite un doublon.
- **Signaux** (signaux, pas des sources) :
  - Convergence : 3 type(s) de sources — Forums EN 7 · Reddit 8 · Testeurs YouTube 2 vidéo(s), 2 chaîne(s)
  - Quel cordage choisir pour remplacer le Solinco Confidential, et pour quelles raisons ? — https://tt.tennis-warehouse.com/index.php?threads/what-did-you-switch-to-from-solinco-confidential-and-why.806620/ (talktennis)
  - Quel cordage polyester profilé choisir pour un joueur qui frappe avec beaucoup d'effet et casse souvent ses cordages, et quelle tension adopter ? — https://reddit.com/r/tennisracquets/comments/1yagsvj/need_recommendations_for_a_new_string/ (reddit-tennisracquets)
  - Quel cordage polyester souple choisir pour un joueur qui cherche un cordage moins ferme que les polys classiques ? — https://reddit.com/r/10s/comments/1ybgcvv/tennis_string_recommendation/ (reddit-10s)
  - Quel est le comportement du cordage Toroline A5 Spin Infrared 1.23 selon la raquette et la tension utilisées ? — https://tt.tennis-warehouse.com/index.php?threads/toroline-a5-spin-infrared-1-23.806166/ (talktennis)
  - Quel cordage recommander pour une raquette Blade V10 100 Pro ? — https://tt.tennis-warehouse.com/index.php?threads/blade-v10-100-pro-string-reommendations.806611/ (talktennis)
  - Quel cordage privilégier pour gagner en contrôle avec une raquette Ezone 100 tout en frappant fort ? — https://reddit.com/r/10s/comments/1xx3dwr/string_recommendations_for_controlling_ezone_100/ (reddit-10s)
  - Quel cordage choisir parmi plusieurs modèles selon l'effet, la puissance, le confort et la jouabilité, en privilégiant un cordage sans période de rodage ? — https://tt.tennis-warehouse.com/index.php?threads/someone-compare-confidential-soft-vs-lynx-tour-vs-p6-vs-torotoro.806473/latest (talktennis)
  - Comment passer d'un montage hybride poly à un multifilament haut de gamme, et quel multi choisir pour retrouver du contrôle ? — https://tt.tennis-warehouse.com/index.php?threads/any-one-3-5-ever-gone-from-a-poly-hybrid-to-premium-multi.806556/ (talktennis)
  - Google : Quelle est la longueur d'un cordage de tennis ? ; Quelles sont les 10 meilleures raquettes de tennis ? ; Quel cordage utilise Alcaraz ? ; What strings do most tennis pros use? ; What strings did Djokovic use? ; What strings does Carlos Alcaraz use?
  - Avis de testeurs (YouTube) :
  - ▶ @Tennisnerd — Let's talk about new strings and hybrids (and some racquets) — https://www.youtube.com/watch?v=NoVH5qAFZQQ — même sujet (Choisir un cordage) ; produit cité sur les forums et testé dans la vidéo : ReString Zero
  - ▶ @TennCom — Toroline Explained — https://www.youtube.com/watch?v=E1Pl5d_8dC4 — même sujet (Choisir un cordage) ; produit cité sur les forums et testé dans la vidéo : Toroline A5, Toroline O-Toro
  - ▶ @RacketsRunnersVancouver — Everything you need to know about Solinco Strings!! Solinco Strings Comparison | Rackets & Runners — https://www.youtube.com/watch?v=8BJq6dZXZUI&pp=0gcJCTwIAYcqIYzv — même sujet (Choisir un cordage) ; produit cité sur les forums et testé dans la vidéo : Solinco Tour Bite, Solinco Confidential, Solinco Mach-10
- **Avis du comité** :
  - Acquisition 3/5, risque 4/5 — Requête : « quel cordage tennis choisir » / « best tennis strings ». Angle TSA : choisir par le bras avec l'indice RCS et les données de la base (Toroline A5, O-Toro, Solinco Confidential). À cadrer comme guide de choix par profil de bras,…
  - Pigiste 3/5, risque 3/5 — 1) Quels cordages de la base ont une rigidité mesurée (L1/BASE) permettant de classer par profil ? 2) Quelles caractéristiques de forme, jauge et fabrication relèvent de la fiche L0 ? 3) Que reste-t-il d'avis L3 non chiffrés, à signaler co…
  - Contradicteur 3/5, risque 3/5 — Comment choisir un cordage selon le contrôle, les effets, la durée de jeu et la fermeté du montage ? Séparer mesures, indice RCS avec son palier et confort ressenti. Exclure tout bénéfice sanitaire et réserver « meilleur » à un classement …
- **Garde-fous** : Remplacer les étoiles de confort par l'indice RCS et son palier, en cohérence avec cordage-mono-vs-multifilament. Aucun effet sur le bras ou la santé (NON DOCUMENTÉ) ; douleur persistante : renvoyer vers un professionnel de santé. TennCom (affilié Toroline), Tennisnerd (codes promo, collab Vamos), Rackets & Runners (revendeur) : L3, cités avec lien et intérêt, jamais opposés aux rigidités mesurées. Forums = signaux. « Meilleur » renvoie à meilleur-cordage-polyester-2026. Cordage d'Alcaraz : deux sources indépendantes ou rien. Vérifier Torine/Toroline et Rering/ReString.
- **Questions pour le pigiste** :
  - Quels cordages de la base (Toroline A5, O-Toro, Solinco Confidential, Tour Bite, Mach-10, ReString Zero) ont une rigidité mesurée L1/BASE, et avec quelle source ?
  - Quel indice RCS et quel palier donne chacun d'eux au montage de référence du site (RA 64, 24 kg) ?
  - Quelles données de forme, de jauge et de fabrication figurent sur les fiches L0 de ces cordages ?
  - Torine Vamos et Rering Sync existent-ils sous ces noms, ou s'agit-il de Toroline et de ReString ? Source fabricant ?
  - Le cordage d'Alcaraz est-il confirmé par deux sources indépendantes ? Sinon : NON DOCUMENTÉ.
- **Durée de vie** : Méthode de choix evergreen sur plusieurs années. Les exemples de produits sont à revoir chaque année : l'A5 est sorti il y a environ six mois et les gammes évoluent.
- **Slugs proposés** : FR `guide-materiel-tennis` · EN `how-to-choose-tennis-gear`
- **Drapeaux** : search_console_ko:Client authentication failed (e.g., unknown client, no client authentication included, or unsupported authentication method). ; ga4_ko:Client authentication failed (e.g., unknown client, no client authentication included, or unsupported authentication method). ; ecartes:c2 (veto acquisition) ; c3 (veto acquisition) ; c4 (veto acquisition)

### Ligne du comité, recopiée : `2026-W49-3` (score 3,2, rang 3, proposée le 2026-12-03 17:11, type « Mise à jour d'un article existant », circuit « complet »)

- **Titre de travail** : Choisir sa raquette de tennis : profil, 98 ou 100, poids, RA et indice de fermeté, le bras d'abord
- **Question** : Quelle raquette de tennis choisir selon son profil de joueur, en gardant son bras comme premier critère ?
- **Pourquoi** : Convergence de 2 types de sources indépendants : Reddit (3 signaux : remplacer une Pro Staff 97, évaluer la 305S) et 11 vidéos YouTube de 3 chaînes, simples indices d'intérêt. Google FR/EN remonte des questions evergreen : taille, 98 ou 100, débutant, raquette confortable. Audience Search Console et GA4 : NON DOCUMENTÉ. Les 3 experts notent 3/5. guide-materiel-tennis répond déjà à la question mais sans le bras, le RA ni l'indice de fermeté : on le complète sans répéter meilleures-raquettes-tennis-2026.
- **Signaux** (signaux, pas des sources) :
  - Convergence : 2 type(s) de sources — Reddit 3 · Testeurs YouTube 11 vidéo(s), 3 chaîne(s)
  - Comment évaluer si une nouvelle raquette (comme la 305S) convient, en tenant compte de la sensation de frappe du cadre plutôt que du cordage et de la tension ? — https://reddit.com/r/tennisracquets/comments/1xueq9z/anyone_switched_to_the_305s_thinking_about_it_as/ (reddit-tennisracquets)
  - Quelle raquette et quel montage choisir quand une Pro Staff 97 ne convient plus, en cherchant un setup peu ferme pour soulager une gêne au coude ? — https://reddit.com/r/tennisracquets/comments/1xsqltg/not_good_enough_for_the_pro_staff_97_i_own_what/ (reddit-tennisracquets)
  - Quelle raquette de remplacement choisir pour une Wilson Prostaff ? — https://reddit.com/r/tennisracquets/comments/1y47ipu/looking_for_recommendation_to_replace_my_wilson/ (reddit-tennisracquets)
  - Google : Quelles sont les 10 meilleures raquettes de tennis ? ; Quelle est la raquette de tennis la plus confortable ? ; Comment choisir sa raquette de tennis en fonction de sa taille ? ; Should I get a 98 or 100 tennis racquet? ; What does L1, L2, and L3 mean for tennis rackets? ; Do pro tennis players use 98 or 100?
  - Avis de testeurs (YouTube) :
  - ▶ @RacketsRunnersVancouver — These are the BEST-SELLING rackets of 2026!! | Rackets & Runners — https://www.youtube.com/watch?v=LNc_YYPz9X0 — même sujet (Choisir une raquette)
  - ▶ @Tennisnerd — Are control racquets dead? We test some famous pro stocks like H19 and H22 — https://www.youtube.com/watch?v=xcAhzZwKu5Q — même sujet (Choisir une raquette)
  - ▶ @Tennisnerd — Solinco Chroma Racquet Review - First impressions — https://www.youtube.com/watch?v=U9jalT2lHaM — même sujet (Choisir une raquette)
- **Avis du comité** :
  - Acquisition 3/5, risque 3/5 — Requête : « quelle raquette de tennis choisir ». Guide par bras et par RA lié à l'indice RCS : quand changer de raquette (Pro Staff 97, 305S), la sensation du cadre contre le cordage. Complète meilleures-raquettes-tennis-2026 sans le répét…
  - Pigiste 3/5, risque 3/5 — 1) Quelles caractéristiques des fiches L0 et quelles mesures TWU (RA, swingweight, note de la 305S) pour les raquettes citées ? 2) Que reste-t-il à dire après meilleures-raquettes-tennis-2026 et guide-materiel-tennis ? 3) Les cadres pro st…
  - Contradicteur 3/5, risque 4/5 — Comment essayer une remplaçante à la Pro Staff ou évaluer la 305S en documentant cadre, cordage et tension ? Comparer séparément sensations, caractéristiques et indice RCS avec palier. Exclure le soulagement du coude ; si une douleur persi…
- **Garde-fous** : Aucun effet santé : confort qualifié par l'indice de fermeté et son palier, aucun soulagement promis ; une douleur persistante renvoie vers un professionnel de santé. Forums = signaux. Avis YouTube L3 cités avec chaîne et lien, sans reprise longue. Signaler que Rackets & Runners vend ce qu'il classe, par ventes et non par test, et les codes de réduction de Tennisnerd. Le Chroma est un prototype, H19/H22 des pro stocks non commerciaux. Matériel des pros : 2 sources. « Meilleure » renvoie au classement du site. Le record de la 305S reste une affirmation NON DOCUMENTÉE. Pour juger un cadre, documenter cordage et tension.
- **Questions pour le pigiste** :
  - Pour les raquettes citées (Pro Staff 97, T-Fight 305S, Ezone 98, Pure Aero 98, Blade), quelles valeurs des fiches L0 et quelles mesures TWU (RA, swingweight, poids) ?
  - Quelle source primaire étaye le « record historique » attribué à la 305S par Tennis Warehouse ?
  - Que couvre déjà guide-materiel-tennis sur la raquette, et quelles questions Google (taille, 98/100, L1-L3, débutant) restent sans réponse ?
  - Quels repères documentés (fiches de marques, fédérations) existent pour la taille de manche et la taille de raquette selon l'âge ou la taille ?
  - Les setups pros cités (ex. Sinner, HEAD Speed) sont-ils confirmés par deux sources indépendantes ?
- **Durée de vie** : Plusieurs années pour la méthode de choix (profil, tamis, poids, RA, fermeté). Les exemples de modèles et les renvois au classement daté sont à revoir à chaque nouvelle génération de cadres.
- **Slugs proposés** : FR `guide-materiel-tennis` · EN `tennis-equipment-guide`
- **Drapeaux** : search_console_ko:Client authentication failed (e.g., unknown client, no client authentication included, or unsupported authentication method). ; ga4_ko:Client authentication failed (e.g., unknown client, no client authentication included, or unsupported authentication method). ; ecartes:c2 (veto acquisition) ; c3 (veto acquisition) ; c4 (veto acquisition)

### Ligne du comité, recopiée : `2026-W49-2` (score 3,3, rang 2, proposée le 2026-12-03 17:11, type « Adaptation anglaise d'un article FR », circuit « complet »)

- **Titre de travail** : Choisir raquette, cordage et tension en ménageant son bras : guide général (version anglaise)
- **Question** : Comment choisir ensemble sa raquette, son cordage et sa tension selon son profil, en gardant son bras comme premier critère ?
- **Pourquoi** : Le site n'a aucun équivalent anglais du guide général : la liste EN ne compte que des thèmes spécifiques (Acquisition). Ce guide servirait de page d'entrée vers ces articles et vers le configurateur. Convergence des sources : aucune, le dossier ne contient aucun signal ni avis de testeur. GA4 et Search Console ne sont pas disponibles, et la demande anglaise est NON DOCUMENTÉE. Notes des experts : Acquisition 3/5, Pigiste 3/5, Contradicteur 4/5, risque 2/5 pour chacun. Tous demandent de réviser d'abord le guide français, dont des chiffres et des exemples pros ne sont pas sourcés.
- **Signaux** (signaux, pas des sources) :
  - aucun
- **Avis du comité** :
  - Acquisition 3/5, risque 2/5 — Adaptation EN de guide-materiel-tennis, cible « how to choose tennis equipment ». Profiter de la traduction pour intégrer RCS et RA, absents de la version FR, et le lier aux articles EN existants.
  - Pigiste 3/5, risque 2/5 — 1) Quels chiffres du guide FR (RA 68+, jauge 1,15–1,20 mm, étoiles par famille) ont une source L0, L1 ou BASE, et lesquels sont à reprendre en l'état ? 2) Les exemples pro (Head Speed Pro, Pro Staff 97) et les notes en étoiles sont-ils sou…
  - Contradicteur 4/5, risque 2/5 — Adapter en anglais une version préalablement révisée du guide : choix conjoint du cadre, du cordage et de la tension, fermeté chiffrée avec palier lorsque documentée, confort présenté séparément. Ne pas traduire automatiquement les général…
- **Garde-fous** : Réviser le guide français avant de l'adapter, sans le traduire mot à mot. Sourcer ou retirer les étoiles par famille, le seuil RA 68+ et les effets systématiques prêtés à la jauge, en les alignant sur nos articles spécialisés. Corriger la définition restrictive de l'hybride. Qualifier le confort par l'indice de fermeté et son palier quand ils sont documentés, dans une partie distincte. Aucun effet du matériel sur la santé, aucune indication thérapeutique ; une douleur persistante renvoie vers un professionnel de santé. Setups pros : deux sources indépendantes, sans confondre pro stock et modèle du commerce ; sinon retirer. Pas de superlatif sans classement du site.
- **Questions pour le pigiste** :
  - Quelle source primaire (L0, L1 ou BASE) étaye le seuil RA 68+ et la plage de jauge 1,15–1,20 mm du guide français ?
  - Sur quelle base et à quelle date ont été établies les notes en étoiles attribuées à chaque famille de cordages ?
  - Les setups pros cités (Head Speed Pro, Pro Staff 97) sont-ils confirmés par deux sources indépendantes ? S'agit-il de pro stock ou du modèle du commerce ?
  - Quels indices de fermeté et quels paliers du site peuvent remplacer les étoiles de confort dans les tableaux ?
  - Quels articles anglais déjà publiés correspondent à chaque section du guide, pour le maillage interne ?
- **Durée de vie** : Plusieurs années : les principes de choix sont stables, ce qui en fait un sujet evergreen. Seuls les exemples de modèles et de setups pros vieilliront ; il faudra les revoir ou les retirer.
- **Slugs proposés** : FR `guide-materiel-tennis` · EN `how-to-choose-tennis-equipment`
- **Drapeaux** : search_console_ko:Client authentication failed (e.g., unknown client, no client authentication included, or unsupported authentication method). ; ga4_ko:Client authentication failed (e.g., unknown client, no client authentication included, or unsupported authentication method). ; ecartes:c2 (veto acquisition) ; c3 (veto acquisition) ; c4 (veto acquisition)

### Ligne du comité, recopiée : `2026-W45-3` (score 2,8, rang 3, proposée le 2026-11-06 17:40, type « Adaptation anglaise d'un article FR », circuit « complet »)

- **Titre de travail** : Guide matériel (EN) : choisir raquette, cordage et tension en gardant son bras comme premier critère
- **Question** : Comment un joueur anglophone choisit-il sa raquette, son cordage et sa tension en gardant son bras comme premier critère ?
- **Pourquoi** : L'adaptation anglaise de guide-materiel-tennis n'existe pas. Le pigiste et le contradicteur jugent l'exercice faisable (4/5), car les faits du guide sont censés être déjà instruits. L'intérêt d'acquisition est en revanche faible (1/5) : la requête EN est dominée par Racquet Magazine et le débat racket/racquet, sans aucun fil de forum. L'expert Acquisition conseille de reporter. Les questions associées (tension d'Alcaraz, jauge 16/17) relèvent déjà de tennis-string-tension-guide et de tennis-string-gauge. Raison d'agir cette semaine : NON DOCUMENTÉ.
- **Signaux** (signaux, pas des sources) :
  - Google : What tension does Alcaraz use? ; Is a 16 or 17 gauge tennis string better? ; What tension does Djokovic use?
- **Avis du comité** :
  - Acquisition 1/5, risque 3/5 — Requête « how to choose tennis racquet string and tension » : l'intention est polluée par le magazine Racquet. À reporter ; si l'adaptation de guide-materiel-tennis est maintenue, viser « tennis string tension guide » et renvoyer vers tenn…
  - Pigiste 4/5, risque 2/5 — 1) Quels faits de guide-materiel-tennis (plages, définitions, valeurs BASE) sont à reprendre et à revérifier en date ? 2) Les affirmations sur tension et jauge sont-elles adossées à L0 ou L1 ? 3) Les tensions de pros (Alcaraz, Djokovic) so…
  - Contradicteur 4/5, risque 2/5 — Comment structurer le choix raquette–cordage–tension sans prescription universelle ? Séparer caractéristiques, mesures et préférences ; documenter le confort par l'indice de fermeté et son palier. Exclure les promesses de santé et les cons…
- **Garde-fous** : Aucun effet du matériel sur la santé ; confort qualifié par l'indice de fermeté et son palier ; douleur persistante : professionnel de santé. Pas de tableau de tensions idéales sans montage ni protocole. Pros exclus, ou deux sources indépendantes et une réserve ; pro stock ≠ modèle du commerce. Séparer mesures, recommandations et préférences. Toute règle du guide FR non adossée à L0/L1 est retirée. « Best » seulement via un classement du site. Google et forums ne sont pas des sources. Renvoyer vers tennis-string-tension-guide et tennis-string-gauge sans les dupliquer.
- **Questions pour le pigiste** :
  - Quels faits de guide-materiel-tennis (plages, définitions, valeurs BASE) faut-il reprendre, et sont-ils encore justes à la date de l'adaptation ?
  - Chaque affirmation sur la tension et la jauge est-elle adossée à une source L0 ou L1 ? Lesquelles faut-il retirer ?
  - Le guide FR cite-t-il des tensions de pros (Alcaraz, Djokovic) ? Si oui, existe-t-il deux sources indépendantes, ou faut-il les retirer ?
  - Le guide qualifie-t-il le confort par l'indice de fermeté et son palier, ou par des formules à requalifier ?
  - Quels passages recoupent tennis-string-tension-guide et tennis-string-gauge et doivent devenir des renvois ?
- **Durée de vie** : Longue si l'adaptation reste evergreen : sans année, sans tension de pro, sans modèle daté. Si le guide FR cite des modèles, il faudra le revoir à chaque renouvellement de gamme. Son contenu est NON DOCUMENTÉ.
- **Slugs proposés** : FR `guide-materiel-tennis` · EN `tennis-equipment-guide`
- **Drapeaux** : ecartes:c2 (veto acquisition)

> Règles : `docs/redaction/CHARTE.md`. Déroulé : `docs/redaction/README.md`.
> On n'écrit que dans ses sections ; on répond aux questions qui nous sont
> adressées au §4 ; chaque passage laisse une entrée au §7.

---

## 1. Brief SEO — `tsa-acquisition`

*Rédigé le 2026-12-03. Circuit complet : révision FR d'abord, adaptation EN ensuite (garde-fou W49-2). Aucune requête n'est mesurée : Search Console, GA4 et Bing Webmaster Tools sont hors d'accès (drapeaux des quatre lignes du comité). Les requêtes ci-dessous sont des signaux (questions Google relevées par le comité, fils de forum), pas des volumes.*

**Point de cadrage.** Les lignes du comité W49-1, W49-3 et W45-3 exigent « deux sources indépendantes » pour le matériel des pros. Cette exigence est **levée** : charte v1.4, F4, décision de Pierre du 23/11/2026 (« une source datée suffit »). Le brief applique F4 : une source ouverte et datée par fait de joueur, la date écrite dans l'article, la réserve « pro stock » pour tout cadre.

### Requête et intention

- Requête principale FR : « comment choisir son matériel de tennis ». Elle porte le guide actuel (title et H1 la contiennent déjà) et couvre les trois volets.
- Requête principale EN : « how to choose tennis equipment ». Les guides de marque observés sont titrés « How to choose… » (Head, Tennis Express, Wilson), sur un seul volet chacun. La requête combinée « how to choose tennis racquet string and tension » est jugée « polluée » par le magazine Racquet (comité, W45-3) : on ne la vise pas en title.
- Requêtes secondaires FR : « quel cordage tennis choisir » ; « quelle raquette de tennis choisir » ; « raquette de tennis confortable » ; « raquette 98 ou 100 » ; « comment choisir sa raquette de tennis en fonction de sa taille » ; « quelle tension pour un cordage polyester ».
- Requêtes secondaires EN : « how to choose tennis strings » ; « should I get a 98 or 100 tennis racquet » ; « what does L1, L2, L3 mean for tennis racquets » (taille de manche) ; « best tennis strings » (renvoyée au classement, pas visée ici) ; « what strings do most tennis pros use ».
- Intention, en une phrase : le lecteur veut savoir dans quel ordre choisir sa raquette, son cordage et sa tension, et comment vérifier que le montage complet n'est pas trop ferme avant d'acheter ou de faire corder.

### Durée de vie (evergreen d'abord, charte §1)

- Durée de vie attendue : des années pour la méthode (ordre des choix, ce que pèsent RA, rigidité du cordage et tension dans l'indice).
- Pourquoi : intention durable de premier niveau (le guide d'entrée du blog). Ce qui vieillit : les exemples de modèles (gammes renouvelées tous les un à deux ans), le décompte de la base (140 raquettes au 03/12/2026), les réglages des pros cités (datés par F4/F11).
- Année dans le titre ou le slug : **non**. Mais le guide cite des modèles, un état de la base daté et des réglages de joueurs : **mise à jour planifiée le 2027-06-03** (six mois), reportée en en-tête. À cette date : recompter la base, revérifier chaque modèle cité (présence au catalogue, génération courante), redater ou retirer chaque réglage de pro.

### SERP observée

Un relevé est un indice (personnalisation, localisation), pas une mesure.

- **Bing : non relevé.** Le 2026-12-03, `bing.com/search` interrogé par client automatisé sur « comment choisir son matériel de tennis » (setlang=fr, cc=FR) et « how to choose tennis equipment » (setlang=en, cc=US) renvoie une page « Aucun résultat » / « There are no results ». C'est une page vide servie au robot, pas l'état réel de la SERP : on ne la contourne pas (charte F9) et l'on ne relance pas.
- **Google : non relevé** (aucun accès autorisé).
- **Indice de substitution** : outil de recherche de la session (WebSearch, moteur non identifié, résultats US), 2026-12-03. Les titres et URL ci-dessous sont des **extraits de moteur**, pages non ouvertes (F10) : ils renseignent sur qui occupe la requête, pas sur ce que les pages disent.

| Moteur | Date | Rang | Résultat | Ce qu'il couvre (d'après l'extrait) | Ce qu'il rate |
|---|---|---|---|---|---|
| WebSearch (non identifié), « comment choisir son matériel de tennis raquette cordage tension » | 2026-12-03 | 1 | Wilson, « Comment choisir une raquette de tennis (guide des tailles, poids et grips) » — wilson.com/blog/tennis/how-tos/how-choose-tennis-racket | raquette seule : taille, poids, grip | cordage, tension, fermeté du montage complet |
| idem | 2026-12-03 | 2 | Wilson, « Comment choisir un cordage de tennis » — wilson.com/fr-fr/blog/tennis/how-tos/how-choose-tennis-string | cordage seul ; plafond de tension en polyester | indépendance de marque ; aucune donnée chiffrée par montage |
| idem | 2026-12-03 | 3 | Wilson, « Comment choisir sa raquette de tennis » — wilson.com/fr-fr/blogs/blog/how-to-choose-a-tennis-racket | doublon de marque | idem |
| idem | 2026-12-03 | 4 | Decathlon, « Quelle tension choisir pour le cordage de sa raquette de tennis » — decathlon.fr/c/htc/… | tension par profil | lien tension ↔ cadre ↔ cordage ; l'extrait lie le tennis elbow au cordage sans source |
| idem | 2026-12-03 | 5 | Decathlon, « Comment bien choisir votre cordage ? » — decathlon.fr/c/htc/… | familles de cordage | rigidités, indice du montage |
| WebSearch (non identifié), « how to choose tennis racquet strings and tension guide » | 2026-12-03 | 1 | Wilson, « What String Tension Should I Use in My Tennis Racket? » — wilson.com/en-de/blogs/… | tension | cadre, choix du cordage chiffré |
| idem | 2026-12-03 | 2 | Tennis Warehouse, « What tension do I string my tennis racquet at » — tennis-warehouse.com/learning_center/… | point de départ au milieu de la plage, poly plus bas | fermeté du montage complet |
| idem | 2026-12-03 | 3 | Tennis Express, « How to choose tennis strings » — tennisexpress.com/blogs/news/… | type, jauge, tension, hybride | l'extrait conseille de baisser la tension « si le bras est douloureux » : précisément ce que TSA n'écrit pas (F7) |
| idem | 2026-12-03 | 4 | Head, « How to Choose Your Tennis Strings » — head.com/…/how-to-choose-your-tennis-strings | cordage, guide de marque | indépendance ; données |
| idem | 2026-12-03 | 5 | Dick's Sporting Goods, « Choosing string for your tennis racquet » — dickssportinggoods.com/protips/… | règle de recordage, plage de la raquette | données |

Lecture : la requête est tenue par des marques et des revendeurs, **un volet par page**. Personne, dans ces extraits, ne relie les trois choix par un chiffre.

### Angle différenciant

Un seul guide qui choisit **les trois ensemble** et les vérifie par un chiffre : l'indice de fermeté du montage complet (RCS : RA du cadre, rigidité du cordage, tension) et son palier publié (Très confortable < 20, Confortable 20-24, Standard 25-29, Ferme 30-34, Très ferme ≥ 35), avec les seuils d'alerte bras du configurateur (32 bras sensible déclaré, 35 sinon ; `ARM_ALERT_RCS` de `src/lib/advanced-rcs.ts`, relu le 03/12/2026). Trois apports que la SERP n'a pas :
1. ce que pèse chaque levier, chiffré (0,34 point par point de RA, environ 1,1 point par 10 lb/in, 0,5 point par kg : déjà au guide, à revérifier par `calculateRCS`) ;
2. les familles de cordage par leur **indice médian au montage de référence** (RA 64, 24 kg) au lieu d'étoiles ;
3. la distribution réelle des RA de la base (57 à 72, médiane 64, 109 des 140 raquettes) au lieu d'un seuil « RA 68+ » non sourcé.
Aucun effet du matériel sur la santé ; une douleur qui persiste renvoie vers un professionnel de santé (F7). Le confort se dit par le palier.

### Cannibalisation

Décision d'ensemble : **mettre à jour** le guide existant (pas de nouvel article FR), en faire la **page d'entrée** qui résume chaque volet en deux à quatre paragraphes et renvoie à l'article spécialisé. Le guide ne recopie aucun tableau détaillé d'un article voisin.

| Article existant | Requête proche | Décision (lier · fusionner · différencier) |
|---|---|---|
| `guide-tension-cordage-tennis` (FR) · `tennis-string-tension-guide` (EN) | « quelle tension cordage tennis » | **lier, différencier** : le guide garde le principe (plage de la raquette, 0,5 point d'indice par kg) et renvoie pour le détail ; retirer du guide le tableau de plages par famille s'il double celui du guide des tensions (Q14) |
| `cordage-mono-vs-multifilament` (FR) · `polyester-vs-multifilament-strings` (EN) | « mono ou multifilament », « quel cordage choisir » | **lier, aligner** : mêmes indices médians (17 / 25 / 31), mêmes critères (geste, casse, fermeté) ; le guide résume, l'article tranche |
| `cordage-tennis-elbow` (FR) · `best-tennis-strings-for-tennis-elbow` (EN, slug historique conservé) | familles de cordage par indice | **différencier** : le guide donne une ligne par famille ; les 17 cordages chiffrés restent dans l'article. Ancre neutre, jamais « cordage pour tennis elbow » |
| `meilleures-raquettes-tennis-2026` · `best-tennis-racquets-2026` | « quelle raquette choisir », « meilleure raquette » | **lier, différencier** : le guide explique la méthode (profil, tamis, poids, RA) sans classer ; « meilleure » renvoie au classement (charte §5) |
| `meilleur-cordage-polyester-2026` · `best-polyester-tennis-strings-2026` | « meilleur cordage », « best tennis strings » | **lier** : aucun « meilleur » dans le guide |
| `jauge-cordage-tennis` · `tennis-string-gauge` | jauge | **lier** : le paragraphe jauge du guide se réduit à « n'entre pas dans l'indice » + renvoi ; effets systématiques retirés (Q15) |
| `plan-de-cordage-tennis` · `tennis-string-pattern` | 16 × 19 ou 18 × 20 | **lier** depuis la FAQ plan de cordage |
| `montage-hybride-cordage-tennis` · `hybrid-tennis-string-setup` | hybride | **lier, aligner** la définition (deux cordages différents, quels qu'ils soient) |
| `combien-de-temps-dure-un-cordage` · `how-long-do-tennis-strings-last` | quand recorder | **lier** (déjà fait au §7 FR) |
| `raquette-point-fort-ou-point-faible` · `racquet-strengths-or-weaknesses` | choisir sa raquette selon son jeu | **lier** depuis « Analyser son profil » |
| `comparer-deux-montages-cordage-tension` · `compare-two-string-setups-same-tension` | comparer deux montages | **lier** depuis « Essayer une raquette » |
| `analyse-setups-atp-top-20`, `materiel-next-gen-…`, `challengers-sinner-alcaraz-2026` | matériel des pros | **lier** depuis les exemples de pros, au lieu d'en multiplier dans le guide |
| `cordage-tennis-chaleur`, `tension-cordage-hiver` (et paires EN) | tension selon la météo | **lier** : l'encadré « ajustements selon les conditions » devient un renvoi |
| Index EN (`public/en/blog/index.html`, carte « Complete Tennis Equipment Guide », 🇫🇷 French, lien vers le guide FR) | — | **remplacer** la carte par l'article EN à la passe on-page (étape 4b) |

### Balises proposées

Typographie FR : espace insécable avant « : ». Comptes faits sans le suffixe de marque (le guide FR actuel en porte un ; les articles récents non : on l'abandonne).

| | FR | EN |
|---|---|---|
| title (60 caractères au plus) | Choisir raquette, cordage et tension : le guide du matériel (59) | How to Choose Tennis Equipment: Racquet, String and Tension (59) |
| meta description (155 au plus) | Raquette, cordage, tension : comment choisir son matériel de tennis, puis lire la fermeté du montage complet avec l'indice RCS et son palier. (141) | How to choose a tennis racquet, string and tension that work together, then read how firm the whole setup is with the RCS index and its tier. (141) |
| H1 | Comment choisir son matériel de tennis : raquette, cordage et tension, et la fermeté du montage | How to Choose Tennis Equipment: Racquet, String and Tension, Checked by Setup Firmness |
| slug | `guide-materiel-tennis` (inchangé ; URL `/blog/guide-materiel-tennis.html`) | **`how-to-choose-tennis-equipment`** (URL `/en/blog/how-to-choose-tennis-equipment.html`) |

**Slug EN tranché : `how-to-choose-tennis-equipment`.** Motifs :
- il porte l'intention en toutes lettres (« how to choose »), formulation commune des pages qui occupent la requête et des questions relevées par le comité, comme `how-long-do-tennis-strings-last` le fait déjà sur le blog EN ;
- « equipment » plutôt que « gear » : c'est le mot de la requête relevée (W49-2) et le terme neutre en anglais américain ; « gear » est familier et sert surtout aux articles de matériel des pros ;
- `tennis-equipment-guide` est écarté : il ne dit pas la question du lecteur et se confond, à l'œil, avec `tennis-string-tension-guide` ;
- il ne nomme aucun état de santé et ne porte pas d'année.

Rien dans le title, la meta ou le H1 ne conditionne un choix à un état du bras (F7) : « bras » n'entre qu'au corps, par les seuils et le palier.

### Plan proposé (H2, H3)

Les deux premières phrases donnent la réponse : choisir dans l'ordre raquette (profil, tamis, poids), cordage (famille selon le geste et la casse), tension (dans la plage de la raquette), puis vérifier le montage complet par son indice et son palier, avant tout autre critère de confort. Légende : **[garde]** inchangé sur le fond · **[change]** · **[nouveau]** · **[disparaît]**.

0. **Chapeau** — [change] : retirer « Guide Expert », « 25 min de lecture » à recompter, et l'appui sur « les sources les plus reconnues » (Tennisnerd, Tennis Spin, Perfect Tennis… : F5, ces sites ne sont pas les auteurs du guide) ; garder la photo d'en-tête.
1. **H2 Analyser son profil de joueur**
   - H3 Niveau et style de jeu — [garde] ; NTRP en FR avec, si sourcé, l'équivalence classement français (Q6) ; renvoi `raquette-point-fort-ou-point-faible`.
   - H3 Le swingweight — [garde] l'encadré.
   - H3 Tableau par profil — [change] : plages de swingweight sourcées ou retirées (Q5) ; colonne « cordage recommandé » réécrite sur les critères de `cordage-mono-vs-multifilament` (geste, casse, fermeté), plus « par niveau ».
2. **H2 Choisir sa raquette**
   - H3 Les grandes familles de cadres — [change] : chaque exemple vérifié au catalogue (Q1-Q2) ; l'incohérence « Wilson Blade 104 » rangée chez les têtes de 107 à 135 in² est à corriger ; un exemple absent de la base est retiré.
   - H3 98 ou 100 in² — [nouveau], court (question Google) : ce que change le tamis, renvoi au classement 2026 pour les modèles (Q3).
   - H3 Poids, équilibre, swingweight — [garde].
   - H3 La taille de manche — [nouveau] seulement si un repère L0 existe (Q4) ; sinon pas de section.
   - H3 La rigidité (RA) et ce qu'elle pèse dans l'indice — [change] : le seuil « RA 68+ » [disparaît] (Q7) ; y **déplacer** depuis l'actuel §6 la distribution de la base (57 à 72, médiane 64) et la liste des cadres au RA le plus bas, recalculées (Q8-Q9) ; lien `/configurator` dans ce passage.
   - H3 Essayer une raquette : changer une chose à la fois — [nouveau] (signaux W49-3 : remplacer une Pro Staff 97, évaluer une 305S) : juger un cadre en notant cordage et tension, comparer l'indice des deux montages ; renvoi `comparer-deux-montages-cordage-tension`. Aucun « soulagement du coude ».
   - H3 Ce que jouent les pros — [change] : Sabalenka, Świątek, Medvedev gardés **seulement** avec une source datée chacun, la réserve « pro stock » écrite, sans les specs de la fiche du commerce (Q10) ; renvoi `analyse-setups-atp-top-20`.
3. **H2 Choisir son cordage**
   - H3 Pourquoi le cordage compte — [change] : l'affirmation attribuée à TWU est sourcée ou retirée (Q11).
   - H3 Les quatre familles, par leur fermeté — [change] : le tableau à étoiles (puissance, contrôle, durabilité, confort) [disparaît] en entier ; il est remplacé par : famille · rigidité médiane de la base (lb/in) · indice au montage de référence · palier · effectif de la famille (Q12). Les qualités de jeu se disent en texte, sourcées, sans note.
   - H3 Choisir sa famille : geste, casse, fermeté — [nouveau], résumé de `cordage-mono-vs-multifilament` avec trois ou quatre exemples cités par les forums (Toroline A5 / O-Toro, Solinco Confidential, ReString Zero) **s'ils sont au catalogue**, avec leur indice et palier calculés (Q13) ; renvois `meilleur-cordage-polyester-2026` (« meilleur ») et `cordage-tennis-elbow` (17 cordages).
   - H3 Propriétés techniques — [change] : « ~10-15 % dans les 24 h » sourcé ou retiré (Q14b) ; snapback et schéma [garde].
   - H3 La jauge — [change] : effets systématiques (1,15-1,20 mm « plus de puissance, spin… ») [disparaissent] sauf source (Q15) ; phrase « la jauge n'entre pas dans l'indice » + renvoi `jauge-cordage-tennis`.
4. **H2 Régler la tension**
   - H3 Ce que change la tension — [change] : les puces « plus de confort au bras » et « plus de stress sur le bras » [disparaissent] (F7) ; remplacées par l'effet chiffré sur l'indice (0,5 point par kg) et le contrôle.
   - H3 Partir de la plage de la raquette — [change] : le tableau 23-27 / 20-25 kg est sourcé ou remplacé par un renvoi au guide des tensions (Q14) ; tension en kg (FR), lb puis kg (EN).
   - H3 Exemples du circuit — [change] : Medvedev, Tiafoe, Rublev avec une source datée chacun, ou retirés (Q16).
   - Encadré « Ajustements selon les conditions » — [change] en deux lignes + renvois chaleur / hiver ; « 0,5 à 1 kg chez la plupart des pros » sourcé ou retiré (Q17).
5. **H2 Les montages hybrides** — [change] : définition corrigée (deux cordages différents en montants et en travers, y compris deux polyesters), alignée sur `montage-hybride-cordage-tennis` (Q18) ; « la plus courante chez les pros » sourcé ou retiré ; Federer, Djokovic, Serena Williams : une source datée chacun, la date écrite (deux carrières terminées : le passé s'impose) (Q19) ; renvoi.
6. **H2 Vérifier le montage complet : l'indice de fermeté et son palier** — [garde] le cœur (définition, paliers, seuils 32 / 35, second critère, phrase « ni un traitement ni un avis médical », renvoi au professionnel de santé), [change] le titre (plus de « Confort et alerte bras » en tête, mais le mot « alerte bras » reste au corps), la liste des RA bas part au §2 ; « Ce que pèse chaque changement » [garde], recalculé (Q20). Lien `/configurator` [garde].
7. **H2 Quand changer ses cordages** — [garde] (révisé en novembre), renvoi existant.
8. **H2 FAQ** — six questions, FAQPage JSON-LD identique mot pour mot :
   - « Un cordage plus rigide dure-t-il plus longtemps ? » — [change] : sourcer (TWU) ou reformuler (Q21).
   - « Quelle raquette pour un débutant ? » — [garde], valeurs revérifiées (Q22).
   - « Quelle tension avec du poly ? » — [change] : aligner sur le guide des tensions (Q14).
   - « Le boyau naturel vaut-il son prix ? » — [change] : « une grande douceur sur le bras » [disparaît] (F7) ; le boyau se qualifie par son indice et son palier (17, Très confortable, au montage de référence, à recalculer) ; Wilson NXT et Tecnifibre NRG2 vérifiés au catalogue (Q23).
   - « 16 × 19 ou 18 × 20 ? » — [change] : typographie « 16 × 19 », renvoi `plan-de-cordage-tennis`.
   - « Pro stock » — [garde].
   - [nouveau] « Raquette 98 ou 100 ? » si le H3 du §2 ne suffit pas (au choix du rédacteur ; pas plus de sept questions).
9. **Conclusion : recommandations de départ par profil** — [change] : alignées sur le §3 (critères, pas seulement le niveau) ; chaque profil se termine par « vérifiez l'indice au configurateur ».
10. **Sources consultées** — [change] : « Talk Tennis Forums » [disparaît] (forum = signal, L4) ; chaque source garde un lien et une date.
11. **Articles connexes** — [change] : « plus de 130 raquettes » → décompte du jour ; « 180 cordages (26/11) » revérifié (Q24) ; cartes vers mono/multi, tension, classement raquettes.

**Version EN** : même plan, adapté (pas de traduction mot à mot) : NTRP seul, tensions en lb puis kg, « racquet », renvois vers les paires EN, lien `/en/configurator`, fiches `/en/racquets/<slug>.html`. Les exemples de pros et les produits sont les mêmes faits, sans en ajouter.

### Maillage

- **Entrants FR** (posés par le rédacteur) :
  - `cordage-mono-vs-multifilament` : carte « Articles connexes » déjà présente ; ajouter dans le corps (§ « La méthode en 3 questions ») l'ancre « choisir raquette, cordage et tension ensemble » ;
  - `guide-tension-cordage-tennis` : carte déjà présente ; garder ;
  - `meilleures-raquettes-tennis-2026` : « comment choisir sa raquette, au-delà du classement » ;
  - `raquette-point-fort-ou-point-faible` : « le guide du matériel » ;
  - `cordage-tennis-elbow` : « choisir le reste du montage » ;
  - `public/blog/index.html` : carte existante, texte à mettre à jour (étape 4b).
- **Entrants EN** :
  - `public/en/blog/index.html` : remplacer la carte FR par l'article EN (étape 4b) ;
  - `tennis-string-tension-guide`, `polyester-vs-multifilament-strings`, `best-tennis-racquets-2026`, `racquet-strengths-or-weaknesses` : ancre « how to choose your racquet, string and tension together ».
- **Sortants FR** : `/configurator` dans le corps, au moins au §2 (RA) et au §6 (sans `rel="noreferrer"` ni `referrerpolicy`, règle A3) ; fiches `/racquets/<id>` et `/tennis-strings/<id>` des produits cités ; les onze articles de la table de cannibalisation.
- **Sortants EN** : **`/en/configurator`** dans le corps (forme en vigueur depuis la PR #160, 20/11/2026 ; 19 occurrences dans le blog EN, l'ancienne `/en/configurator.html` redirige en 301 et ne s'écrit plus) ; fiches `/en/racquets/<id>.html` (forme des articles EN récents) et l'équivalent cordages à vérifier à l'étape 4b ; les paires EN.
- **Hreflang** : le guide FR n'en a aucun. À l'étape 4b : `fr-FR` ↔ `en-US` réciproques, `x-default` vers le FR, mise à jour de `route-map.ts` et de `EN_BLOG_SLUGS` dans `src/app/sitemap.ts`.
- **Anomalie à corriger dans le corps** (rédacteur) : le lien « Wilson Clash 100 Pro V3 » pointe vers `/racquets/wilson-clash-100-pro-v2`. L'id de la base est bien `wilson-clash-100-pro-v2` (libellé V3) : le lien fonctionne, mais le nom affiché et l'id divergent ; à confirmer par `tsa-core` (Q9).

### Questions de faits pour le pigiste

Règle commune : **toute valeur d'indice, de palier, de rigidité médiane ou de RA vient de `src/data/` ou d'un calcul `calculateRCS` (`src/data/strings-database.ts`)**, montage nommé (référence : RA 64, 24 kg) ; paliers relus dans `getStringRecommendation`, seuils dans `ARM_ALERT_RCS` (`src/lib/advanced-rcs.ts`) le jour du dossier. Matériel des pros : F4 v1.4, une source ouverte et datée.

*Raquette*
- Q1. Les exemples de familles de cadres (Wilson Blade 104, Head Ti.S6, Babolat Pure Drive, Wilson Clash 100, Head Speed Pro, Yonex EZONE 98, Wilson Pro Staff 97, Tecnifibre TF40) sont-ils au catalogue, sous quel id, avec quels tamis, poids et RA ? Lesquels sont à retirer faute de fiche ?
- Q2. Les bornes des familles (107-135 in², 98-104, 97-100, 93-98 ; 280-310 g, 300-315 g, 310 g+) ont-elles une source L0/L1/L3 ouverte ? Sinon : décrire les familles sans bornes, ou par la distribution de la base.
- Q3. Pour le H3 « 98 ou 100 » : combien de raquettes de la base en 97-98 et en 100 in², et quelle RA médiane pour chaque groupe ? Une source ouverte (L1, L3) sur ce que change le tamis (zone de centrage, effet) ?
- Q4. Existe-t-il un repère documenté (fabricant, fédération, TWU) pour la taille de manche (L1-L4 / 4 1/8 à 4 1/2) et pour la longueur de raquette selon l'âge ? Source et date. Sinon, la section n'existe pas.
- Q5. Les plages de swingweight par profil (280-310, 310-330, 330-350, 350+ kg·cm²) : source ? Distribution du swingweight dans la base (si le champ existe) ?
- Q6. Équivalence NTRP ↔ classement français : une source FFT ou fédérale ouverte ? Sinon, ne pas l'écrire.
- Q7. Le seuil « cadre rigide = RA 68+ » a-t-il une source ? Sinon, le remplacer par la distribution de la base (Q8).
- Q8. À la date du dossier de faits : nombre de raquettes, nombre avec RA publié, RA minimale, maximale, médiane (le guide affiche 140 / 109 / 57-72 / 64 au 03/12/2026, PR #179-#180).
- Q9. Liste recalculée des cadres de RA 57 et 58 (ids et noms de la base), et le libellé de `wilson-clash-100-pro-v2` (V2 ou V3 ?) : écart éventuel à signaler à `tsa-core`.
- Q10. Sabalenka (Wilson Blade, poly, ~24 kg), Świątek (Tecnifibre Tempo, ~23 kg), Medvedev (Tecnifibre TF40, 25-26 kg) : une source ouverte et datée pour chaque cadre, cordage et tension ; préciser ce qui est pro stock. Option : Sinner ou Alcaraz à leur place si une source datée existe (Pierre, 23/11 : noms bienvenus).

*Cordage*
- Q11. « Selon TWU, le cordage peut avoir autant, voire plus d'impact qu'un changement de raquette » : page TWU ouverte, extrait, date ? Sinon retiré.
- Q12. Pour chaque famille (boyau naturel, multifilament, nylon / synthetic gut, polyester) : effectif dans la base, rigidité médiane (lb/in), indice `calculateRCS` au montage RA 64 / 24 kg et palier. Contrôle : le guide et `cordage-mono-vs-multifilament` affichent boyau 95 → 17, multi 162 → 25, poly 216,6 → 31 (état 26/11/2026) ; le nylon n'a pas encore de valeur publiée.
- Q13. Toroline A5 (Spin Infrared ?), Toroline O-Toro, Solinco Confidential, Solinco Tour Bite, Solinco Mach-10, ReString Zero : au catalogue ? id, rigidité, statut de provenance (mesure TWU † ou non, `string-stiffness-provenance.ts`), indice et palier au montage de référence. « Torine Vamos » et « Rering Sync » (comité W49-1) : noms réels chez le fabricant ?
- Q14. Les plages de tension par famille (23-27 kg multi, 20-25 kg poly, « ~10 % plus bas ») et l'exemple de FAQ (23-27 → 22-24 en poly) : source, et cohérence avec `guide-tension-cordage-tennis` ? Q14b : « les polyesters perdent ~10-15 % de tension dans les 24 h » : source TWU ? Sinon renvoi à `combien-de-temps-dure-un-cordage`.
- Q15. Les effets prêtés à la jauge (1,15-1,20 mm : plus de puissance, spin, sensations ; 1,30-1,35 : plus de contrôle, moins de confort) : ce que `jauge-cordage-tennis` établit, avec quelle source ? Ce qui n'est pas établi est retiré.

*Tension, hybrides, FAQ*
- Q16. Medvedev ~26 kg, Tiafoe ~20 kg, Rublev ~23 kg : une source ouverte et datée chacun, ou retrait.
- Q17. « La plupart des pros ajustent de 0,5 à 1 kg selon les conditions » : source ? Ce que disent `cordage-tennis-chaleur` et `tension-cordage-hiver`.
- Q18. Définition de l'hybride retenue par `montage-hybride-cordage-tennis` ; « poly en montants + boyau en travers, la plus courante chez les pros » : source ?
- Q19. Federer (Wilson Natural Gut + Luxilon ALU Power Rough), Djokovic (Babolat VS Touch + Luxilon ALU Power), Serena Williams (Wilson Natural Gut + Luxilon 4G) : une source ouverte et datée chacun ; période concernée.
- Q20. Recalcul par `calculateRCS` de chaque chiffre de « Ce que pèse chaque changement » et de « Ce qui fait bouger l'indice » (0,34 / RA, ~1,1 / 10 lb/in, 0,5 / kg ; 31 → 25 → 17 ; 32 → 28 ; 31 → 29 ; 28-29 en RA 57-58).
- Q21. « Un cordage plus rigide casse plus vite » : source (TWU) ou reformulation ?
- Q22. Head Boom Team (275 g, 102 in²) et Yonex EZONE 105 (275 g, 105 in²) : valeurs de la base ; la fourchette « 260-280 g, 100-110 in² pour un débutant » a-t-elle une source ?
- Q23. Wilson NXT et Tecnifibre NRG2 au catalogue (id, rigidité, indice et palier au montage de référence) ? Indice et palier du boyau naturel médian.
- Q24. Décompte des cordages de la base au jour du dossier (la carte « Articles connexes » affiche 180 au 26/11/2026).
- Q25. Pour l'EN : les articles EN existants (paires listées en cannibalisation) donnent-ils les mêmes valeurs que leurs paires FR pour les chiffres repris ? Un écart se signale avant l'adaptation.

### Visuels suggérés

- **Couverture FR** : garder `en-tete-raquette-balles-court.webp` (Photo : Kingsley Mkpandiok / Unsplash, déjà créditée) ; vérifier son format 1200 × 630 pour og:image.
- **Couverture EN** : la même photo (licence Unsplash, crédit identique) **ou**, préférable pour distinguer les deux pages dans les partages, une couverture générée par `scripts/blog-covers/` sur le modèle des `couverture-*-en.webp`, sans texte incrusté inutile. Choix du rédacteur.
- **Corps, visuel principal (nouveau, FR et EN)** : graphique en barres SVG « indice de fermeté par famille de cordage au montage de référence (RA 64, 24 kg) » : quatre barres (boyau, multi, nylon, polyester médians, valeurs Q12), fond découpé selon les cinq paliers, deux lignes pointillées aux seuils 32 et 35, légende « Schéma Tennis String Advisor, base au JJ/MM/AAAA ». Il remplace visuellement le tableau à étoiles.
- **Corps, second visuel (§2)** : histogramme des RA des raquettes de la base (109 valeurs, médiane 64 marquée), valeurs Q8.
- **Existant** : schéma du snapback (`schema-snapback-fr.svg`, et `schema-snapback-en.svg` déjà présent pour l'EN).
- Aucune photo de joueur nécessaire ; si le rédacteur en veut une pour « Ce que jouent les pros », voie 1 (Wikimedia Commons), légende factuelle.

**RELAIS → `tsa-pigiste`** : dossier de faits (§2) et iconographie (§3) sur Q1-Q25, dans `docs/redaction/guide-materiel-tennis-bras.md`.

---

## 2. Dossier de faits — `tsa-pigiste`

Niveaux : **L0** constructeur · **L1** laboratoire (TWU) · **L2** revendeur ·
**L3** test publié, presse · **L4** forum (signal seulement) · **MÉD** source
médicale ou étude publiée · **BASE** `src/data/`.
Statuts : **confirmé** · **divergent** (→ `tsa-core`) · **introuvable** · **signal**.

### 2a. Base et calcul (pigiste A, 2026-12-03 ; faits FA)
*`tsa-pigiste`, 2026-12-03. Fichier de travail, à reverser au §2 du dossier `guide-materiel-tennis-bras.md` par l'orchestrateur (l'autre pigiste y écrit en parallèle). Périmètre : Q1, Q3, Q8, Q9, Q12, Q13, Q20, Q22, Q23, Q24, Q25 et le volet « distribution de la base » de Q2 et Q5. Aucune source externe ouverte ici : tout est BASE.*

**État lu** : worktree `redac-guide-materiel`, tête `5751bcc` (base à 140 raquettes, Blade v10 comprise : `racquet-additions-provenance.ts`, `addedOn: '2026-12-03'`).

**Script de calcul (non versionné)** : `scripts/redaction/tmp-guide-materiel/faits-base.mts`, sortie complète dans `scripts/redaction/tmp-guide-materiel/sortie.txt`. Rejouer depuis la racine du worktree :

```
npx --yes tsx scripts/redaction/tmp-guide-materiel/faits-base.mts
```

Il importe `racquetsDatabase`, `stringsDatabase`, `calculateRCS`, `getStringRecommendation` (`src/data/strings-database.ts`), `STRING_STIFFNESS_PROVENANCE`, `ARM_ALERT_RCS` (`src/lib/advanced-rcs.ts`) et `DEFAULT_RACQUET_RA` (`src/lib/racquet-scoring.ts`) ; aucun indice n'est calculé à la main. La règle « alignée sur TWU » (marqueur †) est **recopiée** de `scripts/blog-covers/build-rigidite-figures.mts` l. 99-103 (`alignedOnTwu`) et non importée : l'importer exécute le générateur, qui réécrit des pages de `public/` (constaté une fois, sortie identique, `git status` propre ensuite). Recoupement des familles : `npx --yes tsx scripts/blog-covers/build-rigidite-figures.mts --facts` (lecture seule avec ce drapeau).

**Abréviations** : R = `src/data/racquets-database.ts` ; S = `src/data/strings-database.ts` ; P = `src/data/string-stiffness-provenance.ts` ; « script » = sortie de `faits-base.mts` ; « --facts » = sortie de `build-rigidite-figures.mts --facts`. Montage de référence : RA 64 (`DEFAULT_RACQUET_RA`), 24 kg. Paliers lus dans `getStringRecommendation` : < 20 Très confortable · 20-24 Confortable · 25-29 Standard · 30-34 Ferme · ≥ 35 Très ferme (script, l. 2 : « 19→Très Confortable 20→Confortable … 35→Très Ferme »). Seuils : `ARM_ALERT_RCS = { sensitive: 32, standard: 35 }`.

**Nature des valeurs (F2)** : RA, poids, tamis = valeur de fiche (déclarée, L0/L2 selon la fiche) ; rigidité de cordage = valeur de fiche, **mesurée** seulement si † ; indice RCS = **dérivé** par `calculateRCS` ; `category` et `playerLevel` = étiquettes éditoriales de la base, sans source.

---

#### Tableau des faits

| # | Q | Énoncé | Valeur | Niveau | Source | Consulté le | Extrait verbatim (25 mots au plus) | Recoupement | Base TSA | Statut |
|---|---|---|---|---|---|---|---|---|---|---|
| FA1 | Q20 | Formule de l'indice | `(RA/70·0,4 + rigidité/220·0,4 + tension/24·0,2)·30`, puis `×2 − 27`, arrondi à l'entier | BASE | S l. 3815-3826 | 2026-12-03 | « const base = (racquetFactor * 0.4 + stringFactor * 0.4 + tensionFactor * 0.2) * 30; return Math.round(RCS_SCALE_GAIN * base + RCS_SCALE_OFFSET); » | `RCS_SCALE_GAIN = 2`, `RCS_SCALE_OFFSET = -27` (S l. 3825-3826) | — | confirmé |
| FA2 | Q20 | Poids d'un point de RA dans l'indice | 0,343 point par point de RA (avant arrondi) ; le guide écrit 0,34 | BASE | S `calculateRCS` ; script | 2026-12-03 | script : « pentes analytiques de la formule lue … 0.3429 / 1.0909 / 0.5000 » | pente mesurée par `calculateRCS` de RA 55 à 72 : 0,353 (arrondis inclus) | — | confirmé |
| FA3 | Q20 | Poids de 10 lb/in de rigidité de cordage | 1,09 point (≈ 1,1) ; le guide écrit « environ 1,1 » | BASE | idem | 2026-12-03 | script : « pente rigidité (90→290 lb/in, RA64, 24) : 1.100 pt / 10 lb/in » | analytique 1,0909 | — | confirmé |
| FA4 | Q20 | Poids d'un kilo de tension | 0,5 point par kg | BASE | idem | 2026-12-03 | script : « pente tension (18→30 kg, RA64, poly méd) : 0.500 pt/kg » | analytique 0,5000 | — | confirmé |
| FA5 | Q20 | Chiffres de « Ce que pèse chaque changement » (guide l. 723-726) | RA 64 / 24 kg : poly médian 216,6 → 31 (Ferme) ; multi médian 162 → 25 (Standard) ; boyau médian 95 → 17 (Très confortable) ; poly médian RA 69 → 32, RA 57 → 28 ; poly médian RA 64 à 20 kg → 29 | BASE | script (`calculateRCS`) | 2026-12-03 | script : « poly méd 216.6@RA64/24 → 31 ; multi méd 162 → 25 ; boyau méd 95 → 17 » ; « RA69/24 → 32 ; RA57/24 → 28 » ; « RA64/20 → 29 » | --facts : mêmes médianes (95, 162, 216,6) | — | confirmé (les 7 chiffres du guide sont exacts) |
| FA6 | Q20 | Cadres RA 57-58 avec le poly médian à 24 kg (guide l. 708-709) | 28 en RA 57, 29 en RA 58 (Standard) | BASE | script | 2026-12-03 | script : « RA57/24 → 28 ; RA58/24 → 29 » | — | — | confirmé |
| FA7 | Q20 | Rigidité où l'indice atteint les seuils, au montage de référence | 32 dès ≈ 225,2 lb/in ; 35 dès ≈ 252,7 lb/in | BASE | script | 2026-12-03 | script : « indice 32 atteint dès 225.2 ; 35 dès 252.7 » | --facts : `thrSens` 225,1, `thrStd` 252,6 (pas de balayage différent, même ordre) | — | confirmé (arrondir « environ 225 » et « environ 253 ») |
| FA8 | Q20 | Autres points du montage (exemples utilisables) | poly médian RA 64 à 22 kg → 30, à 26 kg → 32 ; RA 72 → 33 ; Head Ti.S6 (RA 71) + poly médian → 33 (Ferme), + multi médian → 27 ; Pure Drive (RA 69) + poly médian → 32 | BASE | script | 2026-12-03 | script : « RA64/22 → 30 ; RA64/26 → 32 » ; « Ti.S6 (RA 71) + poly méd @24 → 33 (Ferme) ; + multi méd → 27 » | — | — | confirmé |
| FA9 | Q8 | Décompte et RA des raquettes | 140 raquettes ; RA publié pour 109 ; RA de 57 à 72 ; médiane 64 | BASE | R ; script | 2026-12-03 | script : « total=140 ; RA publié=109 ; RA null=31 ; min=57 max=72 médiane=64 » | guide l. 707 (« 109 des 140 », « 57 à 72 », « médiane 64 ») | — | confirmé |
| FA10 | Q8 | Les 31 RA absents | 29 juniors + `wilson-blade-98s-v10` (Modern Player) + `wilson-blade-101-team-v10` (Light) ; le RA par défaut 64 leur est appliqué dans les calculs | BASE | R l. 1324-1350 ; script | 2026-12-03 | R : « RA et swingweight non publiés sur la seule page trouvée : RA absent (null), indice calculé avec le RA par défaut. » | `isRacquetStiffnessEstimated` (`racquet-scoring.ts` l. 210) | — | confirmé |
| FA11 | Q8, visuel | Histogramme des 109 RA (pour le second visuel) | 57:6 · 58:2 · 59:2 · 60:4 · 61:9 · 62:8 · 63:8 · 64:17 · 65:12 · 66:13 · 67:15 · 68:2 · 69:6 · 70:1 · 71:1 · 72:3 | BASE | script | 2026-12-03 | script : « histogramme RA : 57:6 58:2 59:2 60:4 61:9 62:8 63:8 64:17 65:12 66:13 67:15 68:2 … » | somme = 109 | — | confirmé |
| FA12 | Q9 | Cadres de RA 57 | `head-gravity-mp` (Head Gravity MP), `head-gravity-mp-l` (Gravity MP L), `head-prestige-classic` (Prestige Classic), `wilson-clash-100-v2` (Clash 100 v2), `wilson-clash-100l-v3` (Clash 100L V3), `wilson-clash-100-pro-v2` (libellé « Clash 100 Pro V3 ») | BASE | R ; script | 2026-12-03 | script : « RA 57 \| wilson-clash-100-pro-v2 \| Wilson Clash 100 Pro V3 \| 305 g \| 100 in² » | guide l. 712 : même liste de 6 | — | confirmé |
| FA13 | Q9 | Cadres de RA 58 | `head-prestige-pro` (Head Prestige Pro), `wilson-clash-98-v2` (Clash 98 v2) | BASE | idem | 2026-12-03 | script : « RA 58 \| head-prestige-pro \| … RA 58 \| wilson-clash-98-v2 » | guide l. 713 | — | confirmé |
| FA14 | Q9 | Libellé de `wilson-clash-100-pro-v2` | « Clash 100 Pro V3 » : alignement en place sur la V3 le 10/10/2026, id conservé (décision documentée, pas une erreur) | BASE | R l. 777-782 | 2026-12-03 | « Alignée EN PLACE le 10/10/2026 sur la V3 en vente (veille V06-V13), id conservé : 16x19 -> 16x20, 310 -> 305 g non cordé » | `racquet-alignment-provenance.ts` l. 38 | — | confirmé (le lien du guide est juste ; nommer « Clash 100 Pro V3 ») |
| FA15 | Q8 | Repères de gamme (guide l. 716-717) | Head Boom adultes : MP 62, Team 64, Pro (2026) 64 → « 62 à 64 » ; Yonex EZONE adultes : 98 = 63, 98 Tour = 64, 105 = 64, 115 = 65, 100 Osaka = 67, 100 (2025) = 68 → « 63 à 68 » ; Pure Drive adultes : 98 = 67, Standard (2025), 107, Team = 69, Roland Garros Edition = 72 → « 67 à 72 » | BASE | script | 2026-12-03 | script : « Head Boom (adultes) RA : Pro (2026):64, MP:62, Team:64 » ; « EZONE 100 (2025):68 » | — | — | confirmé |
| FA16 | Q1 | Wilson Blade 104 | `wilson-blade-104-v10` : 104 in², 290 g (non cordé, L2), RA 64, 16 × 19, catégorie base « Tweener » | BASE | R l. 1307 ; `racquet-additions-provenance.ts` l. 112-121 | 2026-12-03 | « weight: f(290, L2(P.b104.eu, 'Unstrung Weight: 290g/10,2oz')) » | TWE + TW US (deux L2 pour le RA) | — | confirmé ; **incohérence du guide** : rangée chez les « Power, tête 107-135 in² » alors qu'elle fait 104 in² et que la base la classe Tweener |
| FA17 | Q1 | Head Ti.S6 | `head-titanium-tis6` : 115 in², 225 g, RA 71, catégorie Power | BASE | R l. 490 | 2026-12-03 | « variant: 'Ti.S6', stiffness: 71, weight: 225, headSize: 115 » | — | — | confirmé |
| FA18 | Q1 | Babolat Pure Drive | `babolat-pure-drive-standard` (« Standard (2025) ») : 100 in², 300 g, RA 69, catégorie base **Power** ; 4 autres versions adultes (98, 107, Team, RG Edition) et 5 juniors | BASE | R l. 75 ; script | 2026-12-03 | script : « babolat-pure-drive-standard \| Babolat Pure Drive Standard (2025) \| 100 in² \| 300 g \| RA 69 \| 16x19 \| cat=Power » | — | — | confirmé ; le guide la range « Tweener », la base « Power » (à aligner ou à décrire sans étiquette) |
| FA19 | Q1 | Wilson Clash 100 | `wilson-clash-100-v2` (« Clash 100 v2 ») : 100 in², 295 g, RA 57, Tweener ; aussi `wilson-clash-100l-v3` et `wilson-clash-100-pro-v2` (Pro V3) | BASE | R l. 792 | 2026-12-03 | script : « wilson-clash-100-v2 \| Wilson Clash 100 v2 \| 100 in² \| 295 g \| RA 57 \| 16x19 \| cat=Tweener » | — | — | confirmé (préciser « v2 ») |
| FA20 | Q1 | Head Speed Pro | **aucune fiche** à ce nom. Fiches Head Speed adultes : `head-speed-mp` (100 in², 300 g, RA 61, Modern Player), `head-speed-elite` (100, 285 g, RA 61, Tweener), `head-speed-legend-pro` (« Speed Legend Pro », 100 in², 310 g, RA 62, 18 × 20, Control) | BASE | R l. 447-489 ; script | 2026-12-03 | script : « [Head Speed Pro] … head-speed-legend-pro \| Head Speed Legend Pro \| 100 in² \| 310 g \| RA 62 \| 18x20 » | — | — | introuvable dans la base sous ce nom : retirer, ou nommer une fiche existante |
| FA21 | Q1 | Yonex EZONE 98 | `yonex-ezone-98` : 98 in², 305 g, RA 63, Modern Player ; `yonex-ezone-tour` (« EZONE 98 Tour ») : 98, 315 g, RA 64, Control | BASE | R l. 940 | 2026-12-03 | script : « yonex-ezone-98 \| Yonex EZONE 98 \| 98 in² \| 305 g \| RA 63 \| 16x19 \| cat=Modern Player » | — | — | confirmé |
| FA22 | Q1 | Wilson Pro Staff 97 | `wilson-pro-staff-97-v14` : 97 in², 315 g, RA 66, 16 × 19, Control ; `wilson-pro-staff-97l-v14` : 97, 290 g, RA 67, Tweener | BASE | R l. 1135 | 2026-12-03 | script : « wilson-pro-staff-97-v14 \| Wilson Pro Staff 97 v14 \| 97 in² \| 315 g \| RA 66 \| 16x19 \| cat=Control » | — | — | confirmé (préciser v14) |
| FA23 | Q1 | Tecnifibre TF40 | `tecnifibre-tf40-305` : 98 in², 305 g, RA 64, Modern Player ; `tecnifibre-tf40-315` : 98, 315 g, RA 64, Control | BASE | R l. 580, 595 | 2026-12-03 | script : « tecnifibre-tf40-315 \| Tecnifibre TF40 315 \| 98 in² \| 315 g \| RA 64 \| 16x19 \| cat=Control » | — | — | confirmé |
| FA24 | Q2 | Distribution par catégorie de la base (remplace des bornes sans source) | Power n=14 : tamis 100-115 (méd. 107), 225-300 g (méd. 275), RA 65-72 (méd. 68) · Tweener n=24 : 97-104, 280-300 g, RA 57-69 (65) · Modern Player n=31 : 98-100, 280-315 g, RA 57-72 (66) · Control n=29 : 95-100, 280-320 g, RA 57-67 (62) · Classic Player n=4 : 93-98, 305-320 g, RA 57-62 (60) · Light n=9 : 100-107, 265-280 g · Junior n=29 | BASE | script | 2026-12-03 | script : « Power: n=14 tamis 100-115 (méd 107) ; poids 225-300 g (méd 275) ; RA 65-72 (méd 68, n=14) » | — | — | confirmé (nature : `category` est une étiquette éditoriale de la base, non sourcée) |
| FA25 | Q2 | Tamis ≥ 107 in² dans la base | 9 raquettes (Pure Drive 107, Instinct Team L 107, Instinct PWR 115, Instinct 110, Ti.S6 115, Prince Warrior 107, Hyper Hammer 5.3 110, Ultra 111, EZONE 115) ; aucune au-delà de 115 (le guide écrit « 107-135 ») | BASE | script | 2026-12-03 | script : « tamis ≥ 107 : babolat-pure-drive-107(107,Power) ; … yonex-ezone-115(115,Power) » | — | — | confirmé |
| FA26 | Q2 | Tamis et poids, toute la base | tamis : 98 in² = 38, 100 in² = 62 (sur 140) ; poids hors juniors : 225-320 g, médiane 300 | BASE | script | 2026-12-03 | script : « tamis : … 98:38 99:4 100:62 … » ; « poids hors Junior : n=111 min=225 max=320 médiane=300 » | — | — | confirmé (unité : grammes, cordé ou non non précisé par le schéma, cf. G4) |
| FA27 | Q3 | 98 contre 100 in² | 97-98 in² : 42 raquettes, RA publié pour 35, médiane RA 64 (58-67), poids médian 305 g · 100 in² : 62 raquettes, RA publié pour 50, médiane RA 66 (57-72), poids médian 295 g | BASE | script | 2026-12-03 | script : « 97-98 in² : n=42 ; RA publié=35 ; médiane RA=64 … 100 in² : n=62 ; RA publié=50 ; médiane RA=66 » | — | — | confirmé (descriptif de la base, pas une loi du tamis) |
| FA28 | Q5 | Swingweight dans la base | renseigné pour 26 raquettes sur 140 (215 à 341, médiane 307) ; équilibre pour 49 | BASE | script | 2026-12-03 | script : « swingWeight renseigné : 26/140 min=215 max=341 médiane=307 » | — | — | confirmé : trop peu de valeurs pour fonder des plages par profil |
| FA29 | Q22 | Head Boom Team | `head-boom-team-2024` : 102 in², 275 g, RA 64, catégorie Light | BASE | R l. 1553 | 2026-12-03 | script : « head-boom-team-2024 \| Head Boom Team \| 102 in² \| 275 g \| RA 64 \| 16x19 \| cat=Light » | — | — | confirmé (275 g, 102 in² du guide exacts) |
| FA30 | Q22 | Yonex EZONE 105 | `yonex-ezone-105` : 105 in², 275 g, RA 64, Light | BASE | R l. 972 | 2026-12-03 | script : « yonex-ezone-105 \| Yonex EZONE 105 \| 105 in² \| 275 g \| RA 64 \| 16x19 \| cat=Light » | — | — | confirmé |
| FA31 | Q22 | Raquettes de la base dans la fourchette « 260-280 g, 100-110 in² » | 15 fiches (dont Boom Team, EZONE 105, Gravity MP L, Radical Team, Ultra 100L v5, Blade 100UL v10…), RA de 57 à 72 | BASE | script | 2026-12-03 | script : « raquettes 260-280 g ET 100-110 in² : n=15 » | — | — | confirmé (la fourchette elle-même n'a pas de source dans la base) |
| FA32 | Q22 | Fiches adultes étiquetées « Beginner » | 18 ; 225-285 g (méd. 267,5) ; tamis 100-115 (méd. 106) | BASE | script (`playerLevel`) | 2026-12-03 | script : « fiches adultes playerLevel Beginner : n=18 ; poids 225-285 (méd 267.5) ; tamis 100-115 (méd 106) » | — | — | confirmé (nature : étiquette éditoriale, non sourcée) |
| FA33 | Q24 | Décompte des cordages | 180 fiches : 103 polyesters, 45 multifilaments, 16 synthétiques, 9 hybrides, 7 boyaux | BASE | S ; script | 2026-12-03 | script : « stringsDatabase.length=180 » | --facts : « "total": 180, "nPolys": 103 » | — | confirmé (la carte « 180 cordages, état au 26 novembre 2026 » reste exacte au 03/12) |
| FA34 | Q12 | Famille polyester | 103 fiches ; 154,9 à 286,9 lb/in ; médiane 216,6 → indice 31, palier Ferme ; 47 fiches † | BASE | script ; --facts | 2026-12-03 | script : « Polyester: n=103 médiane=216.6 → indice 31 (Ferme) ; min 154.9→24 ; max 286.9→38 » | --facts : « "n":103,"min":154.9,"med":216.6,"max":286.9,"nAligned":47 » | — | confirmé |
| FA35 | Q12 | Famille multifilament | 45 ; 136 à 178 ; médiane 162 → 25, Standard ; 15 † | BASE | idem | 2026-12-03 | script : « Multifilament: n=45 médiane=162 → indice 25 (Standard) ; min 136→22 ; max 178→26 » | --facts : « "n":45,"min":136,"med":162,"max":178,"nAligned":15 » | — | confirmé |
| FA36 | Q12 | Famille synthétique (nylon / synthetic gut) | 16 ; 165 à 185,2 ; médiane 180 → 27, Standard ; 1 † | BASE | idem | 2026-12-03 | script : « Synthetic: n=16 médiane=180 → indice 27 (Standard) ; min 165→25 ; max 185.2→27 » | --facts : « "n":16,"min":165,"med":180,"max":185.2,"nAligned":1 » | — | confirmé (première valeur publiable pour le nylon : 27, Standard) |
| FA37 | Q12, Q23 | Famille boyau naturel | 7 ; 88 à 100 ; médiane 95 → 17, Très confortable (les 7 donnent 17 ou 18) ; **0 †** | BASE | idem | 2026-12-03 | script : « Natural Gut: n=7 médiane=95 → indice 17 (Très Confortable) ; min 88→17 ; max 100→18 » | --facts : « "n":7,"min":88,"med":95,"max":100,"nAligned":0 » | — | confirmé (aucune rigidité de boyau n'est une mesure TWU : jamais « mesuré ») |
| FA38 | Q12 | Hybrides : deux décomptes différents | 9 fiches de type Hybrid (178-222, médiane 196 → 28) ; le graphique « familles » n'en retient que 5 (sets prémontés à composition publiée, médiane 180,8), 4 non classés | BASE | script ; --facts ; `prepacked-hybrids.ts` | 2026-12-03 | --facts : « "frMany":"sets prémontés" … "n":5,"min":178,"med":180.8,"max":222 » ; « "unrankedHybrids":4 » | script : « Hybrid: n=9 min=178 max=222 médiane=196 » | — | confirmé ; à ne pas traiter comme une « famille » du tableau (cf. G3) |
| FA39 | Q12 | Médianes restreintes aux fiches † (si le rédacteur veut une valeur « mesurée ») | polyesters † n=47 : médiane 212,6 → 30, Ferme · multifilaments † n=15 : 162,9 → 25, Standard · synthétique † n=1 : 185,2 → 27 | BASE | script | 2026-12-03 | script : « Polyester † seulement : n=47 médiane=212.6 → 30 (Ferme) » | — | — | confirmé (nature différente de FA34-FA37 : ne pas mélanger, F2) |
| FA40 | Q13 | Toroline A5 | `toroline-a5` : polyester, jauge 1,25 seule, 204,6 lb/in, † (TWU « Toroline A5 16L (1.25) », relevé 26/11/2026) ; indice 29, Standard ; 24e plus souple des 103 polyesters | BASE (+ L1 citée dans la base) | S l. 3576-3593 ; script | 2026-12-03 | S : « Rigidité : TWU « Toroline A5 16L (1.25) » = 204,6 lb/in » | extrait versionné `data/reference/twu-releve-2026-11-26-toroline-a5.json` (cité par S) | — | confirmé ; **« A5 Spin Infrared 1.23 » (fil de forum) n'a pas de fiche** ; A5 Tour non créée (S : « aucune mesure TWU, non créé ») |
| FA41 | Q13 | Toroline O-Toro | `toroline-o-toro` : 1,23, 165,7 lb/in, † (TWU « Toroline O-Toro 17 (1.23) ») ; indice 25, Standard ; 3e plus souple des 103 | BASE (+ L1) | S l. 3438-3447 | 2026-12-03 | S : « Rigidité : TWU « Toroline O-Toro 17 (1.23) », même jauge que la fiche » | — | — | confirmé |
| FA42 | Q13 | Solinco Confidential | `solinco-confidential` : 245 lb/in, **non †** ; indice 34, Ferme ; 90e-92e des 103 ; TWU mesure la jauge 1,30 de la fiche à 222,3 (`stiffnessByGauge`) | BASE | S l. 402-409 ; script | 2026-12-03 | S : « stiffness: 245, stiffnessByGauge: { '1.30': 222.3 }, » | P : aucune entrée pour cet id | — | confirmé pour la valeur de fiche ; divergence base / mesure : voir D-A1 |
| FA43 | Q13 | Solinco Tour Bite | `solinco-tour-bite` : 255 lb/in, **non †**, série par jauge marquée suspecte ; indice **35, Très ferme** (seuil d'alerte de tous les profils) ; 97e-99e des 103 | BASE | S l. 162-170 | 2026-12-03 | S : « stiffness: 255, stiffnessByGauge: { '1.15': 161.7, '1.20': 181.2, '1.25': 237.7, '1.30': 202.9 }, stiffnessByGaugeSuspect: true » | P : aucune entrée | — | confirmé pour la valeur de fiche ; voir D-A2 |
| FA44 | Q13 | Solinco Mach-10 | `solinco-mach-10` : 222,3 lb/in, † (règle C, jauge 1,30) ; indice 31, Ferme ; 62e des 103 | BASE (+ L1) | S l. 206-212 ; P l. 311 | 2026-12-03 | S : « TWU « Solinco Mach 10 16 (1.30) » = 222,3 lb/in (jauge 1.30), règle C » | P `appliquee` / `plus-rigide` | — | confirmé |
| FA45 | Q13 | ReString Zero | `restring-zero` : 1,23, 210 lb/in, **non †, aucune source de rigidité dans la base** ; indice 30, Ferme ; 38e-41e des 103 | BASE | S l. 3594-3611 | 2026-12-03 | S : « id: 'restring-zero', brand: 'ReString', model: 'Zero', type: 'Polyester', gauges: ['1.23'], stiffness: 210, » | — | — | confirmé (valeur de fiche ; ni rang ni avis de souplesse permis, F7) |
| FA46 | Q13 | « Torine Vamos », « Rering Sync » | aucune fiche dont le nom contient Vamos ou Sync ; la marque de la base est « ReString » (une fiche, Zero) | BASE | script | 2026-12-03 | script : « [Vamos / Sync] AUCUNE FICHE » | — | — | introuvable dans la base (le nom chez le fabricant relève du pigiste « sources externes ») |
| FA47 | Q23 | Wilson NXT | `wilson-nxt` : multifilament, 173,7 lb/in, † (règle C, jauge 1,30 ; la 1,24 mesurée à 156) ; indice **26, Standard** ; 42e des 45 multifilaments ; variantes NXT Soft 155 (24, Confortable), Power 145 (23, quarantaine), Control 162 (25, quarantaine) | BASE (+ L1) | S l. 1124-1130 ; P l. 282 | 2026-12-03 | S : « TWU « Wilson NXT 16 » = 173,7 lb/in (jauge 1.30), règle C (jauge la plus rigide mesurée) ; remplace 152 » | script | — | confirmé |
| FA48 | Q23 | Tecnifibre NRG2 | `tecnifibre-nrg2` : 164 lb/in, † (jauge 1,24 ; la 1,32 mesurée à 158,3) ; indice 25, Standard ; 27e des 45 | BASE (+ L1) | S l. 1079-1085 | 2026-12-03 | S : « TWU « Tecnifibre NRG2 17/1.24 » = 164 lb/in (jauge 1.24), règle C (jauge la plus rigide mesurée) ; remplace 148 » | script | — | confirmé |
| FA49 | Q25 | Valeurs des paires FR / EN reprises par le guide | médianes 216,6 / 162 / 95 et indices 31 / 25 / 17 identiques dans `cordage-mono-vs-multifilament` ↔ `polyester-vs-multifilament-strings` et `cordage-tennis-elbow` ↔ `best-tennis-strings-for-tennis-elbow` ; « 63 des 180 » † identique FR / EN ; aucune valeur décimale propre à une langue sur 11 paires hors conversions d'unités (lb, mph, N) et coordonnées | BASE (articles publiés) | `public/blog/*.html`, `public/en/blog/*.html` (comparaison des décimales par paire, commande au § Méthode) | 2026-12-03 | EN : « median multifilament in our database (162 lb/in) gives an RCS index of 25 (standard » | FR : « médiane des 45 multifilaments de notre base est de 162&nbsp;lb/in » | — | confirmé (aucun écart FR / EN ; voir G5 et G6 pour deux écarts de date communs aux deux langues) |
| FA50 | Q12 | Nombre de fiches † (marqueur des articles) | 63 sur 180 : 47 polyesters, 15 multifilaments, 1 synthétique, 0 boyau, 0 hybride | BASE | script (règle `alignedOnTwu` recopiée) | 2026-12-03 | script : « total : 63/180 » | --facts : « "nAlignedAll": 63 » ; `cordage-tennis-elbow` : « 63 des 180 sont alignées » | — | confirmé |

##### Méthode de la comparaison FR / EN (FA49)

Pour chaque paire (11 paires de la table de cannibalisation dont les deux fichiers existent), extraction des nombres décimaux du texte (virgule FR, point EN), puis différence des deux ensembles (`comm`). Les seules différences sont des conversions d'unités propres à l'EN (lb, mph, N, « 2.2046 »), des valeurs CSS et des coordonnées SVG ; contrôle à l'œil des cas ambigus (`13,6 kg` FR = « 30 lb » EN ; `7,6 kg` FR = « 75 N (17 lb) » EN ; `18,4 / 28,6 kg` FR = « 180 N / 280 N » EN). Commande non versionnée, rejouable : boucle `sed | grep -oE "[0-9]+,[0-9]+"` contre `grep -oE "[0-9]+\.[0-9]+"` sur chaque paire.

---

#### Introuvable

- **Head Speed Pro** (Q1) : aucune fiche à ce nom ; la plus proche est `head-speed-legend-pro` (« Speed Legend Pro »). L'exemple du guide est à remplacer par une fiche existante ou à retirer.
- **Toroline A5 Spin Infrared 1.23** (Q13, fil de forum) : aucune fiche ; la base n'a que l'A5 1,25 (16L).
- **Vamos, Sync** (Q13) : aucune fiche ; le nom réel chez le fabricant est hors de ma part (sources externes).
- **Bornes de familles 107-135 in², 98-104, 97-100, 93-98 ; 280-310 g, 300-315 g, 310 g+** (Q2) : rien dans la base ne les fonde ; la distribution par `category` (FA24) peut les remplacer, en disant que c'est le classement de la base. Le maximum de tamis de la base est 115, pas 135 (FA25).
- **Plages de swingweight par profil** (Q5) : 26 valeurs sur 140 dans la base (FA28), insuffisant pour en tirer des plages.
- **Fourchette « 260-280 g, 100-110 in² pour un débutant »** (Q22) : aucune source dans la base ; la base ne fait que contenir 15 raquettes dans cette fourchette (FA31).

#### Divergences avec la base (pour `tsa-core`)

Aucune valeur de la base n'est contredite par une autre valeur de la base. Deux fiches citées par les forums ont une valeur de fiche au-dessus de la mesure TWU déjà enregistrée dans la base elle-même, sans entrée de provenance qui le dise :

| Id | Produit | Champ | Base | Source externe (niveau, emplacement) | Écart |
|---|---|---|---|---|---|
| D-A1 | Solinco Confidential (`solinco-confidential`) | stiffness | 245 lb/in (indice 34) | L1 TWU, jauge 1,30 de la fiche : 222,3 (`stiffnessByGauge` de S, généré depuis le relevé TWU versionné) | −22,7 lb/in (≈ 2,5 points d'indice). La règle C baisserait la valeur : rien n'est appliqué sans GO (règle 2), mais **aucune entrée `retenue-jauge` dans P** ne consigne ce cas. À instruire par `tsa-core` (consigner ou expliquer). |
| D-A2 | Solinco Tour Bite (`solinco-tour-bite`) | stiffness | 255 lb/in (indice 35, Très ferme) | L1 TWU : jauges 1,15 / 1,20 / 1,25 / 1,30 = 161,7 / 181,2 / 237,7 / 202,9 (série suspecte) | la plus rigide mesurée (237,7) est 17,3 lb/in sous la fiche ; la fiche reste au seuil 35. Même remarque : aucune entrée dans P. |

Signalé aussi, sans écart de valeur : `wilson-clash-100-pro-v2` porte le libellé « Clash 100 Pro V3 » (FA14), choix documenté du 10/10/2026 ; rien à corriger, mais le rédacteur doit écrire « V3 » et lier l'id `-v2`.

#### Points glissants repérés

- **G1 — Catégories du guide contre catégories de la base.** Le guide range la Blade 104 chez les « Power » (107-135 in²) : elle fait 104 in² et la base la classe Tweener (FA16). Il range la Pure Drive chez les « Tweener » : la base la classe Power (FA18). Le Pro Staff 97 v14 et le TF40 315 sont « Control » dans la base, pas « Traditional Player's ». Si le guide garde des familles, il prend celles de la base et le dit ; sinon, il décrit sans étiquette.
- **G2 — « Mesuré ».** Les médianes de famille (FA34-FA37) mélangent fiches † et valeurs de fiche ; **aucun boyau n'est †** (FA37). Écrire « rigidité médiane de nos fiches », jamais « mesurée ». Pour une valeur mesurée, FA39 (nature différente : ne pas la mettre dans la même colonne).
- **G3 — Hybrides.** Deux décomptes coexistent dans la base et les articles : 9 fiches de type Hybrid (médiane 196, indice 28) contre 5 sets à composition publiée (médiane 180,8) dans le graphique « familles » (FA38). Le tableau par famille du guide ne doit pas avoir de ligne « hybride » chiffrée sans dire laquelle ; le plus sûr est de renvoyer à `montage-hybride-cordage-tennis`.
- **G4 — Poids cordé ou non.** Le schéma de la base ne dit pas si `weight` est cordé ; seules certaines provenances le disent (Blade 104 : « Unstrung », FA16 ; Clash 100 Pro : « non cordé »). La FAQ débutant écrit « 260-280 g non cordée » et cite 275 g pour Boom Team et EZONE 105 : l'état cordé de ces deux valeurs n'est pas établi dans la base.
- **G5 — FAQ « tension et tennis elbow » de `cordage-tennis-elbow` (FR et EN).** Elle cite encore « polyester médian (220 lb/in) » et « multifilament médian (162,9 lb/in) », datés « état au 23 octobre 2026 », alors que les médianes du jour sont 216,6 et 162. Les indices cités (31, 29, 25) restent justes avec les valeurs du jour (FA5, FA8), mais si le guide renvoie à cette FAQ, deux médianes différentes coexisteront sur le site. Hors périmètre du guide : à signaler au rédacteur et à l'orchestrateur.
- **G6 — « 62 des 180 » contre « 63 des 180 ».** `montage-hybride-cordage-tennis` (FR et EN) écrit « 62 des 180 cordages … au 26 novembre 2026 » ; `cordage-tennis-elbow` et la base du jour donnent 63 (FA50). Un des deux chiffres a précédé l'ajout de l'A5 (26/11). Le guide doit citer 63, daté du 03/12/2026, ou ne pas citer de nombre.
- **G7 — Tour Bite au seuil.** Cité par les forums (signal W49-1), le Tour Bite donne 35 au montage de référence (Très ferme, seuil d'alerte de tous les profils) sur une valeur de fiche non mesurée, plus haute que toutes ses mesures TWU (D-A2). Si le guide le cite, il écrit l'indice tel quel (l'alerte ne s'adoucit pas, F7) sans le présenter comme mesuré.
- **G8 — Confidential et ReString Zero sans †.** Ni rang ni avis de souplesse permis sur ces deux valeurs (F7, « Mesuré ») ; seul un avis dans le sens prudent s'écrit.
- **G9 — Wilson NXT comme « compromis » au boyau.** Le NXT est le 42e plus souple des 45 multifilaments, indice 26 (Standard), contre 17-18 pour les boyaux (FA37, FA47). Toute phrase qui en fait le substitut « confort » du boyau est contredite par la base ; le NRG2 (25) est au milieu de sa famille.
- **G10 — Arrondi de la pente du RA.** 0,343 avant arrondi ; sur un écart réel, les arrondis de `calculateRCS` donnent 0,35 (FA2). « 0,34 point par point de RA » est juste comme coefficient de la formule ; un exemple chiffré doit toujours être recalculé par `calculateRCS`, jamais multiplié à la main.

### 2b. Sources externes (pigiste B, 2026-12-03 ; faits FB)
*`tsa-pigiste` (part B), 2026-12-03. Questions Q2, Q4, Q5, Q6, Q7, Q10, Q11, Q14, Q14b, Q15, Q16, Q17, Q18, Q19, Q21 et iconographie (§3). Fichier de travail, à fusionner au §2 et au §3 du dossier par l'orchestrateur. Toutes les pages ci-dessous ont été ouvertes ce jour (WebFetch) ; « HY-Fn », « GT-Fn », « CT-Fn » renvoient aux dossiers `montage-hybride-cordage-tennis`, `guide-tension-cordage-tennis` et `combien-de-temps-dure-un-cordage`. Règle appliquée : F4 v1.4 (une source ouverte et datée suffit pour un joueur ; réserve « pro stock » pour tout cadre).*

Niveaux : L0 constructeur ou fédération · L1 laboratoire (TWU, ITF Technical) · L2 revendeur · L3 test publié, presse, académie · L4 forum. Statuts : confirmé · divergent · introuvable · signal.

#### Réponses par question

- **Q2, bornes des familles** : **origine trouvée, L2 seul** (FB1, FB2). Les bornes 107-135 in², 98-104, « 93-98 » et les familles « Power / Tweener / Modern Player's / Traditional Player's » sont celles du guide Tennis Warehouse, mais le guide TSA les a converties en grammes de façon inexacte et a changé une borne (TW : 85-98 in² pour les Traditional, pas 93-98). Une seule source L2, non datée : décrire les familles sans bornes, ou par la distribution de la base.
- **Q4, manche et longueur junior** : **confirmé L0 (Wilson)** pour la correspondance des tailles de manche et la longueur selon l'âge (FB7, FB8). Head : refus 429, arrêt (F9). Aucune source pour « L1-L4 » en notation européenne chez un fabricant ouvert ce jour (Wilson numérote 0 à 5).
- **Q5, swingweight par profil** : **introuvable** pour les plages du guide (280-310 / 310-330 / 330-350 / 350+). Tennis Warehouse publie deux grilles différentes entre elles et différentes du guide (FB5, FB6).
- **Q6, NTRP ↔ FFT** : **introuvable** (aucune grille FFT ouverte ne mentionne le NTRP). Et **divergent** sur l'échelle : l'USTA la fait partir de 1.5, le guide écrit « de 1.0 à 7.0 » (FB9).
- **Q7, « RA 68+ »** : **origine trouvée, L2 seul et contredit par le même revendeur** : 68 et plus sur une page TW, 69 et plus sur une autre (FB3, FB4). Seuil non tenu : le remplacer par la distribution de la base (Q8, autre pigiste).
- **Q10, Sabalenka / Świątek / Medvedev** :
  - Sabalenka : cadre Blade v10 et cordages ALU Power et Ace (Luxilon, page **non datée**, FB10) ; cadre non commercial selon Tennisnerd du 14/11/2026 (FB11). Tension « ~24 kg » : **introuvable**.
  - Świątek : la « Tecnifibre Tempo » est **périmée** : passage au T-Fight 300 « au début de 2024 » (Tennis.com, 22/09/2024, FB12). Cordage et tension « ~23 kg » : **introuvables** hors blogs gabarits (FB13).
  - Medvedev : « TF40 » **divergent** : Tennisnerd (mis à jour le 13/01/2026) le dit sur une Dynacore 305 rouge et noire de 95 in² alourdie vers 360 g (FB14). « 25-26 kg » **divergent** : environ 22 kg (FB14), « low 20s » (FB15), environ 23 kg (FB16) ; les sources se contredisent sur le cordage.
  - Option Sinner et Alcaraz : sources datées trouvées (FB17, FB18), avec le dissensus Sinner 28 / 29 kg déjà consigné (GT-F35, GT-F36).
- **Q11, phrase prêtée à TWU** : **introuvable** (FB19). Remplaçant sourcé possible : ITF, novembre 2019 (FB20).
- **Q14, plages par famille** : **confirmé L0 (Wilson, 09/05/2024)** pour des plages proches de celles du guide (nylon et boyau 22,5-27 kg ; polyester 20-24,5 kg ; hybride 21-25,5 kg), mais la même page dit aussi « 1 kg plus bas » pour le polyester : incohérence interne (FB22). « ~10 % plus bas » : **introuvable** comme règle ; RacketStation dit 2 à 3 kg (FB23). L'exemple de FAQ « 23-27 → 22-24 » : **introuvable**. Le guide des tensions du site cite Wilson à « 2 lb (1 kg) plus bas » : c'est là qu'il faut renvoyer.
- **Q14b, « ~10-15 % dans les 24 h »** : **introuvable**, et contredit par les deux seuls essais sur raquette : 6 % en 24 h pour un polyester (FB26) ; environ 13 % sur « les premiers jours » pour un polyester **comme pour un synthétique** (FB25). Renvoi à `combien-de-temps-dure-un-cordage`.
- **Q15, effets de la jauge** : `jauge-cordage-tennis` ne cite **aucune source** pour ses effets (constat, FB30). Ce qui tient : une formule générale de revendeur (FB27) ; TWU fait de la jauge un élément de la rigidité (FB28) et rapporte que la jauge « ne change rien à l'effet » selon ses essais antérieurs (FB29) ; les jauges épaisses durent plus selon TW (FB31). « Plus de spin » et « moins de confort » : **non établis** ; « plus de sensations » : **introuvable**.
- **Q16, Medvedev / Tiafoe / Rublev** : Medvedev **divergent** (voir Q10) ; Tiafoe : **confirmé à peu près** (environ 19 kg, Tennisnerd 25/08/2026, contre « ~20 kg » au guide, FB32) ; Rublev **divergent** (24-25 kg, Mouratoglou 10/12/2024, contre « ~23 kg », FB33).
- **Q17, « 0,5 à 1 kg chez la plupart des pros »** : **introuvable**. Ce qui existe : « certains joueurs » ajoutent 1 kg par temps chaud (revendeur, FB34) ; tension relevée sur terre chaude sans chiffre (Luxilon, non daté, FB35) ; ±1 kg de Tecnifibre déjà au dossier de l'hiver (FB36).
- **Q18, hybride** : la définition « un cordage en montants, un autre en travers » est celle du site et de Babolat (FB37). « Poly en montants + boyau en travers, la plus courante chez les pros » : **introuvable, et les joueurs sourcés font l'inverse** (boyau en montants, polyester en travers : Federer FB39, Djokovic FB41-FB42, Medvedev FB14 ; Tennisnerd décrit le boyau « avec un travers poly », FB38).
- **Q19, Federer / Djokovic / Serena Williams** : Federer **confirmé** (FB39, FB40 ; HY-F37, HY-F38) ; Djokovic **divergent sur le travers** (ALU Power **Rough**, pas ALU Power) et sur le nom du boyau (VS Team chez Mouratoglou, VS Touch au guide) (FB41, FB42) ; Serena Williams : 4G **confirmé** (2013, FB43), hybride boyau/poly **confirmé** (2015, FB44), sens et marque du boyau **introuvables** (NYT inaccessible, 403).
- **Q21, « un cordage plus rigide casse plus vite »** : **introuvable**, et contredit par TW (les polyesters, les plus rigides, offrent « la plus grande durabilité », FB45). L'ITF établit seulement qu'un cordage plus rigide produit des forces d'impact plus grandes (FB46), ce qui n'est pas la casse. Reformulation ou retrait.

#### Faits

| # | Q | Énoncé | Valeur | Niveau | Source (URL ouverte) | Consulté le | Extrait verbatim (25 mots au plus) | Recoupement | Base TSA | Statut |
|---|---|---|---|---|---|---|---|---|---|---|
| FB1 | Q2 | Familles de raquettes chez Tennis Warehouse, avec tamis et poids | Power : 107-135 in², 8-9,5 oz · Tweener : 98-104 in², 9,5-11 oz · Modern Player's : 98-100 in², 11-12 oz **cordée** · Traditional Player's : 85-98 in², 11,5-12+ oz | L2 (TW, « Tennis Warehouse Staff », non daté) | https://www.tennis-warehouse.com/learning_center/gear_guides/tennis_racquets/selecting_the_right_tennis_racquet.html | 2026-12-03 | « feature oversize to super-oversize heads (107-135 square inches) » · « have midplus (98-104 square inches) heads » | aucun second : origine probable des familles du guide. Écarts avec le guide : grammes mal convertis (9,5-11 oz ≈ 269-312 g ; 11-12 oz cordée ≈ 312-340 g) ; Traditional « 93-98 » au guide contre 85-98 | — | signal (une source L2) |
| FB2 | Q2 | Catégories de tamis chez TW | midsize 85-96 ; midplus 96-106 ; oversize 107-115 ; super oversize 116+ in² | L2 (idem FB1) | idem FB1 | 2026-12-03 | « midsize (85 to 96 square inches), midplus (96 to 106 square inches) » | — | — | signal |
| FB3 | Q7 | Seuil de rigidité « stiff » chez TW, page 1 | souple ≤ 63 ; moyen 64-67 ; rigide ≥ 68 | L2 (idem FB1) | idem FB1 | 2026-12-03 | « Stiff frame = 68 and above » | contredit par FB4 (même revendeur) | — | signal : origine probable du « RA 68+ » |
| FB4 | Q7 | Seuil de rigidité chez TW, page 2 | bas ≤ 60 ; moyen 61-68 ; haut ≥ 69 | L2 (TW, « Racquet terminology », non daté, non signé) | https://www.tennis-warehouse.com/improve/article.html?ccode=IPRARACTERM | 2026-12-03 | « Medium - 61 - 68 » · « High - 69 and above » | FB3 : contradiction | — | **divergent** entre sources ; seuil non tenu |
| FB5 | Q5 | Swingweight chez TW, page 1 | bas ≤ 305 ; moyen 310-325 ; haut ≥ 325 (trou 305-310, chevauchement à 325) | L2 (idem FB1) | idem FB1 | 2026-12-03 | « Medium swingweight = 310 to 325 » | FB6 différent | — | signal |
| FB6 | Q5 | Swingweight chez TW, page 2 | bas ≤ 310 ; moyen 311-329 ; haut ≥ 330 | L2 (idem FB4) | idem FB4 | 2026-12-03 | « Medium - 311 - 329 » | FB5 différent ; **aucune** ne donne les plages du guide (280-310 / 310-330 / 330-350 / 350+) | — | plages du guide **introuvables** |
| FB7 | Q4 | Taille de manche : correspondance numéro ↔ pouces ; tailles les plus courantes ; conseil en cas de doute | 0 = 4" ; 1 = 4 1/8 ; 2 = 4 1/4 ; 3 = 4 3/8 ; 4 = 4 1/2 ; 5 = 4 5/8. Femmes : 2 ; hommes : 3. Dans le doute, plus petit (surgrip possible) | L0 (Wilson, non daté, © 2026) | https://www.wilson.com/en-gb/blogs/blog/four-steps-to-determine-your-tennis-racket-grip-size | 2026-12-03 | « In the United States, grip sizes are listed in inches while they are numbered in most other places. » · « If you're not sure, go smaller. » | méthode Wilson : prise « poignée de main », pas la règle sur la paume | — | confirmé (L0, non daté) |
| FB8 | Q4 | Longueur de raquette junior selon l'âge | jusqu'à 4 ans : 19" ; 5-6 : 21" ; 7-8 : 23" ; 25" : la phrase lue ne donne pas d'âge (« 9-10 ans » n'apparaît que dans un extrait de moteur : **non établi**) ; 11 ans et plus : 26". La taille de l'enfant prime | L0 (Wilson, non daté) | https://www.wilson.com/en-de/blogs/blog/how-to-choose-a-kids-tennis-racket | 2026-12-03 | « Kids ages 11 and up generally graduate to 26-inch rackets. » · « Kids who are tall for their age may want to go up a size » | Head : **429**, arrêt (F9) | — | confirmé (L0, non daté) |
| FB9 | Q6 | Échelle NTRP | de 1.5 (débutant) à 7.0 (joueur du circuit) ; le guide écrit « de 1.0 à 7.0 » | L0 (USTA, non daté, © 2026) | https://www.usta.com/en/home/coach-organize/tennis-tool-center/run-usta-programs/national/understanding-ntrp-ratings.html | 2026-12-03 | « An NTRP Rating is a numerical indicator of tennis-playing ability, from 1.5 (beginner) through 7.0 (touring pro) » | équivalence FFT : aucune grille trouvée | — | **divergent** avec le guide (1.0) ; équivalence FFT **introuvable** |
| FB10 | Q10 | Sabalenka : Blade v10, Luxilon ALU Power et Ace (sens non dit) ; « tension relevée par temps chaud », sans chiffre | — | L0 (Luxilon, « The Paris Heat Wave… Roland Garros Stringing Room », **non daté**, non signé) | https://luxilon.be/news/the-paris-heat-wave-inside-the-high-pressure-world-of-the-roland-garros-stringing-room | 2026-12-03 | « Aryna Sabalenka (Blade v10 \| Luxilon ALU Power & Ace): » | FB11 (Ace en travers) | — | confirmé pour les cordages, **date manquante** (F4/F11 : à dater avant d'écrire ; la page parle de Roland-Garros sans année) |
| FB11 | Q10 | Sabalenka : cadre de moule Blade V10, 18 × 20, qui « ne joue pas comme une Blade du commerce » et n'est pas vendu ; Ace en travers ; les 19 kg sont ceux du **testeur**, pas d'elle | — | L3 (Tennisnerd, J. Eriksson, « Sabalenka Personal Racquet Review », 14/11/2026 ; code de réduction d'un revendeur sur la page) | https://www.tennisnerd.net/?p=70633 | 2026-12-03 | « It just isn't sold at retail. » | FB10 | — | confirmé (pro stock de fait) ; tension de Sabalenka **introuvable** |
| FB12 | Q10 | Świątek a quitté la Tempo 298 pour la T-Fight 300 au début de 2024 | — | L3 (Tennis.com, « Baseline Staff », 22/09/2024) | https://www.tennis.com/news/articles/geared-up-iga-swiatek-sits-at-the-top-of-the-rankings-with-tecnifibre-and-on | 2026-12-03 | « decided to switch to the T-Fight 300 at the start of 2024 » | Tennis.com 04/07/2023 et 22/10/2023 (Tempo, finition « pro stock ») : antérieurs | — | confirmé : « Tempo » du guide **périmé** ; génération actuelle à dater |
| FB13 | Q10 | Cordage et tension de Świątek | « ~23 kg » au guide | — | recherche 2026-12-03 : seules des pages gabarits (blogs sans auteur) donnent 23-23,5 kg ; Tennis.com (3 articles) ne dit rien du cordage | 2026-12-03 | — | — | — | **introuvable** |
| FB14 | Q10, Q16 | Medvedev : Tecnifibre Dynacore 305 rouge et noire, 95 in², 18 × 19, alourdie vers 360 g ; boyau en montants, Razor Soft en travers ; environ 22 kg, « tension de référence » variable selon les conditions | ≈ 22 kg (49 lb) | L3 (Tennisnerd, J. Eriksson, profil publié le 10/02/2020, **mis à jour le 13/01/2026**) | https://www.tennisnerd.net/gear/racquets/pro-player-racquets/daniil-medvedev-tennis-racquet/4382 | 2026-12-03 | « Medvedev strings his racquets around 22 kg or 49 lbs. » · « it is a Tecnifibre Dynacore 305 with plenty of weight added » | FB15 (même auteur), FB16 (contredit le cordage) | — | confirmé (une source datée) ; « TF40 » et « 25-26 kg » du guide **divergents** |
| FB15 | Q10, Q16 | Medvedev sur Razor Soft, « dans le bas des 20 kg » | low 20s kg | L3 (Tennisnerd, J. Eriksson, « ATP Top 50 String Setups », 25/08/2026 ; feuilles de cordage, cordeurs, messages de joueurs) | https://www.tennisnerd.net/?p=68882 | 2026-12-03 | « is currently on Tecnifibre Razor Soft, down in the low 20s. » | FB14 (même auteur : non indépendant) | — | appui |
| FB16 | Q10, Q16, Q19 | Fiches d'une académie : Medvedev Razor Code / Ice Code ≈ 23 kg ; Rublev ALU Power Rough 24-25 kg ; Djokovic et Federer : voir FB41, FB40 | — | L3 (Mouratoglou Academy, « String tension for professional tennis players », 10/12/2024, non signé) | https://mouratoglou.com/en/coaching-corner/equipment-play-tennis/strings-professional-players | 2026-12-03 | « String: Tecnifibre Razor Code / Tecnifibre Ice Code (monofilament) » · « Tension: Approximately 23 kg » | contredit FB14 sur le cordage de Medvedev (2024 contre 2026) | — | confirmé comme source datée ; **dissensus** Medvedev à écrire comme tel ou à trancher par la date (FB14 plus récent) |
| FB17 | Q10 | Sinner : peinture Speed MP Auxetic, cadre dessous HEAD TGT 301.4 personnalisé ; Hawk Touch 1,30 intégral, environ 28 kg | ≈ 28 kg (61 lb) | L3 (Tennisnerd, J. Eriksson, profil publié le 03/10/2020, mis à jour le 04/05/2026) | https://tennisnerd.net/gear/racquets/pro-player-racquets/jannik-sinners-racquet/23204 | 2026-12-03 | « HEAD Speed MP Auxetic according to the paint, but what is actually underneath is a customized HEAD TGT 301.4. » | GT-F36 : 29 kg (Puntodebreak, 02/02/2026) : **dissensus** déjà consigné | — | confirmé (pro stock explicite) ; tension : dissensus 28/29 |
| FB18 | Q10 | Alcaraz : Babolat RPM Team 1,30, environ 25/23 kg ; cadre : « allegedly » une Pure Aero 98 du commerce, peut-être une Pure Aero VS repeinte | ≈ 25/23 kg | L3 (Tennisnerd, J. Eriksson : setups ATP du 25/08/2026 ; profil mis à jour le 17/11/2025) | https://www.tennisnerd.net/?p=68882 ; https://www.tennisnerd.net/gear/racquets/pro-player-racquets/carlos-alcaraz-racquet/26903 | 2026-12-03 | « Carlos Alcaraz has moved off RPM Blast onto Babolat RPM Team 1.30, generally strung around 25/23 kg in this data. » | GT-F36 (25 kg) ; profil : « he allegedly uses a stock Babolat Pure Aero 98! » | — | confirmé (cordage, tension) ; cadre **non établi** : réserve F4 obligatoire |
| FB19 | Q11 | La page « String Stiffness » de TWU ne compare pas cordage et raquette ; elle dit que deux tamis de même raideur jouent pareil | qualitatif | L1 (TWU, C. Lindsey, non daté) | https://twu.tennis-warehouse.com/learning_center/stringstiffness.php | 2026-12-03 | « If the stringbed stiffness is the same for two same model racquets, they should feel and play the same. » | recherche TWU et TW : la phrase du guide n'apparaît nulle part | — | phrase du guide **introuvable** |
| FB20 | Q11, Q14 | ITF : le cadre touche rarement la balle, ce sont les cordes ; la raideur du tamis compte plus que la tension elle-même ; la plupart des joueurs cordent entre 23 et 32 kgf | 23-32 kgf (50-70 lb) | L1 (ITF, fiche « Strings », R. Hepton, novembre 2019 ; PDF servi par world.tennis après redirection depuis itftennis.com) | https://www.world.tennis/media/2155/equipment-strings.pdf | 2026-12-03 | « Although players may focus on getting the best racket frame they can, it will rarely make contact with the ball. » · « It is the stiffness of the string bed rather than the actual string tension that is important. » | FB21 (TW, même idée) | — | confirmé ; **remplaçant possible** de la phrase TWU |
| FB21 | Q11 | TW : les cordes sont essentielles au jeu de la raquette | qualitatif | L2 (TW, « What Tennis Strings are Made of », non daté) | https://www.tennis-warehouse.com/learning_center/gear_guides/tennis_string/material_gauge_tension_explained.html | 2026-12-03 | « Strings are vital to how a racquet plays and performs. » | FB20 | — | confirmé (qualitatif) |
| FB22 | Q14 | Wilson : plages de première pose par matière ; polyester 2 lb (1 kg) plus bas que le nylon | nylon/boyau 50-60 lb (22,5-27 kg) ; hybride 46-56 lb (21-25,5 kg) ; polyester 44-54 lb (20-24,5 kg) | L0 (Wilson, mis à jour le 09/05/2024) | https://www.wilson.com/en-de/blogs/blog/what-string-tension-should-i-use-in-my-tennis-racket | 2026-12-03 | « Polyester: 44 - 54lbs (20 - 24.5kg) » · « Because polyester is a stiffer material, string 2lbs (1kg) looser than nylon » | CT-F18 (même page, 21/11) ; **incohérence interne** : plages décalées de 6 lb, conseil de 2 lb | — | confirmé comme conseil de marque ; la page contient une allégation santé (« to avoid arm injuries ») **non reprenable** (F7) |
| FB23 | Q14, Q16 | RacketStation : pour retrouver la sensation d'un multifilament, corder un polyester 2 à 3 kg plus bas | 2-3 kg | L2 (RacketStation, revendeur, non signé, mis à jour le 17/05/2026) | https://www.racketstation.co.uk/tennis/stringing/guides/tennis-string-tension-guide | 2026-12-03 | « you generally need to string it 2-3 kg lower » | contredit FB22 (1 kg) ; « ~10 % » du guide : aucune source | — | signal ; « ~10 % plus bas » **introuvable** |
| FB24 | Q14b | Rappel : la perte de tension la plus rapide a lieu à la pose et dans les premières heures | qualitatif | L1 | GT-F12 (même page que FB19) | 2026-12-03 | « The rate of tension loss is greatest when the racquet is first strung » (GT-F12, non relu mot pour mot ce jour) | — | — | repris de GT-F12 |
| FB25 | Q14b | Ashaway : raquettes cordées à 60 lb, non jouées : environ 13 % perdus sur les premiers jours par le polyester **et** par le synthétique ; 15,2 % (poly) et 17,3 % (synthétique) à 21 jours | ≈ 13 % | L0 (Ashaway, S. Crandall, non daté ; fabricant du MonoGut ZX testé) | https://www.ashawayusa.com/TennisTip9.php | 2026-12-03 | « The polyester and synthetic gut both lost about 13% during this period, while the MonoGut ZX lost 9.5%. » | CT-F7 (identique, 21/11) | — | confirmé (essai de fabricant, une raquette par cordage) |
| FB26 | Q14b | Essai USRSA reproduit par TW : un polyester perd 6 % de raideur de tamis en 24 h sans jouer | 69 → 65 RDC (6 %) | L3 (USRSA via TW, non daté) | https://tennis-warehouse.com/reviews/ubighit/ubighitreview.html | 2026-12-03 | « After 24 hours (no playing), stringbed stiffness measured 65 RDC units, representing a 6% tension loss. » | CT-F8 (9 % pour un multi et un synthétique) | — | confirmé ; « 10-15 % en 24 h pour les polyesters » **introuvable** et contredit |
| FB27 | Q15 | TW : en général, corde fine = plus de puissance et d'effet ; épaisse = plus de contrôle et de durabilité | qualitatif | L2 (idem FB21) | idem FB21 | 2026-12-03 | « In general, thinner string will provide more power and spin, while thicker strings provide more control and durability. » | contredit sur l'effet par FB29 | — | signal (formule de revendeur) |
| FB28 | Q15 | TWU : la jauge est un des éléments de la rigidité, avec la matière, la construction et la tension ; à raideur de tamis égale, même jeu (FB19) | qualitatif | L1 (TWU, C. Lindsey, « Why Is String Stiffness So Important To Power? », non daté) | https://twu.tennis-warehouse.com/learning_center/howstringworks.php | 2026-12-03 | « The material, construction, gauge, and tension are all elements of stiffness. » | FB19 | la base ignore la jauge dans l'indice (HY-F5) | confirmé |
| FB29 | Q15 | TWU rappelle que ses essais antérieurs concluaient que la jauge ne change rien à l'effet ; son étude ne teste pas la jauge | qualitatif | L1 (TWU, C. Lindsey, « Spin and Tennis String Movement », non daté) | https://twu.tennis-warehouse.com/learning_center/stringmovement.php | 2026-12-03 | « String gauge makes no difference to spin » | contredit FB27 | — | confirmé (conclusion de laboratoire rapportée) ; « plus de spin » en jauge fine **non établi** |
| FB30 | Q15 | L'article `jauge-cordage-tennis` (mis à jour le 23/10/2026) n'a aucun lien de source externe autre que sa photo, et pas de dossier dans `docs/redaction/` | constat | BASE (dépôt) | `public/blog/jauge-cordage-tennis.html` | 2026-12-03 | — | — | — | constat : ses effets de jauge ne peuvent pas servir de source au guide |
| FB31 | Q15 | TW : les jauges épaisses tiennent en général plus longtemps que les fines | qualitatif | L2 (TW, « Most Durable Tennis Strings », mis à jour en mai 2026) | https://www.tennis-warehouse.com/learning_center/gear_guides/tennis_string/Best_Durable_Strings.html | 2026-12-03 | « Players can also opt for thick gauges, which tend to hold up longer than their thinner counterparts. » | FB27 | — | signal (durabilité seule) |
| FB32 | Q16 | Tiafoe : Yonex PolyTour Pro 1,25, environ 19 kg | ≈ 19 kg | L3 (idem FB15, 25/08/2026) | https://www.tennisnerd.net/?p=68882 | 2026-12-03 | « Frances Tiafoe is way down at around 19 kg with Yonex PolyTour Pro 1.25. » | — | — | confirmé (une source datée) ; « ~20 kg » du guide à corriger en « environ 19 kg (août 2026) » |
| FB33 | Q16 | Rublev : Luxilon ALU Power Rough, 24 à 25 kg | 24-25 kg | L3 (idem FB16, 10/12/2024) | https://mouratoglou.com/en/coaching-corner/equipment-play-tennis/strings-professional-players | 2026-12-03 | « String: Luxilon Alu Power Rough » · « Tension: Between 24 and 25 kg » | Tennisnerd 25/08/2026 ne le cite pas | — | confirmé (une source datée) ; « ~23 kg » du guide **divergent** |
| FB34 | Q17 | Certains joueurs du circuit ajoutent 1 kg par temps chaud | +1 kg | L2 (idem FB23) | https://www.racketstation.co.uk/tennis/stringing/guides/tennis-string-tension-guide | 2026-12-03 | « Some touring players ask their stringer to add 1 kg in hot conditions to compensate. » | déjà cité par `cordage-tennis-chaleur` ; FB35 (sens identique) | — | signal ; « la plupart des pros, 0,5 à 1 kg » **introuvable** |
| FB35 | Q17 | Luxilon : par temps chaud, les joueurs de puissance relèvent souvent un peu leur tension de base | sans chiffre | L0 (idem FB10, non daté) | idem FB10 | 2026-12-03 | « To counteract the heat, power profiles often choose to slightly increase their baseline tension compared to cooler days, » | FB34 | — | confirmé (qualitatif, non daté) |
| FB36 | Q17 | Tecnifibre : ±1 kg selon le lieu (dehors / salle) et la météo | ±1 kg | L0 (Tecnifibre, Tecnimag, 30/04/2025 selon CT-F19) | https://www.tecnifibre.com/blogs/tecnimag/quelle-tension-pour-votre-cordage-nos-conseils | 2026-12-03 (rouverte : l'outil ne lit que le menu, corps non rendu) | — (extrait de CT-F19 et de `tension-cordage-hiver`, non relu ce jour) | CT-F19 (21/11) | — | repris de CT-F19, **non relu ce jour** |
| FB37 | Q18 | Babolat : l'hybride permet de profiter de deux cordages ; le mélange boyau-polyester reste le plus courant en hybride (sans dire le sens) ; 45 % du top 20 ATP et 65 % « de la WTA » | — | L0 (Babolat, 28/07/2020 ; chiffre sans source ni saison, HY-F31) | https://www.babolat.com/us/news-articles-blog-tennis-hybrid/tennis-hybrid.html | 2026-12-03 | « Hybrid allows players to benefit from two strings. » · « the blend of gut and polyester that is still the most common in hybrid stringing » | HY-F31 | — | confirmé comme allégation de marque datée ; « la plus courante chez les pros » pour poly en montants **introuvable** |
| FB38 | Q18 | Tennisnerd : 10 des 50 premiers ATP jouent du boyau en hybride, décrit avec un travers polyester | 10/50 | L3 (idem FB15, 25/08/2026) | https://www.tennisnerd.net/?p=68882 | 2026-12-03 | « 10 of the 50 players on this list are playing natural gut in a hybrid. » · « Pair it with a poly cross and you get a setup that keeps more control and spin » | FB37 | — | confirmé (une source datée) |
| FB39 | Q18, Q19 | Federer : boyau en montants, ALU Power Rough en travers | — | L3 (Tennis.com, J. Levey, « Winning Combination », 02/10/2009) | https://www.tennis.com/news/articles/winning-combination | 2026-12-03 | « He uses natural gut in his mains, and Luxilon Alu Power Rough in his crosses. » | HY-F37 (même page) ; HY-F38 (New Yorker 2014) ; FB40 | — | confirmé (carrière terminée : passé, date 2009) |
| FB40 | Q18, Q19 | Même article (2009) : à la finale ATP de Shanghai, tous les joueurs cordaient en hybride selon le cordeur Roman Prokes ; Mouratoglou (2024) : Federer « Wilson Natural Gut / Luxilon Big Banger Alu Power Rough (hybrid) », environ 26,5 / 25 kg | — | L3 (Tennis.com 02/10/2009 ; Mouratoglou 10/12/2024) | https://www.tennis.com/news/articles/winning-combination ; https://mouratoglou.com/en/coaching-corner/equipment-play-tennis/strings-professional-players | 2026-12-03 | « Every single one of them. » · « String: Wilson Natural Gut / Luxilon Big Banger Alu Power Rough (hybrid) » | FB39 | — | confirmé ; « Wilson Natural Gut » n'est nommé que par Mouratoglou (2024) |
| FB41 | Q19 | Djokovic (fiche d'académie) : boyau Babolat VS Team en hybride avec ALU Power Rough ; « 26 à 28 kg (59 lb en montants, 56 en travers) » | — | L3 (idem FB16, 10/12/2024) | https://mouratoglou.com/en/coaching-corner/equipment-play-tennis/strings-professional-players | 2026-12-03 | « String: Babolat VS Team Natural Gut Hybrid / Luxilon Big Banger Alu Power Rough » · « Tension: Between 26 and 28 kg (59 lbs up, 56 lbs across) » | FB42 ; **incohérence interne** : 56 lb ≈ 25,4 kg, hors de « 26 à 28 » | — | confirmé pour la composition ; sens montants/travers implicite (ordre de la fiche) ; tension à ne pas reprendre telle quelle |
| FB42 | Q19 | Djokovic : boyau / ALU Power Rough, environ 28 kg | ≈ 28 kg | L3 (idem FB15, 25/08/2026) | https://www.tennisnerd.net/?p=68882 | 2026-12-03 | « Djokovic is right there with him at roughly 28 kg too, on his natural gut/Luxilon Alu Power Rough hybrid. » | FB41 | — | confirmé ; « ALU Power » (sans Rough) et « VS Touch » du guide **divergents** (VS Team chez FB41, boyau non nommé chez FB42) |
| FB43 | Q19 | Le Luxilon 4G est dans les raquettes de Serena Williams (2013) | — | L3 (Tennis.com, J. Levey, « String Review: Luxilon 4G », 15/07/2013) | https://www.tennis.com/news/articles/string-review-luxilon-4g | 2026-12-03 | « the racquets of pros such as Serena Williams, Kei Nishikori, and Grigor Dmitrov » | FB44 | — | confirmé (2013) |
| FB44 | Q19 | Serena Williams est passée du boyau intégral à un hybride avec polyester | — | L3 (ESPN, M. Isaacson, 09/09/2015) | https://www.espn.com/espnw/news-commentary/article/13616431/us-open-how-serena-williams-found-new-level-success-coach-patrick-mouratoglou | 2026-12-03 | « switched racket strings, from old-school natural gut to a hybrid poly setup » | FB43 ; NYT (2012, sens montants/travers) : miroir newssniffer **403**, arrêt (F9) | — | confirmé ; sens et marque du boyau **introuvables** |
| FB45 | Q21 | TW : les polyesters sont les plus rigides et offrent le plus de contrôle, d'effet **et de durabilité** | qualitatif | L2 (TW, « Understanding Tennis String Stiffness », mis à jour en mai 2026) | https://www.tennis-warehouse.com/learning_center/gear_guides/tennis_string/understanding_string_stiffness.html | 2026-12-03 | « they do offer the most control, spin and durability » | FB31 ; aucune étude rigidité ↔ casse trouvée | — | contredit la FAQ « casse plus vite » |
| FB46 | Q21 | ITF : un cordage plus rigide produit des forces d'impact plus grandes | qualitatif | L1 (idem FB20) | https://www.world.tennis/media/2155/equipment-strings.pdf | 2026-12-03 | « From a scientific perspective, stiffer strings will generate larger impact forces » | — | — | confirmé ; **ne dit rien de la casse** |
| FB47 | Q12 (C9) | TWU : la rigidité d'un cordage s'exprime en livres de force nécessaires pour étirer la corde d'un pouce (rigidité dynamique, corde frappée rapidement), d'où l'unité lb/in | définition | L1 (TWU, C. Lindsey, « String Stiffness », non daté) | https://twu.tennis-warehouse.com/learning_center/stringstiffness.php | 2026-12-03 | « measured in units of how many pounds of force it takes to stretch the string one inch » | même définition déjà publiée dans `cordage-tennis-elbow` et `best-tennis-strings-for-tennis-elbow` (même page TWU) ; FB19 (même page) | unité des fiches de la base (lb/in) | confirmé |

#### Introuvable

- **Q5** : une source pour les plages de swingweight du guide (280-310 / 310-330 / 330-350 / 350+ kg·cm²).
- **Q6** : une grille FFT (ou fédérale) d'équivalence NTRP ↔ classement français.
- **Q10** : la tension de Sabalenka et celle de Świątek ; le cordage actuel de Świątek ; une source datée qui mette Medvedev sur une TF40.
- **Q11** : la phrase « selon TWU, le cordage peut avoir autant, voire plus d'impact qu'un changement de raquette ».
- **Q14** : la règle « ~10 % plus bas » en polyester ; l'exemple « 23-27 → 22-24 kg ».
- **Q14b** : « les polyesters perdent ~10-15 % dans les 24 h ».
- **Q15** : « plus de sensations » et « moins de confort » attribués à la jauge ; une mesure qui lie jauge fine et effet.
- **Q16** : une source pour « Medvedev ~26 kg » et « Rublev ~23 kg ».
- **Q17** : « la plupart des pros ajustent de 0,5 à 1 kg ».
- **Q18** : « poly en montants + boyau en travers, configuration la plus courante chez les pros ».
- **Q19** : la marque du boyau de Serena Williams et le sens de son hybride (source NYT 2012 non ouvrable, 403).
- **Q21** : une source pour « un cordage plus rigide casse plus vite ».
- Hors questions : une date pour la page Luxilon « Paris Heat Wave » (FB10, FB35).

#### Points glissants repérés

- **Familles de cadres** : leurs bornes viennent d'un seul revendeur (FB1), mal converties en grammes et modifiées pour les Traditional. Si on les garde, il faut les attribuer et les recopier telles quelles (onces, poids cordé pour les Modern Player's) ; sinon, s'en passer.
- **« RA 68+ »** : le même revendeur dit 68 sur une page et 69 sur une autre (FB3, FB4). Aucun seuil ne tient : passer par la distribution de la base.
- **Medvedev** : le guide lui prête une TF40 et 25-26 kg. Trois sources datées disent 22 à 23 kg (FB14-FB16) et ne s'accordent pas sur son cordage (boyau + Razor Soft en 2026, Razor Code + Ice Code en 2024). Écrire le plus récent avec sa date, ou le dissensus.
- **Świątek « Tempo »** : périmé depuis début 2024 (FB12).
- **Sabalenka « ~24 kg »** : aucune source. Les 19 kg de Tennisnerd sont la tension **du testeur** (FB11). Ne pas les lui prêter.
- **Djokovic** : son travers est un ALU Power **Rough** (FB41, FB42). La tension de la fiche Mouratoglou est incohérente en interne : 56 lb ≈ 25,4 kg (FB41).
- **« Poly en montants + boyau en travers, le plus courant chez les pros »** : les joueurs sourcés font l'inverse (FB38-FB42, FB14). Telle quelle, la phrase est fausse.
- **Alcaraz « stock »** : Tennisnerd écrit « allegedly » et évoque une Pure Aero VS repeinte (FB18). La réserve pro stock s'écrit quand même (F4).
- **Tennisnerd** est la source de la plupart des faits de joueurs. Il déclare une collaboration avec Toroline (HY-F24) et met des codes de réduction de revendeurs sur ses pages (FB11). Ses données de tension viennent de feuilles de cordage, de cordeurs et de messages de joueurs, sans nom (« a solid snapshot, not gospel », GT-F35). Il faut le citer avec sa date et ce caractère.
- **Allégations santé dans les sources** : Wilson (« to avoid arm injuries », FB22) et TW (« more harsh on your arm », FB4). Elles ne se reprennent pas (F7).
- **Plages Wilson** : la page dit à la fois « 1 kg plus bas » et des plages décalées de 6 lb (FB22). Citer l'une ou l'autre, en l'attribuant, jamais les deux comme une même règle.
- **NTRP** : l'échelle va de 1.5 à 7.0 selon l'USTA, pas de 1.0 (FB9).
- **Jauge** : la formule « fine = puissance et spin » est un revendeur (FB27). Le laboratoire dit le contraire pour l'effet (FB29). L'article `jauge-cordage-tennis` n'a pas de source (FB30) et ne peut pas servir d'appui.
- **FAQ rigidité et casse** : l'ITF établit des forces d'impact plus grandes (FB46), pas la casse. TW associe la rigidité à la durabilité (FB45).
- **Remplacer la phrase TWU par l'ITF (FB20)** : elle dit que le cadre touche rarement la balle, **pas** que le cordage pèse plus qu'un changement de raquette. Ne pas la surinterpréter.

#### Refus d'accès (F9)

- head.com (guide junior) : **429**, arrêt sans nouvel essai.
- newssniffer.co.uk (miroir de l'article du NYT sur Serena Williams, 2012) : **403**, arrêt.
- tecnifibre.com (Tecnimag) : page servie, mais l'outil ne lit que le menu ; aucun contournement.

---

## 3. Iconographie — `tsa-pigiste` (candidats) · `tsa-redacteur` (décision)

Voies (charte §4) : **1** photo à licence explicite · **2** visuel généré par
script · **3** illustration générée par l'outil MCP de Pierre (seulement s'il est
connecté). Le visuel qui sert le mieux le lecteur l'emporte. Pour la voie 3, le
rédacteur note ici le prompt employé, puis le recopie dans `CREDITS.md`.

Méthode : pages des photos ouvertes le 03/12/2026, licences lues ; précédents du site relus (`public/blog/images/CREDITS.md`, `scripts/blog-covers/build-covers.py`, qui produit les `couverture-*-fr/-en.webp` en 1200 × 630, aplat emerald, motif dessiné, titre incrusté). Aucun fichier téléchargé dans `public/`.

| # | Emplacement | Voie | Page de l'image ou prompt | Auteur | Licence (lue le) | Obligations | Risques (marque, personne, texte incrusté) | Décision du rédacteur |
|---|---|---|---|---|---|---|---|---|
| I1 | couverture FR (existante) | 1 | https://unsplash.com/photos/tennis-racket-and-balls-on-court-ItkYtYu9m30 (fichier `en-tete-raquette-balles-court.webp`) | Kingsley Mkpandiok (@iamkingsleey) | Unsplash License, « Free to use under the Unsplash License » (lue le 2026-12-03 ; publiée le 21/09/2026) | crédit « Photo : Kingsley Mkpandiok / Unsplash » (déjà en place, ligne CREDITS existante) | rendu 3D (Blender) selon la page, sans marque d'après la description ; fichier local mesuré **1200 × 630**, conforme à og:image || Retenue : couverture FR inchangée (og:image déjà 1200 × 630, crédit en place). |
| I2 | couverture EN, option A | 1 | même photo que I1 | idem | idem | crédit EN « Photo: Kingsley Mkpandiok / Unsplash » ; ajouter l'usage EN à la ligne de `CREDITS.md` | aucun nouveau ; inconvénient : les deux langues partagent la même vignette || Écartée : I3 distingue les deux pages dans les partages. |
| I3 | couverture EN, option B (préférée par le brief) | 2 | nouvelle entrée de `scripts/blog-covers/build-covers.py`, régénération ciblée `--only couverture-guide-materiel` (précédent : `couverture-montage-hybride-fr/-en.webp`, 23/11/2026) ; motif suggéré : silhouette de raquette générique, tamis et petite jauge de fermeté en cinq zones sans graduation chiffrée | Tennis String Advisor | Propriété TSA | ligne « Couvertures illustrées » dans `CREDITS.md` (police : Segoe UI sous Windows) ; paire FR/EN si l'on veut aussi distinguer le FR | titre incrusté (usage du script) : vérifier l'orthographe EN ; aucun chiffre || **Retenue** pour l'EN : `couverture-guide-materiel-en.webp`, nouveau motif `motif_racquet_gauge` (raquette générique + jauge cinq zones sans chiffre), `--only couverture-guide-materiel` ; vérifiée à l'œil (aucun logo, orthographe EN correcte) ; ligne CREDITS ajoutée. `motif_racquet` refactorisé sans changer ses sorties (régénération des couvertures « meilleures raquettes » : octets identiques, git propre). |
| I4 | couverture EN, option C | 1 | https://www.pexels.com/photo/close-up-photo-of-a-person-s-hand-touching-tennis-racket-strings-5730960/ | cottonbro studio | licence Pexels, page marquée « Free » (lue le 2026-12-03) | crédit conseillé « Photo : cottonbro studio / Pexels » ; recadrage 2:3 (4160 × 6240) vers 1200 × 630, à mentionner | une main (personne non identifiable a priori) ; marque du cadre **non vérifiée** : contrôle visuel obligatoire || Écartée (I3 suffit ; marque non vérifiée). |
| I5 | couverture EN, option D | 1 | https://unsplash.com/photos/a-close-up-of-a-tennis-racket-on-a-blue-surface-E0zwjUXdZtE | Cristina Anne Costello (lightupphotos) | Unsplash License (lue le 2026-12-03 ; publiée le 06/09/2020) | crédit « Photo : Cristina Anne Costello / Unsplash » | raquette ancienne, mot-clé « Prince » sur la page : **marque possiblement lisible**, à vérifier ; à écarter au moindre logo || Écartée (marque possiblement lisible). |
| I6 | couverture EN, option E | 1 | https://unsplash.com/photos/a-close-up-of-a-tennis-racket-on-a-table-I1VRbEHSpw0 | Jonathan Castañeda (@jonathecreator) | Unsplash License (lue le 2026-12-03 ; publiée le 14/09/2023) | crédit « Photo : Jonathan Castañeda / Unsplash » | marque de la raquette non vérifiée ; mots-clés « squash » : vérifier que c'est bien une raquette de tennis || Écartée (I3 suffit). |
| I7 | corps §3, visuel principal (FR et EN) | 2 | graphique SVG en barres « indice par famille au montage de référence (RA 64, 24 kg) », fond découpé en cinq paliers, pointillés à 32 et 35 ; précédents : `schema-chaleur-rigidite-familles-fr/-en.svg`, `scripts/blog-covers/build-rigidite-figures.mts` | Tennis String Advisor | Propriété TSA | légende « Schéma Tennis String Advisor, base au JJ/MM/AAAA » ; chiffres de Q12 (part A), aucun saisi à la main | aucun || **Retenue**, FR et EN, §3 : `scripts/blog-covers/build-guide-materiel-figures.mts` (bloc `familles`) : barres verticales de l'indice du cordage médian par famille, plage min-max, fond des 5 paliers, seuils 32 / 35 ; `--check` et EXPECTED. |
| I8 | corps §2, second visuel | 2 | histogramme SVG des RA publiés de la base, médiane marquée (valeurs Q8, part A) | Tennis String Advisor | Propriété TSA | légende datée | aucun || **Retenue**, FR et EN, §2 RA : même script (bloc `ra`), histogramme des 109 RA, médiane 64 en vert. |
| I9 | corps §3 (existant) | 2 | `schema-snapback-fr.svg` / `schema-snapback-en.svg` | Tennis String Advisor | Propriété TSA | rien de neuf | aucun || Gardé (FR) ; EN : `schema-snapback-en.svg`. |
| I10 | « Ce que jouent les pros » (facultatif) | 1 | aucun candidat ouvert ce jour : le brief n'en demande pas ; Wikimedia Commons reste la voie si le rédacteur en veut une (légende qui, où, quand) | — | — | — | joueur identifiable permis (charte §4, 23/11/2026) ; jamais présenté comme recommandant un produit || Pas de photo de joueur (non nécessaire). |

Recommandation : I1 pour le FR ; I3 pour l'EN (même famille visuelle que les couvertures récentes, aucun risque de marque) ; I4 à I6 seulement après contrôle visuel.

---

## 4. Questions ouvertes

- **Q-1** · de `tsa-redacteur` à l'orchestrateur (→ rédaction de `cordage-mono-vs-multifilament`) · 2026-12-03 — Cet article (FR, FAQ « À quelle tension faut-il corder un monofilament ? » et paire EN à vérifier) écrit « environ 10 % de moins » et « autour de 16 à 18 kg » : le dossier classe « ~10 % plus bas » **introuvable** (Q14, FB22-FB23). Le guide ne le reprend pas (il cite Wilson 1 kg et RacketStation 2-3 kg). Signalé, non corrigé (hors périmètre).
- **Q-2** · de `tsa-redacteur` à l'orchestrateur · 2026-12-03 — G5 (`cordage-tennis-elbow` FR/EN : médianes 220 / 162,9 datées du 23/10) et G6 (`montage-hybride-cordage-tennis` FR/EN : « 62 des 180 ») restent à corriger ailleurs ; le guide cite 63 des 180 et les médianes du jour.
- **Q-3** · de `tsa-redacteur` à `tsa-core` · 2026-12-03 — D-A1 / D-A2 (Solinco Confidential, Tour Bite) : non cités dans le guide (ni nom ni indice) tant que la valeur de fiche n'est pas instruite.

---

## 5. Fact-check final — `tsa-pigiste`

*Fichier de travail à reverser au §5 du dossier `docs/redaction/guide-materiel-tennis-bras.md` par l'orchestrateur (tsa-acquisition écrit le §6 en parallèle, je n'ai pas touché au dossier). Worktree `redac-guide-materiel`, tête `7e74c4e`. Articles lus en entier, FR et EN, y compris head, JSON-LD Article et FAQPage, `<title>` des SVG, alt et légendes ; diffs des trois liens entrants (`git diff 5751bcc`).*

*Contrôles rejoués ce jour : `faits-base.mts` (sortie identique octet pour octet à `sortie.txt` : base inchangée entre `5751bcc` et `7e74c4e`, `git diff --stat` vide sur `src/data` et `src/lib`) ; `build-guide-materiel-figures.mts --check` (4 OK) ; `redaction:valeurs` sur le dossier (30/0, exit 0) et sur le bloc complété ci-dessous (35/0, exit 0). Script d'appoint non versionné : `scripts/redaction/tmp-guide-materiel/fc-extra.mts` (ids et RA des gammes Boom, EZONE, Pure Drive ; jauges des cordages cités).*

*Sources de joueurs rouvertes ce jour (WebFetch, 2026-12-03) : Tennisnerd `?p=68882` (25/08/2026), `?p=70633` (14/11/2026), profil Medvedev (mis à jour le 13/01/2026), profil Sinner (mis à jour le 04/05/2026) ; Mouratoglou (10/12/2024) ; Tennis.com Świątek (22/09/2024), « Winning Combination » (02/10/2009), « Luxilon 4G » (15/07/2013) ; ESPN (09/09/2015). Rouverte aussi : TWU « Spin and Tennis String Movement » (snapback, jauge). Tous les extraits cités dans FB10-FB44 se retrouvent, avec deux nuances (C5, C6).*

---

### Valeurs produit (contrôle automatique)

Bloc **complété** : les 30 lignes du rédacteur sont gardées telles quelles ; **5 lignes ajoutées** pour les bornes des « repères de gamme » (§2 RA, FR et EN : « Head Boom de RA 62 à 64 », « EZONE de 63 à 68 », « Pure Drive de 67 à 72 »), affichées mais non recopiées. À substituer au bloc actuel du §5 du dossier.

```valeurs-produit
# sujet                                   | champ           | valeur citée | où
# Valeurs identiques FR et EN (EN : point décimal, « sq in »). Indices de cordage « au montage de référence » :
# contrôlés sur head-boom-team-2024 (RA 64 publié = DEFAULT_RACQUET_RA), à 24 kg.
raquette babolat-pure-drive-standard      | ra              | 69           | §2 familles, §2 RA
raquette head-titanium-tis6               | ra              | 71           | §2 RA
raquette wilson-blade-104-v10             | tamis           | 104          | §2 familles (catégorie Tweener)
raquette head-boom-team-2024              | poids           | 275          | FAQ débutant
raquette head-boom-team-2024              | tamis           | 102          | FAQ débutant
raquette head-boom-team-2024              | ra              | 64           | FAQ débutant
raquette yonex-ezone-105                  | poids           | 275          | FAQ débutant
raquette yonex-ezone-105                  | tamis           | 105          | FAQ débutant
raquette yonex-ezone-105                  | ra              | 64           | FAQ débutant
raquette head-gravity-mp                  | ra              | 57           | §2 RA bas
raquette head-gravity-mp-l                | ra              | 57           | §2 RA bas
raquette head-prestige-classic            | ra              | 57           | §2 RA bas
raquette wilson-clash-100-v2              | ra              | 57           | §2 RA bas
raquette wilson-clash-100l-v3             | ra              | 57           | §2 RA bas
raquette wilson-clash-100-pro-v2          | ra              | 57           | §2 RA bas
raquette head-prestige-pro                | ra              | 58           | §2 RA bas
raquette wilson-clash-98-v2               | ra              | 58           | §2 RA bas
raquette yonex-ezone-100                  | ra              | 68           | §2 repères (EZONE 100 (2025))
cordage toroline-o-toro                   | rigidite        | 165,7        | §3 exemples
cordage toroline-a5                       | rigidite        | 204,6        | §3 exemples
cordage restring-zero                     | rigidite        | 210          | §3 exemples
cordage solinco-mach-10                   | rigidite        | 222,3        | §3 exemples
cordage wilson-nxt                        | rigidite        | 173,7        | FAQ boyau
cordage tecnifibre-nrg2                   | rigidite        | 164          | FAQ boyau
rcs head-boom-team-2024 + toroline-o-toro @ 24   | rcs  | 25           | §3 exemples
rcs head-boom-team-2024 + toroline-a5 @ 24       | rcs  | 29           | §3 exemples
rcs head-boom-team-2024 + restring-zero @ 24     | rcs  | 30           | §3 exemples
rcs head-boom-team-2024 + solinco-mach-10 @ 24   | rcs  | 31           | §3 exemples
rcs head-boom-team-2024 + wilson-nxt @ 24        | rcs  | 26           | FAQ boyau
rcs head-boom-team-2024 + tecnifibre-nrg2 @ 24   | rcs  | 25           | FAQ boyau
# Ajouts du fact-check (2026-12-03) : bornes des repères de gamme, §2 RA, FR et EN
raquette head-boom-mp-2024                | ra              | 62           | §2 repères (borne basse Boom)
raquette head-boom-pro-2024               | ra              | 64           | §2 repères (borne haute Boom)
raquette yonex-ezone-98                   | ra              | 63           | §2 repères (borne basse EZONE)
raquette babolat-pure-drive-98            | ra              | 67           | §2 repères (borne basse Pure Drive)
raquette babolat-pure-drive-rg            | ra              | 72           | §2 repères (borne haute Pure Drive)
# Médianes de famille, distribution des RA et indices du polyester médian selon le RA et la tension : contrôlés par
# `npx --yes tsx scripts/blog-covers/build-guide-materiel-figures.mts --check` (EXPECTED), pas par cet outil.
# Hors outil (aucun champ) : jauges 1,23 / 1,25 / 1,23 mm d'O-Toro, A5, ReString Zero, relues dans S par fc-extra.mts (conformes).
```

Sortie de `npm run redaction:valeurs -- scripts/redaction/tmp-guide-materiel/fact-check-s5.md` (pigiste, 2026-12-03 ; même outil, même base que la commande sur le dossier) :

```
  OK    raquette babolat-pure-drive-standard | ra | 69
  OK    raquette head-titanium-tis6 | ra | 71
  OK    raquette wilson-blade-104-v10 | tamis | 104
  OK    raquette head-boom-team-2024 | poids | 275
  OK    raquette head-boom-team-2024 | tamis | 102
  OK    raquette head-boom-team-2024 | ra | 64
  OK    raquette yonex-ezone-105 | poids | 275
  OK    raquette yonex-ezone-105 | tamis | 105
  OK    raquette yonex-ezone-105 | ra | 64
  OK    raquette head-gravity-mp | ra | 57
  OK    raquette head-gravity-mp-l | ra | 57
  OK    raquette head-prestige-classic | ra | 57
  OK    raquette wilson-clash-100-v2 | ra | 57
  OK    raquette wilson-clash-100l-v3 | ra | 57
  OK    raquette wilson-clash-100-pro-v2 | ra | 57
  OK    raquette head-prestige-pro | ra | 58
  OK    raquette wilson-clash-98-v2 | ra | 58
  OK    raquette yonex-ezone-100 | ra | 68
  OK    cordage toroline-o-toro | rigidite | 165,7
  OK    cordage toroline-a5 | rigidite | 204,6
  OK    cordage restring-zero | rigidite | 210
  OK    cordage solinco-mach-10 | rigidite | 222,3
  OK    cordage wilson-nxt | rigidite | 173,7
  OK    cordage tecnifibre-nrg2 | rigidite | 164
  OK    rcs head-boom-team-2024 + toroline-o-toro @ 24 | rcs | 25
  OK    rcs head-boom-team-2024 + toroline-a5 @ 24 | rcs | 29
  OK    rcs head-boom-team-2024 + restring-zero @ 24 | rcs | 30
  OK    rcs head-boom-team-2024 + solinco-mach-10 @ 24 | rcs | 31
  OK    rcs head-boom-team-2024 + wilson-nxt @ 24 | rcs | 26
  OK    rcs head-boom-team-2024 + tecnifibre-nrg2 @ 24 | rcs | 25
  OK    raquette head-boom-mp-2024 | ra | 62
  OK    raquette head-boom-pro-2024 | ra | 64
  OK    raquette yonex-ezone-98 | ra | 63
  OK    raquette babolat-pure-drive-98 | ra | 67
  OK    raquette babolat-pure-drive-rg | ra | 72

35 valeur(s) contrôlée(s), 0 écart(s)
exit 0
```

Une fois le bloc reversé au dossier, `npm run redaction:valeurs -- docs/redaction/guide-materiel-tennis-bras.md` doit donner la même sortie (35/0) : à rejouer par l'orchestrateur après fusion du §5.

*Rejoué par `tsa-redacteur` le 2026-12-03, après la passe finale (étape 5) : `npm run redaction:valeurs -- docs/redaction/guide-materiel-tennis-bras.md` donne la sortie ci-dessus à l'identique, « 35 valeur(s) contrôlée(s), 0 écart(s) », exit 0 ; `build-guide-materiel-figures.mts --check` : 4 OK. Aucune valeur produit touchée par la passe finale.*

`npx --yes tsx scripts/blog-covers/build-guide-materiel-figures.mts --check` (2026-12-03) :

```
  OK    public/blog/guide-materiel-tennis.html : graphique « ra » conforme à la base
  OK    public/blog/guide-materiel-tennis.html : graphique « familles » conforme à la base
  OK    public/en/blog/how-to-choose-tennis-equipment.html : graphique « ra » conforme à la base
  OK    public/en/blog/how-to-choose-tennis-equipment.html : graphique « familles » conforme à la base
```

---

### Affirmations

Sauf mention, chaque ligne vaut pour la FR et l'EN (même fait, mêmes chiffres ; conversions lb recalculées : 19 kg = 41,9 lb, 20 = 44,1, 22 = 48,5, 23 = 50,7, 24 = 52,9, 25 = 55,1, 26 = 57,3, 28 = 61,7 ; 2-3 kg = 4,4-6,6 lb ; « 49 lb » pour Medvedev est le chiffre de la source elle-même). « JSON » = la même phrase dans le FAQPage, vérifiée identique mot pour mot à la FAQ visible (7 questions, FR et EN).

| # | Phrase de l'article (FR · EN) | Fait n° | Conforme | Correction demandée |
|---|---|---|---|---|
| A1 | Chapeau : ordre raquette → famille → tension dans la plage du cadre → indice et palier | méthode (§1 brief) ; paliers `getStringRecommendation` | oui | — |
| A2 | Chapeau : « Le cordage pèse plus que le cadre. » · « The string weighs more than the frame. » puis 31 / 25 / 17 à RA 64 / 24 kg | FA5 ; FA6 (5 points de RA 57 à 72 contre 14 de boyau à polyester) | oui sur le fond ; la phrase seule est générale | **C1** (mineure) |
| A3 | Chapeau : RA 57 → 28, RA 69 → 32 ; RA de 57 à 72, médiane 64 ; 0,5 point par kg | FA5, FA6, FA9, FA4 | oui | — |
| A4 | Chapeau : valeurs de la base au 3 décembre 2026, formule du configurateur, réglages de joueurs datés | FA1, FA9, FA33 ; F11 | oui | — |
| A5 | NTRP de 1.5 à 7.0 (USTA) ; FR seule : aucune grille officielle vers le classement français | FB9 ; Q6 introuvable | oui | — |
| A6 | Swingweight renseigné pour 26 des 140 ; deux pages du même revendeur, deux grilles | FA28 ; FB5, FB6 | oui | — |
| A7 | Familles : « leurs bornes … varient d'une source à l'autre » · « change from one source to the next » | FB1-FB4 : un seul revendeur, des bornes qui varient d'**une page à l'autre** chez lui | partiel | **C7** (mineure) |
| A8 | Tableau des familles (Puissance 14, 100-115 in², 225-300 g, RA méd. 68 ; Tweener 24, 97-104, 280-300, 65 ; Joueur moderne 31, 98-100, 280-315, 66 ; Contrôle 29, 95-100, 280-320, 62 ; Légère 9, 100-107, 265-280) ; 29 juniors, 4 « joueur classique » 93-98 in², 305-320 g ; total 140 | FA24 ; somme 14+24+31+29+9+4+29 = 140 | oui | — |
| A9 | Exemples du tableau rangés dans la bonne famille de la base (Pure Drive Standard et Ti.S6 Puissance, Blade 104 v10 et Clash 100 v2 Tweener, EZONE 98 et TF40 305 Joueur moderne, Pro Staff 97 v14 et TF40 315 Contrôle, Boom Team et EZONE 105 Légère) | FA16-FA23, FA29-FA30 ; `fc-extra.mts` | oui (G1 soldé) | — |
| A10 | « Les fiches ne disent pas toujours si le poids est cordé ou non » | G4, FA16 | oui | — |
| A11 | 98 ou 100 : « C'est la question la plus fréquente entre deux raquettes proches » · « the most common question » | aucun : signal Google du comité (W49-3), pas une mesure | **non** | **C2** (moyenne : superlatif sans donnée, charte §5) |
| A12 | 42 raquettes 97-98 in², RA méd. 64 (35 publiés), 305 g ; 62 de 100 in², RA méd. 66 (50), 295 g ; « une description de notre catalogue, pas une loi du tamis » | FA27 | oui | — |
| A13 | Poids, équilibre, swingweight : définitions qualitatives ; aucun des trois n'entre dans l'indice | FA1 (formule sans poids ni équilibre) ; définitions générales, inchangées depuis la version précédente | oui | — |
| A14 | Manches Wilson 0 à 5, 4 à 4 5/8 pouces ; 2 femmes, 3 hommes ; plus petite dans le doute, surgrip | FB7 | oui | — |
| A15 | Longueurs junior Wilson 19 / 21 / 23 / 26 pouces ; « la taille de l'enfant prime sur son âge » · « matters more than age » | FB8 (« Kids who are tall for their age may want to go up a size ») | oui (25" écarté à juste titre) ; « prime » légèrement plus fort que la source | **C8** (mineure) |
| A16 | « rigide » à partir de RA 68 sur une page de TW, 69 sur une autre | FB3, FB4 | oui | — |
| A17 | RA publié pour 109 des 140, 57 à 72, médiane 64 ; 31 autres = 29 juniors + deux Blade v10 ; RA 64 par défaut | FA9, FA10 | oui | — |
| A18 | 0,34 point par point de RA ; poly médian 216,6 à 24 kg : RA 57 → 28 (standard), 64 → 31 (ferme), 69 (Pure Drive Standard (2025)) → 32, 72 → 33 | FA2, FA5, FA8 ; `--check` | oui | — |
| A19 | Ti.S6 (RA 71) : poly médian 33 (ferme), multi médian 27 (standard) ; « c'est encore le cordage qui fait le plus d'écart » | FA8 (6 points de cordage contre 2 de RA 64 → 71) | oui | — |
| A20 | Listes RA 57 (6 cadres) et RA 58 (2), Clash 100 Pro **V3** liée à l'id `-v2` | FA12, FA13, FA14 | oui | — |
| A21 | Repères : Boom 62-64, EZONE 63-68 (68 pour l'EZONE 100 (2025)), Pure Drive 67-72 | FA15 ; bloc (5 lignes ajoutées) | oui | — |
| A22 | Essayer une raquette : noter cordage et tension, comparer l'indice des deux montages | méthode ; renvoi `comparer-deux-montages-cordage-tension` | oui | — |
| A23 | Réserve pro stock (modèle ancien ou personnalisé, peint aux couleurs du modèle courant) | F4 ; FB11, FB14, FB17 | oui | — |
| A24 | Sabalenka : Tennisnerd 14/11/2026, moule Blade v10, 18 × 20, non vendu dans le commerce, « Luxilon Ace » en travers ; tension : aucune source | FB11 rouvert : « It sits in a Wilson Blade V10 mold with an 18×20 pattern » ; « It just isn't sold at retail » ; « she uses Ace in the crosses » ; 19 kg = cordage du testeur | oui ; « Luxilon » vient de FB10 (Luxilon, non daté), pas de Tennisnerd | **C6** (mineure) |
| A25 | Świątek : Tempo 298 → T-Fight 300 au début de 2024 (Tennis.com, 22/09/2024) ; cordage et tension : aucune source | FB12 rouvert (« formerly been using her signature Tempo 298 racquet » ; « switch to the T-Fight 300 at the start of 2024 ») ; FB13 | oui | — |
| A26 | Medvedev : Tennisnerd (13/01/2026), ancien modèle, Dynacore 305 de 95 in² alourdie vers 360 g, non une TF40 | FB14 rouvert (« Updated 13th January, 2026 » ; « Tecnifibre Dynacore 305 with plenty of weight added to get it up close to 360 grams » ; « 95 sq inches, not 98 as the later models ») ; la page ne parle pas de TF40 : « et non une TF40 » est la correction de l'ancien guide | oui | — |
| A27 | ITF (novembre 2019) : le cadre touche rarement la balle, ce sont les cordes ; la raideur du tamis plus que la tension | FB20 | oui | — |
| A28 | « C'est aussi pourquoi le cordage pèse lourd dans l'indice RCS. » · « That is also why the string weighs heavily in the RCS index. » | FA1 donne les poids (0,4 cordage, 0,4 cadre, 0,2 tension), aucune source ne dit que la formule a été construite d'après l'ITF | **non** (lien de cause sans fait) | **C3** (moyenne) |
| A29 | Unité lb/in : « la force qu'il faut pour étirer la corde d'un pouce à l'impact » | aucune ligne du §2 ; même définition déjà publiée dans `best-tennis-strings-for-tennis-elbow` (EN), sourcée TWU par son dossier | oui sur le fond, non rattaché ici | **C9** (mineure : rattacher) |
| A30 | Tableau des familles (7 / 45 / 16 / 103 fiches ; 95 / 162 / 180 / 216,6 lb/in ; 17 très confortable / 25 standard / 27 standard / 31 ferme ; étendues 17-18, 22-26, 25-27, 24-38) | FA34-FA37 ; `--check` | oui | — |
| A31 | 180 cordages ; 63 alignés sur TWU, aucun boyau ; les hybrides ne forment pas une famille | FA33, FA50, FA37, G3 | oui | — |
| A32 | Légende et `<title>` SVG des familles : « pas toutes des mesures de laboratoire (aucune pour le boyau) » ; seuils 32 / 35 | FA37, FA50, `ARM_ALERT_RCS` | oui (G2 respecté : jamais « mesuré ») | — |
| A33 | 14 points entre boyau et polyester médians, 5 entre RA 57 et RA 72 ; polyesters de 24 à 38 ; 32 vers 225 lb/in, 35 vers 253 lb/in | FA5, FA6, FA8, FA34, FA7 | oui | — |
| A34 | TW (revendeur) : polyesters, les plus rigides, le plus de contrôle, d'effet et de durabilité | FB45 | oui (attribué) | — |
| A35 | `cordage-mono-vs-multifilament` tranche par trois questions (casse, geste, confort) ; multi 25 et boyau 17 sous le poly médian 31 | article relu (§ « trois questions ») ; FA5 | oui | — |
| A36 | « Quatre polyesters souvent cités par les joueurs sur les forums » · « players often mention on forums » | signaux W49-1 : A5, O-Toro, ReString Zero cités sur plusieurs types de sources ; **Mach-10 seulement dans une vidéo YouTube** (Rackets & Runners), aucun fil de forum ; « souvent » non mesuré | **non** | **C4** (mineure) |
| A37 | O-Toro 1,23 mm, 165,7 †, 25 standard, « loin sous la médiane des polyesters » ; A5 1,25 mm, 204,6 †, 29 ; ReString Zero 1,23 mm, 210 sans mesure indépendante, 30 ferme ; Mach-10 222,3 †, 31 ferme | FA40, FA41, FA44, FA45 ; bloc ; jauges relues (`fc-extra.mts`) ; avis de rang seulement sur une valeur † (F7 « Mesuré », G8 respecté) | oui | — |
| A38 | Confidential et Tour Bite non cités (D-A1, D-A2) | Q-3 | oui | — |
| A39 | 17 cordages triés par indice dans `cordage-tennis-elbow` · `best-tennis-strings-for-tennis-elbow` | titres et cartes des deux articles (« 17 cordages », « 17 strings ») | oui ; ancres « cordage et tennis elbow » / « strings and tennis elbow » : reprennent le titre de l'article, pas « pour tennis elbow » | — |
| A40 | Selon TWU, matière, construction, jauge et tension sont des éléments de la rigidité | FB28 | oui | — |
| A41 | Ashaway : un polyester et un synthétique ont perdu chacun environ 13 % les premiers jours, sans jouer | FB25 (et CT-F7) | oui | — |
| A42 | Snapback : « plus prononcé avec les polyesters, qui glissent mieux les uns sur les autres, est en grande partie responsable de l'effet » · « accounts for much of the spin » | TWU rouvert (stringmovement.php, C. Lindsey, non daté) : « polyester strings tend to move farther » ; le retour des montants « would cause more spin » (hypothèse testée par l'auteur) ; montage-hybride F26 (mécanisme). « En grande partie » : aucune part chiffrée | partiel | **C10** (mineure) |
| A43 | Jauge : n'entre pas dans l'indice ; TW, jauges épaisses plus durables ; TWU, ses essais concluaient que la jauge ne change rien à l'effet | FA1, FB31, FB29 (rouvert : rangé par TWU parmi les conclusions antérieures, la question est ensuite rouverte : « Gauge? ») | oui (« concluaient » au passé rend la nuance) | — |
| A44 | Tension : 0,5 point par kg ; poly médian RA 64 : 29 à 20 kg, 30 à 22, 31 à 24, 32 à 26 | FA4, FA5, FA8 | oui | — |
| A45 | Wilson (09/05/2024) : nylon et boyau 22,5-27 kg, hybride 21-25,5, polyester 20-24,5 ; « 1 kg sous le nylon selon la même page » | FB22 (dont l'incohérence interne : plages décalées de 2,5 kg, conseil de 1 kg) | oui, chaque chiffre est exact et attribué ; le lecteur voit deux consignes Wilson qui ne concordent pas | **C11** (mineure) |
| A46 | RacketStation (17/05/2026) 2 à 3 kg ; « Aucune règle en pourcentage n'a de source » · « No percentage rule has a source » | FB23 ; Q14 « introuvable » | oui sur le fond ; la forme absolue dépasse le dossier (introuvable ≠ inexistant) | **C12** (mineure) |
| A47 | Tiafoe : environ 19 kg, PolyTour Pro 1,25 (Tennisnerd, 25/08/2026) | FB32 rouvert : « around 19 kg with Yonex PolyTour Pro 1.25 » | oui | — |
| A48 | Medvedev : environ 22 kg, boyau en montants, Razor Soft en travers (13/01/2026) ; Mouratoglou (10/12/2024) Razor Code ou Ice Code vers 23 kg | FB14, FB16 rouverts (« Approximately 23 kg ») ; FB15 (« low 20s », 25/08/2026) concorde | oui | — |
| A49 | Rublev : 24 à 25 kg, ALU Power Rough (Mouratoglou, 10/12/2024) | FB33 rouvert (« Between 24 and 25 kg ») | oui | — |
| A50 | Djokovic : environ 28 kg, hybride boyau / ALU Power Rough (Tennisnerd, 25/08/2026) | FB42 rouvert (« roughly 28 kg too, on his natural gut/Luxilon Alu Power Rough hybrid ») | oui | — |
| A51 | Caractère des relevés Tennisnerd (feuilles de cordage, cordeurs, messages de joueurs, sans nom ; codes de réduction) | rouvert : « I piece this together from stringing sheets, chats with stringers, the odd DM from a player » ; FB11 | oui | — |
| A52 | Certains joueurs du circuit +1 kg par temps chaud (RacketStation, 17/05/2026) ; aucune source n'en fait la règle | FB34 ; Q17 introuvable | oui | — |
| A53 | Hybride : un cordage en montants, un autre en travers, deux polyesters différents compris ; Babolat (28/07/2020) boyau + polyester le plus courant en hybride, sans le sens | FB37 ; HY (définition du site) | oui | — |
| A54 | 10 des 50 premiers ATP jouent du boyau en hybride, décrit avec un travers polyester (25/08/2026) | FB38 rouvert | oui | — |
| A55 | Federer : boyau en montants, ALU Power Rough en travers (Tennis.com, 02/10/2009) | FB39 rouvert | oui | — |
| A56 | Djokovic : Mouratoglou nomme un boyau Babolat VS Team | FB41 rouvert (« Babolat VS Team Natural Gut Hybrid ») | oui | — |
| A57 | Serena Williams : 4G en 2013 (Tennis.com) ; FR : « était passée du boyau intégral à un hybride avec du polyester **en 2015** (ESPN) » · EN : « had moved … **by** 2015 » | FB43 rouvert ; FB44 rouvert : l'article est du 09/09/2015, il ne date pas le changement et le place dans la période de son retour (après l'embolie pulmonaire), antérieure à 2015 | FR **non** (date du changement prêtée à l'article) ; EN oui | **C5** (moyenne : FR et EN ne disent pas la même chose) |
| A58 | §6 : indice calculé de RA, rigidité, tension ; paliers < 20 / 20-24 / 25-29 / 30-34 / ≥ 35 | FA1 ; `getStringRecommendation` | oui | — |
| A59 | Alerte bras dès 35, dès 32 si la case « Bras sensible ou douleur au coude / à l'épaule » est cochée ; second critère = score de confort calculé à partir de la note de confort du cordage quand elle existe | `ARM_ALERT_RCS` (`src/lib/advanced-rcs.ts` l. 139) ; libellés `ARM_SENSITIVE_LABEL` / `_EN` (`src/app/configurator/page.tsx` l. 45, 49), recopiés à l'identique ; second filet `armRisk` l. 420-422 (55 / 45, « seulement si la note de confort existe ») | oui | — |
| A60 | « ni un traitement ni un avis médical » ; douleur persistante → professionnel de santé | F7 | oui | — |
| A61 | « Ce qui fait bouger l'indice » : 0,34 / ~1,1 par 10 lb/in / 0,5 par kg ; n'entrent pas : poids, équilibre, manche, plan, jauge | FA1-FA4 | oui | — |
| A62 | « Ce que pèse chaque changement » : 31 → 25 → 17 ; RA 69 → 57 : 32 → 28 ; 24 → 20 kg : 31 → 29 | FA5 | oui | — |
| A63 | §7 : règle « autant de fois par an que de fois par semaine » sans origine mesurée ; TWU, le polyester perd plus que le nylon, qui perd plus que le boyau ; EN date « (2013) » ; FR seule : mesures en impacts sur banc, perte du simple au double d'un polyester à l'autre | section inchangée depuis `5751bcc` (FR, fact-checkée par `combien-de-temps-dure-un-cordage`, CT-F21, CT-F24) ; date EN : TWU « Go Dead » partie 1, 21/03/2013 (CT-F1, GT-F10) | oui | — |
| A64 | FAQ « plus rigide casse plus vite ? » (+ JSON) : aucune source ; TW, polyesters les plus durables, jauges épaisses plus durables | FB45, FB31 ; Q21 | oui | — |
| A65 | FAQ débutant (+ JSON) : 18 adultes « débutant », 225-285 g (méd. 267,5), 100-115 in² (méd. 106) ; Boom Team 275 g, 102 in², RA 64 ; EZONE 105 275 g, 105 in², RA 64 ; « classement de notre base » | FA32, FA29, FA30 ; bloc | oui | — |
| A66 | FAQ polyester (+ JSON) : Wilson 1 kg (mai 2024), RacketStation 2-3 kg (mai 2026), 0,5 point par kg | FB22, FB23, FA4 | oui | — |
| A67 | FAQ boyau (+ JSON) : « Sur l'indice de fermeté, oui » ; boyau médian 95 → 17 très confortable ; les sept donnent 17 ou 18 ; NXT 173,7 → 26, NRG2 164 → 25 standard ; aucune rigidité de boyau mesurée | FA37, FA47, FA48 ; bloc ; G9 respecté | oui (confort dit par le palier, F7) | — |
| A68 | FAQ 16 × 19 (+ JSON) : le plan n'entre pas dans l'indice | FA1 | oui | — |
| A69 | FAQ pro stock (+ JSON) : Sinner, peinture Speed MP Auxetic, HEAD TGT 301.4 personnalisée (Tennisnerd, mai 2026) | FB17 rouvert (« Updated 4 May 2026 ») | oui | — |
| A70 | FAQ manche (+ JSON) | FB7 | oui | — |
| A71 | « Par où commencer » : confort avant contrôle → multi ou boyau, bas de plage ; casse → polyester, 24 à 38 ; geste rapide, contrôle → polyester ou hybride boyau-polyester ; changer de raquette → garder cordage et tension | FA34-FA37, FB45, FB38 ; conditions de préférence, jamais de santé (F7) | oui | — |
| A72 | Sources : « pages ouvertes le 3 décembre 2026 » ; dates de chaque page | FB (toutes consultées le 2026-12-03) | oui | — |
| A73 | Cartes : 140 raquettes, 180 cordages (état au 3 décembre 2026) | FA9, FA33 | oui | — |
| A74 | Histogramme RA (`<title>` FR et EN) : effectifs 57:6 … 72:3 | FA11 ; `--check` | oui | — |
| A75 | Couverture FR : alt « Image de synthèse » ; légende « Photo : Kingsley Mkpandiok / Unsplash » | I1 (rendu 3D selon la page Unsplash) | préexistant, permis par la charte (légende « Photo » ou « Illustration ») ; l'alt est exact | **C13** (suggestion, non bloquante) |
| A76 | Couverture EN : « Illustration: Tennis String Advisor » ; alt décrit raquette générique, jauge cinq zones, titre | I3 | oui | — |
| A77 | Trois liens entrants (`cordage-mono-vs-multifilament` §09, `polyester-vs-multifilament-strings`, `tennis-string-tension-guide`) | `git diff 5751bcc` : une phrase de renvoi chacun, aucun chiffre, aucun fait | oui | — |

**Bilan : 77 affirmations (ou groupes d'affirmations portant le même fait) ; 64 conformes sans réserve ; 12 avec correction (C1-C12, dont 3 moyennes : C2, C3, C5) ; 1 avec suggestion (C13).** Aucune valeur produit fausse, aucun fait de joueur faux, aucune allégation de santé.

#### Règles que le script ne voit pas

- **F5** : aucune chaîne de testeurs présentée comme auteur d'une note ; Tennisnerd n'est cité que pour des faits datés, avec son caractère (A51). Conforme.
- **F6** : aucune métadonnée interne (ni confiance, ni pondération, ni nombre d'avis). Les poids de la formule (0,34 / 1,1 / 0,5) sont publics sur le site. Conforme.
- **F7** (relu sur les deux pages : bras, coude, épaule, santé, douleur, protéger, prévenir, soulager, vibrations, chocs, arm, elbow, shoulder, pain, injury, protect, relieve) : seules occurrences = l'alerte du configurateur (constat de seuil, libellé de la case recopié), la mise en garde « ni un traitement ni un avis médical », le renvoi au professionnel de santé, et les ancres vers l'article « cordage et tennis elbow » (titre de cet article). Aucune promesse d'effet, aucune condition de santé dans un conseil ; les conseils de « Par où commencer » sont conditionnés par une préférence (confort, contrôle, casse). Les allégations santé des sources (Wilson « to avoid arm injuries », TW « more harsh on your arm ») ne sont pas reprises. Conforme.
- **F11** : chaque réglage de joueur porte sa date ; base datée du 3 décembre 2026 ; sources datées ou dites « non datées ». Conforme, sauf C5 (date du changement de Serena Williams).
- **F4** : réserve pro stock écrite (A23, FAQ) ; aucune spec de fiche du commerce prêtée à un cadre de joueur. Conforme.
- **FR / EN** : mêmes faits, mêmes chiffres, mêmes dates. Écarts d'adaptation admis (exemples, liens de matériel des pros, NTRP sans phrase FFT, §7 EN condensé sans les listes de signes, date « (2013) » ajoutée à TWU, sourcée). **Un écart de fait : C5.**

---

### Test de glissance

| Affirmation contestable | Par qui (fabricant · cordeur · médecin) | Défense (fait n°) ou « sans défense » |
|---|---|---|
| « Le cordage pèse plus que le cadre » (chapeau, §3, §6) | fabricant de raquettes | FA5, FA6, FA8 : vrai **dans l'indice**, sur l'étendue réelle de la base (14 points entre familles, 5 de RA 57 à 72). Défendu à condition que la phrase dise « dans l'indice » partout (C1) |
| « C'est aussi pourquoi le cordage pèse lourd dans l'indice » (ITF → formule) | cordeur, lecteur technique | **sans défense** : aucune source ne relie la construction de la formule à l'ITF (C3) |
| « La question la plus fréquente » (98 ou 100) | tout lecteur | **sans défense** : signal Google, pas une mesure (C2) |
| Familles de cadres par l'étiquette du site, Pure Drive « Puissance », Blade 104 « Tweener » | fabricant (Babolat, Wilson) | FA24, FA16, FA18 : dit comme le classement de la base, « pas une norme » |
| Aucun seuil « RA 68+ » ne fait référence | revendeur | FB3, FB4 : le même revendeur se contredit |
| « 98 ou 100 » : RA médian 64 contre 66 | fabricant | FA27, et la phrase dit « pas une loi du tamis » |
| Medvedev sur une Dynacore 305 et non une TF40 | Tecnifibre | FB14 (13/01/2026), réserve pro stock écrite |
| Sabalenka : cadre non vendu dans le commerce | Wilson | FB11 (14/11/2026), attribué à Tennisnerd |
| Tensions de pros (Tiafoe 19, Medvedev 22/23, Rublev 24-25, Djokovic 28 kg) | cordeur du circuit | FB32, FB14-FB16, FB33, FB42 : une source datée chacune (F4 v1.4), dissensus Medvedev écrit, caractère des relevés dit |
| « Chez les pros, le boyau est souvent en montants » | cordeur | FB38-FB42, FB14 : 10 des 50 premiers ATP en hybride boyau avec travers poly ; trois exemples datés |
| Serena Williams « passée à l'hybride en 2015 » (FR) | cordeur, journaliste | **sans défense telle quelle** : ESPN (2015) ne date pas le changement, antérieur (C5) ; défendu en « avant 2015 » |
| Polyesters de 24 à 38 : « polyester » ne dit pas si un montage est ferme | fabricant de polyester souple ou rigide | FA34 |
| ReString Zero « ferme » (30), sans mesure indépendante | ReString | FA45 : valeur de fiche, dite comme telle ; aucun rang ni avis de souplesse (G8) |
| O-Toro « loin sous la médiane des polyesters » | Toroline (dans le sens favorable) | FA41 : valeur † (TWU), 3e plus souple des 103 |
| NXT et NRG2 « ne remplacent pas le boyau sur ce critère » | Wilson, Tecnifibre | FA47, FA48, FA37 : critère nommé (indice), valeurs † |
| Boyau « très confortable » (17) | fabricant de boyau (favorable) ; médecin | FA37 ; palier publié, aucune rigidité de boyau mesurée (dit) ; aucun effet santé |
| Jauge : TWU, « ne change rien à l'effet » | fabricant (formule « fine = plus d'effet ») | FB29 (rouvert), attribué, au passé ; FB27 nommé comme formule répandue |
| Snapback « en grande partie responsable de l'effet » | physicien, cordeur | partiel : TWU (stringmovement.php) soutient « plus d'effet » et « les polyesters glissent plus loin », pas la part (C10) |
| Plages Wilson et « 1 kg plus bas », sur la même page | Wilson, cordeur | FB22 : chiffres exacts et attribués ; l'incohérence de la source mérite d'être dite (C11) |
| « Aucune règle en pourcentage n'a de source » | cordeur qui en applique une | FB23, Q14 : défendable en « aucune que nous ayons trouvée » (C12) |
| Rigidité et casse : « aucune source ne l'établit » | cordeur | FB45, FB31, FB46 (forces d'impact ≠ casse) |
| Alerte bras 32 / 35, case « Bras sensible… » | médecin | `ARM_ALERT_RCS`, libellé du configurateur ; « ni un traitement ni un avis médical » ; renvoi au professionnel de santé (F7) |
| Ashaway : environ 13 % les premiers jours, polyester comme synthétique | fabricant de polyester | FB25 (essai d'un fabricant, attribué) |

**23 affirmations contestables ; 3 sans défense en l'état (C2, C3, C5) ; 3 défendues partiellement (C1, C10, C12).** Le verdict principal de l'article (choisir dans l'ordre, puis lire l'indice et son palier ; le cordage pèse plus que le cadre dans l'indice) passe le test.

---

### Corrections demandées au rédacteur

Gravité : **moyenne** = affirmation sans défense ou FR ≠ EN, à corriger avant la PR ; **mineure** = précision de forme ou rattachement, à corriger de préférence ; **suggestion** = non bloquante.

- **C1 (mineure)** — Chapeau FR « Le cordage pèse plus que le cadre. » · EN « The string weighs more than the frame. » La phrase seule est générale ; le fait (FA5, FA6) ne vaut que dans l'indice. Écrire « Dans l'indice, le cordage pèse plus que le cadre » · « In the index, the string weighs more than the frame », comme au §6.
  - soldé : appliquée mot pour mot, FR et EN (puce du chapeau) ; le §6 disait déjà « Dans l'indice ». (tsa-redacteur, 2026-12-03)
- **C2 (moyenne)** — §2 « 98 ou 100 in² ? » : « C'est la question la plus fréquente entre deux raquettes proches. » · « It is the most common question between two similar racquets. » Superlatif sans donnée (charte §5) : le dossier n'a qu'un signal (questions Google relevées par le comité, W49-3). Écrire « une question fréquente » · « a common question », ou retirer la phrase.
  - soldé : appliquée : « C'est une question fréquente entre deux raquettes proches. » · « It is a common question between two similar racquets. » (tsa-redacteur, 2026-12-03)
- **C3 (moyenne)** — §3 « Pourquoi le cordage compte » : « C'est aussi pourquoi le cordage pèse lourd dans l'indice RCS. » · « That is also why the string weighs heavily in the RCS index. » Lien de cause sans fait : FA1 donne les poids de la formule, aucune source ne dit qu'ils découlent de l'ITF. Écrire un constat : « Dans l'indice aussi, le cordage pèse lourd : 0,4 du calcul, autant que le cadre » (FA1) · idem EN, ou retirer la phrase.
  - soldé : constat à la place de la cause : « Dans l'indice RCS, le cordage compte pour 0,4 du calcul, autant que le cadre. » · « In the RCS index, the string accounts for 0.4 of the calculation, as much as the frame. » (FA1). « autant que le cadre » plutôt que « pèse lourd », qui aurait contredit l'égalité des poids. (tsa-redacteur, 2026-12-03)
- **C4 (mineure)** — §3 « Quatre polyesters souvent cités par les joueurs sur les forums » · « Four polyesters players often mention on forums ». Le Mach-10 n'apparaît que dans une vidéo YouTube (Rackets & Runners, signal W49-1), pas sur un forum ; « souvent » n'est pas mesuré. Écrire « Quatre polyesters cités sur des forums ou par des testeurs » · « Four polyesters mentioned on forums or by reviewers ».
  - soldé : appliquée mot pour mot, FR et EN. (tsa-redacteur, 2026-12-03)
- **C5 (moyenne, FR ≠ EN)** — §5 hybrides, FR : « était passée du boyau intégral à un hybride avec du polyester en 2015 (ESPN) ». L'article d'ESPN (09/09/2015, rouvert) ne date pas le changement et le place dans la période de son retour, antérieure ; l'EN dit justement « by 2015 ». Écrire « était passée, avant 2015, du boyau intégral à un hybride avec du polyester (ESPN, septembre 2015) », ce qui aligne la FR sur l'EN.
  - soldé : appliquée : FR « était passée, avant 2015, du boyau intégral à un hybride avec du polyester (ESPN, septembre 2015) » ; EN garde « by 2015 » et reçoit la même date de source « (ESPN, September 2015) ». FR = EN. (tsa-redacteur, 2026-12-03)
- **C6 (mineure)** — Sabalenka, FR « avec du Luxilon Ace en travers » · EN « with Luxilon Ace in the crosses », attribué à Tennisnerd (14/11/2026). Tennisnerd écrit seulement « Ace » ; « Luxilon » vient de la page Luxilon (FB10), non datée. Écrire « avec du Ace en travers » attribué à Tennisnerd, ou garder « Luxilon Ace » en citant aussi la page Luxilon comme non datée. Pas de changement de fait.
  - soldé : première option : « avec un cordage Ace en travers » · « with Ace in the crosses », attribué à Tennisnerd seul ; « Luxilon » retiré de cette phrase (aucun autre changement). (tsa-redacteur, 2026-12-03)
- **C7 (mineure)** — §2 familles : « leurs bornes de tamis et de poids varient d'une source à l'autre » · « change from one source to the next ». Le dossier n'a qu'un revendeur (TW), dont les bornes varient d'une page à l'autre (FB1-FB4). Écrire « varient d'une page à l'autre, chez un même revendeur » · « vary from one page to the next, even at the same retailer ».
  - soldé : appliquée : « varient d'une page à l'autre, chez un même revendeur » · « vary from one page to the next, even at the same retailer ». (tsa-redacteur, 2026-12-03)
- **C8 (mineure)** — §2 manche : « la taille de l'enfant prime sur son âge » · « the child's height matters more than age ». Wilson dit seulement qu'un enfant grand pour son âge peut prendre la taille au-dessus (FB8). Écrire « en précisant qu'un enfant grand pour son âge peut passer à la taille au-dessus » · « adding that a child who is tall for their age may go up a size ».
  - soldé : appliquée mot pour mot, FR et EN. (tsa-redacteur, 2026-12-03)
- **C9 (mineure, rattachement)** — §3 « la force qu'il faut pour étirer la corde d'un pouce à l'impact » · « the force needed to stretch the string one inch in an impact ». Juste, mais sans fait au §2 de ce dossier. Rattacher à la définition TWU déjà sourcée par le dossier de `best-tennis-strings-for-tennis-elbow` / `cordage-tennis-elbow` (l'orchestrateur ou moi l'ajoutons au §2 comme fait repris), ou écrire seulement « en lb/in ».
  - soldé : définition gardée et attribuée, « à l'impact » retiré : « (en lb/in : selon Tennis Warehouse University, la force qu'il faut pour étirer la corde d'un pouce) » · « (in lb/in: according to Tennis Warehouse University, the force needed to stretch the string one inch) ». Fait repris : définition de C. Lindsey (TWU) citée entre guillemets dans `cordage-tennis-elbow` l. 281 et `best-tennis-strings-for-tennis-elbow` l. 214 ; la page TWU `howstringworks.php` figure déjà aux sources du guide. RELAIS → pigiste ou orchestrateur : inscrire ce fait au §2 (ligne FB reprise). (tsa-redacteur, 2026-12-03)
  - C9 vérifiée : FB47 (page TWU rouverte le 2026-12-03) ; phrase FR « selon Tennis Warehouse University, la force qu'il faut pour étirer la corde d'un pouce » et EN « according to Tennis Warehouse University, the force needed to stretch the string one inch » conformes à l'extrait. (tsa-pigiste, 2026-12-03)
- **C10 (mineure)** — §3 snapback : « est en grande partie responsable de l'effet » · « accounts for much of the spin ». TWU (C. Lindsey, « Spin and Tennis String Movement », rouvert le 03/12) soutient que le retour des montants augmente l'effet et que les polyesters glissent plus loin, pas une part. Écrire « contribue à l'effet que ces cordages peuvent donner, selon les essais de TWU » · « contributes to the spin these strings can produce, according to TWU's tests », et ajouter la page à la liste des sources.
  - soldé : appliquée : FR « contribue à l'effet que ces cordages peuvent donner, selon les essais de TWU » · EN « contributes to the spin these strings can produce, according to TWU's tests ». La page `stringmovement.php` était déjà dans les sources FR et EN (rien à ajouter). (tsa-redacteur, 2026-12-03)
- **C11 (mineure)** — §4 « Partir de la plage » : les plages Wilson (polyester 2,5 kg sous le nylon) et le conseil « 1 kg sous le nylon » viennent de la même page et ne concordent pas (FB22). Les deux chiffres sont exacts ; ajouter « (la page donne ainsi deux écarts différents) » · « (the page thus gives two different gaps) », pour qu'un cordeur ne croie pas à une erreur de transcription.
  - soldé : appliquée au §4 « Partir de la plage », FR et EN. La FAQ « À quelle tension corder un polyester ? » (et son JSON) ne cite que le « 1 kg » sans les plages : inchangée, rien à préciser. (tsa-redacteur, 2026-12-03)
- **C12 (mineure)** — §4 « Aucune règle en pourcentage n'a de source » · « No percentage rule has a source ». Le dossier établit « introuvable » (Q14), pas l'inexistence. Écrire « Nous n'avons trouvé aucune source pour une règle en pourcentage » · « We found no source for a percentage rule ».
  - soldé : appliquée mot pour mot, FR et EN. (tsa-redacteur, 2026-12-03)
- **C13 (suggestion, préexistante)** — Couverture FR : alt « Image de synthèse » et légende « Photo : Kingsley Mkpandiok / Unsplash ». La page Unsplash décrit un rendu 3D (I1) ; « Illustration : Kingsley Mkpandiok / Unsplash » serait plus exact. La charte admet les deux mots ; non bloquant.
  - soldé : appliquée (simple légende) : « Illustration : Kingsley Mkpandiok / Unsplash » (FR, espace insécable). Aucun autre article ne change ; `audit:blog-images` vert. (tsa-redacteur, 2026-12-03)

Hors périmètre, déjà au §4 : Q-1 (« environ 10 % » dans `cordage-mono-vs-multifilament`), Q-2 (G5, G6), Q-3 (D-A1, D-A2). Rien de nouveau pour `tsa-core`.

**Conclusion : non conforme en l'état, 3 corrections moyennes (C2, C3, C5) et 9 mineures (C1, C4, C6-C12), 1 suggestion (C13).** Aucune ne touche une valeur produit (35/35 conformes), un indice, un palier, un seuil ou un réglage de joueur. Après C2, C3 et C5, l'article passe le test de glissance ; le rédacteur solde la liste au §5 du dossier (passe finale, étape 5) et relance `redaction:valeurs` sur le bloc reversé.

---

## 6. Revue SEO — `tsa-acquisition`

*Passe on-page (étape 4b) du 2026-12-03, sur le commit `7e74c4e` (worktree `redac-guide-materiel`), comparé à `5751bcc`. Pages lues : `public/blog/guide-materiel-tennis.html`, `public/en/blog/how-to-choose-tennis-equipment.html`, les deux index, `src/app/sitemap.ts` et les trois pages qui reçoivent un lien entrant. Aucun fichier modifié. Les longueurs sont comptées sur le texte rendu (entités décodées), sans suffixe de marque.*

### Contrôle on-page

- [x] **title, meta, H1 et slug FR et EN conformes au brief.** Le texte est identique, à la lettre, aux balises du §1.
  - FR, title : « Choisir raquette, cordage et tension : le guide du matériel » (**59** caractères, ≤ 60). Meta : **141** (≤ 155). H1 : 95, unique (une seule balise `<h1>`). Slug `guide-materiel-tennis` inchangé.
  - EN, title : « How to Choose Tennis Equipment: Racquet, String and Tension » (**59**). Meta : **141**. H1 : 86, unique. Slug `how-to-choose-tennis-equipment`, comme tranché au §1.
  - og:title et twitter:title reprennent le title, og:description et twitter:description reprennent la meta, dans les deux langues. Le headline du JSON-LD reprend le H1.
  - **Réserve de typographie (FR)** : le title, la meta, les og/twitter et les deux `alt` de partage ont une espace ordinaire avant « : ». Le H1 a bien une espace insécable, comme les titles des autres articles FR (`guide-tension-cordage-tennis`, `montage-hybride-cordage-tennis`). → **P2**.
- [x] **canonical ; hreflang réciproques sur la paire FR/EN.**
  - Chaque page a sa canonical sur elle-même.
  - Les deux pages portent la même grappe : `fr` → FR, `en` → EN, `x-default` → FR. Les deux URL existent dans le dépôt, et chacune pointe vers l'autre et vers elle-même.
  - Les sélecteurs de langue visibles (🇬🇧 EN, 🇫🇷 FR) ouvrent bien l'article de l'autre langue.
  - **Écart avec mon brief, tranché en faveur du rédacteur.** Mon brief et ma fiche de rôle écrivaient `fr-FR` / `en-US`. Le blog n'emploie que des codes sans région : dans `public/blog/` et `public/en/blog/`, on compte 40 `hreflang="fr"`, 43 `hreflang="en"`, 28 `x-default` et **aucun** `fr-FR` ou `en-US`. Ces deux codes régionaux ne servent qu'aux fiches produit et aux routes Next : 320 de chaque dans `public/en/racquets|strings`, plus `racquets/[slug]/page.tsx` et `en/configurator/page.tsx`. Les deux formes sont valides, et chaque grappe reste cohérente en elle-même. La forme du rédacteur, alignée sur les paires du blog, est donc la bonne.
  - `x-default` vers le FR suit la règle des paires dont le FR est l'original (`montage-hybride`, `guide-tension`, `cordage-tennis-elbow`…).
  - `route-map.ts` n'a pas changé, et il ne devait pas changer : il ne contient aucune correspondance article par article.
- [ ] **JSON-LD.**
  - Les blocs sont valides : `json.loads` passe sur les 2 blocs FR et les 2 blocs EN.
  - **EN, conforme** : `@graph` avec Organization, WebSite, BreadcrumbList (Home / Blog / How to Choose Tennis Equipment) et Article (`image` = couverture EN, `datePublished` et `dateModified` 2026-12-03, `inLanguage` « en », `breadcrumb` rattaché). FAQPage : 7 questions, celles de la FAQ visible (7 H3 au §8).
  - **FR, Article conforme** : `image` = couverture FR, `datePublished` 2025-01-01, `dateModified` 2026-12-03, `inLanguage` « fr ». FAQPage : 7 questions, celles de la FAQ visible.
  - **FR, il manque le `BreadcrumbList`.** La page affiche pourtant un fil d'Ariane visible (Accueil / Blog / Guide du matériel), et les 14 autres articles FR qui ont un JSON-LD récent en portent un. → **P1, bloquant au regard de cette liste.**
  - **Auteur** : l'Organization est déclarée sur les deux pages. C'est la forme des guides (`guide-tension-cordage-tennis` et sa paire EN), et elle correspond au byline visible « Par Tennis String Advisor ». Les articles récents de matériel déclarent la Person `#pierre-fermanian`. Les deux formes coexistent sur le blog : je n'en fais pas une proposition.
  - `inLanguage` « fr » : 34 blocs FR du blog écrivent « fr-FR ». → **P3**.
- [x] **og:image et twitter:image en 1200 × 630, avec `og:image:alt`.**
  - Dimensions mesurées avec PIL : `en-tete-raquette-balles-court.webp` (FR) **1200 × 630**, `couverture-guide-materiel-en.webp` (EN) **1200 × 630**.
  - `og:image:width` et `og:image:height` sont déclarés. og:image et twitter:image désignent la même image, `og:image:alt` et `twitter:image:alt` sont présents dans les deux langues.
  - L'EN est servi depuis `/blog/images/`, comme les autres couvertures EN (`couverture-montage-hybride-en.webp`).
  - Les deux langues ont des vignettes distinctes (I3 au §3).
- [x] **Index du blog FR et EN ; sitemap.**
  - Index FR : la carte existante est réécrite (« Comment choisir son matériel de tennis », « Janvier 2025, mis à jour en décembre 2026 »), sans « Guide Expert ».
  - Index EN : la carte « Complete Tennis Equipment Guide » marquée 🇫🇷 et liée au FR est **remplacée** par la page EN (🇬🇧, December 3, 2026), comme le demandait le brief.
  - Sitemap : `BLOG_ARTICLES` contient `guide-materiel-tennis.html` daté du 2026-12-03, qui est bien son `dateModified`. `EN_BLOG_ARTICLES` reçoit `how-to-choose-tennis-equipment.html` daté du 2026-12-03, avec un commentaire de provenance. Les noms réels des listes sont `BLOG_ARTICLES` et `EN_BLOG_ARTICLES`, pas `*_SLUGS` comme l'écrit le modèle.
  - `audit:jsonld` confirme : 39 articles, chaque `modified` égal au `dateModified` de l'article.
- [ ] **Maillage.**
  - **Sortants FR** : 15 articles du blog, dont les 11 de la table de cannibalisation, plus `cordage-tennis-chaleur`, `tension-cordage-hiver` et `analyse-setups-atp-top-20`. S'y ajoutent les fiches `/racquets/<id>` et `/tennis-strings/<id>` des produits cités, avec des ids vérifiés dans `src/data/`.
  - **Sortants EN** : 15 articles EN, dont toutes les paires de la table, plus `challengers-sinner-alcaraz-2026` et `next-gen-…` à la place de l'`analyse-setups-atp-top-20` FR, qui n'a pas de paire. S'y ajoutent 23 fiches `/en/racquets|strings/<id>.html`, toutes présentes dans `public/`.
  - **Configurateur dans le corps (A3)** :
    - FR : `/configurator` dans le paragraphe d'ouverture (l. 308), au §2 RA (l. 550) et au §6 (l. 877), plus l'encart et le bloc de fin ;
    - EN : `/en/configurator` dans l'ouverture (l. 275), au RA (l. 452) et au §6 (l. 712), plus le bloc de fin ;
    - aucun `rel="noreferrer"` ni `referrerpolicy`, et aucune ancienne URL `/en/configurator.html`.
  - **Entrants : 3 sur les 8 prévus au brief.**
    - Posés : FR `cordage-mono-vs-multifilament` (méthode en trois questions) ; EN `polyester-vs-multifilament-strings` (méthode) et `tennis-string-tension-guide` (« Where to start »). Les liens anciens restent en place : la carte de `guide-tension-cordage-tennis` (FR) et les deux index.
    - Manquent : FR `meilleures-raquettes-tennis-2026`, `raquette-point-fort-ou-point-faible`, `cordage-tennis-elbow` ; EN `best-tennis-racquets-2026`, `racquet-strengths-or-weaknesses`. → **P5**.
  - **Plan EN conforme au brief** : 8 H2 numérotés dans le même ordre que le FR (profil, raquette, cordage, tension, hybrides, vérification du montage, recordage, FAQ), puis « Where to start », les sources et les articles connexes. Ce n'est pas une traduction mot à mot : tensions en lb puis kg, NTRP seul, « racquet », renvois vers les paires EN.
- [x] **`npm run audit:blog-funnel` et `npm run audit:blog-images` verts**, plus `npm run audit:jsonld`. Relancés le 2026-12-03 sur `7e74c4e`, tous trois en **exit 0**.
  - `audit:blog-funnel` : 22 pages FR et 19 EN contrôlées, instrument A3 intact. Un AVERT, déjà présent avant cette PR : `next-gen-tennis-racquets-…` (EN) n'a aucun lien vers le configurateur.
  - `audit:blog-images` : 21 articles FR et 18 EN conformes (couverture, partage, JSON-LD, provenance). 11 AVERT, tous des exceptions « visuel de corps » datées, dont **aucune** sur les deux pages du dossier.
  - `audit:jsonld` : « Conforme — 0 échec(s), 0 avertissement(s) ». 702 blocs lisibles, 35 FAQPage dont chaque question et chaque réponse figurent en entier dans le texte visible, sitemap (source et construit) aux vraies dates.

### Propositions au rédacteur

| # | Où | Proposition | Motif SEO | Gravité | Réponse du rédacteur |
|---|---|---|---|---|---|
| P1 | FR, `<head>`, JSON-LD | Ajouter un `BreadcrumbList` (Accueil `https://tennisstringadvisor.org/` › Blog `…/blog/` › « Guide du matériel », sans `item` au dernier niveau), calqué sur le fil d'Ariane visible. Forme conseillée : passer le bloc Article en `@graph` (Organization, WebSite, BreadcrumbList, Article avec `breadcrumb` et `isPartOf`) comme `guide-tension-cordage-tennis.html`, sans changer `headline`, `image`, `datePublished` ni `dateModified`. Le bloc FAQPage reste tel quel. Je peux le poser moi-même (le `<head>` est mon périmètre) une fois le fact-check du pigiste terminé. | Point exigé par la liste de contrôle. Les 14 articles FR récents en ont un, ainsi que la page EN. Le fil d'Ariane s'affiche dans le résultat Bing et Google à la place de l'URL. | **bloquant** | **Acceptée, appliquée** (sur instruction de l'orchestrateur, le `<head>` étant hors de mon périmètre ordinaire) : bloc Article passé en `@graph` (Organization, WebSite, BreadcrumbList Accueil › Blog › « Guide du matériel » sans `item` au dernier niveau, Article avec `breadcrumb` et `isPartOf`), calqué sur `guide-tension-cordage-tennis.html`. `headline`, `image`, `description`, `datePublished`, `dateModified`, `articleSection` inchangés (vérifié par script) ; FAQPage intact. `audit:jsonld` conforme. |
| P2 | FR, `<head>` : `<title>`, `meta description`, `og:title`, `og:description`, `twitter:title`, `twitter:description`, `og:image:alt`, `twitter:image:alt` | Remplacer l'espace avant « : » par `&nbsp;`, soit 2 occurrences par champ dans le title, la meta et leurs copies, et 1 dans les `alt`. Le JSON-LD garde une espace simple, comme sur `guide-tension-cordage-tennis`. Les longueurs rendues ne changent pas (59 / 141). | Charte §5, qui vaut aussi pour les titres, descriptions et `alt`. Alignement sur les autres titles FR et sur le H1 de la page. Le libellé de l'onglet et du résultat ne se coupe plus avant les deux-points. | **bloquant** (charte) | **Acceptée, appliquée** : `&nbsp;` avant « : » dans title, meta description, og:title, og:description, twitter:title, twitter:description, og:image:alt, twitter:image:alt (1 occurrence par champ : le title n'en a qu'une) et dans le `alt` de la couverture du corps, pour qu'il reste identique à og:image:alt. JSON-LD laissé en espace simple. |
| P3 | FR, JSON-LD Article | `"inLanguage": "fr"` → `"fr-FR"`. Le hreflang reste `fr` (forme du blog). | Cohérence avec les 34 blocs FR du blog. Sans effet de classement attendu. | souhaitable | **Acceptée, appliquée** : `inLanguage` « fr-FR » sur l'Article et le WebSite. Usage vérifié : 13 articles FR du blog portent « fr-FR », aucun autre que celui-ci ne portait « fr ». Le hreflang reste `fr`. |
| P4 | FR, en-tête (« ⏱️ 15 min de lecture ») et carte de l'index FR (« 15 min ») ; EN, en-tête (« 14 min read ») | Recompter le temps de lecture sur le corps seul. Mon comptage, qui inclut le sommaire, les sources et les articles connexes, donne environ 4 900 mots dans le `<main>` FR et 4 400 en EN, soit 18 à 21 minutes à 230-270 mots par minute. Ce comptage est majoré : à affiner sur le corps. Le brief demandait ce recomptage au chapeau. | Une durée sous-estimée crée un écart entre la promesse et la page, ce qui nuit à l'engagement. Ce n'est pas un facteur d'indexation. | souhaitable | **Acceptée, appliquée.** Aucune convention écrite trouvée (`docs/`, `scripts/`, prompts) ; convention déduite des articles récemment recomptés : environ 250 mots par minute sur le corps (`<article>` sans SVG ni scripts, jusqu'aux sources) — `how-long-do-tennis-strings-last` 4 517 mots / 18 min, `tennis-string-tension-guide` 4 047 / 16, `combien-de-temps-dure-un-cordage` 4 990 / 19. Guide : FR 4 246 mots → **17 min** (en-tête et carte de l'index FR), EN 3 920 → **16 min** (en-tête ; la carte de l'index EN n'affiche pas de durée). |
| P5 | Corps d'articles voisins (liens entrants) | Poser les entrants prévus au §1 « Maillage », une phrase chacun, sans toucher aux dates s'il n'y a aucun chiffre :<br>– FR `meilleures-raquettes-tennis-2026` : « comment choisir sa raquette, au-delà du classement » ;<br>– FR `raquette-point-fort-ou-point-faible` : « le guide du matériel » ;<br>– FR `cordage-tennis-elbow` : « choisir le reste du montage » (ancre neutre, jamais « cordage pour tennis elbow ») ;<br>– EN `best-tennis-racquets-2026` et `racquet-strengths-or-weaknesses` : « how to choose your racquet, string and tension together ».<br>`cordage-tennis-elbow` porte déjà des corrections ouvertes (Q-2, G5) : ce lien peut attendre la PR qui les traitera. | La page d'entrée du blog ne reçoit aujourd'hui que 3 liens contextuels. Les deux articles de classement de raquettes sont ceux qui captent la requête voisine « quelle raquette choisir ». | souhaitable (peut faire l'objet d'une PR suivante) | **Acceptée, appliquée, une phrase chacun, aucun chiffre, dates inchangées** : FR `meilleures-raquettes-tennis-2026` (ancre « comment choisir sa raquette », fin du paragraphe « Le cadre n'est qu'une partie du montage ») ; FR `raquette-point-fort-ou-point-faible` (« le guide du matériel », Question 3) ; FR `cordage-tennis-elbow` (« choisir le reste du montage », §5 après le configurateur) ; EN `best-tennis-racquets-2026`, `racquet-strengths-or-weaknesses` (« how to choose your racquet, string and tension together ») et `best-tennis-strings-for-tennis-elbow` (« choose the rest of the setup »). Q-2 (G5) reste ouvert sur `cordage-tennis-elbow` : le lien n'y touche pas. Deux exceptions images renouvelées (empreinte, depuis 2026-12-03, motif) : `meilleures-raquettes-tennis-2026` et `best-tennis-racquets-2026`. |

Aucune proposition sur le fond : je n'ai relevé aucun fait, chiffre ou verdict à reprendre dans les balises.

**Note pour Pierre (hors PR)** : ma fiche de rôle (`.claude/agents/tsa-acquisition.md`, étape 4b) prescrit `fr-FR`, `en-US`, alors que le blog emploie `fr`, `en`. Je propose de remplacer la règle par « la forme de la grappe existante : `fr` / `en` sur le blog, `fr-FR` / `en-US` sur les fiches et les routes Next ». C'est une modification de prompt : Pierre seul l'édite.

### Vérification en production (après fusion)

À faire après le GO de Pierre, la fusion et le déploiement (environ 2 min 30). Rien n'est vérifié à ce jour.

- [ ] `https://tennisstringadvisor.org/blog/guide-materiel-tennis.html` et `https://tennisstringadvisor.org/en/blog/how-to-choose-tennis-equipment.html` répondent **200**.
- [ ] Images : `node scripts/qa-blog-images.mjs --url https://tennisstringadvisor.org`, à 0 échec. La couverture EN `…/blog/images/couverture-guide-materiel-en.webp` et les figures SVG FR et EN répondent 200.
- [ ] Le HTML servi a les mêmes canonical et grappe hreflang (`fr` / `en` / `x-default`) que le dépôt, sur les deux pages. Aucune redirection ne s'intercale.
- [ ] `https://tennisstringadvisor.org/sitemap.xml` contient les deux URL avec `lastmod` 2026-12-03.
- [ ] L'index EN `…/en/blog/` mène à la page EN, plus au guide FR.
- [ ] Le JSON-LD servi passe le test des résultats enrichis (Article, BreadcrumbList, FAQPage), avec P1 appliquée.
- [ ] **Non fait sans consentement** : la soumission de l'URL à Bing Webmaster Tools, à Search Console ou par IndexNow est une soumission externe. Elle demande l'accord explicite de Pierre (charte §6), et les accès ne sont pas ouverts.
- [ ] S+4 (vers le 2026-12-31), avec `tsa-measure` : utilisateurs humains des deux pages, passages vers le configurateur (A3). À ce volume, on constate, on ne conclut pas.

**RELAIS → `tsa-redacteur`** : répondre à P1-P5 dans la colonne « Réponse du rédacteur ». P1 et P2 avant la PR. Je peux appliquer P1 et P2 dans le `<head>` si l'orchestrateur me le confie après le fact-check.

---

## 7. Journal

- AAAA-MM-JJ · `<agent>` — ce qui a été fait. RELAIS → …
- 2026-12-03 · `tsa-acquisition` — brief SEO (§1) : requêtes FR/EN, durée de vie et mise à jour planifiée au 2027-06-03 (en-tête), SERP Bing et Google non relevées (page vide servie au client automatisé, aucun contournement), indice WebSearch daté, cannibalisation (14 lignes), slug EN tranché `how-to-choose-tennis-equipment`, balises FR/EN, plan section par section, maillage (EN : `/en/configurator`), 25 questions Q1-Q25, visuels. Exigence « deux sources » des lignes du comité levée par F4 v1.4. RELAIS → `tsa-pigiste`.
- 2026-12-03 · `tsa-redacteur` — étape 3 (circuit complet). **FR révisé** `public/blog/guide-materiel-tennis.html` sur le plan du §1 : chapeau en réponse directe ; NTRP 1.5-7.0 (USTA), équivalence FFT non écrite ; tableau swingweight retiré (introuvable, FA28) remplacé par « trois questions » ; familles de cadres par la base (FA24, étiquettes du site, Blade 104 = Tweener, Pure Drive = Puissance), bornes TW retirées ; H3 « 98 ou 100 » (FA27) ; manche et longueur junior (FB7-FB8) ; « RA 68+ » remplacé par la distribution (FA9-FA13, FA15) + graphique ; « Essayer une raquette » ; pros datés (Sabalenka FB11, Świątek FB12, Medvedev FB14 ; « Tempo », « TF40 », « ~24/~23/25-26 kg » retirés) ; tableau à étoiles remplacé par famille · fiches · médiane · indice · palier · étendue (FA34-FA37, FA50) + graphique ; exemples A5, O-Toro, ReString Zero, Mach-10 (FA40-FA45 ; Confidential et Tour Bite non cités, D-A1/D-A2) ; phrase TWU remplacée par l'ITF (FB20) ; « ~10-15 % en 24 h », « rendement énergétique », « cordages texturés » retirés (Ashaway FB25) ; jauge réduite à FB28/FB29/FB31 ; puces « confort au bras » / « stress sur le bras » retirées ; tableau de tensions par famille remplacé par Wilson (FB22) et le désaccord 1 kg / 2-3 kg (FB23) ; circuit : Tiafoe ~19 kg, Medvedev ~22 kg (dissensus 23 kg), Rublev 24-25 kg, Djokovic ~28 kg ; « 0,5 à 1 kg chez la plupart des pros » retiré (FB34) ; hybride : définition corrigée, « poly en montants = le plus courant chez les pros » retiré, Djokovic ALU Power **Rough**, Serena sans sens ni marque (FB37-FB44) ; §6 titre changé, cœur gardé ; FAQ : « casse plus vite » reformulée (FB45, FB31), débutant par la base (FA29-FA32 ; fourchette 260-280 g retirée), poly aligné (FB22-FB23), boyau requalifié par l'indice (« douceur sur le bras » retirée, NXT/NRG2 Standard, G9), 16 × 19 réduit à un renvoi, pro stock (FB17), + taille de manche ; sources datées, « Talk Tennis Forums » et sites non cités retirés ; décomptes 140 / 180 datés. FAQPage = FAQ visible mot pour mot. **Head** : title, meta, og/twitter, H1 et headline du brief ; hreflang fr / en / x-default (forme des paires existantes, pas `fr-FR`/`en-US`) ; `og:locale`, `article:modified_time`, `twitter:image:alt`, `inLanguage`. **EN créé** `public/en/blog/how-to-choose-tennis-equipment.html` (gabarit de `tennis-string-tension-guide`), mêmes faits, lb puis kg (conversions à nous), `/en/configurator`, fiches `/en/racquets/<id>.html` et `/en/strings/<id>.html` ; un seul écart de forme : le lien vers `analyse-setups-atp-top-20` (sans paire EN) devient deux liens vers les articles EN de matériel des pros ; NTRP sans phrase FFT. **Visuels** : voir §3 (I3, I7, I8). **Index** FR (carte réécrite) et EN (carte FR remplacée par la page EN) ; `src/app/sitemap.ts` (`EN_BLOG_ARTICLES` + `how-to-choose-tennis-equipment.html`, 2026-12-03) ; `route-map.ts` sans changement (les articles n'y ont pas de correspondance 1:1). **Entrants** (3, une phrase chacun) : `cordage-mono-vs-multifilament` §09, `polyester-vs-multifilament-strings` (méthode en trois questions), `tennis-string-tension-guide` (« Where to start ») ; dates de ces articles inchangées (ajout de lien, aucun chiffre). **Écart de rôle** : head, index et sitemap touchés sur instruction de l'orchestrateur (normalement `tsa-acquisition`, étape 4b) : à revoir par lui au §6. **Contrôles** : `audit:blog-images` 0 échec (11 AVERT préexistants), `audit:blog-funnel` 0 échec (1 AVERT préexistant), `audit:jsonld` conforme (AVERT : build absent), `audit:claims` 0 échec (10 AVERT, aucun sur ces deux pages), `audit:comptages` 0 échec (aucun AVERT sur ces pages après reformulation des légendes « 109 »), `redaction:valeurs` 30/30, `build-guide-materiel-figures --check` 4 OK. Build et rendu Playwright non faits (orchestrateur). RELAIS → `tsa-pigiste` (§5 affirmations et glissance), puis `tsa-acquisition` (§6).
- 2026-12-03 · `tsa-redacteur` — étape 5, passe finale. **Fact-check soldé, aucune contestation** : C1 à C12 appliquées FR et EN (C3 en constat FA1 ; C6 première option ; C9 définition attribuée à TWU, fait à inscrire au §2 ; C11 au §4 seulement, la FAQ ne cite pas les plages) ; C13 appliquée (légende « Illustration »). Paires FR/EN relues : mêmes faits, même date ESPN. **SEO** : P1 à P5 acceptées (§6). Écart de rôle, sur instruction de l'orchestrateur : `<head>` FR (P1 `@graph` + BreadcrumbList, P2 insécables, P3 `fr-FR`), carte de l'index FR (17 min), et corps de six articles voisins (P5) ; deux exceptions de `scripts/qa-blog-images.exceptions.json` renouvelées. `dateModified` inchangé partout (aucun chiffre changé). **Contrôles** : `redaction:valeurs` 35/0 exit 0 ; `build-guide-materiel-figures --check` 4 OK ; `audit:blog-images` exit 0 (11 AVERT d'exceptions, aucune sur les deux pages du guide) ; `audit:blog-funnel` exit 0 (1 AVERT préexistant) ; `audit:jsonld` conforme 0/0 ; `audit:claims` exit 0 (10 AVERT préexistants, dont 6 sur la paire `cordage-tennis-elbow`, lignes non touchées) ; `audit:comptages` conforme 0/0. Non faits : build, rendu Playwright, commit (orchestrateur). RELAIS → orchestrateur (C9 au §2, puis étapes 6-7).
