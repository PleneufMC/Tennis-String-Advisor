# Choisir son polyester dans le classement TSA : jeu, tenue de tension et fermeté du montage (mise à jour FR + EN)

| Champ | Valeur |
|---|---|
| Slug FR / EN | `meilleur-cordage-polyester-2026` / `best-polyester-tennis-strings-2026` (mise à jour, slugs inchangés) |
| Circuit | complet (ligne du comité : « complet ») |
| Branche | `agent/redaction/meilleur-cordage-polyester-2026-choix`, partie de `main` @ `5a4f4d1` |
| Ouvert le | 2026-12-08, par l'orchestrateur (passage planifié `TSA_Idees_Bihebdo`) |
| Demande d'origine | Ligne `2026-W46-3` (score 3,1) de « TSA · Idées d'articles ». Consigne permanente de Pierre, 03/12/2026 : « deux fois par semaine à heure fixe tu dois la consulter et traiter les sujets qui ne le sont pas sur le site » ; pour le premier sujet, le même jour : « traite le sujet le plus pertinent de la liste en utilisant les éléments qui te sont proposés ». |
| Statut | brief |
| Mise à jour planifiée | **2027-01-11** : décision de Pierre sur l'année (version 2027 avec 301 depuis ce slug, ou titre sans année ; un slug en ligne ne se renomme pas sans sa décision) ; **2027-10-09** au plus tard : contenu revu (un an après la synthèse des testeurs du 09/10/2026, nouveau relevé TWU). Fixé par `tsa-acquisition` le 2026-12-08. |

### Note de l'orchestrateur (cadrage)

