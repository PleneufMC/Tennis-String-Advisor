# Choisir son polyester dans le classement TSA : jeu, tenue de tension et fermeté du montage (mise à jour FR + EN)

| Champ | Valeur |
|---|---|
| Slug FR / EN | `meilleur-cordage-polyester-2026` / `best-polyester-tennis-strings-2026` (mise à jour, slugs inchangés) |
| Circuit | complet (ligne du comité : « complet ») |
| Branche | `agent/redaction/meilleur-cordage-polyester-2026-choix`, partie de `main` @ `5a4f4d1` |
| Ouvert le | 2026-12-08, par l'orchestrateur (passage planifié `TSA_Idees_Bihebdo`) |
| Demande d'origine | Ligne `2026-W46-3` (score 3,1) de « TSA · Idées d'articles ». Consigne permanente de Pierre, 03/12/2026 : « deux fois par semaine à heure fixe tu dois la consulter et traiter les sujets qui ne le sont pas sur le site » ; pour le premier sujet, le même jour : « traite le sujet le plus pertinent de la liste en utilisant les éléments qui te sont proposés ». |
| Statut | brief |
| Mise à jour planifiée | ~~2027-01-11 : décision de Pierre sur l'année~~ **tranché le 2026-12-15** (arbitrage délégué par Pierre, voir A-1 ci-dessous) : slug inchangé, pas de 301 ; le title garde « 2026 » tant que le contenu est la synthèse du 09/10/2026, et prend l'année de la revue quand le contenu est revu ; **2027-10-09** au plus tard : contenu revu (un an après la synthèse des testeurs du 09/10/2026, nouveau relevé TWU). Fixé par `tsa-acquisition` le 2026-12-08. |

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
- Année dans le titre ou le slug : **oui**, déjà en ligne (« 2026 » dans le slug et le title) : un classement daté, l'exception que la charte §1 admet. Le slug ne change pas dans cette PR. **Date de mise à jour planifiée** fixée en en-tête : 2027-10-09 (revue du contenu) ; l'année est tranchée (A-1, 2026-12-15).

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
  - → `tsa-pigiste`, 2026-12-08 : **aucun relevé du 01/10 n'existe dans le dépôt** (`data/reference/` : 08/08/2026 rigidités seules, 29/09/2026 complet vérifié identique le 10/10, 26/11/2026 extrait A5) ; le 01/10 est la date de publication de l'article (`ec9fd96`). Valeurs identiques au 29/09 (F21). Corriger en « relevé du 29 septembre 2026 » partout dans cet article, corps (toi) et FAQPage du `<head>` (`tsa-acquisition`) : **O-4** du §5.
- **R-4** · de `tsa-redacteur` à `tsa-pigiste` · 2026-12-08 — Hors faits numérotés, j'ai employé : la phrase d'ouverture du §4 « Un cordage perd de la tension dès qu'il est monté, puis en jouant » (défendue, je crois, par le dossier `combien-de-temps-dure-un-cordage`, §5-6 : à confirmer ou à couper) ; les notes /10 de contrôle, durabilité, confort et puissance du Confidential et du Mach-10 (BASE, lues le 08/12 : 9,8/8,5 ; 10/9,2 ; 7,3/8,3 ; 6,7/8,7) ; le libellé EN de la case du configurateur, « Sensitive arm or elbow / shoulder pain » (`ARM_SENSITIVE_LABEL_EN`, `src/app/configurator/page.tsx`) ; la médiane des multifilaments (162 lb/in, indice 25 au montage de référence) et des polyesters (216,6, indice 31), recalculées sur la base le 08/12.
  - → `tsa-pigiste`, 2026-12-08 : phrase d'ouverture **défendue sur le fond** (dossier `combien-de-temps-dure-un-cordage` : perte pendant la pose F4, perte en 24 h sans jouer F8, ralentissement F1-F3), mais « puis en jouant » omet la perte avec le temps : **S-1** du §5 (« puis avec le temps et le jeu »). Notes /10 du Confidential et du Mach-10, libellé `ARM_SENSITIVE_LABEL_EN`, médianes 162 / 216,6 et indices 25 / 31 : **confirmés** contre la base le 08/12.

- **R-5** · de `tsa-redacteur` à `tsa-pigiste` et `tsa-acquisition` · 2026-12-08 — Passe finale (étape 5) faite. **Fact-check soldé**, rien contesté :
  - O-1 : « (voir § 4) » → « (voir §&nbsp;5) » / « (see §&nbsp;5) » ;
  - O-2 : texte du §5 du dossier, FR et EN (EN : « …in our example, an RA 65 racquet at 48.5 lb (22 kg): very firm tier », P1) ; même nuance portée dans la **FAQ n° 2** (« Deux d'entre eux, le 4G et le RPM Team, sont aussi les plus rigides des 18 ») ;
  - O-3 : **reformulé** à partir de ta proposition, sans « mesurée basse » : le Weiss Cannon a lui aussi une ligne TWU basse (174,9), seulement non retenue par sa fiche ; « L'O-Toro est le seul de ce groupe dont la fiche porte une rigidité mesurée (165,7 lb/in, TWU) ; celles des trois autres sont des valeurs de fiche, non alignées sur une mesure : nous ne les classons pas en souplesse » (F7 : pas d'avis de souplesse sur une rigidité non alignée ; 174,9 n'est pas écrit, divergence F40/F19 non tranchée) ; EN à l'avenant ;
  - O-4 : corps de `combien-de-temps-dure-un-cordage` (5 passages : intro du tableau, source du tableau, FAQ « Le polyester meurt-il… », sources, limites) et `how-long-do-tennis-strings-last` (5 passages) : « 29 septembre 2026 » / « September 29, 2026 » ; la date de publication (1er octobre) reste ; date visible « mis à jour le 8 décembre 2026 » / « updated December 8, 2026 » et `dateModified` 2026-12-08 dans les deux (F11 : une date de relevé corrigée, visible du lecteur) ;
  - S-1, S-2, S-3 : retenus tels que proposés (EN : « then with time and play » ; « the TWU line "Hyper-G 16" carries a published gauge of 16 mm: not matched » ; « which comes up in players' questions »).
  - **Questions et réponses de FAQ modifiées dans le corps, à recopier mot pour mot dans le FAQPage (`tsa-acquisition`)** :
    - `meilleur-cordage-polyester-2026.html` : **Q1** (question : insécable avant « ? ») ; **Q2** « Quel cordage polyester tient le mieux sa tension ? » (réponse, dernière phrase) ; **Q4** « Quel polyester donne le montage le moins ferme ? » (balise `<a>` ajoutée autour de « configurateur », texte inchangé) ; **Q5** « Baisser la tension suffit-il… » (question : insécable avant « ? » ; réponse : insécables « site : », « 4 kg », « lb/in ») ;
    - `best-polyester-tennis-strings-2026.html` : **Q2** « Which polyester string holds its tension best? » (réponse, dernière phrase : « Two of them, 4G and RPM Team, are also the stiffest of the 18: 4G gives 38 in our example, an RA 65 racquet at 48.5 lb (22 kg): very firm tier. ») ; **Q4** (balise `<a>` seulement) ; **Q5** « Is lowering the tension enough… » (réponse : « about 9 lb (4 kg) less ») ;
    - `combien-de-temps-dure-un-cordage.html` : « Le polyester meurt-il plus vite que le multifilament ? » (réponse : « relevée le 29 septembre 2026 ») ;
    - `how-long-do-tennis-strings-last.html` : « Does polyester die faster than multifilament? » (réponse : « read on September 29, 2026 »).
  - **`sitemap.ts`** : `combien-de-temps-dure-un-cordage.html` et `how-long-do-tennis-strings-last.html` passent à 2026-12-08 (`dateModified` du corps) : `audit:jsonld` échoue tant que ce n'est pas aligné.
---

## 5. Fact-check final — `tsa-pigiste`

### Valeurs produit (contrôle automatique)

Chaque valeur produit affichée par l'article, FR et EN, y compris dans les
tableaux, telle qu'elle est écrite. Champs : voir l'en-tête de
`scripts/redaction/verifier-valeurs.mts`.

```valeurs-produit
# sujet                                   | champ           | valeur citée | où
# Valeurs identiques FR et EN (EN : point décimal ; « 48.5 lb (22 kg) », « 53 lb (24 kg) » : le kg est contrôlé).
# Montage « exemple » de l'article (RA 65, 22 kg) : contrôlé sur head-instinct-mp (RA 65 publié).
# RA 70 (§5 « La raquette compte aussi ») : head-instinct-pwr-115 (RA 70 publié).
# Montage de référence (RA 64, 24 kg, encadré et FAQ) : head-boom-team-2024 (RA 64 publié = DEFAULT_RACQUET_RA).
raquette head-instinct-mp                 | ra              | 65           | contrôle du montage exemple
raquette head-instinct-pwr-115            | ra              | 70           | contrôle RA 70
raquette head-boom-team-2024              | ra              | 64           | contrôle montage de référence
# Tableau des 18 (§2) : moyenne /20, niveau, rigidité, indice exemple ; rangs cités ailleurs
cordage head-lynx-tour                    | testeurs20      | 16,3         | §2, verdict, FAQ 1, §3
cordage head-lynx-tour                    | palier          | S            | §2, §3
cordage head-lynx-tour                    | rang_testeurs   | 1            | verdict, §3
cordage head-lynx-tour                    | rigidite        | 228,6        | §2, verdict, §3
rcs head-instinct-mp + head-lynx-tour @ 22 | rcs            | 31           | §2, §3
cordage solinco-confidential              | testeurs20      | 15,6         | §2, verdict, FAQ 1, FAQ 3
cordage solinco-confidential              | palier          | A            | §2
cordage solinco-confidential              | rang_testeurs   | 2            | verdict
cordage solinco-confidential              | rigidite        | 245          | §2, verdict, §3, §5, FAQ 3
rcs head-instinct-mp + solinco-confidential @ 22 | rcs      | 33           | §2, §3
cordage solinco-mach-10                   | testeurs20      | 15,5         | §2, verdict, FAQ 1, FAQ 3
cordage solinco-mach-10                   | palier          | A            | §2
cordage solinco-mach-10                   | rang_testeurs   | 3            | §3
cordage solinco-mach-10                   | rigidite        | 222,3        | §2, §3, FAQ 3
rcs head-instinct-mp + solinco-mach-10 @ 22 | rcs           | 31           | §2, §3
cordage toroline-o-toro                   | testeurs20      | 15,3         | §2
cordage toroline-o-toro                   | palier          | A            | §2
cordage toroline-o-toro                   | rang_testeurs   | 4            | verdict, §2, §3
cordage toroline-o-toro                   | rigidite        | 165,7        | §2, verdict, §3, §4, §5, encadré, FAQ 4 et 5
rcs head-instinct-mp + toroline-o-toro @ 22 | rcs           | 24           | §2, §5 (« de 38 à 24 »)
cordage head-hawk-touch                   | testeurs20      | 14,8         | §2
cordage head-hawk-touch                   | palier          | B            | §2
cordage head-hawk-touch                   | rigidite        | 215          | §2
rcs head-instinct-mp + head-hawk-touch @ 22 | rcs           | 30           | §2
cordage restring-zero                     | testeurs20      | 14,8         | §2
cordage restring-zero                     | palier          | B            | §2
cordage restring-zero                     | rigidite        | 210          | §2
rcs head-instinct-mp + restring-zero @ 22 | rcs             | 29           | §2
cordage solinco-hyper-g                   | testeurs20      | 14,6         | §2
cordage solinco-hyper-g                   | palier          | B            | §2
cordage solinco-hyper-g                   | rigidite        | 218,3        | §2
rcs head-instinct-mp + solinco-hyper-g @ 22 | rcs           | 30           | §2
cordage luxilon-4g                        | testeurs20      | 14,5         | §2
cordage luxilon-4g                        | palier          | B            | §2
cordage luxilon-4g                        | rang_testeurs   | 8            | verdict, §2
cordage luxilon-4g                        | rigidite        | 286,9        | §2, verdict, §3, §4, encadré, FAQ 4 et 5
rcs head-instinct-mp + luxilon-4g @ 22    | rcs             | 38           | §2, §3, §4, §5, FAQ 2
rcs head-instinct-mp + luxilon-4g @ 18    | rcs             | 36           | §5 « de 38 à 36 »
rcs head-instinct-pwr-115 + luxilon-4g @ 22 | rcs           | 39           | §5 « RA 70 »
cordage solinco-tour-bite                 | testeurs20      | 14,4         | §2
cordage solinco-tour-bite                 | palier          | B            | §2
cordage solinco-tour-bite                 | rigidite        | 255          | §2
rcs head-instinct-mp + solinco-tour-bite @ 22 | rcs         | 34           | §2, §3 (« 31 à 38 »)
rcs head-instinct-pwr-115 + solinco-tour-bite @ 22 | rcs    | 36           | §5 « RA 70 »
cordage signum-pro-x-perience             | testeurs20      | 13,6         | §2
cordage signum-pro-x-perience             | palier          | C            | §2
cordage signum-pro-x-perience             | rigidite        | 224,6        | §2
rcs head-instinct-mp + signum-pro-x-perience @ 22 | rcs     | 31           | §2
cordage babolat-rpm-rough                 | testeurs20      | 13,3         | §2
cordage babolat-rpm-rough                 | palier          | C            | §2
cordage babolat-rpm-rough                 | rigidite        | 235          | §2
rcs head-instinct-mp + babolat-rpm-rough @ 22 | rcs         | 32           | §2
cordage volkl-cyclone                     | testeurs20      | 13,3         | §2
cordage volkl-cyclone                     | palier          | C            | §2
cordage volkl-cyclone                     | rigidite        | 215          | §2
rcs head-instinct-mp + volkl-cyclone @ 22 | rcs             | 30           | §2
cordage luxilon-alu-power                 | testeurs20      | 13,2         | §2
cordage luxilon-alu-power                 | palier          | C            | §2
cordage luxilon-alu-power                 | rigidite        | 230          | §2
rcs head-instinct-mp + luxilon-alu-power @ 22 | rcs         | 31           | §2, §3 (« 31 à 38 »)
cordage yonex-poly-tour-rev               | testeurs20      | 13,0         | §2
cordage yonex-poly-tour-rev               | palier          | C            | §2
cordage yonex-poly-tour-rev               | rigidite        | 205          | §2
rcs head-instinct-mp + yonex-poly-tour-rev @ 22 | rcs       | 29           | §2
cordage babolat-rpm-blast                 | testeurs20      | 12,4         | §2
cordage babolat-rpm-blast                 | palier          | D            | §2
cordage babolat-rpm-blast                 | rigidite        | 240          | §2
rcs head-instinct-mp + babolat-rpm-blast @ 22 | rcs         | 32           | §2
cordage yonex-poly-tour-pro               | testeurs20      | 12,3         | §2
cordage yonex-poly-tour-pro               | palier          | D            | §2
cordage yonex-poly-tour-pro               | rigidite        | 220          | §2, §3, §5
rcs head-instinct-mp + yonex-poly-tour-pro @ 22 | rcs       | 30           | §2
cordage babolat-rpm-team                  | testeurs20      | 11,9         | §2
cordage babolat-rpm-team                  | palier          | D            | §2
cordage babolat-rpm-team                  | rigidite        | 280,6        | §2, §4
rcs head-instinct-mp + babolat-rpm-team @ 22 | rcs          | 37           | §2, §4
cordage weiss-cannon-ultra-cable          | testeurs20      | 11,6         | §2
cordage weiss-cannon-ultra-cable          | palier          | D            | §2
cordage weiss-cannon-ultra-cable          | rigidite        | 250          | §2
rcs head-instinct-mp + weiss-cannon-ultra-cable @ 22 | rcs  | 34           | §2
# Montage de référence (RA 64, 24 kg) : encadré « Polyester et seuils d'alerte », FAQ 4
rcs head-boom-team-2024 + luxilon-4g @ 24 | rcs             | 38           | encadré, FAQ 4
rcs head-boom-team-2024 + toroline-o-toro @ 24 | rcs        | 25           | encadré, FAQ 4
# §5 « La raquette compte aussi » : deux cadres nommés × 5 cordages × 22 et 24 kg
raquette wilson-defyer-100-v1             | ra              | 66           | §5
raquette wilson-defyer-100-v1             | tamis           | 100          | §5
raquette wilson-defyer-100-v1             | plan            | 16x19        | §5 (« 16 × 19 »)
raquette babolat-pure-drive-standard      | ra              | 69           | §5
raquette babolat-pure-drive-standard      | tamis           | 100          | §5
raquette babolat-pure-drive-standard      | plan            | 16x19        | §5
rcs wilson-defyer-100-v1 + luxilon-4g @ 22 | rcs            | 38           | §5 tableau
rcs wilson-defyer-100-v1 + luxilon-4g @ 24 | rcs            | 39           | §5 tableau
rcs wilson-defyer-100-v1 + solinco-confidential @ 22 | rcs  | 33           | §5 tableau
rcs wilson-defyer-100-v1 + solinco-confidential @ 24 | rcs  | 34           | §5 tableau
rcs wilson-defyer-100-v1 + head-lynx-tour @ 22 | rcs        | 32           | §5 tableau
rcs wilson-defyer-100-v1 + head-lynx-tour @ 24 | rcs        | 33           | §5 tableau
rcs wilson-defyer-100-v1 + solinco-mach-10 @ 22 | rcs       | 31           | §5 tableau
rcs wilson-defyer-100-v1 + solinco-mach-10 @ 24 | rcs       | 32           | §5 tableau
rcs wilson-defyer-100-v1 + toroline-o-toro @ 22 | rcs       | 25           | §5 tableau
rcs wilson-defyer-100-v1 + toroline-o-toro @ 24 | rcs       | 26           | §5 tableau
rcs babolat-pure-drive-standard + luxilon-4g @ 22 | rcs      | 39           | §5 tableau
rcs babolat-pure-drive-standard + luxilon-4g @ 24 | rcs      | 40           | §5 tableau
rcs babolat-pure-drive-standard + solinco-confidential @ 22 | rcs | 34     | §5 tableau
rcs babolat-pure-drive-standard + solinco-confidential @ 24 | rcs | 35     | §5 tableau et puce « atteint 35 »
rcs babolat-pure-drive-standard + head-lynx-tour @ 22 | rcs  | 33          | §5 tableau
rcs babolat-pure-drive-standard + head-lynx-tour @ 24 | rcs  | 34          | §5 tableau
rcs babolat-pure-drive-standard + solinco-mach-10 @ 22 | rcs | 32          | §5 tableau
rcs babolat-pure-drive-standard + solinco-mach-10 @ 24 | rcs | 33          | §5 tableau
rcs babolat-pure-drive-standard + toroline-o-toro @ 22 | rcs | 26          | §5 tableau
rcs babolat-pure-drive-standard + toroline-o-toro @ 24 | rcs | 27          | §5 tableau
# Hors du champ du script, contrôlé à la main contre la base le 2026-12-08 (script hors dépôt, lecture de
# src/data/strings-database.ts) : notes /10 citées au §3 et en FAQ 3 (contrôle, effets, puissance, confort,
# durabilité, polyvalence des 18 : tous les rangs « les mieux notés » du tableau des usages exacts ; Lynx Tour
# 9,5 / 9,5 / 9,3 ; Mach-10 puissance 8,7 (1re), confort 8,3 (2e) ; O-Toro durabilité 7,9 (4e plus basse ex aequo) ;
# Confidential 9,8 / 10 / 7,3 / 6,7 ; Mach-10 8,5 / 9,2 / 8,3 / 8,7) ; moyenne des rigidités des 18 : 230,39 → 230,4 ;
# 103 polyesters, médiane 216,6, indice 31 (RA 64, 24 kg) ; 45 multifilaments, médiane 162, indice 25 ;
# étendue des indices des 18 au montage exemple : 24 à 38 ; « du 3e au 9e, 1,1 point » (15,5 − 14,4).
# Pertes de tension TWU : ce ne sont pas des champs de la base ; contrôlées ligne à ligne contre
# data/reference/twu-releve-complet.json (voir « Affirmations », A-12 à A-16).
```

Sortie de `npm run redaction:valeurs -- docs/redaction/<slug-fr>.md` :

*Exécuté le 2026-12-08 sur la branche @ `d5f05cc` (arbre de travail, base `src/data/` inchangée par la PR). Sortie, début et fin (les 111 lignes sont toutes « OK ») :*

```
> tennis-string-advisor@2.10.0 redaction:valeurs
> npx --yes tsx scripts/redaction/verifier-valeurs.mts docs/redaction/meilleur-cordage-polyester-2026-choix.md

  OK    raquette head-instinct-mp | ra | 65
  OK    raquette head-instinct-pwr-115 | ra | 70
  OK    raquette head-boom-team-2024 | ra | 64
  OK    cordage head-lynx-tour | testeurs20 | 16,3
  OK    cordage head-lynx-tour | palier | S
  OK    cordage head-lynx-tour | rang_testeurs | 1
  OK    cordage head-lynx-tour | rigidite | 228,6
  OK    rcs head-instinct-mp + head-lynx-tour @ 22 | rcs | 31
  [… 95 lignes OK …]
  OK    rcs babolat-pure-drive-standard + solinco-confidential @ 24 | rcs | 35
  OK    rcs babolat-pure-drive-standard + head-lynx-tour @ 22 | rcs | 33
  OK    rcs babolat-pure-drive-standard + head-lynx-tour @ 24 | rcs | 34
  OK    rcs babolat-pure-drive-standard + solinco-mach-10 @ 22 | rcs | 32
  OK    rcs babolat-pure-drive-standard + solinco-mach-10 @ 24 | rcs | 33
  OK    rcs babolat-pure-drive-standard + toroline-o-toro @ 22 | rcs | 26
  OK    rcs babolat-pure-drive-standard + toroline-o-toro @ 24 | rcs | 27

111 valeur(s) contrôlée(s), 0 écart(s)
EXIT=0
```

Aucune note de profil de raquette n'est citée (F2 sans objet) ; toutes les notes /20 citées sont de même nature (avis de testeurs, synthèse). L'outil n'a pas été modifié.

### Affirmations

*Lus en entier : corps FR et EN des deux articles (texte extrait du HTML, SVG exclu), et le diff `origin/main` de `combien-de-temps-dure-un-cordage` / `how-long-do-tennis-strings-last` (une phrase-lien chacun, aucun chiffre). Contrôle hors outil : script hors dépôt, non versionné, lisant `src/data/` et `data/reference/twu-releve-complet.json` (rejouable). Parité FR/EN : comparaison des multiensembles de nombres des deux textes ; écarts tous expliqués (conversions lb de l'EN : 48.5, 53, 39.7, 2.2, « about 9 lb » ; cartes « Articles connexes » différentes, hors corps de l'article). Aucun fait ne change entre FR et EN.*

| # | Phrase de l'article (FR · EN) | Fait n° | Conforme | Correction demandée |
|---|---|---|---|---|
| A-1 | Verdict : trio de tête 16,3 / 15,6 / 15,5 ; « c'est un trio, pas un podium » · idem EN | BASE (bloc), Q-3 | oui | — (marge d'erreur chiffrée bien retirée, F6) |
| A-2 | « Le Head Lynx Tour, 1er, a une rigidité mesurée de 228,6 » ; Confidential 245 « valeur de fiche, non mesurée » ; 4G 8e, le plus rigide (286,9) · idem | F2, F40, F9, bloc | oui | — |
| A-3 | Verdict « Tenue de tension » : 4G 1,25, RPM Team et Confidential 1,30 « perdent le moins (21,3 à 22,2 %) des 14 polyesters du classement mesurés » ; « garder sa tension se paie souvent en fermeté » · idem | F20, F18, F27 | oui (tendance écrite comme telle) | voir **O-2** pour la phrase-sœur du §4 |
| A-4 | « 4 kg de moins retirent 2 points ; passer du 4G à l'O-Toro en retire 14 » · « 4 kg (about 9 lb) » | bloc (38 → 36 ; 38 → 24) | oui | — |
| A-5 | §1 : synthèse du 9 octobre 2026, trois testeurs, dix critères, niveaux S à D ; « deux cordages séparés de quelques dixièmes de point ne se départagent pas » · idem | `tester-ratings.ts` (en-tête), Q-3 | oui | — |
| A-6 | §2 : tableau des 18 (moyenne, niveau, rigidité, indice RA 65 / 22 kg), † sur 7 fiches ; « du 3e au 9e, 1,1 point » ; O-Toro 4e plus souple, 4G 8e plus rigide · idem | F42, bloc | oui | — |
| A-7 | §3, tableau des usages : contrôle (4G, Tour Bite 10 ; Confidential, ALU Power 9,8 ; Lynx Tour 9,5) ; « les quatre premiers… 31 à 38 » ; effets (O-Toro, RPM Rough 10 ; Weiss 9,8 ; Tour Bite 9,7) ; confort (PTP 8,6 ; Mach-10 8,3 ; O-Toro 8,1) ; durabilité (Confidential, Zero 10 ; 4G 9,8 ; Lynx 9,3) · idem | BASE (notes /10, contrôle à la main), bloc | oui pour les valeurs | **O-1** (renvoi « voir § 4 ») ; **O-3** (« le seul souple de ce groupe ») |
| A-8 | Durabilité : « Note éditoriale de la fiche, ni une mesure de casse ni une perte de tension » · idem | F36 | oui | — |
| A-9 | Lynx Tour : 9,5 / 9,5 / 9,3, « à peine sous la moyenne des 18 (230,4) », 31 « ferme » · idem | BASE (230,39) | oui | « seul cordage salué par les trois testeurs » : texte antérieur, non modifié, **non revérifié** (la synthèse n'est pas dans `src/data/` sous cette forme) |
| A-10 | Mach-10 : 1er en puissance (8,7), 2e en confort (8,3, recalée le 23/10/2026 sur la rigidité TWU), 222,3 « la 3e plus basse des 7 » mesurées ; 31 « ferme » ; perte 26,3 % en 1,30, seule jauge mesurée · idem | BASE, CLAUDE.md v2.3.30, F4 | oui (7 † : O-Toro 165,7 ; Hyper-G 218,3 ; Mach-10 222,3…) | — |
| A-11 | O-Toro : 165,7 TWU ; effets 10 ; durabilité 7,9 « dans le bas du groupe » ; perte 44,4 % en 1,23 > médiane 41,2 % · idem | F5, F1, BASE (7,9 : 4e plus basse, ex aequo avec RPM Rough et Weiss) | oui | — |
| A-12 | Confidential et 4G : 22,2 % (1,30), 21,3 / 23,5 % (1,25 / 1,30), « parmi les plus basses des polyesters du classement mesurés » ; durabilité 10 et 9,8 « note éditoriale » ; 4G 286,9 TWU, Confidential 245 fiche ; 33 « ferme », 38 « au-delà du seuil très ferme (35) » · idem | F3, F9, F36, F40, bloc | oui | — |
| A-13 | §4 : « Un cordage perd de la tension dès qu'il est monté, puis en jouant » · EN équivalent | dossier `combien-de-temps-dure-un-cordage` F4, F8 (via R-4) | en partie | **S-1** |
| A-14 | §4 : relevé du 29/09/2026, 51 lb (≈ 23 kg), « Fast », 483 lignes polyester, médiane 41,2 % ; « plus le pourcentage est bas, mieux le cordage a gardé sa tension dans ce test » · idem | F1, F32 | oui | — |
| A-15 | §4 : « maintien de tension » des testeurs = avis, autre nature, non mis à côté de la mesure · idem | F36, point glissant F2 | oui | — |
| A-16 | §4, tableau « Qui perd le moins » : 14 cordages, toutes les valeurs, jauges et jauges sans mesure ; * RPM Team ; ‡ séries ; § ALU Power et Poly Tour Rev ; Zero et RPM Rough « non publiée par TWU » · idem | F2-F19, relevé relu ligne à ligne le 08/12 | oui (aucun écart sur 30 valeurs) | **S-2** (« jauge illisible ») |
| A-17 | « Le haut du tableau ne se départage pas… une seule mesure par ligne, sans marge d'incertitude » · idem | F20 | oui | — |
| A-18 | RPM Blast 33,3 / 45,9 ; Tour Bite 1,25 « exception dans sa propre série » (47,1 à 50,6 %) · idem | F16, F10 | oui | — |
| A-19 | « La rigidité d'une corde, en lb/in, dit combien elle résiste à l'allongement quand on la frappe ; TWU la mesure jauge par jauge, sur une corde tendue » · idem | F34 | oui | — |
| A-20 | Médianes par tranche 49,1 / 40,4 / 36,8 / 32,9 ; « se retrouve à jauge égale » ; « environ un tiers » ; 24 et 10 lignes ; Hyper-G 1,20 (194,9 ; 25,7) ; RPM Blast 1,30 (232,6 ; 45,9) ; inversion toutes matières · idem | F27-F31 (recalculés : 49,05 → 49,1 ; R² 0,317 ; 24 ; 10) | oui | — |
| A-21 | Légende du schéma : points gris = lignes polyester, verts = lignes appariées par la base, « la rigidité tracée est celle que TWU a mesurée… pas celle du tableau » ; date 29/09/2026 · idem | F1, point glissant F2, I2 | oui | — |
| A-22 | « Ce que ça coûte » : « Les polyesters du classement qui gardent le mieux leur tension dans ce test sont aussi parmi les plus rigides : le 4G (286,9) et le RPM Team (280,6)… 38 et 37 » · idem EN | F9, F18, F3, bloc | **non, en partie** | **O-2** |
| A-23 | « Ce que ce pourcentage ne dit pas » : TWU ne décrit pas le calcul ; indication comparative de durée à la raideur aimée ; ni heures, ni durée de vie, ni casse ; pas de conversion en indice · idem | F32, F33, point glissant | oui | — |
| A-24 | §5 : deux seuils (35 ; 32 case cochée) et le second critère confort ; étendue 24 à 38 ; 1 kg = ½ point ; 10 lb/in « un peu plus d'un » ; 4G 22 → 18 kg : 38 → 36 ; 4G → O-Toro : 38 → 24 ; RA 70 : 4G 39, Tour Bite 36 · idem | CLAUDE.md §1 et v2.3.23, bloc | oui | — |
| A-25 | §5 : Defyer 100 (RA 66) et Pure Drive Standard (2025) (RA 69), 100 in², 16 × 19 ; tableau 5 × 4 ; puces (4G 38 à 40 ; Confidential 35 sur Pure Drive à 24 kg, « rigidité de fiche… non mesurée » ; 31 à 34 « ferme », seuil 32 si case ; O-Toro 25 à 27) ; « ne disent pas quel cordage mettre » · idem | F37-F39, bloc | oui ; alerte écrite en constat, non adoucie (règle 2) | — |
| A-26 | « Confortable… n'est pas souple » : PTP 8,6, fiche 220 non mesurée, « près de la médiane des 103 polyesters (216,6) » · idem | BASE | oui | — |
| A-27 | Encadré : RA 64 / 24 kg : médiane polyester 216,6 → 31, « un point sous » 32 ; 4G 38 ; O-Toro 25 = multifilament médian ; « aucune étude… (état au 8 décembre 2026) » ; professionnel de santé · EN idem | bloc, BASE (162 → 25) | oui (F7, F11) | — |
| A-28 | Encart configurateur et §6 : alerte dès 35, ou dès 32 case cochée ; libellé EN « Sensitive arm or elbow / shoulder pain » | `ARM_SENSITIVE_LABEL_EN`, `src/app/configurator/page.tsx` l. 49 | oui | — |
| A-29 | §6 : « les polyesters qui gardent le mieux leur tension sont souvent les plus rigides, donc les plus fermes au montage » · idem | F27 | oui (« souvent », tendance) | suivre **O-2** si la phrase du §4 change |
| A-30 | §7 : synthèse de 33 cordages, 15 sans fiche (dont Poly Tour Force, texte antérieur) ; Poly Tour Force « ni fiche, ni mesure » au relevé du 29/09/2026 · idem | F26, `tester-ratings.ts` (18 entrées) | oui | — (« souvent cité » : signal forum, S-3) |
| A-31 | FAQ « tient le mieux sa tension » : 21,3 / 22,0 / 22,2 « trop proches pour être départagés » ; médiane 41,2 ; « ceux qui perdent le moins sont souvent les plus rigides : le 4G donne 38 » · idem | F20, F1, bloc | oui | — (« souvent » : acceptable ; même nuance que O-2 si le rédacteur la reprend) |
| A-32 | FAQ « Confidential ou Mach-10 » : 15,6 / 15,5 ; 22,2 / 26,3 % en 1,30 ; 9,8/8,5 ; 10/9,2 ; 8,3/7,3 ; 8,7/6,7 ; « nous ne comparons pas leur rigidité » · idem | F3, F4, BASE, F40 | oui | — |
| A-33 | FAQ « montage le moins ferme » et FAQ « baisser la tension » : valeurs du bloc ; « aucune étude… » ; « État au 8 décembre 2026 » · idem | bloc, F7 | oui | — |
| A-34 | « Ce que cet article ne dit pas » et Sources : perte de tension « mesure de banc », 51 lb, protocole non détaillé, non convertible ; relevé complet 788 lignes dont 483 polyesters ; « Compare Strings » ; catalogue état du 8/12 · idem | F1, F32 | oui | — |
| A-35 | Lien entrant `combien-de-temps-dure-un-cordage` / `how-long-do-tennis-strings-last` : « la perte de tension des 18 polyesters du classement » | F20 | oui (le tableau en donne 16 lignes, dont 2 « non publiée » : les 18 y figurent) | date de cet article : voir **O-4** (réponse R-3) |

**Règles que le script ne voit pas**

- **F5** : les testeurs ne sont jamais nommés ni présentés comme auteurs d'une note du site ; « avis de testeurs (synthèse) » partout. Conforme.
- **F6** : la marge d'erreur chiffrée (« environ 0,5 point ») est retirée du corps FR et EN (Q-3) ; le `<head>` (FAQPage, réponse n° 1) la portait encore au 08/12 : R-1 à `tsa-acquisition`. Aucune autre métadonnée interne (confiance, notes brutes /20 par critère, TEN) n'est publiée. Conforme pour le corps.
- **F7** : aucun effet sur la santé ; la question FAQ « bras sensible » est remplacée ; 🩺 et « bras d'abord » retirés du §5 ; seuils dits comme ceux du site, « aucune étude », renvoi à un professionnel de santé ; alerte à 35 écrite en constat pour Pure Drive + Confidential à 24 kg et pour le 4G. La « Lecture » du §2 garde « (35 et plus, risque tennis elbow) » : c'est la définition du palier par le site (CLAUDE.md §1), conforme. Conforme.
- **F11** : relevé TWU daté (29/09/2026), catalogue « état du 8 décembre 2026 », encadré et FAQ datés. Conforme.

**Constats**

- **O-1** (à corriger, FR et EN) — §3, tableau des usages, ligne « Du confort » : « …sa fiche indique 220 lb/in, valeur non mesurée (voir § 4) » / « (see § 4) ». Depuis la renumérotation, le § 4 est « Tenir la tension » ; le développement « Confortable selon les testeurs n'est pas souple selon la mesure » est au **§ 5**. Correctif : « (voir § 5) » / « (see § 5) ». Les deux autres renvois « § 4 » du §3 (durabilité, O-Toro) visent bien la tenue de tension : à garder.
- **O-2** (à corriger, FR et EN) — §4, H3 « Les plus rigides tiennent mieux, en tendance », paragraphe « Ce que ça coûte » : « Les polyesters du classement qui gardent le mieux leur tension dans ce test sont aussi parmi les plus rigides : le 4G (286,9 lb/in) et le RPM Team (280,6 lb/in)… ». Le trio qui perd le moins compte aussi le Confidential (22,2 % en 1,30 mm), dont la ligne TWU mesure 222,3 lb/in (F3), dans le bas de l'échelle des 18 et sous la moyenne des fiches (230,4), et le schéma de l'article le montre à cette abscisse ; de plus la perte la plus basse du 4G (21,3 %) est celle de la 1,25 mm, mesurée 258,9 lb/in, alors que 286,9 est la rigidité de sa 1,30 (23,5 %). La phrase généralise à « les polyesters qui gardent le mieux » ce qui ne vaut que pour deux d'entre eux. Correctif proposé (sans citer 222,3 comme valeur du Confidential, divergence F40 non tranchée) : « Deux des trois polyesters du classement qui perdent le moins dans ce test, le 4G et le RPM Team, sont aussi les deux plus rigides des 18 (286,9 et 280,6 lb/in, mesures TWU), et leur indice atteint 38 et 37 dans notre exemple (RA 65, 22 kg), palier « très ferme ». » EN : « Two of the three ranked polys that lose the least in this test, 4G and RPM Team, are also the two stiffest of the 18 (286.9 and 280.6 lb/in, TWU measurements), and their index reaches 38 and 37 in our example (RA 65, 48.5 lb), very firm tier. » La suite (« À l'inverse, l'O-Toro… ») est inchangée. Les phrases du verdict, du §6 et de la FAQ, qui disent « tendent » ou « souvent », restent conformes.
- **O-3** (à corriger, FR et EN ; texte antérieur, rendu glissant par la mise à jour) — §3, ligne « Des effets », colonne « À surveiller » : « L'O-Toro est le seul souple de ce groupe » / « O-Toro is the only soft string in this group ». Vrai sur les rigidités de fiche (RPM Rough 235, Weiss 250, Tour Bite 255), mais le Weiss Cannon Ultra Cable, fiche 250 non alignée, est mesuré par TWU à **174,9 lb/in** en 1,23 mm (F19), soit plus souple que ce que l'article appelle « souple » ailleurs ; et le point vert du Weiss figure à cette abscisse sur le schéma du §4. Un lecteur (ou Weiss) relève la contradiction. Correctif : « L'O-Toro est le seul de ce groupe dont la rigidité est mesurée basse (165,7 lb/in, TWU) ; celles des trois autres sont des valeurs de fiche » / « O-Toro is the only one in this group with a low measured stiffness (165.7 lb/in, TWU); the other three are product-page values ». Divergence Weiss déjà consignée pour `tsa-core` (§2).
- **O-4** (à corriger hors de cet article, circuit court ; non bloquant pour la PR) — réponse à **R-3** : `combien-de-temps-dure-un-cordage` / `how-long-do-tennis-strings-last` datent les pertes TWU du « 1er octobre 2026 » (FR l. 421, 448, 633, 653, 669 et la réponse FAQPage l. 112 du `<head>` ; EN l. 386, 113 et suivantes). Aucun relevé daté du 01/10 n'est versionné ni documenté : `data/reference/` porte un relevé de rigidité du 08/08/2026 (480 lignes, sans perte de tension), le relevé complet du 29/09/2026 (vérifié identique le 10/10/2026) et l'extrait A5 du 26/11/2026. Le 01/10 est la date de publication de l'article (`ec9fd96`, 2026-10-01). Les valeurs citées sont identiques à celles du 29/09 (F21) ; une consultation en ligne le 01/10 est plausible (le relevé est identique avant et après), mais sans trace. Correctif : « relevé du 29 septembre 2026 » / « read on September 29, 2026 » partout dans cet article (corps : `tsa-redacteur` ; FAQPage l. 112-113 : `tsa-acquisition`), ce qui aligne les deux articles désormais liés.
- **S-1** — réponse à **R-4**, §4, première phrase : « Un cordage perd de la tension dès qu'il est monté, puis en jouant. » Défendu par le dossier `combien-de-temps-dure-un-cordage` (perte pendant la pose, F4 ; perte dans les 24 h **sans jouer**, essai USRSA, F8 ; ralentissement avec le temps, F1-F3). « Puis en jouant » laisse croire que seul le jeu fait perdre ensuite. Proposition : « Un cordage perd de la tension dès qu'il est monté, puis avec le temps et le jeu. » / « A string loses tension as soon as it is strung, then with time and play. »
- **S-2** — §4, tableau, Hyper-G, colonne « Jauges de la fiche sans mesure » : « 1,30 (jauge illisible sur la ligne TWU) ». TWU publie une jauge nominale de « 16 » (mm), lisible mais vraisemblablement erronée (F8). Proposition : « 1,30 (la ligne TWU « Hyper-G 16 » porte une jauge publiée de 16 mm : non rattachée) » ; EN à l'avenant.
- **S-3** — §7 : « Le Yonex Poly Tour Force, souvent cité » : « souvent » repose sur des signaux de forum (L4) non comptés. Proposition : « Le Yonex Poly Tour Force, cité dans les questions de joueurs, … » ou couper « souvent cité ».

**R-4, le reste** : notes /10 du Confidential et du Mach-10 confirmées contre la base (contrôle 9,8 / 8,5 ; durabilité 10 / 9,2 ; confort 7,3 / 8,3 ; puissance 6,7 / 8,7) ; libellé EN de la case confirmé (`ARM_SENSITIVE_LABEL_EN`) ; médianes confirmées : 103 polyesters, 216,6 lb/in, indice 31 ; 45 multifilaments, 162 lb/in, indice 25 (RA 64, 24 kg).

**Conclusion** : **non conforme en l'état, 4 corrections (O-1 à O-4, aucune bloquante C)** et 3 suggestions. `redaction:valeurs` : 111 valeurs contrôlées, 0 écart, sortie 0. O-1 à O-3 portent sur cette PR ; O-4 sur l'article lié (circuit court, peut suivre). Après O-1 à O-3, je ne revérifie que les phrases touchées.

### Test de glissance

| Affirmation contestable | Par qui (fabricant · cordeur · médecin) | Défense (fait n°) ou « sans défense » |
|---|---|---|
| Confidential à 245 lb/in, indice 33 à 35, « très ferme » sur Pure Drive à 24 kg | Solinco (fabricant) | Défendue : valeur de fiche, dite « non mesurée » à chaque occurrence ; sens prudent (sur-alerte possible, la mesure TWU 1,30 étant plus basse) ; divergence consignée pour `tsa-core` (F40) |
| Weiss Cannon « parmi » les cordages ; « l'O-Toro est le seul souple de ce groupe » | Weiss Cannon (fabricant) | **Sans défense en l'état** : la mesure TWU (174,9, F19) contredit le sens que le lecteur donne à « souple » ; corrigée par **O-3** |
| « Les polyesters… qui gardent le mieux leur tension sont aussi parmi les plus rigides » (4G, RPM Team) | Solinco, Luxilon (fabricants) ; cordeur | **Défense partielle** : vraie pour 4G et RPM Team (F9, F18), pas pour le Confidential (F3) ; corrigée par **O-2** |
| Pertes de tension par jauge (Tour Bite 47,1 à 50,6 %, Cyclone 47,9 à 48,1 %, Weiss 47,7 %, O-Toro 44,4 %) | Solinco, Völkl, Weiss Cannon, Toroline | Défendue : mesure L1 publiée par TWU, relevé daté et versionné, jauge nommée, série suspecte signalée (F5, F10, F13, F19) ; « classement relatif, pas une durée de vie » (F32) |
| RPM Team 22,0 % « parmi ceux qui perdent le moins » | Babolat ; lecteur averti | Défendue : ligne « Babolat RPM Team 16 Black », appariement manuel dit dans la note * (F18) |
| ALU Power 46,6 %, Poly Tour Rev 33,3 / 34,4 % | Luxilon, Yonex | Défendue : intitulés TWU recopiés, non rattachés à une jauge de la fiche (note §, F14, F15) |
| ReString Zero et RPM Rough « non publiée par TWU » | ReString, Babolat | Défendue : aucune ligne au relevé du 29/09/2026 (F7, F12) ; pas de valeur comblée |
| « Les plus rigides tiennent mieux, en tendance », avec inversion toutes matières | cordeur | Défendue : calcul sur 483 lignes, r −0,56, R² 0,32, contre-exemples chiffrés, « entre polyesters » (F27-F31) |
| « TWU ne décrit pas comment il calcule ce pourcentage » | TWU | Défense partielle : vrai des pages « Compare Strings » et « String Stiffness » ouvertes (F32, F34) ; toutes les pages du Learning Center n'ont pas été lues |
| « 4 kg de moins retirent 2 points ; changer de cordage est le levier principal » | cordeur | Défendue : dit « dans la formule du site » et « sur l'indice » (bloc, `calculateRCS`) ; aucune affirmation sur la sensation ou le bras |
| Indices des Defyer 100 et Pure Drive Standard (2025) | Wilson, Babolat | Défendue : RA de la base (F37, F38), génération nommée, « ces indices décrivent des montages ; ils ne disent pas quel cordage mettre » |
| Seuils 32 / 35, « risque tennis elbow » dans la lecture des paliers | médecin | Défendue : seuils dits comme ceux des alertes du site, « aucune étude ne fixe un indice à ne pas dépasser (état au 8 décembre 2026) », renvoi à un professionnel de santé ; aucun effet protecteur promis (F7, CLAUDE.md §1) |
| « Confortable selon les testeurs n'est pas souple selon la mesure » (Poly Tour Pro) | Yonex | Défendue : note éditoriale /10 et rigidité de fiche dites comme telles, « nous ne le classons pas en souplesse » (BASE) |
| « Un cordage perd de la tension dès qu'il est monté, puis en jouant » | cordeur | Défendue sur le fond (dossier `combien-de-temps-dure-un-cordage`, F1-F8) ; formulation incomplète, **S-1** |

**Bilan** : 14 affirmations contestables, 1 sans défense en l'état (O-3), 2 à défense partielle (O-2 ; protocole TWU).

### Revérification après passe finale

*2026-12-08, `tsa-pigiste`, circuit court : seules les phrases de `git diff 3ab275c 9a3173b -- public/` (4 fichiers, 41 lignes) et leur voisinage immédiat. Contrôlées contre F1-F42, la base (`src/data/strings-database.ts`) et `data/reference/twu-releve-complet.json` (`retrieved` 2026-09-29).*

| Constat | Phrase visée (FR / EN) | Contrôle | Statut |
|---|---|---|---|
| **O-1** | §3, « Du confort » : « (voir §&nbsp;5) » / « (see §&nbsp;5) » | H3 « « Confortable » selon les testeurs n'est pas « souple » selon la mesure » sous le H2 « 5. La fermeté de votre montage » (FR l. 1054, EN l. 994) | **soldé** |
| **O-2** | §4 « Ce que ça coûte » : « Deux des trois polyesters du classement qui perdent le moins dans ce test, le 4G et le RPM Team, sont aussi les deux plus rigides des 18 (286,9 et 280,6 lb/in, mesures TWU)… 38 et 37 » ; FAQ n° 2 « Deux d'entre eux, le 4G et le RPM Team, sont aussi les plus rigides des 18 » ; EN à l'identique | trio 21,3 / 22,0 / 22,2 % (F20) ; rigidités de fiche des 18 : 286,9, 280,6, puis 255 (Tour Bite), aucune autre au-dessus de 280,6 (F42) ; 286,9 = TWU 1.30 (F9), 280,6 = TWU appariement manuel (F18) ; indices 38 / 37 au bloc (`redaction:valeurs`) | **soldé** |
| **O-3** | §3, « Des effets » : « L'O-Toro est le seul de ce groupe dont la fiche porte une rigidité mesurée (165,7 lb/in, TWU) ; celles des trois autres sont des valeurs de fiche, non alignées sur une mesure : nous ne les classons pas en souplesse » / EN | base : O-Toro 165,7 = `stiffnessByGauge` 1.23 ; Tour Bite 255 (mesures 161,7 à 237,7, série suspecte, F10) ; Weiss 250 (mesure 174,9, F19) ; RPM Rough 235, aucune ligne (F12) : aucun des trois n'est aligné. 174,9 n'est pas écrit (divergence non tranchée) | **soldé** |
| **O-4** | `combien-de-temps-dure-un-cordage` et `how-long-do-tennis-strings-last` : « relevé(es) du / le 29 septembre 2026 », « read (on) September 29, 2026 » (5 passages chacun, plus la réponse FAQPage l. 112 / 113 déjà alignée) | les 9 lignes du tableau relues dans le relevé du 29/09 : VS Touch 15L (1.35) Gut 12,4 ; X-One Biphase 17 (1,24) Nylon/Polyurethane 15,1 ; NXT 16 (1,30) Nylon 20,5 ; 4G 16L 21,3 ; Lynx Tour 17 24,6 ; Hyper-G 16L 24,7 ; RPM Blast 17/1.25 33,3 et 16 45,9 ; ALU Power 125/16L 46,6 : **9 / 9 identiques**. Plus aucun « 1er octobre » hors date de publication. Date visible « mis à jour le 8 décembre 2026 », `dateModified` et `sitemap.ts` au 2026-12-08 | **soldé** |
| **S-1** | §4 : « puis avec le temps et le jeu » / « then with time and play » | dossier `combien-de-temps-dure-un-cordage` F1-F4, F8 | **soldé** |
| **S-2** | §4, Hyper-G : « 1,30 (la ligne TWU « Hyper-G 16 » porte une jauge publiée de 16 mm : non rattachée) » / EN | relevé l. 563 : `"name":"Solinco Hyper-G 16"`, `"gaugeNominalMm":16` (F8) | **soldé** ; voir N-1 |
| **S-3** | §7 : « cité dans des questions de joueurs » / « which comes up in players' questions » | plus de fréquence affirmée ; signal L4, non chiffré | **soldé** |
| **P1** (lb, kg) | EN : « 48.5 lb (22 kg) », « about 9 lb (4 kg) », « from 48.5 to 39.7 lb (22 to 18 kg) », « 53 lb, 24 kg » | 22 kg = 48,50 lb ; 18 kg = 39,68 → 39,7 ; 24 kg = 52,9 → 53 ; 4 kg = 8,8 → « about 9 » ; les nombres en kg sont ceux du FR ; indices inchangés | **conforme** |
| **P3** | FAQ « montage le moins ferme » : lien `/configurator` / `/en/configurator` | routes existantes (§1 du CLAUDE.md, v2.3.36) ; texte de la réponse inchangé | **conforme** |

**N-1** (signal, aucune correction demandée) — le relevé porte aussi une ligne « Solinco Hyper-G 16 Round (1.30) » (Polyester, 1,30 mm, 226,3 lb/in, 32,3 %), non appariée par la règle stricte (intitulé distinct, « Round »). Qu'il s'agisse d'un autre produit que l'Hyper-G de la fiche est probable, **non établi** (aucune page ouverte). La phrase de l'article (1,30 « non rattachée ») reste exacte ; si un lecteur l'oppose, la défense est l'appariement strict de la base (F1). Pour `tsa-core` s'il veut trancher l'identité.

**Contrôle automatique après passe finale** :

```
$ npm run -s redaction:valeurs -- docs/redaction/meilleur-cordage-polyester-2026-choix.md
  OK    raquette head-instinct-mp | ra | 65
  OK    raquette head-instinct-pwr-115 | ra | 70
  OK    raquette head-boom-team-2024 | ra | 64
  …
  OK    rcs babolat-pure-drive-standard + toroline-o-toro @ 24 | rcs | 27

111 valeur(s) contrôlée(s), 0 écart(s)
exit=0
```

Aucune valeur produit n'a changé dans la passe finale : le bloc `valeurs-produit` reste valable tel quel. Pour information (script de `tsa-measure`, `<head>` de `tsa-acquisition`) : `node scripts/qa-jsonld.mjs` → « Conforme — 0 échec(s), 1 avertissement(s) » (sitemap construit non vérifié, build absent du worktree).

**Conclusion de la revérification** : **conforme**. O-1 à O-4 et S-1 à S-3 soldés, P1 et P3 sans écart ; aucune nouvelle correction (C/O/S), un signal (N-1). F5, F6, F7, F11 : rien de nouveau dans les phrases touchées (dates de relevé corrigées, `dateModified` et date visible au 08/12).

---

## 6. Revue SEO — `tsa-acquisition`

### Contrôle on-page

Passe du 2026-12-08, commit `3ab275c` (head des deux articles, `sitemap.ts`, cartes des deux index). Aucun mot du corps touché.

- [x] title, meta, H1 et slug conformes au brief. Title FR `Meilleur cordage polyester 2026 : lequel choisir ?` (50 caractères, espaces insécables), EN `Best Polyester Tennis Strings 2026: Which One to Pick` (53) ; meta FR 145, EN 129 (celles du brief, la perte de tension TWU étant donnée au §4, R-1) ; og et twitter alignés sur title et meta ; H1 du rédacteur = H1 du brief ; slugs inchangés. « relu pour votre bras » / « Read for Your Arm » et « le meilleur pour le bras » sortis du `<head>` et des cartes (F7). `keywords` : « tennis elbow », « confortable » / « softest » retirés ; « quel cordage polyester choisir », « perte de tension cordage polyester » ajoutés (EN équivalents).
- [x] canonical inchangés ; hreflang `fr-FR` / `en-US` / `x-default` → FR sur les deux pages, réciproques, vers deux URL existantes (étaient `fr` / `en`).
- [x] JSON-LD : `Article` (`headline` = H1, `description` = meta, `image`, `datePublished` 2026-10-09, `dateModified` 2026-12-08, auteur `#pierre-fermanian`, `inLanguage` EN passé à `en-US`), `BreadcrumbList` inchangé ; `FAQPage` reconstruit depuis le texte affiché (balises retirées, entités décodées), 5 questions FR et 5 EN dans l'ordre de la page : réponse n° 1 sans la « marge d'erreur d'environ 0,5 point » (Q-3), question « bras sensible » remplacée par les trois questions affichées, « État au 26 octobre » devenu « 8 décembre » avec le corps. `article:modified_time` ajouté.
- [x] og:image et twitter:image : couvertures `-fr` et `-en` en 1200 × 630 (lues par PIL), `og:image:alt` et `twitter:image:alt` présents, inchangés (ils décrivent l'image).
- [x] sitemap : `BLOG_ARTICLES` et `EN_BLOG_ARTICLES`, `modified` 2026-11-26 → 2026-12-08 ; build : `<lastmod>` à la bonne date (audit:jsonld). Index FR et EN : **titre et résumé de la carte seulement**, date de publication (9 octobre) conservée selon la règle de l'index. Recouvrement avec la PR #190 (`public/blog/index.html`) : `git merge-tree` sans conflit le 08/12 ; avec la PR #191 : seul `scripts/qa-blog-images.exceptions.json` en conflit, déjà traité par R-2.
- [x] maillage : configurateur dans le corps, FR 7 liens `/configurator`, EN 5 liens `/en/configurator`, aucun `/en/configurator.html`, aucun `noreferrer` ni `referrerpolicy` ; entrants : 8 articles FR et 7 EN pointent vers la paire (dont `combien-de-temps-dure-un-cordage` / `how-long-do-tennis-strings-last`, posés par le rédacteur) ; `cordage-mono-vs-multifilament` reste à lier après #186 (brief).
- [x] contrôles (build exit 0 avant) : `audit:jsonld` **0 échec** (8 avant : FAQPage FR et EN, sitemap source et construit) ; `audit:claims` 0 échec, 10 avertissements, aucun sur ces deux articles ; `audit:comptages` 0 échec, 12 avertissements sur d'autres articles (« 140 raquettes » du guide du matériel) ; `audit:blog-funnel` intact ; `audit:blog-images` conforme, les deux articles hors exceptions.
- [x] **Après la passe finale (R-5), commit `bfe996f`** : FAQPage des 4 fichiers recopié sur le texte affiché, question et réponse, insécables compris là où le corps en porte. Modifiés : FR Q1 (question, insécable), Q2 (dernière phrase, O-2), Q5 (question et réponse, insécables) ; EN Q2 (dernière phrase, O-2 et P1), Q5 (« about 9 lb (4 kg) », P1) ; `combien-de-temps-dure-un-cordage` et `how-long-do-tennis-strings-last`, question « polyester » (relevé du 29/09/2026, O-4). Inchangés : Q4 FR et EN (seule la balise `<a>` s'ajoute au corps, P3) et toutes les autres questions des 4 fichiers, relues. `sitemap.ts` : les deux articles liés 2026-11-21 → 2026-12-08. `<head>` des deux articles liés : `dateModified` déjà au 08/12 (rédacteur), aucun `article:modified_time` à aligner (ils n'en portent pas). Cartes d'index non touchées (date de publication). Contrôles : `npm run build` exit 0 ; `audit:jsonld` **0 échec** (9 avant : 5 FAQPage, 4 sitemap source et construit) ; `audit:blog-funnel` intact ; `audit:blog-images` conforme.

### Propositions au rédacteur

| # | Où | Proposition | Motif SEO | Réponse du rédacteur |
|---|---|---|---|---|
| P1 | EN, FAQ « holds its tension best » et tableau d'exemple (« RA 65, 48.5 lb ») ; FAQ « Is lowering the tension… » (« 4 kg (about 9 lb) ») | Écrire la tension en lb puis kg : « 48.5 lb (22 kg) », « about 9 lb (4 kg) ». | Charte §5 EN ; la FAQ est recopiée en JSON-LD et sert d'extrait de résultat : je réaligne le FAQPage sur ta version. | **Acceptée**, étendue à tout le corps EN (9 passages : verdict, Lynx Tour, Mach-10, « What it costs », §5 deux phrases, FAQ 2 et 5, limites). Hors parenthèses : « 48.5 lb (22 kg) », « about 9 lb (4 kg) », « from 48.5 to 39.7 lb (22 to 18 kg) » ; dans une parenthèse, pour éviter des parenthèses imbriquées : « (RA 65, 48.5 lb, 22 kg) », comme le montage de référence déjà écrit « 53 lb, 24 kg ». Aucun nombre changé. |
| P2 | FR, H1 et FAQ n° 1 et n° 5 (« 2026 : le classement », « en 2026 ? », « confortable ? ») | Espace insécable avant `:` et `?`, comme les trois questions nouvelles. | Charte §5 ; homogénéité H1 / `headline` (insécable côté JSON-LD). Aucun effet sur `audit:jsonld`. | **Acceptée** : H1, questions n° 1 et n° 5, et la réponse n° 5 (« site&nbsp;: », « 4&nbsp;kg », « lb/in » insécables). |
| P3 | FR et EN, FAQ « montage le moins ferme », phrase « Le configurateur calcule l'indice… » | Facultatif : lier « configurateur » (`/configurator`, `/en/configurator`). | A3 : c'est la réponse que les moteurs extraient le plus volontiers ; le lien sert le lecteur au moment où il veut son propre indice. | **Acceptée**, FR et EN, sans `rel` (A3). Le texte de la réponse ne change pas, seule la balise s'ajoute. |

### Vérification en production (après fusion)

- À faire après le GO de Pierre et le déploiement : 200 sur les deux URL et les images (`qa-blog-images.mjs --url`), canonical et hreflang servis, `<lastmod>` 2026-12-08 au sitemap. Aucune soumission à Bing ou Google sans son consentement (charte §6).

---

## 7. Journal

- AAAA-MM-JJ · `<agent>` — ce qui a été fait. RELAIS → …
- 2026-12-08 · `tsa-acquisition` — Brief SEO (§1) rempli pour la mise à jour FR et EN : requêtes inchangées, élargies vers « quel polyester choisir » ; angle = tenue de tension chiffrée par la colonne `tensionLossPct` du relevé TWU versionné, à jauge nommée, et compromis rigidité / perte de tension, plus l'indice sur deux cadres nommés de la base ; un nouveau H2 (tenue de tension), un H2 court (trois questions), §4 renommé sans 🩺 ni « bras d'abord » (F7) ; title FR et EN ramenés sous 60 caractères, sans « pour votre bras » ; cannibalisation : différencier de `combien-de-temps-dure-un-cordage`, `guide-materiel-tennis` §3 et `cordage-polyester-tennis-elbow`, lier `cordage-mono-vs-multifilament` après la PR #186 ; visuel de corps obligatoire (exception `audit:blog-images` qui tombe) : nuage rigidité × perte de tension par script. SERP Bing et Google : NON DOCUMENTÉ. Mise à jour planifiée fixée en en-tête (2027-01-11 décision sur l'année, 2027-10-09 revue). Q1 à Q10 au pigiste. RELAIS → `tsa-pigiste`.
- 2026-12-08 · `tsa-pigiste` — Étape 2, dossier de faits et iconographie. Relus : l'en-tête et le §1 du dossier, la charte (§2, F1 à F11), le relevé TWU versionné, les fiches des 18, de 4G Soft, Multifeel, RIP Control, Defyer 100 v1 et Pure Drive (2025), le tableau de l'article FR et le dossier `combien-de-temps-dure-un-cordage` (F24-F29). Appariement strict rejoué depuis le relevé versionné, à l'identique de `c2-par-jauge.mts`, et corrélations calculées hors dépôt (scripts non versionnés, rejouables). Règles d'hôte de twu.tennis-warehouse.com lues avant toute page, robot nommé : `robots.txt`, `agents.md` et `llms.txt` répondent tous trois 404, donc aucune restriction publiée. Pages TWU ouvertes : « Compare Strings », « String Stiffness », « Spin and String Stiffness ». Aucun refus d'accès. Deux recherches par moteur ; les extraits ne sont cités nulle part. §2 : 42 faits, dont 37 confirmés (F10, F14 et F15 avec réserve : série suspecte, lignes hors appariement strict), 2 divergents (F3 pour la rigidité, sa perte étant confirmée ; F40) et 3 introuvables (F7, F12, F26). Le §2 compte aussi 8 entrées « Introuvable », 6 lignes de divergences pour `tsa-core` (une hausse, Poly Tour Rev) et 13 points glissants. §3 : couverture conservée, nuage TWU par script (I2) et tableau optionnel raquettes × cordages (I3) ; aucune photo cherchée (motif au §3). Correction du brief : Mach-10 est mesuré. Q8 et Q9 exclus. `redaction:valeurs` sans objet à cette étape (aucune valeur nouvelle écrite). Rien commité. RELAIS → `tsa-redacteur`.
- 2026-12-08 · `tsa-redacteur` — Étape 3, corps FR et EN mis à jour, visuel produit. **Plan** : celui du brief, deux écarts. (1) Pas de colonne « perte de tension » dans le tableau des 18 : la perte se donne par jauge (une à quatre valeurs par cordage), illisible dans une colonne sur mobile, et la mettre à côté des moyennes /20 rapprochait deux natures (F2) ; un tableau à part au nouveau §4, rangé par valeur la plus basse, avec les 14 mesurés, ALU Power et Poly Tour Rev sous leur intitulé TWU (§) et les deux non publiés. (2) « Choisir en trois questions » est le §6, avant « Ceux qui manquent » (§7) : la synthèse suit l'analyse ; les deux restent avant la FAQ. Ancres : `#bras` → `#fermete` (EN `#arm` → `#firmness`), `#tension`, `#choisir` / `#choose` ; aucune ancre entrante ne visait `#bras` ni `#arm` (grep du 08/12). **§3** : la ligne « De la durée » devient « De la durabilité », dite note éditoriale et renvoyée au §4 ; « maintien de tension et durabilité parmi les meilleurs » (Confidential, 4G) adossé aux pertes TWU à jauge nommée, durabilité dite note de fiche (F36) ; Mach-10 : « sans renoncer au confort » remplacé par la condition de préférence et le palier « ferme » (F7) ; O-Toro : perte 44,4 % au-dessus de la médiane 41,2 %. **§4 nouveau** (tenue de tension) : trois H3 du brief ; points glissants suivis (pas de départage 21,3/22,0/22,2 ; RPM Team dit apparié à la main ; Tour Bite 1,25 dit atypique ; tendance « entre polyesters » avec ses contre-exemples F30 et l'inversion F31 ; rigidité tracée dite TWU, pas celle du tableau ; pas de conversion perte → indice ; date 29/09/2026). **§5** renommé sans 🩺 ni « bras d'abord » ; tableau Defyer 100 / Pure Drive Standard (2025) (F37-F39), alerte à 35 (Pure Drive + Confidential à 24 kg, 4G partout) écrite en constat, Confidential dit calculé sur sa rigidité de fiche non mesurée ; encadré : médiane polyester 216,9 → 216,6 (base au 08/12, indice 31 inchangé), date au 8 décembre 2026. **FAQ** : n° 1 sans marge ; « bras sensible » remplacée par « montage le moins ferme » (brief point 7) ; deux questions ajoutées (tenue de tension, Confidential ou Mach-10, sans verdict et sans comparer leur rigidité, natures différentes). **Limites** et **sources** : perte de tension « mesure de banc » ; relevé complet et page « Compare Strings » cités. **Q-3** : marge d'erreur retirée (F6), question à Pierre au §4. **EN** : adaptation, mêmes faits et valeurs, tensions en lb puis kg dans les passages nouveaux, liens `/en/strings/…`, `/en/racquets/…`, `/en/configurator` dans le corps (§6, FAQ) ; substitution de #191 à l'identique (3 liens) ; phrase de l'encart final « The configurator suggests a racquet, a string and a tension range from your level, style and budget » réécrite (questionnaire retiré le 20/11/2026, CLAUDE.md v2.3.36). **Liens entrants** posés : `combien-de-temps-dure-un-cordage` et `how-long-do-tennis-strings-last`, fin du H3 « Tous les cordages… », une phrase vers `#tension` ; `guide-materiel-tennis` déjà lié, non touché. **Visuel** : I2 par `scripts/blog-covers/build-tenue-tension-figure.mts` (`--check` vert, deux tests négatifs détectés) ; les deux articles sortent de `scripts/qa-blog-images.exceptions.json`. **Contrôles** : `npm run build` exit 0 ; `audit:blog-images` conforme (9 avertissements d'exceptions d'autres articles) ; `audit:blog-funnel` intact ; `audit:jsonld` 6 échecs, tous du `<head>` et du sitemap (R-1, étape 4b) ; `qa-claims --all` : aucun motif sur les deux articles ; `build-rigidite-figures.mts --check` et `audit:comptages` conformes ; `redaction:valeurs` : 0 valeur (bloc du §5 à remplir par le pigiste) ; aucun « À SOURCER ». Rendu Playwright (`next start`, Chrome) FR et EN, 1280 et 390 px, clair et sombre : aucun débordement de page, couverture chargée, schéma présent et lisible en sombre ; les tableaux larges défilent dans leur cadre à 390 px. Commits sur la branche, rien poussé. RELAIS → `tsa-pigiste` (fact-check §5, test de glissance, R-3, R-4) et `tsa-acquisition` (passe on-page 4b, R-1).
- 2026-12-08 · `tsa-acquisition` — Étape 4b, passe on-page (commit `3ab275c`, rien poussé ; ce dossier non commité, le pigiste y écrit). `<head>` FR et EN : title (50 / 53), meta (145 / 129), og, twitter, hreflang `fr-FR` / `en-US` / `x-default`, `article:modified_time`, JSON-LD (`headline` = H1, description, keywords sans « tennis elbow », `en-US`), FAQPage reconstruit mot pour mot sur les 5 questions affichées, marge d'erreur de 0,5 point retirée (R-1, Q-3). `sitemap.ts` : 2026-12-08 pour les deux. Cartes des deux index : titre et résumé seulement (date de publication gardée) ; merge-tree propre avec #190, conflit avec #191 limité aux exceptions d'images (R-2). Contrôles : build exit 0, `audit:jsonld` 0 échec (8 avant), `audit:claims` et `audit:comptages` 0 échec, aucun avertissement sur ces articles, `audit:blog-funnel` et `audit:blog-images` verts. Propositions P1 à P3 au §6 (lb puis kg en EN, insécables FR, un lien configurateur facultatif). RELAIS → `tsa-redacteur`.
- 2026-12-08 · `tsa-pigiste` — Étape 4a, fact-check final et test de glissance, sur la branche @ `d5f05cc` (non commité, `tsa-acquisition` travaille en parallèle sur le `<head>`). Lus en entier : corps FR et EN des deux articles, diff `origin/main` des deux articles liés (une phrase-lien chacun). Bloc `valeurs-produit` rempli (111 valeurs : 18 × moyenne, niveau, rigidité, indice au montage exemple ; rangs ; RA et montages de référence ; Defyer 100 et Pure Drive × 5 cordages × 22 et 24 kg) ; `redaction:valeurs` : 111 contrôlées, 0 écart, sortie 0. Hors outil, script hors dépôt (non versionné, rejouable) : notes /10 citées, moyenne des rigidités, médianes et effectifs du catalogue, et les 30 pertes de tension TWU relues ligne à ligne dans le relevé versionné, plus les statistiques F27-F30 recalculées : aucun écart. Parité FR/EN vérifiée sur les nombres. 35 affirmations rattachées ; constats : O-1 (renvoi « § 4 » → « § 5 »), O-2 (« les plus rigides » vrai pour 4G et RPM Team, pas pour le Confidential), O-3 (« seul souple » contredit par la mesure TWU du Weiss), O-4 (date « 1er octobre » de l'article lié, réponse à R-3), S-1 à S-3 ; aucun C. Glissance : 14 affirmations, 1 sans défense en l'état (O-3). R-3 et R-4 répondus au §4. Aucune page web ouverte à cette étape ; outil non modifié. RELAIS → `tsa-redacteur` (O-1 à O-3, puis O-4 en circuit court ; S-1 à S-3 à son choix) et `tsa-acquisition` (O-4 pour la FAQPage de `combien-de-temps-dure-un-cordage`).
- 2026-12-08 · `tsa-redacteur` — Étape 5, passe finale. Fact-check soldé : O-1, O-2 (et la même nuance en FAQ n° 2), O-3 (reformulé, motif au §4 R-5), S-1 à S-3, FR et EN ; O-4 en circuit court dans le corps de `combien-de-temps-dure-un-cordage` et `how-long-do-tennis-strings-last` (date du relevé 29/09/2026, date visible et `dateModified` au 08/12). Propositions SEO P1 à P3 acceptées (§6). Aucun nombre changé dans les deux articles du classement ; aucune alerte touchée, aucun effet santé ajouté. Q-3 (marge d'erreur) laissée à Pierre. `<head>` non touché hors `dateModified` des deux articles liés. Contrôles : voir le rapport de passe (build, `--check` du schéma, `audit:blog-images`, `audit:claims`, `redaction:valeurs`). RELAIS → `tsa-acquisition` (FAQPage des 4 fichiers et `sitemap.ts`, liste au §4 R-5), puis `tsa-pigiste` (vérification des seules phrases touchées).
- 2026-12-08 · `tsa-acquisition` — Étape 4b, suite de R-5 (commit `bfe996f`, rien poussé ; dossier non commité). FAQPage des 4 fichiers recopié mot pour mot sur les FAQ affichées (FR Q1, Q2, Q5 ; EN Q2, Q5 ; question « polyester » des deux articles liés ; Q4 inchangée, balise seule) ; `sitemap.ts` : `combien-de-temps-dure-un-cordage` et `how-long-do-tennis-strings-last` au 2026-12-08. Corps non touché. Build exit 0, `audit:jsonld` 0 échec (9 avant), `audit:blog-funnel` et `audit:blog-images` verts. RELAIS → `tsa-pigiste` (vérification des seules phrases touchées), puis `tsa-redacteur` (PR).
- 2026-12-08 · `tsa-pigiste` — Revérification après passe finale (circuit court, diff `3ab275c..9a3173b` sur `public/`, 4 fichiers). O-1 à O-4, S-1 à S-3 soldés ; P1 (conversions lb/kg) et P3 (liens configurateur) conformes ; tableau TWU de `combien-de-temps-dure-un-cordage` relu 9/9 contre le relevé du 29/09/2026. `redaction:valeurs` : 111 contrôlées, 0 écart, sortie 0. Un signal sans correction (N-1, ligne « Hyper-G 16 Round (1.30) »). **Conforme.** Écrit au §5 « Revérification après passe finale » ; non commité (consigne de l'orchestrateur).

## Arbitrages du 2026-12-15 (délégués par Pierre : « je te laisse faire les arbitrages les plus logiques »)

- **A-1 · Année du titre et du slug.** Slugs `meilleur-cordage-polyester-2026` / `best-polyester-tennis-strings-2026` **inchangés, définitivement** : un slug est un identifiant (avis Opus 5.5 du 23/10/2026, point 3) ; un renommage coûte une 301, la reprise des liens entrants et une réindexation, alors que le site n'a que deux pages indexées (Search Console, 05/12/2026). Le **title et le H1 gardent « 2026 »** tant que le contenu est la synthèse des testeurs du 09/10/2026 et le relevé TWU du 29/09/2026 : mettre « 2027 » sur des données de 2026 serait une date trompeuse, et retirer l'année effacerait l'information utile au lecteur (un classement daté, exception de la charte §1). **À la revue du contenu** (2027-10-09 au plus tard : nouvelle synthèse, nouveau relevé TWU), le title et le H1 prennent l'année de la revue, et le slug reste le même. L'échéance du 2027-01-11 est levée.
- **A-2 · Marge d'erreur « environ 0,5 point » (Q-3).** **Non republiée.** Aucune source du dossier ne porte ce chiffre ; c'est une métadonnée interne d'évaluation (charte F6). Le constat sans chiffre (« deux cordages séparés de quelques dixièmes de point ne se départagent pas ») reste. Vérifié en production le 2026-12-15 : la marge n'apparaît plus ni dans l'article FR ni dans l'article EN. Q-3 close.