- **Pourquoi cette ligne** (passage du 08/12/2026) : les lignes de score plus haut sont traitées ou bloquées. `W49-1` (3,95, guide des tensions) : la PR #186, ouverte le 04/12 et en attente du GO de Pierre, modifie déjà `guide-tension-cordage-tennis` FR et EN ; `W49-2` (3,9) et `W49-3` (3,84) : couvertes par la révision du guide du matériel (PR #182, en ligne le 03/12 : §2 « Choisir sa raquette » avec « Essayer une raquette : changer une chose à la fois » ; §3 « Choisir sa famille : geste, casse, fermeté » avec O-Toro, A5, ReString Zero et Mach-10 indexés) ; `W48-2`/`W47-2` : PR #186 ; `W48-1`, `W47-1`, `W45-2`, `W46-1` : traitées (`combien-de-temps-dure-un-cordage` §5-6, guide des tensions).
- **Ce qui manque à l'article en ligne** (`dateModified` 2026-11-26) : il traite le jeu (classement des 18, « le meilleur selon ce que vous cherchez ») et la fermeté (§4, indice RCS), mais **aucune mention de la tenue de tension** (0 occurrence de « perte / tenue de tension »). C'est le cœur de la mise à jour : un critère de choix par la tenue de tension, sur la seule base TWU, séparé de la casse et de la durée jouable.
- **Recouvrement avec la PR #191** (ouverte le 05/12, `agent/redaction/liens-perimes-articles`) : elle ne change dans `public/en/blog/best-polyester-tennis-strings-2026.html` que les liens `/en/configurator.html` → `/en/configurator`. Le rédacteur applique la même substitution dans la version EN, à l'identique, pour que les deux PR fusionnent dans n'importe quel ordre.
- **Ne pas recopier** `guide-materiel-tennis` (§3), `cordage-mono-vs-multifilament` (PR #186), `combien-de-temps-dure-un-cordage` (perte de tension, durée de vie) : y renvoyer.
- **Base** : 180 cordages, 162 raquettes (PR #185). Toute fiche à créer ou à corriger (Poly Tour Force, Defyer 100, rigidités Solinco au-dessus de leur mesure TWU déjà signalées le 03/12) relève de `tsa-core`, pas de cette PR : la signaler au §2 « Divergences ».

### Ligne du comité, recopiée : `2026-W46-3` (score 3,1, rang 3, semaine 2026-W46, proposée le 2026-11-13 08:05, type « Mise à jour d'un article existant », circuit « complet »)

- **Titre de travail** : Choisir son polyester dans le classement TSA : jeu, tenue de tension et fermeté du montage
- **Question** : Parmi les polyesters du classement TSA, lequel choisir selon son jeu, la tenue de tension recherchée et la fermeté du montage avec sa raquette ?
- **Pourquoi** : Huit questions de forum et deux requêtes Google portent sur le choix d'un cordage, surtout d'un polyester : compromis puissance, contrôle et effet, tenue de tension, Confidential, Mach-10 ou Poly Tour Force, cas Defyer 100 et Babolat Pure. meilleur-cordage-polyester-2026 y répond déjà en partie, avec l'indice RCS. L'Acquisition note 2/5 et recommande cette mise à jour plutôt qu'un doublon. Pigiste et Contradicteur notent 3/5 et demandent un angle resserré. Audience : NON DOCUMENTÉ (GA4 et Search Console non disponibles).
- **Signaux** (signaux, pas des sources) :
  - • Pourquoi un cordage plus rigide donne-t-il un rebond plus rapide, et pourquoi baisse-t-on parfois la tension de certains cordages comme le Kevlar ? — https://forum.tennisplayer.net/forum/tennisplayer/2873-why-does-stiffer-string-produce-faster-snap-back (tennisplayer-forum)
  - • Quel cordage conserve le mieux sa tension et sa durabilité pour un usage général ? — https://reddit.com/r/10s/comments/1xseifi/best_strings_for_tension_maintenance_and_general/ (reddit-10s)
  - • Quel cordage choisir pour la raquette Defyer 100 ? — https://reddit.com/r/10s/comments/1xbvm00/defyer_100_string_recommendations/ (reddit-10s)
  - • Quand faut-il passer d'un cordage multifilament à un polyester après une casse fréquente des cordes principales ? — https://reddit.com/r/10s/comments/1xoa0so/when_to_switch_to_poly/ (reddit-10s)
  - • Quel cordage plus doux choisir pour une raquette Babolat Pure, en synthétique ou en polyester souple, et à quelle tension ? — https://reddit.com/r/10s/comments/1xbfe8w/need_advice_on_strings_and_tension_for_my_babolat/ (reddit-10s)
  - • Le cordage a-t-il vraiment une influence importante sur le niveau de jeu d'un joueur intermédiaire ? — https://reddit.com/r/10s/comments/1xpdlgr/strings_matter_so_much/ (reddit-10s)
  - • Quel cordage polyester et quelle tension offrent le meilleur compromis entre puissance, contrôle et effet ? — https://reddit.com/r/10s/comments/1xbduee/found_my_magical_string_setup/ (reddit-10s)
  - • Quel cordage choisir entre Confidential, Mach-10 et Poly Tour Force, ou garder RIP Control en baissant la tension ? — https://reddit.com/r/tennisracquets/comments/1xnlcyk/changing_to_new_strings/ (reddit-tennisracquets)
  - Google : Quelle est la tension moyenne d'une raquette de tennis ? ; Quels sont les différents types de cordage de tennis ? ; Quel cordage utilise Sinner ? ; Which string is better, Solinco Tour Bite or Babolat RPM Blast? ; Which string is best for tennis elbow? ; Which strings does Alcaraz use?
- **Avis du comité** (tronqués dans l'export de la feuille) :
  - Acquisition 2/5, risque 5/5 — Requête « quel cordage tennis choisir » : trop large, couverte par guide-materiel-tennis, cordage-mono-vs-multifilament et meilleur-cordage-polyester-2026. Si traité : mise à jour de meilleur-cordage-polyester-2026 (cas Defyer 100, Babolat…
  - Pigiste 3/5, risque 3/5 — Trois faits à instruire : (1) rigidité et perte de tension mesurées (L1 ou BASE) pour Luxilon 4G, 4G Soft, Signum Pro Firestorm, Multifeel, Mach-10, Confidential ; (2) ce qui est établi pour la Defyer 100 et la Pure en fiche L0 ; (3) le li…
  - Contradicteur 3/5, risque 3/5 — Choisir selon les critères de jeu, la casse, la tenue de tension et la fermeté du montage, sans vainqueur universel. Réserver « meilleur » au classement TSA et à son périmètre. Séparer avis des testeurs, mesures et indice RCS avec palier. …
- **Garde-fous** : Aucun effet sur la santé : « doux » ne veut pas dire protecteur. Le confort s'exprime par l'indice RCS et son palier. Une douleur persistante renvoie vers un professionnel de santé. « Meilleur » ne s'emploie que dans le périmètre du classement TSA. Mesures, valeurs déclarées et avis de testeurs restent séparés. Casse, perte de tension et durée jouable sont traitées à part. Poly Tour Force n'a pas de fiche : pas de classement sur la même base. Defyer 100 et Pure : NON DOCUMENTÉ sans fiche. Matériel des pros : deux sources indépendantes. Les forums sont des signaux. Les étoiles du guide matériel ne servent pas de preuve.
- **Questions pour le pigiste** :
  - Quelles mesures de rigidité et de perte de tension (L1 ou BASE) existent pour Confidential, Mach-10, Luxilon 4G, 4G Soft et Signum Pro Firestorm ?
  - Le Poly Tour Force et le RIP Control ont-ils des mesures TWU publiées permettant de les placer sur la même base que les références classées ?
  - Que contiennent les fiches L0 de la Defyer 100 et de la Babolat Pure (rigidité, plan de cordage) pour calculer un indice RCS ?
  - Quelle source primaire décrit le lien entre la rigidité du cordage et la vitesse de rebond, et en quelle unité est-il mesuré ?
  - Quelle source primaire justifie la règle de baisser la tension pour les cordages rigides comme le Kevlar ?
- **Durée de vie** : La question reste recherchée sans limite. Le classement est daté de 2026 et les références évoluent : il restera juste jusqu'à la prochaine synthèse des testeurs ou une mise à jour du catalogue, soit environ un an.
- **Drapeaux** : paires_a_mettre_a_jour:tennis-strings-for-clay-courts ; search_console_ko:Client authentication failed (e.g., unknown client, no client authentication included, or unsupported authentication method). ; ga4_ko:Client authentication failed (e.g., unknown client, no client authentication included, or unsupported authentication method). ; ecartes:c4 (veto acquisition) ; c5 (veto acquisition)

> Règles : `docs/redaction/CHARTE.md`. Déroulé : `docs/redaction/README.md`.
> On n'écrit que dans ses sections ; on répond aux questions qui nous sont
> adressées au §4 ; chaque passage laisse une entrée au §7.

---

## 1. Brief SEO — `tsa-acquisition`

*Rédigé le 2026-12-08. Mise à jour d'un article en ligne (FR et EN, slugs inchangés), pas un nouvel article. Lus : les deux articles (`dateModified` 2026-11-26), `combien-de-temps-dure-un-cordage` FR, les H2/H3 de `guide-materiel-tennis` FR et `cordage-mono-vs-multifilament` FR, `data/reference/twu-releve-complet.json`, les fiches des 18 dans `src/data/`.*

### Requête et intention

- Requête principale FR : **« meilleur cordage polyester »** (avec ou sans 2026), inchangée : c'est celle de l'URL et du title en ligne ; la mise à jour élargit vers « quel cordage polyester choisir ».
- Requête principale EN : **« best polyester tennis strings »**, inchangée ; élargie vers « which polyester string to choose ».
- Requêtes secondaires :
  - FR : « quel cordage polyester choisir », « cordage polyester qui tient la tension », « cordage polyester perte de tension », « Confidential ou Mach-10 », « Lynx Tour ou Confidential », « cordage pour Wilson Defyer 100 », « cordage pour Babolat Pure Drive » ;
  - EN : « poly string that holds tension best », « polyester string tension loss », « Confidential vs Mach-10 », « Tour Bite vs RPM Blast » (question Google relevée par le comité), « strings for Wilson Defyer 100 ».
  - Origine : signaux du comité (huit questions de forum, L4, et six questions Google). Volumes : **NON DOCUMENTÉ** (ni Bing Webmaster Tools ni Search Console exploitables : `search_console_ko` du comité).
- Intention, en une phrase : le lecteur a vu qu'il existe un classement et veut savoir **lequel des polyesters classés prendre pour lui**, selon ce qu'il cherche dans le jeu, la façon dont le cordage tient sa tension et la fermeté qu'il donnera à **sa** raquette.

### Durée de vie (evergreen d'abord, charte §1)

- Durée de vie attendue : **une saison à un an** pour le classement ; **des années** pour la méthode de choix (jeu, tenue de tension, fermeté du montage).
- Pourquoi : la question « quel polyester choisir » est permanente ; le classement, lui, est daté (synthèse du 09/10/2026, références qui changent). La mise à jour porte justement sur la part durable (la méthode de choix), ce qui allonge la vie de la page.
- Année dans le titre ou le slug : **oui**, déjà en ligne (« 2026 » dans le slug et le title) : un classement daté, l'exception que la charte §1 admet. Le slug ne change pas dans cette PR. **Date de mise à jour planifiée** fixée en en-tête : 2027-01-11 (décision de Pierre sur l'année) et 2027-10-09 (revue du contenu).

### SERP observée

Un relevé est un indice (personnalisation, localisation), pas une mesure : moteur, date et requête exacte.

| Moteur | Date | Rang | Résultat | Ce qu'il couvre | Ce qu'il rate |
|---|---|---|---|---|---|
| Bing | — | — | **NON DOCUMENTÉ** : aucun relevé fait dans ce passage (pas d'accès navigateur ouvert pour ce brief, pas de Bing Webmaster Tools). | — | — |
| Google | — | — | **NON DOCUMENTÉ** : idem (pas de Search Console exploitable). | — | — |
| Outil de recherche de l'agent (ni Bing ni Google, moteur non identifié) | 2026-12-08 | 1 à 15 | requête « meilleur cordage polyester tenue de tension » : pages catalogue de Tennis Warehouse Europe (polyesters Kirschbaum, Polystar, Head, Luxilon, Solinco, guide « meilleurs cordages pour les effets »), Wilson et Decathlon (tension), et des pages de voile hors sujet. | Des affirmations de catalogue : « maintien de tension supérieur à la moyenne » (4G), « ne perd pas rapidement en tension » (Polystar Energy), le conseil Decathlon de baisser de 1 à 2 kg en passant au monofilament. | Aucun chiffre de perte de tension, aucune source de mesure, aucune différence de jauge, aucun lien entre tenue de tension et fermeté du montage sur une raquette donnée. **Indice** seulement : extraits non ouverts (F10), à ne citer nulle part. |

À refaire à l'étape 4b si un accès Bing et Google est disponible : requêtes exactes « meilleur cordage polyester 2026 » et « best polyester tennis strings 2026 », cinq premiers résultats.

### Angle différenciant

Ce que TSA peut dire et que les résultats observés ne disent pas :

1. **La tenue de tension en chiffres, sur une seule base.** Le relevé TWU versionné (`data/reference/twu-releve-complet.json`, 29/09/2026, 51 lb, « Fast ») porte une colonne « perte de tension (%) » (`tensionLossPct`) pour chaque ligne mesurée. Les catalogues disent « bon maintien de tension » ; TSA peut donner le pourcentage, à jauge nommée, et dire pour lesquels des 18 il n'est pas publié. Repérage de l'acquisition, **à établir par le pigiste** : 4G 16 (1.30) 23,5 % et 16L (1.25) 21,3 % ; Confidential 16 (1.30) 22,2 % ; Lynx Tour 16 (1.30) 30,5 % et 17 (1.25) 24,6 % ; O-Toro 17 (1.23) 44,4 % ; médiane des 483 lignes polyester environ 41 %. Aucune ligne au nom de Mach-10, ReString Zero, RPM Rough, Poly Tour Rev.
2. **La jauge change tout** : Tour Bite 16 (1.30) 47,1 % contre 16L (1.25) 25,2 % ; RPM Blast 16 (1.30) 45,9 % contre 17 (1.25) 33,3 %. Une valeur par fiche sans jauge serait fausse ; l'article donne la jauge.
3. **Le compromis visible** : sur les lignes polyester du relevé, les plus rigides tendent à perdre moins de tension (corrélation de Pearson d'environ −0,56 sur 483 lignes, calcul de l'acquisition le 08/12, **à refaire et à confirmer par le pigiste**, et à écrire comme une tendance, jamais comme une règle). Le joueur ne choisit donc pas « tenue de tension » et « souplesse » séparément : c'est le point que personne n'écrit, et que l'indice RCS rend concret sur sa raquette.
4. **La fermeté du montage avec sa raquette** : l'indice RCS et son palier pour un cadre nommé de la base (Defyer 100 v1 : fiche présente, RA 66 ; Pure Drive : fiches présentes), au lieu d'un « cordage confortable » sans montage. Ce que le comité marquait « NON DOCUMENTÉ sans fiche » pour la Defyer 100 est à revoir : la fiche `wilson-defyer-100-v1` existe depuis la PR #185 (à confirmer par le pigiste).
5. **Le cadre honnête** : l'indice RCS se calcule sur la tension demandée et ne contient aucun terme de détente (`combien-de-temps-dure-un-cordage`, H3 « Tension perdue, fermeté du tamis et indice RCS ») : on ne convertit pas une perte de tension en points d'indice.

### Cannibalisation

| Article existant | Requête proche | Décision (lier · fusionner · différencier) |
|---|---|---|
| `combien-de-temps-dure-un-cordage` (FR) / `how-long-do-tennis-strings-last` (EN), §5-6 | « perte de tension cordage », mécanisme de détente, tableau TWU de 9 cordages | **Différencier et lier.** Lui explique pourquoi et quand un cordage perd sa tension (mécanisme, repos, premières heures) ; la mise à jour ne fait que **comparer les polyesters classés** sur le pourcentage TWU, sans réexpliquer. Un lien vers son §5 pour le protocole et ses limites. Les valeurs communes (4G 16L, Lynx Tour 17, Hyper-G 16L, RPM Blast 16/17, ALU Power) doivent être identiques dans les deux articles (relevés du 01/10 et du 29/09 : le pigiste vérifie). |
| `guide-materiel-tennis` §3 / `how-to-choose-tennis-equipment` | « choisir sa famille de cordage » | **Différencier et lier.** Lui choisit la famille (polyester ou non) ; ici le lecteur a déjà choisi le polyester et choisit *lequel*. Aucun paragraphe sur le choix de famille. |
| `cordage-mono-vs-multifilament` / `polyester-vs-multifilament-strings` (PR #186 ouverte) | « passer au polyester », « mono ou multi » | **Lier**, un renvoi pour « Quand passer au polyester ? » (signal forum « when to switch to poly »), sans le traiter ici. |
| `cordage-polyester-tennis-elbow` / `polyester-strings-tennis-elbow` | « cordage polyester souple », rigidité des polyesters | **Différencier.** Lui classe les polyesters par rigidité mesurée et parle du seuil d'alerte ; ici le classement est celui des testeurs, relu par le jeu, la tenue de tension et l'indice. Pas de nouveau tableau de rigidités. Lien existant à garder. |
| `guide-tension-cordage-tennis` / `tennis-string-tension-guide` (PR #186) | « à quelle tension corder un polyester » | **Lier.** Aucune consigne de tension ici au-delà du levier déjà écrit (§4 « Le cordage pèse plus que la tension »). |
| `montage-hybride-cordage-tennis` / `hybrid-tennis-string-setup` | « polyester en montants » | **Lier** depuis une phrase si le rédacteur en parle ; ne pas traiter. |
| `meilleures-raquettes-tennis-2026` / `best-tennis-racquets-2026` | « raquette + polyester » | **Lier** depuis le H3 raquette (« La raquette compte aussi »). |

Décision : **mise à jour, aucun nouvel article**, conformément à l'avis Acquisition du comité.

### Balises proposées

Constat sur le `<head>` en ligne : title FR de 84 caractères et EN de 77, au-delà de 60 ; « relu pour votre bras » / « Read for Your Arm » rattache le classement au bras, ce que la charte F7 et la ligne du comité écartent (le confort se dit par l'indice et son palier) ; la description « Le meilleur pour le jeu n'est pas le meilleur pour le bras » dépasse 155 caractères et porte le même cadrage. hreflang en `fr` / `en` au lieu de `fr-FR` / `en-US` : corrigé à l'étape 4b (mon `<head>`).

| | FR | EN |
|---|---|---|
| title (60 caractères au plus) | `Meilleur cordage polyester 2026 : lequel choisir ?` (50) | `Best Polyester Tennis Strings 2026: Which One to Pick` (53) |
| meta description (155 au plus) | `18 polyesters classés par des testeurs : choisissez selon votre jeu, la perte de tension mesurée par TWU et l'indice de fermeté de votre montage.` (148 ; à ajuster si l'article ne donne pas la perte de tension) | `18 polyester strings ranked by testers: pick by your game, the tension loss measured by TWU and the firmness index of your setup.` (130) |
| H1 (proposition au rédacteur, le H1 est au corps) | `Meilleur cordage polyester 2026 : le classement des testeurs, et comment choisir le vôtre` | `Best Polyester Tennis Strings 2026: the Testers' Ranking, and How to Pick Yours` |
| slug | `meilleur-cordage-polyester-2026` (inchangé) | `best-polyester-tennis-strings-2026` (inchangé) |

og:title et twitter:title suivent le title ; JSON-LD `headline` suit le H1 retenu ; `keywords` du JSON-LD et de la meta : retirer « cordage polyester tennis elbow » et « cordage polyester confortable » (F7 ; un article de cette page n'est pas l'article santé), ajouter « perte de tension cordage polyester ». `dateModified` : au rédacteur, puisque des chiffres changent.

### Plan proposé (H2, H3)

Ce qui **ne bouge pas** : §1 (méthode), §2 (tableau des 18 et sa lecture), §5 (absents), le levier du §4 « Le cordage pèse plus que la tension », les sources TWU. Le classement reste celui des testeurs ; le mot « meilleur » ne sort pas de son périmètre (charte §5).

Ce qui **change** :

1. **Verdict express** : une puce ajoutée, « Tenue de tension : … » (les deux ou trois des 18 qui perdent le moins dans la mesure TWU, jauge nommée, et le constat que les plus souples perdent en général davantage). Sommaire mis à jour.
2. **§2, tableau des 18** : une colonne « Perte de tension TWU (jauge) », « non publié » quand aucune ligne n'existe ; ou, si le tableau devient illisible sur mobile, un tableau séparé au §3 bis. Choix du rédacteur.
3. **§3 « Le meilleur selon ce que vous cherchez »** : la ligne « De la durée » du tableau des usages est scindée ou précisée ; la note /10 de durabilité de la fiche (appréciation éditoriale) n'est **pas** une perte de tension mesurée, et les deux restent séparées (garde-fou du comité). La phrase non sourcée du H3 « Le contrôle au prix de la fermeté » (« maintien de tension et durabilité parmi les meilleurs ») est soit adossée aux chiffres TWU, soit retirée.
4. **Nouveau H2 « Tenir la tension : ce que mesure TWU, et ce que ça coûte »** (après §3, avant le §4 actuel), trois H3 :
   - H3 « Qui perd le moins, à quelle jauge » : les valeurs des 18 mesurés, jauge nommée ; les absents de la mesure dits comme tels (Mach-10, ReString Zero, RPM Rough, Poly Tour Rev, sous réserve du pigiste) ;
   - H3 « Les plus rigides tiennent mieux, en tendance » : le compromis tenue de tension / rigidité, sur toutes les lignes polyester du relevé, avec ses exceptions ; graphique (voir Visuels) ;
   - H3 « Ce que ce pourcentage ne dit pas » : un renvoi bref à `combien-de-temps-dure-un-cordage` §5 (protocole non détaillé par TWU, classement relatif, pas une durée de vie ; l'indice RCS ne contient aucun terme de détente). Deux ou trois phrases, pas plus.
5. **§4 actuel, renommé** : `🩺 4. Votre bras d'abord : ce que dit l'indice RCS` devient « 4. La fermeté de votre montage : ce que dit l'indice RCS » (charte F7 : pas d'icône 🩺 accolée au RCS ; le cadrage « bras d'abord » sort du titre, l'alerte reste dans le texte, inchangée). Ajout dans le H3 « La raquette compte aussi » : un ou deux cadres **nommés de la base** (Defyer 100 v1, une Pure Drive) avec l'indice et le palier de deux polyesters contrastés (par exemple 4G et O-Toro) à la même tension, montage nommé. Répond aux signaux « Defyer 100 » et « Babolat Pure » sans en faire un conseil d'achat. Garder le lien vers le configurateur dans le corps.
6. **Nouveau H2 court « Choisir en trois questions »** (avant la FAQ) : 1) ce que je cherche dans le jeu (renvoi au §3) ; 2) combien je joue entre deux recordages, donc l'importance de la tenue de tension (renvoi au nouveau H2 et à `combien-de-temps-dure-un-cordage`) ; 3) quel indice sur ma raquette (lien configurateur). Aucun vainqueur universel (avis du Contradicteur).
7. **FAQ** : ajouter « Quel cordage polyester tient le mieux sa tension ? » (réponse chiffrée TWU, jauge, réserve) et éventuellement « Confidential ou Mach-10 ? » (rang des testeurs, rigidité, perte de tension publiée ou non, indice : sans trancher hors du classement). La question « Quel cordage polyester choisir avec un bras sensible ? » existe ; elle est conforme à F7 dans sa réponse, mais sa **question** pose une condition de santé : proposition de la reformuler en « Quel polyester donne le montage le moins ferme ? » (à arbitrer par le rédacteur et le pigiste, test de glissance). FAQPage du JSON-LD réécrit mot pour mot à l'étape 4b.
8. **« Ce que cet article ne dit pas »** : une puce sur la perte de tension TWU (une mesure de banc, à jauge et tension de référence, protocole non détaillé, non convertible en indice).

EN : même plan, adapté (charte §5) ; mêmes valeurs ; `/en/configurator` partout (PR #191, substitution à l'identique).

**Exclus** : Poly Tour Force (aucune fiche, aucune ligne TWU au relevé : pas de classement sur la même base ; au mieux une phrase dans « Ceux qui manquent ») ; tout « cordage de Sinner / Alcaraz » (hors sujet de cette page ; s'il en est question, deux sources indépendantes datées) ; la vitesse de rebond et le Kevlar (signal tennisplayer) : hors du choix d'un polyester classé, sauf si le pigiste trouve une source primaire courte (Q8, Q9).

### Maillage

- Entrants (posés par le rédacteur ; ancres envisagées) :
  - `combien-de-temps-dure-un-cordage` §5, H3 « Tous les cordages ne perdent pas au même rythme » → ancre « la perte de tension des 18 polyesters du classement » ; EN `how-long-do-tennis-strings-last` même endroit ;
  - `guide-materiel-tennis` et `how-to-choose-tennis-equipment` : **déjà liés** (une occurrence du slug dans chacun, relevé du 08/12) ; ne rien ajouter, vérifier seulement que l'ancre reste juste après la mise à jour ;
  - `cordage-mono-vs-multifilament` H3 « Les polyesters « souples » » : **pas maintenant** (PR #186 ouverte sur ce fichier) ; à poser après sa fusion, consigné ici ;
  - `meilleures-raquettes-tennis-2026` : lien existant à vérifier (le fichier pointe déjà vers ce slug).
- Sortants :
  - **configurateur dans le corps** (A3) : `/configurator` (FR, déjà présent aux §4 et en encart) et `/en/configurator` (EN, à corriger depuis `/en/configurator.html`) ; un lien de plus dans le nouveau H2 « Choisir en trois questions » ; jamais `rel="noreferrer"` ni `referrerpolicy` ;
  - fiches produit des 18 (déjà dans le tableau) et des raquettes citées (`/racquets/wilson-defyer-100-v1`, une Pure Drive) ;
  - articles : `combien-de-temps-dure-un-cordage`, `guide-materiel-tennis`, `cordage-mono-vs-multifilament`, `guide-tension-cordage-tennis`, `cordage-polyester-tennis-elbow` (déjà), `meilleures-raquettes-tennis-2026` ; EN équivalents ;
  - source : page de la base TWU (déjà citée, `citation` du JSON-LD).

### Questions de faits pour le pigiste

Reprises du comité, précisées. Niveau attendu entre parenthèses.

- **Q1.** Perte de tension TWU (`tensionLossPct`, relevé versionné du 29/09/2026, 51 lb, Fast) des 18 polyesters classés, **par jauge de la fiche**, en appariement strict (modèle exact, jauge nominale exacte, matière, ligne unique) : lesquels ont une valeur, à quelle jauge, lesquels n'en ont aucune (L1). Les valeurs déjà citées par `combien-de-temps-dure-un-cordage` (relevé du 01/10) sont-elles identiques ?
- **Q2.** Même question pour les cordages du signal forum hors classement : Luxilon 4G Soft, Signum Pro Firestorm, Tecnifibre Multifeel, Head RIP Control, Yonex Poly Tour Force (fiche absente ?) et Mach-10 (aucune ligne repérée). Pour chacun : fiche dans la base, rigidité de fiche, ligne TWU (L1/BASE).
- **Q3.** Le compromis rigidité / perte de tension sur les lignes polyester du relevé : corrélation (méthode et effectif), et contre-exemples nets (ex. Head RIP Control, Multifeel : peu rigides et peu de perte ?). Ce que l'on peut écrire, et dans quels mots (tendance, pas règle).
- **Q4.** Ce que TWU dit du protocole et de la lecture de la colonne « Tension Loss » (page ouverte, extrait verbatim) ; cohérence avec ce que cite déjà `combien-de-temps-dure-un-cordage` §5.
- **Q5.** La phrase en ligne « Deux cordages remarquables de tenue — maintien de tension et durabilité parmi les meilleurs » (Confidential, 4G) : défendable par les chiffres TWU (Q1) ? La « durabilité » vient-elle de la note /10 de fiche (appréciation éditoriale) : à séparer.
- **Q6.** Fiches raquettes : `wilson-defyer-100-v1` (RA 66, plan, tamis, provenance) et la Pure Drive à citer (`babolat-pure-drive-standard` ?) : génération nommée, RA publié et sa source (BASE/L0/L1), pour calculer un indice au montage nommé. Le « NON DOCUMENTÉ sans fiche » du comité tient-il encore ?
- **Q7.** Rigidité du Confidential : fiche 245 (non mesurée) contre TWU 16 (1.30) 222,3 ; divergences Solinco déjà signalées le 03/12 : statut chez `tsa-core`, et ce que l'article peut écrire d'ici là (la valeur de fiche reste celle du tableau ; dire « valeur de fiche, non mesurée » comme aujourd'hui).
- **Q8.** (comité) Source primaire du lien rigidité du cordage / vitesse de rebond (« snap-back »), et son unité. Si aucune source primaire courte : le sujet est exclu de la mise à jour.
- **Q9.** (comité) Source primaire de la règle « baisser la tension pour un cordage rigide (Kevlar) ». Même règle d'exclusion.
- **Q10.** Les notes /10 des fiches et les notes /20 de la synthèse ont-elles bougé depuis le 26/11/2026 (recalage, Toroline A5 ajouté) : le tableau des 18 est-il toujours exact (`redaction:valeurs`) ?

### Visuels suggérés

Les deux articles sont aujourd'hui en exception d'`audit:blog-images` (aucun visuel de corps) ; l'exception tombe dès que l'article change : **un visuel de corps est obligatoire** dans cette PR, FR et EN.

- Couverture : **garder** l'existante (`couverture-meilleur-cordage-polyester-2026-fr.webp` et son pendant EN) ; aucune raison SEO de la changer, et l'og:image reste stable.
- Corps : **graphique tiré de la base (voie 2, script)**, nuage de points « rigidité TWU (lb/in) × perte de tension TWU (%) » des lignes polyester du relevé en gris clair, les polyesters du classement mesurés mis en avant et nommés (jauge dans l'étiquette), axes et effectif dits en légende (« Schéma Tennis String Advisor, données TWU relevées le 29/09/2026, 51 lb, Fast »). SVG écrit par un script de `scripts/blog-covers/` (comme `build-rigidite-figures.mts`), avec un `--check` qui relit les valeurs citées par le texte. `alt` FR et EN décrivant la tendance et les points nommés, sans conclusion de santé.
- Optionnel : petit tableau visuel « deux polyesters × deux raquettes nommées → indice et palier » si le rédacteur le préfère au texte.

---

## 2. Dossier de faits — `tsa-pigiste`

Niveaux : **L0** constructeur · **L1** laboratoire (TWU) · **L2** revendeur ·
**L3** test publié, presse · **L4** forum (signal seulement) · **MÉD** source
médicale ou étude publiée · **BASE** `src/data/`.
Statuts : **confirmé** · **divergent** (→ `tsa-core`) · **introuvable** · **signal**.

*Rempli le 2026-12-08 sur `main` @ `5a4f4d1`. Méthode des faits « relevé » : lecture de `data/reference/twu-releve-complet.json` (relevé TWU versionné ; empreinte du brut ancrée dans le fichier) et appariement **strict** rejoué à l'identique de `scripts/scraper/c2-par-jauge.mts` (modèle exact marque comprise, casse, accents et tirets sans effet ; suffixe de calibre reconnu ; jauge nominale TWU au centième = une jauge de la fiche ; matière du type de la fiche ; ligne unique), plus la seule exception de la base (`MANUAL_PAIRINGS`, RPM Team). La perte de tension n'est **pas** un champ de la base : elle est lue dans le relevé ; la rigidité de la fiche, elle, fait foi pour l'article (F1). Scripts de calcul hors dépôt, non versionnés ; tout se rejoue depuis le fichier versionné. Intitulés TWU recopiés tels que publiés (anglais, entre guillemets). « Perte » = colonne « Tension Loss » (%), 51 lb, « Fast ».*

| # | Énoncé | Valeur | Niveau | Source (URL ouverte) | Consulté le | Extrait verbatim (25 mots au plus) | Recoupement | Base TSA | Statut |
|---|---|---|---|---|---|---|---|---|---|
| **Q1** | **Perte de tension TWU des 18 polyesters classés, par jauge de la fiche** | | | | | | | | |
| F1 | Le relevé : une requête au formulaire de la base TWU, toutes marques et matières, tension de référence 51 lb, vitesse « Fast » ; 788 lignes, dont 483 « Polyester » | 788 / 483 | L1 (relevé versionné) | https://twu.tennis-warehouse.com/learning_center/reporter2.php (source du relevé ; fichier `data/reference/twu-releve-complet.json`) | relevé 2026-09-29 (identique le 2026-10-10) ; fichier lu 2026-12-08 | « POST zbrand=all, zmaterial=all, zref_tension=23 (51 lbs), zhammer=1 (Fast) » (en-tête `request` du fichier) | médiane polyester 41,2 % = F24 du dossier `combien-de-temps-dure-un-cordage` | les fiches ne portent pas la perte | confirmé ; **date du relevé : 29/09/2026** |
| F2 | Head Lynx Tour : 1.25 et 1.30 mesurées, 1.20 non | 1.25 : 217,7 lb/in, **24,6 %** ; 1.30 : 228,6 lb/in, **30,5 %** | L1 | idem F1 | 2026-12-08 | « Head Lynx Tour 17 (1.25) » ; « Head Lynx Tour 16 (1.30) » | — | rigidité 228,6 † (= 1.30) | confirmé |
| F3 | Solinco Confidential : seule la 1.30 est mesurée (fiche : 1.15, 1.20, 1.25, 1.30) | 1.30 : 222,3 lb/in, **22,2 %** | L1 | idem F1 | 2026-12-08 | « Solinco Confidential 16 (1.30) » | la ligne « Confidential Soft 16L (1.25) » (194,3 ; 27,7 %) est un **autre produit**, sans fiche | rigidité **245, sans source** | confirmé (perte) ; **divergent** (rigidité, voir Divergences) |
| F4 | Solinco Mach-10 : **une ligne existe**, contrairement au repérage du §1 (TWU écrit « Mach 10 », sans tiret ; le tiret est sans effet sur l'appariement) ; seule la 1.30 est mesurée | 1.30 : 222,3 lb/in, **26,3 %** | L1 | idem F1 | 2026-12-08 | « Solinco Mach 10 16 (1.30) » | c'est la ligne déjà retenue par la base pour la rigidité (provenance C2, lot 3) | rigidité 222,3 † | confirmé ; **corrige le §1** (« aucune ligne au nom de Mach-10 ») |
| F5 | Toroline O-Toro : jauge unique 1.23 | 165,7 lb/in, **44,4 %** | L1 | idem F1 | 2026-12-08 | « Toroline O-Toro 17 (1.23) » | — | 165,7 † | confirmé |
| F6 | Head Hawk Touch : 1.15 et 1.20 mesurées, 1.25 et 1.30 non | 1.15 : 192 lb/in, **32,8 %** ; 1.20 : 196 lb/in, **31,9 %** | L1 | idem F1 | 2026-12-08 | « Head Hawk Touch 19 (1.15) » ; « Head Hawk Touch 18 (1.20) » | — | rigidité 215 (non alignée : au-dessus des deux mesures) | confirmé ; rigidité : baisse en attente (règle C, GO de Pierre) |
| F7 | ReString Zero : aucune ligne au relevé | — | L1 | idem F1 | 2026-12-08 | — | — | 210, sans source | **introuvable** |
| F8 | Solinco Hyper-G : 1.15, 1.20, 1.25 mesurées ; 1.30 non appariée | 1.15 : 180 / **28,3 %** ; 1.20 : 194,9 / **25,7 %** ; 1.25 : 218,3 / **24,7 %** | L1 | idem F1 | 2026-12-08 | « Solinco Hyper-G 16L (1.25) » ; « Solinco Hyper-G 17 (1.20) » ; « Solinco Hyper-G 18 (1.15) » | une ligne « Solinco Hyper-G 16 » (219,5 ; 26,3 %) porte une jauge nominale publiée **« 16 »** (mm) : erreur de saisie TWU probable, non appariée | 218,3 † (= 1.25) | confirmé ; 1.30 : non établie |
| F9 | Luxilon 4G : 1.25 et 1.30 mesurées | 1.25 : 258,9 / **21,3 %** ; 1.30 : 286,9 / **23,5 %** | L1 | idem F1 | 2026-12-08 | « Luxilon 4G 16L (1.25) » ; « Luxilon 4G 16 (1.30) » | — | 286,9 † (= 1.30) | confirmé |
| F10 | Solinco Tour Bite : les quatre jauges de la fiche mesurées ; **série suspecte** (la 1.30 est plus souple que la 1.25) | 1.15 : 161,7 / **50,6 %** ; 1.20 : 181,2 / **48,6 %** ; 1.25 : 237,7 / **25,2 %** ; 1.30 : 202,9 / **47,1 %** | L1 | idem F1 | 2026-12-08 | « Solinco Tour Bite 16L (1.25) » ; « Solinco Tour Bite 16 » ; « Solinco Tour Bite 17 » ; « Solinco Tour Bite 18 (1.15) » | `stiffnessByGaugeSuspect: true` dans la base | 255, non alignée | confirmé ; **la 1.25 est un point atypique d'une série suspecte** : à ne pas présenter comme « le Tour Bite tient sa tension » |
| F11 | Signum Pro X-Perience : 1.24 mesurée, 1.18 et 1.30 non | 1.24 : 224,6 / **25,2 %** | L1 | idem F1 | 2026-12-08 | « Signum Pro X-Perience 17 (1.24) » | — | 224,6 † | confirmé |
| F12 | Babolat RPM Rough : aucune ligne au relevé | — | L1 | idem F1 | 2026-12-08 | — | — | 235, sans source | **introuvable** |
| F13 | Völkl Cyclone : 1.20, 1.25, 1.30 mesurées ; série suspecte (jauges hors fiche 1.15 et 1.10) | **48,1 %** ; **48,1 %** ; **47,9 %** (181,2 ; 191,5 ; 197,2 lb/in) | L1 | idem F1 | 2026-12-08 | « Volkl Cyclone 18 » ; « Volkl Cyclone 17 » ; « Volkl Cyclone 16 » | — | 215, non alignée | confirmé |
| F14 | Luxilon ALU Power : **pas d'appariement strict** (intitulé TWU au format « 125/16L », non reconnu) ; une ligne 1.25 existe, celle que cite déjà `combien-de-temps-dure-un-cordage` | 1.25 : 209,2 / **46,6 %** | L1 | idem F1 | 2026-12-08 | « Luxilon ALU Power 125/16L » | identique au tableau de `combien-de-temps-dure-un-cordage` | 230, sans source | confirmé comme ligne TWU ; **hors appariement strict** : si l'article la cite, il nomme l'intitulé et la jauge |
| F15 | Yonex Poly Tour Rev : **pas d'appariement strict** (TWU écrit « PolyTour REV » et « Polytour Rev », en un mot) ; deux lignes existent | 1.30 : 208,6 / **33,3 %** ; 1.25 : 193,2 / **34,4 %** | L1 | idem F1 | 2026-12-08 | « Yonex PolyTour REV 16 (1.30) » ; « Yonex Polytour Rev 16L (1.25) » | — | 205, sans source (sous la mesure 1.30) | confirmé comme lignes ; hors appariement strict ; **signal pour `tsa-core`** (Divergences) |
| F16 | Babolat RPM Blast : quatre jauges de la fiche mesurées ; série suspecte | 1.20 : 189,2 / **36,1 %** ; 1.25 : 233,7 / **33,3 %** ; 1.30 : 232,6 / **45,9 %** ; 1.35 : 236,6 / **32,9 %** | L1 | idem F1 | 2026-12-08 | « Babolat RPM Blast 17/1.25 » ; « Babolat RPM Blast 16 » ; « Babolat RPM Blast 15L (1.35) » ; « Babolat RPM Blast 18 (1.20) » | 1.25 et 1.30 identiques à `combien-de-temps-dure-un-cordage` | 240, non alignée | confirmé |
| F17 | Yonex Poly Tour Pro : 1.20 mesurée seulement | 1.20 : 188,6 / **33,3 %** | L1 | idem F1 | 2026-12-08 | « Yonex Poly Tour Pro 17 (1.20) » | la « Poly Tour Pro Yellow » (1.25 : 46,3 % ; 1.30 : 44,5 %) est un autre intitulé, non apparié | 220, non alignée | confirmé |
| F18 | Babolat RPM Team : ligne 1.30 appariée **à la main** par la base (seule exception, `MANUAL_PAIRINGS`, 10/10/2026) ; la ligne 1.25 est d'une autre matière (« Nylon/Polyester ») | 1.30 : 280,6 / **22,0 %** | L1 + BASE (appariement manuel) | idem F1 | 2026-12-08 | « Babolat RPM Team 16 Black » | `src/data/string-stiffness-provenance.ts`, `MANUAL_PAIRINGS` | 280,6 † | confirmé ; **appariement manuel**, à dire si la valeur est citée |
| F19 | Weiss Cannon Ultra Cable : 1.23 mesurée, 1.18 non | 1.23 : 174,9 / **47,7 %** | L1 | idem F1 | 2026-12-08 | « Weiss Cannon Ultra Cable 17 (1.23) » | — | **250**, non alignée (75 lb/in au-dessus de la mesure) | confirmé ; rigidité : baisse en attente |
| F20 | Bilan Q1 : 13 des 18 ont au moins une ligne en appariement strict, 1 par appariement manuel (RPM Team) ; 2 sans aucune ligne (ReString Zero, RPM Rough) ; 2 avec des lignes non appariées strictement (ALU Power, Poly Tour Rev). Pertes les plus basses, jauge de la fiche : 4G 1.25 (21,3 %), RPM Team 1.30 (22,0 %), Confidential 1.30 (22,2 %), 4G 1.30 (23,5 %), Lynx Tour 1.25 (24,6 %), Hyper-G 1.25 (24,7 %). Les plus hautes : Tour Bite 1.15 (50,6 %), Tour Bite 1.20 (48,6 %), Cyclone 1.20 et 1.25 (48,1 %), Weiss Cannon 1.23 (47,7 %), Tour Bite 1.30 (47,1 %), RPM Blast 1.30 (45,9 %), O-Toro 1.23 (44,4 %) | voir F2-F19 | L1 (calcul TSA) | idem F1 | 2026-12-08 | — | médiane des 483 polyesters : 41,2 % (F24) | — | confirmé ; **écarts de moins d'un point (21,3 / 22,0 / 22,2) : une seule mesure par ligne, aucune incertitude publiée (F25) : ne pas les départager** |
| F21 | Valeurs communes avec `combien-de-temps-dure-un-cordage` : 4G 16L 21,3 %, Lynx Tour 17 24,6 %, Hyper-G 16L 24,7 %, RPM Blast 17 33,3 % et 16 45,9 %, ALU Power 125/16L 46,6 % | identiques | L1 | idem F1 ; `public/blog/combien-de-temps-dure-un-cordage.html` l. 437-442, 452 | 2026-12-08 | — | — | — | confirmé ; **mais cet article date son relevé du « 1er octobre 2026 »** (l. 112 et 633) alors que le fichier versionné dit 29/09/2026 : écrire « relevé du 29 septembre 2026 » ici (voir Points glissants) |
| **Q2** | **Cordages des signaux forum hors classement** | | | | | | | | |
| F22 | Luxilon 4G Soft : fiche présente (polyester, 1.25) ; jauge mesurée | 217,2 lb/in, **25,4 %** | L1 + BASE | idem F1 | 2026-12-08 | « Luxilon 4G Soft 1.25 » | — | 217,2 † (`luxilon-4g-soft`) | confirmé ; hors classement des 18 |
| F23 | Signum Pro Firestorm : **aucune fiche** dans la base ; deux lignes TWU, série inversée (la 1.30 plus souple que la 1.25) | 1.25 : 197,7 / 46,4 % ; 1.30 : 185,7 / 43,0 % | L1 | idem F1 | 2026-12-08 | « Signum Pro Firestorm 1.25 » ; « Signum Pro Firestorm 16 (1.30) » | — | absente | confirmé (relevé) ; pas de rigidité de fiche, pas d'indice : ne se classe pas sur la même base |
| F24 | Tecnifibre Multifeel : fiche **multifilament** (1.25, 1.30) ; une ligne TWU « Nylon/Polyurethane » à intitulé de coloris, non appariée strictement | 1.30 : 148,6 / 18,1 % | L1 | idem F1 | 2026-12-08 | « Tecnifibre Multifeel 16 Black (1.30) » | — | 160, sans source | confirmé comme ligne ; **pas un polyester** : hors du nuage et du classement |
| F25 | Head RIP Control : fiche **multifilament**, deux jauges mesurées (matière TWU « Nylon/Polyolefin ») | 1.25 : 137,7 / 18,3 % ; 1.30 : 156,6 / 22,2 % | L1 + BASE | idem F1 | 2026-12-08 | « Head Rip Control 17 (1.25) » ; « Head RIP Control 16 » | la base est passée de 180 à 156,6 le 26/10/2026 (P6) : l'écart 180 / 137,7 du diagnostic de départ est résolu par la règle C (jauge la plus rigide) | 156,6 † | confirmé ; **pas un polyester** : ne se place pas « sur la même base que les références classées » |
| F26 | Yonex Poly Tour Force : **aucune fiche** ; aucune ligne TWU dont l'intitulé contient « Force » chez Yonex (24 lignes Yonex au relevé ; les « Force » du relevé sont Pacific et Signum Pro) | — | L1 / BASE | idem F1 | 2026-12-08 | — | — | absente | **introuvable** |
| **Q3** | **Rigidité et perte de tension sur les polyesters du relevé** | | | | | | | | |
| F27 | Sur les 483 lignes « Polyester » (toutes portent les deux valeurs), la perte baisse quand la rigidité monte : **tendance**, pas règle. Pearson −0,56, Spearman (rangs) −0,51 ; la rigidité « explique » environ un tiers de la variance (R² 0,32). Pente de la droite des moindres carrés : environ −2,5 points de perte par 10 lb/in | r = −0,563 ; ρ = −0,511 ; n = 483 | L1 (calcul TSA) | idem F1 | calcul 2026-12-08 | — | le §1 trouvait −0,56 sur 483 : **confirmé** | — | confirmé ; **mot à employer : « tendance »** |
| F28 | La tendance est **plus nette à jauge égale** (la jauge ne fausse donc pas le constat) | 1.20 : r −0,77 (n 53) ; 1.25 : r −0,66 (n 144) ; 1.30 : r −0,67 (n 119) | L1 (calcul TSA) | idem F1 | calcul 2026-12-08 | — | Spearman de −0,59 à −0,76 selon la jauge | — | confirmé |
| F29 | Médiane de la perte par tranche de rigidité (polyesters) | < 190 lb/in : 49,1 % (n 152) ; 190-210 : 40,4 % (n 169) ; 210-230 : 36,8 % (n 113) ; ≥ 230 : 32,9 % (n 49) | L1 (calcul TSA) | idem F1 | calcul 2026-12-08 | — | — | — | confirmé ; forme lisible de F27 |
| F30 | **Contre-exemples** dans les deux sens. Peu rigides (< 200 lb/in) et perte < 30 % : 24 lignes, dont Hyper-G 1.20 (194,9 ; 25,7 %), Hyper-G 1.15 (180 ; 28,3 %), Confidential Soft 1.25 (194,3 ; 27,7 %), Poly Tour Strike 1.25 (199,5 ; 27,9 %), IsoSpeed Cream 1.28 (177,7 ; 28,1 %). Rigides (≥ 230) et perte > 40 % : 10 lignes, dont RPM Blast 1.30 (232,6 ; 45,9 %), Savage 1.27 (234,3 ; 46,2 %), Black Code 1.24 (236 ; 40,2 %) | 24 et 10 lignes | L1 (calcul TSA) | idem F1 | calcul 2026-12-08 | — | — | — | confirmé ; aucune règle « plus rigide = tient mieux » à l'échelle d'un cordage |
| F31 | **Toutes matières confondues, la corrélation s'inverse** (le boyau et les nylons sont plus souples et perdent moins) : la tendance F27 ne vaut que **entre polyesters** | r = +0,34 (n 788) | L1 (calcul TSA) | idem F1 | calcul 2026-12-08 | — | cohérent avec les médianes par matière (F24 de `combien-de-temps-dure-un-cordage`) | — | confirmé ; **à écrire « entre polyesters »** |
| **Q4** | **Ce que TWU dit du protocole** | | | | | | | | |
| F32 | La page « Compare Strings » de TWU ne décrit ni la mesure ni le calcul du pourcentage de perte ; elle dit comment le lire | qualitatif | L1 (TWU, « Compare Strings Tool », non daté, sans auteur) | https://twu.tennis-warehouse.com/learning_center/comparestrings.php | 2026-12-08 | « the tension loss number may indicate the comparative duration that the strings may stay at the stiffness value you like. » | F25 et F28 de `combien-de-temps-dure-un-cordage` (21/11), même page | — | confirmé |
| F33 | Même page : une perte plus forte « tend » à indiquer une perte plus rapide, ce qui n'est « pas vraiment important » ; la clé est la raideur qui résulte de la perte | qualitatif | L1 | idem F32 | 2026-12-08 | « Higher tension loss tends to indicate faster loss also. But that is not really important. » / « It is the stiffness of the string as a result of the tension loss that is the key. » | idem | — | confirmé |
| F34 | Rigidité : mesurée par l'allongement d'une corde frappée rapidement, unité lb/in ; la page dit « 52 lbs », le formulaire du relevé « 51 lbs » | 52 lb (page) / 51 lb (relevé, zref_tension 23 kg) | L1 (TWU, C. Lindsey, « String Stiffness: The Alpha and Omega of String Performance », non daté) | https://twu.tennis-warehouse.com/learning_center/stringstiffness.php | 2026-12-08 | « In our tests, string stiffness is the measured value obtained by impacting one piece of string at a tension of 52 lbs. » | F1 (51 lb) | — | confirmé ; **écart 51 / 52 lb non expliqué par TWU** : l'article donne « 51 lb », condition du relevé |
| F35 | Même page : quand la tension baisse, la raideur baisse | qualitatif | L1 | idem F34 | 2026-12-08 | « As tension goes down, so does stiffness. » | F27 de `combien-de-temps-dure-un-cordage` | — | confirmé |
| **Q5** | **« Maintien de tension et durabilité parmi les meilleurs » (Confidential, 4G)** | | | | | | | | |
| F36 | Le maintien de tension est défendable par la mesure : Confidential 1.30 (22,2 %) et 4G 1.25 / 1.30 (21,3 / 23,5 %) sont parmi les quatre pertes les plus basses des 14 cordages classés mesurés (F20), à la jauge nommée ; la « durabilité » ne vient d'aucune mesure : notes /10 de fiche, appréciation éditoriale (Confidential 10 ; 4G 9,8) | voir F3, F9 | L1 + BASE | idem F1 ; `src/data/strings-database.ts` | 2026-12-08 | — | la synthèse des testeurs a un critère « maintien de tension » /20 (Confidential 18), avis de testeurs : **autre nature (F2)** | durabilité 10 et 9,8 | confirmé pour la tension (jauge nommée) ; **la durabilité ne s'écrit pas « parmi les meilleures » sur une note éditoriale sans le dire** |
| **Q6** | **Raquettes nommées pour l'indice** | | | | | | | | |
| F37 | Wilson Defyer 100 (v1) : fiche présente | RA 66, 300 g non cordé, 100 in², 16x19, équilibre 315 mm | BASE (spécifications rapprochées de la fiche Tennis Warehouse Europe, L2, dans `racquet-tester-ratings.ts`) | `src/data/racquets-database.ts` (`wilson-defyer-100-v1`) ; specCheck `…/Wilson_Defyer_100_Racket/descpageRCWILSON-WRL100-EN.html` (non rouverte : TWE a refusé la collecte le 10/10/2026, F9) | 2026-12-08 | — | — | RA 66 | confirmé ; **le « NON DOCUMENTÉ sans fiche » du comité ne tient plus** |
| F38 | Babolat Pure Drive, fiche « Standard (2025) » | RA 69, 300 g, 100 in², 16x19 | BASE (source TWE en commentaire de la fiche, alignement du 09/10/2026) | `src/data/racquets-database.ts` (`babolat-pure-drive-standard`) | 2026-12-08 | — | — | RA 69 | confirmé ; génération nommée « 2025 » |
| F39 | Indices (`calculateRCS`, sans travers ; identique à `setupFirmnessIndex` pour un montage sans travers) et paliers (`getStringRecommendation`), rigidité **de fiche** | Defyer 100, 22 kg : 4G 38 Très ferme ; Confidential 33 Ferme ; Lynx Tour 32 Ferme ; Mach-10 31 Ferme ; 4G Soft 30 Ferme ; O-Toro 25 Standard. Pure Drive (2025), 22 kg : 4G 39 ; Confidential 34 ; Lynx Tour 33 ; Mach-10 32 ; 4G Soft 31 ; O-Toro 26 Standard. À 24 kg : +1 partout (Defyer : 39, 34, 33, 32, 31, 26 ; Pure Drive : 40, 35 Très ferme, 34, 33, 32, 27) | BASE (calcul) | `src/data/strings-database.ts` | calcul 2026-12-08 | — | — | — | confirmé ; Confidential calculé sur **245, valeur de fiche sans source** (F3) |
| **Q7** | **Rigidité du Confidential** | | | | | | | | |
| F40 | La fiche porte 245 sans source ; TWU mesure 222,3 à 1.30, seule jauge mesurée ; aucune entrée `appliquee` pour ce cordage dans `string-stiffness-provenance.ts` : la baisse n'est pas appliquée | 245 (fiche) / 222,3 (TWU 1.30) | BASE / L1 | idem F1 ; `src/data/string-stiffness-provenance.ts` | 2026-12-08 | — | signalé le 03/12/2026 (note de l'orchestrateur) | 245 | **divergent** ; l'article garde 245, « valeur de fiche, non mesurée » ; il ne dit ni « mesuré » ni ne présente 222,3 comme la bonne valeur |
| **Q8** | **Rigidité du cordage et rebond latéral (« snap-back »)** | | | | | | | | |
| F41 | Une expérience TWU (2011) trouve plus d'effet quand tension ou rigidité augmentent, sur quatre montages extrêmes (16x10 et 16x19, à 30 et 60 lb) ; l'effet est mesuré en tours/minute, **le snap-back n'est pas mesuré** (décrit qualitativement) | effet en rpm ; aucune unité pour le snap-back | L1 (TWU, C. Lindsey, « Spin and String Stiffness », 04/03/2011) | https://twu.tennis-warehouse.com/learning_center/spinandstiffness.php | 2026-12-08 | « As string tension/stiffness increases, spin increases. » / « …are more evenly spaced under the ball, and snap back much sooner. » | « Compare Strings » (F32) : « Spin potential is a measure of the sideways "snap-back" of the main strings » | — | confirmé comme fait de laboratoire ; **pas de source primaire courte reliant la rigidité d'un polyester à une vitesse de rebond mesurée : sujet exclu de la mise à jour** |
| **Q10** | **Le tableau des 18 en ligne** | | | | | | | | |
| F42 | Les 18 lignes du tableau FR (moyenne /20, niveau, rigidité, indice) sont exactes contre la base au 08/12/2026 ; l'indice est celui du montage annoncé par l'article (RA 65, 22 kg) ; aucune moyenne /20 ni rigidité des 18 n'a bougé depuis le 26/11/2026 (l'A5 n'est pas dans les 18) | 18 / 18 | BASE (calcul) | `public/blog/meilleur-cordage-polyester-2026.html` l. 289-306 ; `src/data/` | 2026-12-08 | « raquette de RA 65, cordage monté à 22 kg » (article, l. 273) | le tableau EN porte les mêmes valeurs (relu en nombre de lignes, pas valeur par valeur) | — | confirmé ; `redaction:valeurs` au fact-check (§5) sur toutes les valeurs, FR et EN |

### Introuvable

- **Perte de tension TWU de ReString Zero et de Babolat RPM Rough** (F7, F12) : aucune ligne au relevé. L'article écrit « non publiée par TWU », jamais une estimation.
- **ALU Power et Poly Tour Rev en appariement strict** (F14, F15) : les lignes existent mais leur intitulé échappe au motif strict. Le rédacteur peut citer la ligne en nommant l'intitulé TWU et la jauge ; il ne peut pas la présenter comme « la mesure de la fiche ».
- **Hyper-G 1.30** : la ligne « Solinco Hyper-G 16 » porte une jauge nominale publiée de « 16 » ; non appariée (F8).
- **Yonex Poly Tour Force** : ni fiche, ni ligne TWU (F26). Une phrase au plus dans « Ceux qui manquent », sans valeur.
- **Signum Pro Firestorm** : lignes TWU, pas de fiche (F23) ; pas d'indice, pas de rang.
- **Protocole du pourcentage de perte** : TWU ne le décrit pas (F32). L'article ne dit ni « après X heures » ni « perte initiale ».
- **Snap-back mesuré et relié à la rigidité d'un polyester** (Q8) : aucune mesure, aucune unité (F41). Sujet exclu.
- **Règle « baisser la tension d'un cordage rigide comme le Kevlar »** (Q9) : aucune source primaire trouvée. Les extraits de moteur (non ouverts, donc non citables, F10) donnent des conseils de revendeurs et d'entraîneurs **qui se contredisent** (10 %, 2 lb, 5 %, 5 à 8 lb selon les pages) : règle orpheline (F3). Sujet exclu.

### Divergences avec la base (pour `tsa-core`)

| Produit | Champ | Base | Source externe (niveau, URL) | Écart |
|---|---|---|---|---|
| Solinco Confidential | rigidité | 245 (sans source) | TWU 1.30 : 222,3 (L1, relevé F1) | −22,7 ; baisse non appliquée (GO de Pierre requis) ; déjà signalée le 03/12/2026, rappel |
| Yonex Poly Tour Rev | rigidité ; appariement | 205 (sans source) | TWU « Yonex PolyTour REV 16 (1.30) » 208,6 ; « Yonex Polytour Rev 16L (1.25) » 193,2 (L1) | **+3,6 à la 1.30 : une hausse** (sens qui protège) que le motif strict ne voit pas (graphie « PolyTour » en un mot) ; à instruire comme l'appariement manuel de RPM Team |
| Luxilon ALU Power | rigidité ; appariement | 230 (sans source) | TWU « Luxilon ALU Power 125/16L » 1.25 : 209,2 (L1) | −20,8 ; intitulé au format « 125/16L » non reconnu par le motif strict |
| Solinco Hyper-G | jauge 1.30 | pas de valeur 1.30 | TWU « Solinco Hyper-G 16 » 219,5, jauge nominale publiée « 16 » (L1) | donnée TWU vraisemblablement erronée (16 mm) ; 219,5 > 218,3 de la fiche : hausse possible de +1,2 si la jauge est établie |
| Weiss Cannon Ultra Cable | rigidité | 250 | TWU 1.23 : 174,9 (L1) | −75,1 ; baisse connue, en attente ; c'est l'écart le plus grand des 18, visible si l'article montre le nuage TWU à côté du tableau |
| Head Hawk Touch, Solinco Tour Bite, Völkl Cyclone, Babolat RPM Blast, Yonex Poly Tour Pro | rigidité | 215 ; 255 ; 215 ; 240 ; 220 | max. mesuré aux jauges de la fiche : 196 ; 237,7 ; 197,2 ; 236,6 ; 188,6 (L1) | baisses connues (règle C), en attente ; rappel seulement |

### Points glissants repérés

- **Deux natures de rigidité côte à côte** (F2). Le tableau des 18 porte la rigidité **de fiche** (F1 de la charte) ; un nuage TWU porte la rigidité **mesurée de la ligne**. Pour sept des 18 elles diffèrent (Confidential, Hawk Touch, Tour Bite, Cyclone, RPM Blast, Poly Tour Pro, Weiss Cannon : F40, divergences). Le graphique doit dire « rigidité mesurée par TWU, jauge nommée », la légende doit dire que le tableau donne la rigidité de la fiche, et le texte ne doit jamais tirer d'un point du nuage un rang de rigidité du cordage.
- **Ne pas départager 21,3 / 22,0 / 22,2 %** (F20) : une mesure par ligne, sans incertitude publiée. « Parmi ceux qui perdent le moins » oui, « le meilleur pour tenir la tension » non, d'autant que « meilleur » est réservé au classement (charte §5, garde-fou du comité).
- **RPM Team (22,0 %)** est apparié à la main (F18) : si l'article le cite parmi ceux qui perdent le moins, le dire, ou le laisser de côté.
- **Tour Bite 1.25 (25,2 %)** est une exception dans une série suspecte où les trois autres jauges perdent de 47 à 51 % (F10) : citer la jauge, et ne pas en tirer « le Tour Bite tient bien sa tension ».
- **Le compromis** ne s'écrit qu'en tendance et **entre polyesters** (F27, F31) : la rigidité n'explique qu'un tiers de la variance, contre-exemples nombreux (F30), et le signe s'inverse toutes matières confondues. Aucun conseil du type « prenez plus rigide pour tenir la tension » : un montage plus rigide monte l'indice (F39).
- **Pas de conversion perte → indice** : l'indice RCS se calcule sur la tension demandée (brief §1, point 5 ; `calculateRCS`). La perte TWU est mesurée à 51 lb sur une corde, pas sur une raquette (F1, F34).
- **Date du relevé** : 29/09/2026 (fichier versionné, F1). `combien-de-temps-dure-un-cordage` dit « relevée le 1er octobre 2026 » pour les mêmes valeurs (F21) : les deux articles se lieront ; signaler l'écart de date au rédacteur de cet article-là (hors de cette PR, ou dans la même si le rédacteur y pose le lien entrant).
- **Critère « maintien de tension » de la synthèse des testeurs** (TEN /20) : avis de testeurs, à ne pas mettre à côté du pourcentage TWU (F2), ni publier en détail (F6 : métadonnée d'évaluation non publiée).
- **Phrase déjà en ligne, §1 de l'article** : « Sa marge d'erreur est estimée à environ 0,5 point sur une moyenne » ressemble à une métadonnée interne d'évaluation (F6). Hors du périmètre de la mise à jour ; à signaler à l'orchestrateur si elle n'a pas été validée par Pierre.
- **« Durabilité parmi les meilleurs »** (Q5) : note éditoriale /10 (F36), pas une mesure ; et « durée jouable » ≠ « perte de tension » ≠ « casse » (garde-fous du comité).
- **Raquettes nommées** : l'indice d'un montage Defyer 100 ou Pure Drive (F39) est un constat de palier, pas un conseil d'achat de cordage pour cette raquette ; le cadre « Pure Drive » de la fiche est la génération 2025 (F38). Le signal forum « Babolat Pure » ne dit pas laquelle.
- **Indice du Confidential** (33 à 35 selon le montage, F39) calculé sur une rigidité de fiche sans source, au-dessus de la mesure : le dire si l'article le cite (sur-alerte possible, sens prudent).
- **Pure Drive (2025) + Confidential à 24 kg = 35, « Très ferme »** : c'est le seuil d'alerte pour tous les profils (F39). S'il est cité, il s'écrit comme constat, alerte comprise (règle 2), sans l'adoucir.

---

## 3. Iconographie — `tsa-pigiste` (candidats) · `tsa-redacteur` (décision)

Voies (charte §4) : **1** photo à licence explicite · **2** visuel généré par
script · **3** illustration générée par l'outil MCP de Pierre (seulement s'il est
connecté). Le visuel qui sert le mieux le lecteur l'emporte. Pour la voie 3, le
rédacteur note ici le prompt employé, puis le recopie dans `CREDITS.md`.

| # | Emplacement | Voie | Page de l'image ou prompt | Auteur | Licence (lue le) | Obligations | Risques (marque, personne, texte incrusté) | Décision du rédacteur |
|---|---|---|---|---|---|---|---|---|
| I1 | couverture (FR et EN) | 2 (existante) | `public/blog/images/couverture-meilleur-cordage-polyester-2026-fr.webp` et `-en.webp` | Tennis String Advisor | « Propriété TSA », image générée (CREDITS.md, ligne du 09/10/2026 : « Coupe de principe d'un faisceau de monofilaments ») ; lu le 2026-12-08 | aucune | aucun : ni marque, ni personne, ni texte | **Retenue telle quelle** (FR et EN), conformément au brief : og:image stable. |
| I2 | corps, nouveau H2 « Tenir la tension » | 2 (script) | Nuage de points des **483 lignes « Polyester »** du relevé (F1) : abscisse rigidité TWU (lb/in, 136 à 314,3), ordonnée perte de tension TWU (%, 17,6 à 68) ; points gris ; mis en avant et nommés **avec leur jauge** : les lignes appariées des 18 aux jauges de la fiche (F2-F19, 14 cordages ; RPM Team marqué « appariement manuel ») ; droite ou médianes par tranche (F29) en option, **sans extrapolation**. Légende proposée (à écrire par le rédacteur) : source, date du relevé (29/09/2026), 51 lb, « Fast », n = 483, « rigidité mesurée par TWU, pas celle des fiches ». Script dans `scripts/blog-covers/` avec `--check` relisant le relevé versionné (comme `build-rigidite-figures.mts`) | Tennis String Advisor (données TWU) | propriété TSA ; données citées avec leur source (TWU) | citer TWU et la date en légende | aucun ; vérifier que les étiquettes ne se chevauchent pas (O-Toro 165,7 / 44,4 est isolé ; 4G 1.25, RPM Team, Confidential sont serrés sous 25 % : étiquettes décalées ou numérotées) | **Retenue et produite** (voie 2) : `scripts/blog-covers/build-tenue-tension-figure.mts`, SVG en ligne entre les repères `figure-tenue-tension`, FR et EN. Lit le relevé versionné ; les 27 points verts sont les lignes que la **base** a appariées (`stiffnessByGauge`, plus `MANUAL_PAIRINGS` pour RPM Team, cercle creux et astérisque) ; 10 étiquettes à trait de rappel (4G ×2, RPM Team, Confidential, Mach-10, Lynx Tour ×2, Tour Bite 1.25 et 1.30, O-Toro) ; médianes par tranche (F29) en traits orange, sans droite ni extrapolation. `--check` échoue si une perte, n, la médiane, R², une médiane de tranche ou un indice F39 change, ou si le texte ne cite plus ces nombres (deux tests négatifs faits le 08/12 : nombre changé dans le texte, valeur attendue changée). Rendu relu en clair et en sombre, 1280 et 390 px. |
| I3 | corps, H3 « La raquette compte aussi » (optionnel) | 2 (tableau HTML ou SVG) | Deux raquettes de la base (Defyer 100 v1, RA 66 ; Pure Drive (2025), RA 69) × deux à quatre polyesters contrastés, indice et palier à 22 et 24 kg (F39) | Tennis String Advisor | propriété TSA | — | le palier « Très ferme » et le seuil 35 doivent apparaître tels quels (règle 2) ; ne pas représenter une raquette par sa photo de marque | **Retenue en tableau HTML** (§5 « La raquette compte aussi », FR et EN) : 5 cordages (4G, Confidential, Lynx Tour, Mach-10, O-Toro) × Defyer 100 et Pure Drive Standard (2025) × 22 et 24 kg, « indice · palier » ; ≥ 35 en rouge (`rcs-firm`), seuils dits en constat dessous ; valeurs vérifiées par le `--check` du script de I2. Pas de visuel de raquette. |

**Photos (voie 1)** : aucune recherche faite. Le brief garde la couverture et demande un graphique tiré de la base ; une photo de cordage ou de joueur n'apporterait aucun fait sur la tenue de tension et servirait moins le lecteur que le nuage (charte §4). Si le rédacteur en veut une, je la cherche au tour suivant (Commons, Unsplash, Pexels, licence lue).

---

## 4. Questions ouvertes

- **Q1 à Q10 du brief** · de `tsa-acquisition` à `tsa-pigiste` · 2026-12-08
  - → `tsa-pigiste`, 2026-12-08 :
    - **Q1** : 14 des 18 ont une perte à jauge nommée (13 en appariement strict, RPM Team par l'appariement manuel de la base) ; ReString Zero et RPM Rough n'ont aucune ligne ; ALU Power et Poly Tour Rev ont des lignes hors appariement strict. **Mach-10 est mesuré** (« Solinco Mach 10 16 (1.30) », 26,3 %), contrairement au repérage du brief. Valeurs communes avec `combien-de-temps-dure-un-cordage` identiques, mais cet article date le relevé du 1er octobre au lieu du 29 septembre (F2-F21).
    - **Q2** : 4G Soft fiche et mesure (25,4 %) ; Firestorm sans fiche ; Multifeel et RIP Control sont des multifilaments, pas des polyesters ; Poly Tour Force ni fiche ni ligne (F22-F26).
    - **Q3** : tendance confirmée entre polyesters (Pearson −0,56, Spearman −0,51, n = 483 ; plus nette à jauge égale) ; elle s'inverse toutes matières confondues ; contre-exemples nombreux (F27-F31).
    - **Q4** : TWU ne décrit pas le protocole du pourcentage ; il dit le lire comme une durée comparative à la raideur qu'on aime (F32-F35). Cohérent avec `combien-de-temps-dure-un-cordage` §5.
    - **Q5** : la tenue de tension est défendable par la mesure, à jauge nommée ; la durabilité est une note éditoriale (F36).
    - **Q6** : Defyer 100 v1 (RA 66) et Pure Drive (2025) (RA 69) sont dans la base ; le « NON DOCUMENTÉ » du comité ne tient plus ; indices calculés (F37-F39).
    - **Q7** : 245 de fiche, sans source, contre 222,3 TWU ; baisse non appliquée ; l'article garde 245 en le disant (F40).
    - **Q8** : le snap-back n'est pas mesuré ; le sujet est exclu (F41).
    - **Q9** : aucune source primaire, règle orpheline ; le sujet est exclu (Introuvable).
    - **Q10** : le tableau des 18 est exact (F42).
- **Q-2** · de `tsa-pigiste` à `tsa-redacteur` · 2026-12-08 — Voulez-vous une photo en plus du nuage (I2) ? Je ne la cherche que si vous la demandez (§3).
  - → `tsa-redacteur`, 2026-12-08 : **non**. Le nuage TWU sert mieux le lecteur qu'une photo de cordage, qui n'apporterait aucun fait (charte §4).
- **Q-3** · de `tsa-pigiste` à l'orchestrateur · 2026-12-08 — La phrase en ligne « Sa marge d'erreur est estimée à environ 0,5 point sur une moyenne » (§1 de l'article) a-t-elle été validée par Pierre (charte F6) ? Hors du périmètre de la mise à jour : je la signale seulement.
  - → `tsa-redacteur`, 2026-12-08 (l'orchestrateur ne sait pas si Pierre l'a validée) : aucune source du dossier ne porte ce chiffre ; c'est une métadonnée interne d'évaluation (F6). **Retiré du corps, FR et EN**, partout où il figurait : §1 (« marge d'erreur … 0,5 point … moins d'un demi-point sont à égalité »), verdict express, paragraphe sous le tableau des 18 (« dans la marge d'erreur »), FAQ n° 1, « Ce que cet article ne dit pas » (« 1 à 2 points, une moyenne d'environ 0,5 »). Remplacé par un constat sans chiffre : « une moyenne reconstruite à partir d'avis n'a pas la précision d'une mesure : deux cordages séparés de quelques dixièmes ne se départagent pas ». Le `<head>` le porte encore (FAQPage, réponse n° 1) : à aligner par `tsa-acquisition` (4b). **QUESTION À PIERRE** (via l'orchestrateur) : valide-t-il la publication de cette marge ? Si oui, la phrase peut revenir, avec sa provenance.
- **R-1** · de `tsa-redacteur` à `tsa-acquisition` · 2026-12-08 — Le corps a changé là où le `<head>` le recopie ; `audit:jsonld` échoue sur 6 points, tous à toi (4b) :
  - FAQPage FR et EN : réponse n° 1 réécrite (sans marge d'erreur) ; question n° 2 « bras sensible » **remplacée** par trois questions visibles : « Quel cordage polyester tient le mieux sa tension ? », « Solinco Confidential ou Solinco Mach-10 ? », « Quel polyester donne le montage le moins ferme ? » (reformulation du brief, point 7, retenue : la question posait une condition de santé, F7) ; n° 3 inchangée. EN : « Which polyester string holds its tension best? », « Solinco Confidential or Solinco Mach-10? », « Which polyester gives the least firm setup? » ;
  - `sitemap.ts` : `dateModified` passé au 2026-12-08 dans les deux articles (des chiffres changent, F11) ;
  - H1 FR et EN : ceux du brief, repris tels quels (« … et comment choisir le vôtre » / « … and How to Pick Yours ») ; `headline` à suivre ;
  - la meta description proposée au brief peut garder « la perte de tension mesurée par TWU » : l'article la donne (§4).
- **R-2** · de `tsa-redacteur` à l'orchestrateur · 2026-12-08 — **Fusion avec la PR #191** : l'article EN fusionne sans conflit (substitution `/en/configurator.html` → `/en/configurator` appliquée à l'identique, 3 liens), mais `scripts/qa-blog-images.exceptions.json` est en conflit (#191 renouvelle l'exception de `best-polyester-tennis-strings-2026.html`, cette PR la retire). Résolution, quel que soit l'ordre : **supprimer l'entrée de cet article** et garder les autres renouvellements de #191. Vérifié par `git merge-tree` le 08/12.
- **R-3** · de `tsa-redacteur` à `tsa-pigiste` · 2026-12-08 — `combien-de-temps-dure-un-cordage` (FR et EN) date son relevé du « 1er octobre 2026 », le fichier versionné du 29/09/2026 (F21). Je n'y ai ajouté que le lien entrant (une phrase, aucun chiffre changé). Existe-t-il un relevé du 01/10 (valeurs identiques), ou la date est-elle à corriger dans cet article ? Je corrige au circuit court sur ta réponse.
- **R-4** · de `tsa-redacteur` à `tsa-pigiste` · 2026-12-08 — Hors faits numérotés, j'ai employé : la phrase d'ouverture du §4 « Un cordage perd de la tension dès qu'il est monté, puis en jouant » (défendue, je crois, par le dossier `combien-de-temps-dure-un-cordage`, §5-6 : à confirmer ou à couper) ; les notes /10 de contrôle, durabilité, confort et puissance du Confidential et du Mach-10 (BASE, lues le 08/12 : 9,8/8,5 ; 10/9,2 ; 7,3/8,3 ; 6,7/8,7) ; le libellé EN de la case du configurateur, « Sensitive arm or elbow / shoulder pain » (`ARM_SENSITIVE_LABEL_EN`, `src/app/configurator/page.tsx`) ; la médiane des multifilaments (162 lb/in, indice 25 au montage de référence) et des polyesters (216,6, indice 31), recalculées sur la base le 08/12.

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
- 2026-12-08 · `tsa-acquisition` — Brief SEO (§1) rempli pour la mise à jour FR et EN : requêtes inchangées, élargies vers « quel polyester choisir » ; angle = tenue de tension chiffrée par la colonne `tensionLossPct` du relevé TWU versionné, à jauge nommée, et compromis rigidité / perte de tension, plus l'indice sur deux cadres nommés de la base ; un nouveau H2 (tenue de tension), un H2 court (trois questions), §4 renommé sans 🩺 ni « bras d'abord » (F7) ; title FR et EN ramenés sous 60 caractères, sans « pour votre bras » ; cannibalisation : différencier de `combien-de-temps-dure-un-cordage`, `guide-materiel-tennis` §3 et `cordage-polyester-tennis-elbow`, lier `cordage-mono-vs-multifilament` après la PR #186 ; visuel de corps obligatoire (exception `audit:blog-images` qui tombe) : nuage rigidité × perte de tension par script. SERP Bing et Google : NON DOCUMENTÉ. Mise à jour planifiée fixée en en-tête (2027-01-11 décision sur l'année, 2027-10-09 revue). Q1 à Q10 au pigiste. RELAIS → `tsa-pigiste`.
- 2026-12-08 · `tsa-pigiste` — Étape 2, dossier de faits et iconographie. Relus : l'en-tête et le §1 du dossier, la charte (§2, F1 à F11), le relevé TWU versionné, les fiches des 18, de 4G Soft, Multifeel, RIP Control, Defyer 100 v1 et Pure Drive (2025), le tableau de l'article FR et le dossier `combien-de-temps-dure-un-cordage` (F24-F29). Appariement strict rejoué depuis le relevé versionné, à l'identique de `c2-par-jauge.mts`, et corrélations calculées hors dépôt (scripts non versionnés, rejouables). Règles d'hôte de twu.tennis-warehouse.com lues avant toute page, robot nommé : `robots.txt`, `agents.md` et `llms.txt` répondent tous trois 404, donc aucune restriction publiée. Pages TWU ouvertes : « Compare Strings », « String Stiffness », « Spin and String Stiffness ». Aucun refus d'accès. Deux recherches par moteur ; les extraits ne sont cités nulle part. §2 : 42 faits, dont 37 confirmés (F10, F14 et F15 avec réserve : série suspecte, lignes hors appariement strict), 2 divergents (F3 pour la rigidité, sa perte étant confirmée ; F40) et 3 introuvables (F7, F12, F26). Le §2 compte aussi 8 entrées « Introuvable », 6 lignes de divergences pour `tsa-core` (une hausse, Poly Tour Rev) et 13 points glissants. §3 : couverture conservée, nuage TWU par script (I2) et tableau optionnel raquettes × cordages (I3) ; aucune photo cherchée (motif au §3). Correction du brief : Mach-10 est mesuré. Q8 et Q9 exclus. `redaction:valeurs` sans objet à cette étape (aucune valeur nouvelle écrite). Rien commité. RELAIS → `tsa-redacteur`.
- 2026-12-08 · `tsa-redacteur` — Étape 3, corps FR et EN mis à jour, visuel produit. **Plan** : celui du brief, deux écarts. (1) Pas de colonne « perte de tension » dans le tableau des 18 : la perte se donne par jauge (une à quatre valeurs par cordage), illisible dans une colonne sur mobile, et la mettre à côté des moyennes /20 rapprochait deux natures (F2) ; un tableau à part au nouveau §4, rangé par valeur la plus basse, avec les 14 mesurés, ALU Power et Poly Tour Rev sous leur intitulé TWU (§) et les deux non publiés. (2) « Choisir en trois questions » est le §6, avant « Ceux qui manquent » (§7) : la synthèse suit l'analyse ; les deux restent avant la FAQ. Ancres : `#bras` → `#fermete` (EN `#arm` → `#firmness`), `#tension`, `#choisir` / `#choose` ; aucune ancre entrante ne visait `#bras` ni `#arm` (grep du 08/12). **§3** : la ligne « De la durée » devient « De la durabilité », dite note éditoriale et renvoyée au §4 ; « maintien de tension et durabilité parmi les meilleurs » (Confidential, 4G) adossé aux pertes TWU à jauge nommée, durabilité dite note de fiche (F36) ; Mach-10 : « sans renoncer au confort » remplacé par la condition de préférence et le palier « ferme » (F7) ; O-Toro : perte 44,4 % au-dessus de la médiane 41,2 %. **§4 nouveau** (tenue de tension) : trois H3 du brief ; points glissants suivis (pas de départage 21,3/22,0/22,2 ; RPM Team dit apparié à la main ; Tour Bite 1,25 dit atypique ; tendance « entre polyesters » avec ses contre-exemples F30 et l'inversion F31 ; rigidité tracée dite TWU, pas celle du tableau ; pas de conversion perte → indice ; date 29/09/2026). **§5** renommé sans 🩺 ni « bras d'abord » ; tableau Defyer 100 / Pure Drive Standard (2025) (F37-F39), alerte à 35 (Pure Drive + Confidential à 24 kg, 4G partout) écrite en constat, Confidential dit calculé sur sa rigidité de fiche non mesurée ; encadré : médiane polyester 216,9 → 216,6 (base au 08/12, indice 31 inchangé), date au 8 décembre 2026. **FAQ** : n° 1 sans marge ; « bras sensible » remplacée par « montage le moins ferme » (brief point 7) ; deux questions ajoutées (tenue de tension, Confidential ou Mach-10, sans verdict et sans comparer leur rigidité, natures différentes). **Limites** et **sources** : perte de tension « mesure de banc » ; relevé complet et page « Compare Strings » cités. **Q-3** : marge d'erreur retirée (F6), question à Pierre au §4. **EN** : adaptation, mêmes faits et valeurs, tensions en lb puis kg dans les passages nouveaux, liens `/en/strings/…`, `/en/racquets/…`, `/en/configurator` dans le corps (§6, FAQ) ; substitution de #191 à l'identique (3 liens) ; phrase de l'encart final « The configurator suggests a racquet, a string and a tension range from your level, style and budget » réécrite (questionnaire retiré le 20/11/2026, CLAUDE.md v2.3.36). **Liens entrants** posés : `combien-de-temps-dure-un-cordage` et `how-long-do-tennis-strings-last`, fin du H3 « Tous les cordages… », une phrase vers `#tension` ; `guide-materiel-tennis` déjà lié, non touché. **Visuel** : I2 par `scripts/blog-covers/build-tenue-tension-figure.mts` (`--check` vert, deux tests négatifs détectés) ; les deux articles sortent de `scripts/qa-blog-images.exceptions.json`. **Contrôles** : `npm run build` exit 0 ; `audit:blog-images` conforme (9 avertissements d'exceptions d'autres articles) ; `audit:blog-funnel` intact ; `audit:jsonld` 6 échecs, tous du `<head>` et du sitemap (R-1, étape 4b) ; `qa-claims --all` : aucun motif sur les deux articles ; `build-rigidite-figures.mts --check` et `audit:comptages` conformes ; `redaction:valeurs` : 0 valeur (bloc du §5 à remplir par le pigiste) ; aucun « À SOURCER ». Rendu Playwright (`next start`, Chrome) FR et EN, 1280 et 390 px, clair et sombre : aucun débordement de page, couverture chargée, schéma présent et lisible en sombre ; les tableaux larges défilent dans leur cadre à 390 px. Commits sur la branche, rien poussé. RELAIS → `tsa-pigiste` (fact-check §5, test de glissance, R-3, R-4) et `tsa-acquisition` (passe on-page 4b, R-1).
