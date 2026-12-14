# Bilan matériel de la saison 2026 et ce qu'on peut attendre de 2027 (tournée australienne)

| Champ | Valeur |
|---|---|
| Slug FR / EN | `bilan-materiel-tennis-2026` / `pro-tennis-equipment-2026-review` (tranché par `tsa-acquisition` le 03/12/2026, motifs au §1 « Balises ») |
| Circuit | complet (nouvel article FR + EN) |
| Branche | `agent/redaction/bilan-materiel-tennis-2026`, partie de `main` @ `b358472` |
| Ouvert le | 2026-12-03, par l'orchestrateur |
| Demande d'origine | Pierre, 03/12/2026 : « J'aimerais bien un article bilan de la saison 2026 sous le prisme du matériel qui soit complémentaire à ce que le site offre déjà. Mais qui cite les préférences des joueurs, les tendances émergeantes et ce qu'on peut attendre de 2027 qui commencera avec la tournée Australe » ; puis : « je souhaite quelques photos de joueurs: on ne peut pas constamment s'en dispenser. On ne peut pas trop "site IA"... ». Hors feuille « TSA · Idées d'articles » (aucune ligne voisine au 03/12). |
| Statut | PR #183 ouverte le 2026-12-03 (https://github.com/PleneufMC/Tennis-String-Advisor/pull/183), en attente du GO de Pierre |
| Mise à jour planifiée | **03/02/2027** (fixée par `tsa-acquisition` le 03/12/2026) : le mercredi qui suit la finale messieurs de l'Open d'Australie 2027, date à confirmer par le pigiste (§1, Q13). Ce jour-là, le volet 2027 passe du futur au constat (ce que Melbourne a montré, sources datées), le `dateModified` et la date visible changent, et l'on décide si l'article reste en l'état jusqu'au bilan 2027 (décembre 2027). Relecture légère possible vers le 06/01/2027 si des sorties 2027 annoncées deviennent officielles entre-temps. |

> Règles : `docs/redaction/CHARTE.md`. Déroulé : `docs/redaction/README.md`.
> On n'écrit que dans ses sections ; on répond aux questions qui nous sont
> adressées au §4 ; chaque passage laisse une entrée au §7.

### Note de l'orchestrateur (cadrage)

- **Trois volets demandés par Pierre** : (1) préférences des joueurs en 2026 (cadres, cordages, tensions, changements de matériel en cours de saison) ; (2) tendances émergentes ; (3) ce qu'on peut attendre de 2027, à partir de la tournée australienne (janvier 2027 : United Cup, Brisbane, Adélaïde, Auckland, Hong Kong, Open d'Australie).
- **Complémentarité imposée** : l'article ne refait aucun des articles existants, il les relie. Déjà en ligne :
  - `actualite-materiel-tennis-2026-guerre-du-spin` (17/06/2026, avant Wimbledon : Pure Aero Gen 9, VCORE, Speed 2026, Wilson Python, mouvements de raquettes du premier semestre) ;
  - `analyse-setups-atp-top-20` (setups 2024-2025 du top 20 ATP) ;
  - `challengers-sinner-alcaraz-2026` (07/01/2026, six joueurs et leur matériel) ;
  - `materiel-next-gen-fonseca-mensik-cobolli-jodar` (01/10/2026) ;
  - `nouveautes-equipement-tennis-2025-2026` (06/01/2026, prévisions pour l'Open d'Australie 2026) ;
  - `meilleures-raquettes-tennis-2026` (classement par profil) ; `meilleur-cordage-polyester-2026` ;
  - `cordage-tennis-chaleur` (chaleur et tension, utile pour Melbourne).
  Ce qui manque : le regard **rétrospectif** sur toute la saison (y compris le second semestre, après le 17/06) et la **prospective** 2027.
- **Photos de joueurs (Pierre, 03/12)** : de vraies photos de joueurs sous licence (voie 1, Wikimedia Commons ; charte §4), en match, à l'entraînement ou en conférence, légende « qui, où, quand ». Elles sont attendues, pas facultatives. Interdits maintenus : aucune image générée ou retouchée d'une personne réelle ; aucun joueur présenté comme recommandant TSA ou un produit vendu par nos liens. Les marques visibles sur l'équipement d'un joueur dans une photo documentaire de match sont incidentes : on ne recadre pas une photo pour en faire une publicité, et on ne choisit pas un gros plan de logo.
- **Faits datés de 2026** : la saison est postérieure aux connaissances des modèles. Tout fait sur la saison (vainqueurs, matériel, changements, annonces 2027) vient d'une source ouverte et consultée, jamais de la mémoire.
- **Base au 03/12/2026** : 140 raquettes (gamme Wilson Blade v10 ajoutée par la PR #180). La PR #182 (guide du matériel FR révisé + EN `how-to-choose-tennis-equipment`) est fusionnée (`main` @ `b358472`). Toute fiche à créer ou à corriger relève de `tsa-core`, pas de cette PR.

---

## 1. Brief SEO — `tsa-acquisition`

### Requête et intention

- Requête principale FR : « matériel des joueurs de tennis 2026 » (variante de tête : « bilan matériel tennis 2026 »).
- Requête principale EN : « what racquets do the pros use 2026 » (variante : « pro tennis gear 2026 review »).
- Requêtes secondaires :
  - FR : « raquette de Sinner 2026 », « raquette d'Alcaraz 2026 », « raquette de Sabalenka » (et de chaque vainqueur retenu, Q1) ; « tension cordage des pros 2026 » ; « joueurs qui ont changé de raquette 2026 » ; « nouvelles raquettes 2027 » ; « Open d'Australie 2027 matériel » ; « raquette Wilson Defyer joueurs ».
  - EN : « what racquet does Sinner use 2026 » (et Alcaraz, Sabalenka, etc.) ; « Grand Slam winners racquets 2026 » ; « pro racquet switches 2026 » ; « pro string tension 2026 » ; « new tennis racquets 2027 » ; « Australian Open 2027 racquets » ; « Wilson Defyer pro players ».
- Intention, en une phrase : le lecteur veut savoir ce que les meilleurs joueurs ont réellement joué en 2026 (cadre, cordage, tension), ce qui a changé dans la saison et ce qui arrive en janvier 2027 — et, pour décider de son propre matériel, ce qui se transpose de leur montage au sien.

### Durée de vie (evergreen d'abord, charte §1)

- Durée de vie attendue : une saison. La partie 2026 reste une référence datée environ douze mois (jusqu'au bilan 2027) ; la partie 2027 vieillit en huit semaines, à la fin de la tournée australienne.
- Pourquoi l'exception d'actualité :
  - demande explicite de Pierre du 03/12/2026 (citée en en-tête) ;
  - c'est la seule veine qui tire le blog après le guide des tensions : l'article EN sur le matériel de la nouvelle génération fait 32 utilisateurs sur juillet-septembre, contre 5 et 6 pour les autres articles sur les pros (diagnostic du prompt `tsa-acquisition`) ;
  - fenêtre de demande (hypothèse, non mesurée : aucun outil de volume, Bing Webmaster Tools non branché) : les requêtes « matériel de X 2026 » et « nouveautés 2027 » devraient se concentrer entre l'intersaison et l'Open d'Australie ; publier en décembre place l'article avant la tournée australienne ;
  - un noyau evergreen survit à la saison : « ce qui se transpose d'un montage de pro au vôtre », chiffré à l'indice RCS sur les versions du commerce (§ « Angle différenciant »).
- Année dans le titre ou le slug : **oui**, parce qu'un bilan de saison est daté par nature (comme un classement daté, charte §1). Date de mise à jour planifiée en en-tête : **03/02/2027**.

### SERP observée

Un relevé est un indice (personnalisation, localisation), pas une mesure : moteur, date et requête exacte.

**Bing et Google ont refusé l'accès automatisé le 03/12/2026 (charte F9 : arrêt au premier refus, aucune nouvelle tentative).** Bing (`bing.com/search`, `setlang=fr`, `cc=FR`) a rendu une page « Aucun résultat » pour deux requêtes courantes (« bilan matériel tennis 2026 », « raquette de Sinner 2026 ») : une page vide sur des requêtes aussi banales est traitée comme un refus (probable filtrage des robots), pas comme une absence de demande. Google (`hl=fr`, `gl=fr`) a rendu une page « problème d'accès ». Le relevé ci-dessous vient donc du seul **outil de recherche de l'agent** (WebSearch, index américain, moteur non identifié) : un indice sur ce qui existe, pas une SERP Bing ni Google. À refaire à la main par Pierre sur Bing FR si l'on veut une vraie SERP.

| Moteur | Date | Rang | Résultat | Ce qu'il couvre | Ce qu'il rate |
|---|---|---|---|---|---|
| Bing | 2026-12-03 | — | refus (page « Aucun résultat ») | — | — |
| Google | 2026-12-03 | — | refus (page « problème d'accès ») | — | — |
| Outil agent · « bilan saison tennis 2026 matériel raquettes joueurs » | 2026-12-03 | 1-5 | ITF (ordre du jour PDF), HEAD (bilan squash), ITF 2025, HEAD (squash PSA) ×2 | rien sur le tennis et le matériel | **aucun bilan matériel 2026 en français dans ce relevé** |
| idem | 2026-12-03 | 6 | rolandgarros.com, « saison 2026 : attentes, souhaits, projections » | les enjeux sportifs de 2026 | le matériel |
| Outil agent · « tennis equipment 2026 season review pro players racquets » | 2026-12-03 | 1 | tennisnerd.net, « Pro Racquet News November 2026 – More Wilson Defyer Switches, H22 Comebacks and Tecnifibre Testing » | les changements de cadres du mois, nommés joueur par joueur | la saison entière ; cordages et tensions ; ce que ça donne sur un cadre du commerce |
| idem | 2026-12-03 | 2 | doittennis.com, « 2026 Grand Slam Winners' Racquets: What They Play and Which One Fits Your Game » (octobre 2026, ouverte) | six joueurs présentés comme vainqueurs de Grand Chelem 2026, un H2 par joueur, réserve pro stock, liens d'achat | cordages et tensions (un seul montage cité), aucun RA ni indice de fermeté, le second semestre et 2027 ; page de vente |
| idem | 2026-12-03 | 3-5 | tennis-warehouse.com : « Best Tennis Racquets », « Recent Racquet Reviews », « Best Racquet Releases of 2026 » | le catalogue du commerce 2026 | les joueurs, la saison |
| Outil agent · « raquettes des joueurs ATP 2026 quelle raquette utilisent les pros » | 2026-12-03 | 1 | tennisnerd.net, « What Racquets Do the ATP Top 100 Use in 2026? A Full Brand and Model Breakdown » | décompte par marque et famille du top 100 ATP (août 2026, d'après l'extrait ; Q5) | la WTA, les cordages, les tensions, l'équivalent du commerce chiffré |
| idem | 2026-12-03 | 2-5 | tennisnerd.net (catégorie « Pro player racquets ») ; tennis-warehouse.com (« playersATP ») ; tenniscompanion.org (« players/gear ») | fiches joueur par joueur | le regard de saison ; aucune page en français |
| Outil agent · « Australian Open 2027 new racquets 2027 releases tennis » | 2026-12-03 | 1 | tennisnerd.net, « Tennis Racquets in 2027 and Beyond – What's Coming Next? » (28/10/2026, ouverte) | sorties 2027 attendues (Dunlop CX officielle, le reste attendu ou rumeur, de l'aveu de l'auteur) ; une partie « The Big Trends: Comfort, Softer Polys and Staying Injury-Free » | aucun lien avec le calendrier de la tournée australienne ; aucun chiffre de fermeté |
| idem | 2026-12-03 | 2-5 | tennisexpress.com (Dunlop CX) ; tennisnerd.net (« Dunlop CX 2027: Specs and Cosmetics Revealed ») ; usa.mizuno.com (AcroSpeed, avril 2026) ; tennis-warehouse.com (« Best Racquet Releases of 2026 ») | les sorties de marques | les joueurs, la saison |

Lecture : en anglais, la place est tenue par des actualités au fil de l'eau (Tennisnerd) et des pages de vente (Do It Tennis, Tennis Warehouse) ; en français, ce relevé ne trouve rien. Personne ne relie le montage d'un joueur au **montage du commerce qui s'en approche, chiffré**.

### Angle différenciant

Ce que TSA peut dire et que les résultats ci-dessus ne disent pas :

1. **Du court au commerce, au palier RCS.** Pour chaque joueur retenu (Q1, Q2), l'article met en regard ce que joue le pro (cadre affiché, cordage, tension, source datée, F4) et **la version du commerce présente dans la base** (`src/data/racquets-database.ts`, 140 raquettes ; `src/data/strings-database.ts`, 180 cordages), avec son RA et l'indice de fermeté du montage ainsi transposé : à la tension du joueur, puis au montage de référence (RA 64, 24 kg). Le palier se dit franchement (charte F7 : « Ferme », « Standard »…), la position par rapport aux seuils d'alerte bras (32 et 35, relus dans `src/lib/advanced-rcs.ts`, `ARM_ALERT_RCS`) s'écrit comme un constat, sans public ni effet de santé. Faisabilité vérifiée le 03/12 avec `calculateRCS` sur trois cadres de la base : selon la tension, ces montages se répartissent entre les paliers Standard et Ferme, parfois au-delà. Les chiffres définitifs sont calculés par le rédacteur sur les seules tensions sourcées ; aucun chiffre de ce brief n'est à publier.
2. **La réserve « pro stock » rendue utile.** Le cadre d'un pro n'est pas celui du commerce (F4) : l'article ne prête jamais au joueur les specs de la fiche. Mais il dit au lecteur ce qui se transpose (famille, tamis, plan de cordage, type de cordage) et ce qui ne se transpose pas (tension, poids, moule ancien), chiffres de la base à l'appui.
3. **Une tendance lisible dans la base.** Plusieurs générations récentes (2025-2026) du commerce y affichent un RA plus bas que la valeur qu'elles remplacent (commentaires de provenance de `racquets-database.ts` : Pure Aero 2026 « RA 69 -> 66 » ; Pure Drive 2025 « RA 72 -> 69 » ; Blade 98 16 × 19 à 64 en v9 et 61 en v10). Le « 69 » ou le « 72 » remplacé peut être une valeur ancienne mal sourcée plutôt que la génération précédente. À confirmer par le rédacteur dans `src/data/racquet-alignment-provenance.ts` et `racquet-additions-provenance.ts` : même source et même nature de RA pour les deux générations (F2), sinon pas de comparaison. Si la tendance tient, elle rejoint ce que la presse spécialisée appelle « confort, polyesters plus souples » (Q7) — et TSA peut la chiffrer.
4. **Le français.** Aucun bilan matériel 2026 en français dans le relevé.

Bornes : `proUsage` de la base (« Rafael Nadal, Carlos Alcaraz » sur la Pure Aero, etc.) n'est **pas** une source datée : c'est une piste pour le pigiste, jamais un fait d'article (F4, F11). Aucun lien marchand, aucun partenariat suggéré (pas d'accord Tennis-Point ; affiliation EN gelée).

### Cannibalisation

Titres, H2 et dates relevés dans `public/blog/` et `public/en/blog/` le 03/12/2026 (`datePublished` / `dateModified` du JSON-LD).

| Article existant (publié · modifié) | Ce qu'il couvre (H2) | Requête proche | Décision |
|---|---|---|---|
| `actualite-materiel-tennis-2026-guerre-du-spin` (FR seul ; 17/06/2026 · 26/10/2026) | Pure Aero Gen 9, VCORE Gen 8, Speed 2026, Wilson « Python » ; « Les mouvements du circuit » (Khachanov, Tien, Humbert ; « dossiers à suivre » : Rune, Raducanu) ; « Cap sur Wimbledon 2026 » | « actualité matériel tennis 2026 », « raquette spin 2026 » | **Différencier + lier.** Le bilan ne redécrit aucune des quatre raquettes (un lien suffit) et ne refait pas les mouvements du premier semestre : il part du 17/06 et dit **ce que sont devenus les dossiers ouverts en juin** (Q3). Le « Python » y est un nom de code ; le bilan dit, source datée, ce qu'il est devenu (Q4). |
| `analyse-setups-atp-top-20` (FR seul ; 21/12/2025 · 22/10/2026) | « Les grandes tendances des setups ATP 2024-2025 », top 5 détaillé, top 6-20, FAQ | « setup des joueurs ATP », « matériel des joueurs ATP » | **Différencier + lier.** Risque principal : le bilan ne publie **pas** de tableau joueur par joueur du top 20. Il se limite aux vainqueurs de la saison (Q1) et aux joueurs qui ont changé de matériel (Q3), et renvoie au top 20 pour le reste. À part, hors de cette PR : cet article, daté 2024-2025, mériterait une mise à jour 2026 (proposition à Pierre, pas une décision). |
| `challengers-sinner-alcaraz-2026` (FR + EN ; 07/01/2026 · 22/10/2026) | six joueurs, leur jeu, leur matériel, en ouverture de saison | « challengers Sinner Alcaraz 2026 » | **Lier.** Le bilan dit ce qu'il est advenu des six en fin de saison, en une phrase et un lien, sans refaire leurs fiches. |
| `materiel-next-gen-fonseca-mensik-cobolli-jodar` (FR 01/10/2026 ; EN 18/06/2026 · 23/10/2026) | matériel de quatre jeunes, indice RCS de leurs versions du commerce | « raquette de Fonseca », « next gen tennis racquets » | **Lier + différencier.** Même méthode (indice des versions du commerce), autre périmètre : les vainqueurs et la saison entière. Les quatre jeunes n'apparaissent que pour un changement postérieur au 01/10/2026 (Q9). L'EN de cet article est la page la plus lue sur les pros : lien entrant prioritaire. |
| `nouveautes-equipement-tennis-2025-2026` (FR seul ; 06/01/2026 · 23/10/2026) | sorties fin 2025, cordages 2025-2026, « Équipements à surveiller pour l'Open d'Australie 2026 » | « nouveautés équipement tennis », « Open d'Australie matériel » | **Différencier + lier.** C'est l'article frère d'il y a un an. Le volet 2027 du bilan reste court (calendrier, sorties **annoncées** par les marques, dossiers à suivre) ; il n'est pas un catalogue des nouveautés 2027. Si les sorties 2027 s'avèrent nombreuses, un article « nouveautés 2027 » distinct se proposera en janvier. |
| `meilleures-raquettes-tennis-2026` / `best-tennis-racquets-2026` (09/10/2026 · 23/10/2026) | classement de 18 raquettes par profil, RA et indice | « meilleure raquette 2026 » | **Lier.** Le bilan ne classe rien et ne dit jamais « la meilleure » : il renvoie au classement quand le lecteur veut choisir. |
| `meilleur-cordage-polyester-2026` / `best-polyester-tennis-strings-2026` (09/10/2026 · 26/11/2026) | classement de 18 polyesters, rigidité, indice | « meilleur cordage polyester 2026 » | **Lier**, depuis la partie cordages des pros et la tendance « polyesters plus souples ». |
| `cordage-tennis-chaleur` / `tennis-strings-heat-tension` (28/08/2026 · 26/10/2026) | chaleur et tension, données TWU, « Ce que font les pros à Flushing Meadows » | « cordage chaleur », « tension chaleur » | **Lier** depuis le volet 2027 (Melbourne en janvier), sans reprendre un chiffre de l'article. |
| `guide-materiel-tennis` / `how-to-choose-tennis-equipment` (révisés le 03/12/2026) | choisir raquette, cordage, tension ; lire l'indice et son palier | « choisir son matériel de tennis » | **Lier** depuis la partie « ce qui se transpose ». |

Aucune fusion proposée : la demande de Pierre est un nouvel article, et aucun existant ne couvre le second semestre 2026 ni 2027.

### Balises proposées

Typographie FR (charte §5) : espace insécable avant les deux-points, écrite `&nbsp;` dans le HTML ; chaque espace compte pour un caractère dans les longueurs ci-dessous.

| | FR | EN |
|---|---|---|
| title (60 caractères au plus) | Bilan matériel tennis 2026 : choix des pros et cap sur 2027 (59) | Pro Tennis Gear 2026: Season Review and What 2027 Brings (56) |
| meta description (155 au plus) | Ce que les pros ont joué en 2026, qui a changé de matériel, les tendances, et ce qu'annonce la tournée australienne 2027. Montages du commerce chiffrés. (152) | What the pros played in 2026, who switched, the trends, and what the 2027 Australian swing should bring, with the RCS index of their retail setups. (147) |
| H1 | Saison 2026 : le matériel des pros, les tendances, et ce qu'annonce la tournée australienne 2027 | The 2026 Season in Gear: What the Pros Played, What Changed, and What the 2027 Australian Swing Should Bring |
| slug | `bilan-materiel-tennis-2026` (inchangé : il nomme aussi le dossier et la branche) | `pro-tennis-equipment-2026-review` |

Notes sur les balises :
- « Montages du commerce chiffrés » n'est tenu que si le tableau « du court au commerce » est publié ; s'il tombe faute de tensions sourcées, la fin de la meta FR et EN se retire (passe on-page, §6).
- Le slug EN dit « pro » : sans lui, « tennis equipment 2026 review » vise l'intention d'achat (tests de produits), qui n'est pas celle de l'article.
- Si le rédacteur cite un vainqueur dans le title (« Sinner, Alcaraz… : le matériel de 2026 »), c'est permis (charte §1) et souvent plus cliquable ; je préfère le décider à la passe on-page, une fois Q1 établie, plutôt que de parier sur un nom maintenant.

### Plan proposé (H2, H3)

Ouverture (deux phrases qui répondent, charte §1) : ce que les vainqueurs de 2026 ont joué, la tendance qui s'en dégage, et le rendez-vous de janvier à Melbourne. Date de relevé des faits visible (F11).

1. **H2 — 2026 en un tableau : les vainqueurs et leur matériel**
   - tableau : tournoi, vainqueur ATP et WTA, cadre affiché, cordage, tension si sourcée, date de la source (Q1, Q2) ; réserve pro stock en une ligne sous le tableau, lien vers `analyse-setups-atp-top-20` pour le reste du top 20.
2. **H2 — Volet 1 · Les préférences des joueurs en 2026**
   - H3 — Les familles de cadres qui dominent (décompte d'une source datée, Q5 ; présenté comme un décompte, pas une mesure)
   - H3 — Cordages et tensions : ce que montent les vainqueurs (Q2, Q6, Q7)
   - H3 — Ils ont changé de matériel en cours de saison (Q3, Q4 ; priorité au second semestre, après le 17/06/2026) ; ouverture par « ce que sont devenus les dossiers de juin », lien vers la guerre du spin
   - H3 — Du court au commerce : le montage de pro transposé, à l'indice RCS (tableau joueur → version du commerce de la base, RA, cordage, indice à la tension du joueur et à 24 kg, palier) ; **lien vers le configurateur ici** (« calculez le vôtre »)
3. **H2 — Volet 2 · Les tendances émergentes**
   - H3 — Des cadres du commerce plus souples ? Ce que dit la base (seulement si la vérification F2 tient ; sinon H3 supprimé)
   - H3 — Polyesters plus souples, tensions plus basses : ce qui est sourcé et ce qui reste anecdotique (Q7)
   - H3 — Nouvelles franchises et transferts : Defyer et les autres (Q4, Q10)
   - (H3 facultatif) — Ce qui n'a pas bougé (si les faits montrent une stabilité, la dire : c'est aussi une tendance)
4. **H2 — Volet 3 · 2027 : ce qu'on peut attendre, à partir de la tournée australienne**
   - H3 — Le calendrier de janvier 2027 (tableau : United Cup, Brisbane, Adélaïde, Auckland, Hong Kong, autres, Open d'Australie ; Q11)
   - H3 — Les sorties annoncées pour début 2027 (seulement les annonces de marques, datées ; les rumeurs nommées comme telles ou écartées ; Q10)
   - H3 — Les dossiers à suivre à Melbourne (contrats, essais, retours ; Q3, Q14)
   - H3 — Melbourne en janvier : chaleur et cordage (deux phrases et le lien vers l'article chaleur ; Q12 seulement si un fait nouveau existe)
5. **H2 — Ce qui se transpose d'un montage de pro au vôtre** (noyau evergreen : famille, tamis, plan, type de cordage, oui ; tension, poids et moule, non ; chiffres de la base) ; second lien vers le configurateur et vers le guide du matériel
6. **H2 — FAQ** (seulement des questions que les faits tranchent ; chaque réponse reprend un fait daté) :
   - « Les pros jouent-ils la raquette du commerce ? »
   - « Quelle tension utilisent les pros en 2026 ? » (si Q2/Q6/Q7 le permettent)
   - « Quelles raquettes sortent début 2027 ? »
   - « Quand commence la saison 2027 ? »
   - « Quelle raquette joue [vainqueur le plus cherché] ? » (une seule, choisie après Q1)
7. **Sources consultées** (URL et date de consultation) ; **Transparence éditoriale** (aucun lien rémunéré, aucun joueur ne recommande TSA).

Longueur visée : 1 500 à 2 000 mots en FR (circuit complet) ; l'EN adapte, sans traduire mot à mot (charte §5).

### Maillage

- **Entrants** (posés par le rédacteur ; ancres envisagées, à ajuster au texte) :
  - FR `actualite-materiel-tennis-2026-guerre-du-spin`, fin de « Les mouvements du circuit » ou de « Cap sur Wimbledon 2026 » : « ce que sont devenus ces dossiers : notre **bilan matériel de la saison 2026** » ;
  - FR `nouveautes-equipement-tennis-2025-2026`, fin de « Équipements à surveiller pour l'Open d'Australie 2026 » : « ce qu'il en est resté, et **ce qu'annonce l'Open d'Australie 2027** » ;
  - FR `analyse-setups-atp-top-20`, conclusion : « **ce qui a changé dans les sacs en 2026** » ;
  - FR `materiel-next-gen-fonseca-mensik-cobolli-jodar`, conclusion : « le **bilan matériel de toute la saison 2026** » ;
  - EN `next-gen-tennis-racquets-fonseca-mensik-cobolli-jodar` (article le plus lu sur les pros, priorité) : « our **2026 pro gear season review** » ;
  - EN `tennis-strings-heat-tension`, partie « What the Pros Do at Flushing Meadows » : « **what to expect from the 2027 Australian swing** » ;
  - en option : `challengers-sinner-alcaraz-2026` FR et EN, conclusion (« **how their 2026 season ended, gear included** » / « **le bilan matériel de leur saison 2026** »).
- **Sortants** :
  - **configurateur dans le corps, obligatoire (A3)** : FR `href="/configurator"`, EN `href="/en/configurator"`, à la fin du H3 « Du court au commerce » (calculer son propre montage) et dans « Ce qui se transpose ». Jamais `rel="noreferrer"` ni `referrerpolicy` ;
  - fiches produit des versions du commerce citées : FR `/racquets/<id>` et `/tennis-strings/<id>` ; EN `/en/racquets/<id>.html` et `/en/strings/<id>.html` (ids de la base) ;
  - articles : les neuf de la table de cannibalisation, plus le guide des tensions (`guide-tension-cordage-tennis` / `tennis-string-tension-guide`). L'EN ne renvoie qu'à des pages EN : la guerre du spin, le top 20 et les nouveautés 2025-2026 n'ont pas d'EN.
  - aucun lien marchand, aucun lien Tennis-Point présenté comme partenaire, aucun lien d'affiliation.

### Questions de faits pour le pigiste

Chaque réponse : source ouverte, datée (F4, F10, F11) ; une seule source suffit pour le matériel d'un joueur, deux sources qui se contredisent se disent. Rien de la saison 2026 n'est connu de l'agent : tout est à établir.

- **Q1. Les vainqueurs 2026.** Vainqueur et finaliste en simple, ATP et WTA, des quatre Grands Chelems 2026 (Open d'Australie, Roland-Garros, Wimbledon, US Open), des Finales ATP (Turin) et des Finales WTA (lieu à établir), avec les dates. Source : ATP, WTA ou site du tournoi. La page doittennis.com (octobre 2026) en nomme six : à recouper, pas à reprendre.
- **Q2. Leur matériel.** Pour chaque vainqueur de Q1 : cadre affiché (peinture), moule réel s'il est sourcé, cordage(s), tension(s) au moment du titre, avec la date de la source. Cas signalés par le relevé, à établir ou à écarter : Sinner et le cadre Speed 2026 à l'Open d'Australie 2026 (retour à l'ancien cadre selon plusieurs médias en janvier 2026) ; tensions d'Alcaraz et de Sinner à l'Open d'Australie 2026 (puntodebreak.com, 02/02/2026). Quel cadre Sinner joue-t-il en fin de saison ?
- **Q3. Les changements de matériel, surtout après le 17/06/2026.** Liste datée des changements de cadre ou de marque (et de cordage s'ils sont sourcés) des joueurs du top 50 ATP et WTA. En particulier, **que sont devenus les « dossiers à suivre » de l'article du 17/06** : Holger Rune (contrat Babolat, cadre « blackout »), Emma Raducanu (changement évoqué ; un média le date de début 2026 vers une Yonex EZONE), Ugo Humbert (essai d'une Speed MP), Learner Tien (Wilson Ultra) ? Tennisnerd, « Pro Racquet News November 2026 » (titre : « More Wilson Defyer Switches, H22 Comebacks and Tecnifibre Testing ») est un point de départ. Si un changement présenté comme « à suivre » le 17/06 était en fait antérieur (cas Raducanu à vérifier), le dire au §4 à l'orchestrateur : l'article de juin relèverait d'une correction en circuit court, hors de cette PR.
- **Q4. Le « Python » devenu Defyer.** Date de sortie commerciale de la Wilson Defyer, lien établi avec le nom de code « Python », et joueurs qui la jouent, source datée. La base cite en `proUsage` Khachanov, Rune, Korda et Fery (98 Pro) : champ sans date, à confirmer ou à écarter, pas à reprendre.
- **Q5. Les décomptes par marque.** Tennisnerd, « What Racquets Do the ATP Top 100 Use in 2026? » (août 2026 d'après l'extrait) et « Racquets and Apparel in Turin – ATP Finals Gear Preview » : méthode, date, chiffres. Existe-t-il un décompte équivalent pour la WTA ? Un décompte est une photographie à une date, pas une mesure.
- **Q6. Les cordeurs officiels.** Statistiques publiées en 2026 par les cordeurs officiels des Grands Chelems ou des Finales (nombre de raquettes cordées, tension moyenne ou médiane, part du polyester, du boyau, des hybrides). puntodebreak.com (02/02/2026) affirme pour l'Open d'Australie 2026 qu'« aucun joueur » n'utilise plus un cordage 100 % naturel et que 75 % jouent tout en monofilament : remonter à la source primaire (cordeur officiel, fabricant) ou noter « introuvable » (F3).
- **Q7. Tensions plus basses, polyesters plus souples : ce qui est sourcé.** Tennisnerd, « Pro Player Racquet Updates – New Racquets and Lower String Tensions » (22/10/2026 d'après l'extrait) et « Tennis Racquets in 2027 and Beyond » (28/10/2026, partie « Comfort, Softer Polys ») : que disent-ils exactement, sur quels joueurs nommés, avec quelles tensions ? Une tendance appuyée sur deux ou trois joueurs reste un signal, et s'écrit comme tel. Toute phrase de ces sources qui lie le matériel à la santé (« staying injury-free ») est une allégation de tiers : ne pas la reprendre comme un fait (F7).
- **Q8. Le côté WTA.** Cadre, cordage et tension des cinq premières joueuses WTA à la fin de 2026, et leurs changements de saison, sources datées.
- **Q9. La nouvelle génération après le 01/10/2026.** Fonseca, Mensík, Cobolli, Jódar : un changement de matériel postérieur à la publication de l'article FR ? Sinon, rien à écrire.
- **Q10. Les sorties annoncées pour début 2027.** Seulement les annonces de fabricant (L0) ou la presse qui cite une annonce, avec la date de sortie annoncée : Dunlop CX 2027 (sortie mondiale annoncée « début janvier 2027 » selon le relevé), HEAD (nouvelle Radical ? annonce « en décembre » selon un titre de presse), Tecnifibre TFight, Yonex Percept 98, Wilson, Babolat, Luxilon (cordages). Ce qui n'est que rumeur (Tennisnerd le dit lui-même pour plusieurs) se marque « signal ». Pour chaque cadre annoncé : la base l'a-t-elle ? Sinon, signalement à `tsa-core` (aucune fiche créée dans cette PR).
- **Q11. Le calendrier de la tournée australienne 2027.** Dates et lieux de la United Cup, de Brisbane, Adélaïde, Auckland (ATP et WTA), Hong Kong et de tout autre tournoi de la première quinzaine ; dates de l'Open d'Australie 2027 (qualifications, tableau principal, finales). Changements de format annoncés pour 2027 (puntodebreak.com, 10/09/2026, évoque une annonce de l'Open d'Australie : laquelle ?). Balle officielle de l'Open d'Australie 2027 et tout changement de balle annoncé.
- **Q12. La chaleur à Melbourne.** Une règle chaleur 2027 publiée par l'Open d'Australie ? Seulement si elle change quelque chose depuis l'article chaleur (sinon, lien seul).
- **Q13. La date de mise à jour.** Date de la finale messieurs de l'Open d'Australie 2027, pour confirmer la mise à jour planifiée du 03/02/2027.
- **Q14. Contrats annoncés pour 2027.** Changements de marque de raquette annoncés officiellement (joueur, marque, communiqué) pour la saison 2027.
- **Q15. Versions du commerce dans la base.** Pour chaque joueur retenu au H3 « Du court au commerce » : quel modèle la marque vend-elle comme « sa » raquette (ex. HEAD « Speed Sinner 2026 » selon head.com) ? Est-il dans la base, et sous quel id ? Le cordage du joueur est-il dans la base ? Les absents vont à `tsa-core` ; l'article se tait sur eux.
- **Q16. Photos (§3).** Voir « Visuels suggérés » : candidats Wikimedia Commons, licence lue et datée.

### Visuels suggérés

Demande de Pierre (03/12) : de vraies photos de joueurs, attendues, pas facultatives. Voie 1 (Wikimedia Commons, CC0, CC BY, CC BY-SA), page ouverte, licence lue et datée, légende « qui, où, quand » + auteur et licence, « recadrée » si recadrée (charte §4). Aucun gros plan de logo, aucun recadrage qui fait de la photo une publicité, aucun joueur présenté comme recommandant TSA ou un produit.

- **Couverture (1200 × 630)** : une photo **horizontale** d'un vainqueur de 2026 en match, prise en 2026 sur le tournoi de son titre si possible, assez large pour un recadrage 1200 × 630 sans perte de netteté (largeur source de 1 600 px au moins conseillée) et sans logo au centre de l'image. Si aucune ne convient, couverture en voie 2 (`scripts/blog-covers/`) et les photos de joueurs passent dans le corps : leur nombre ne baisse pas.
- **Corps, photos (trois)** :
  - volet 1 : un second vainqueur de 2026, en match ou en conférence, 2026 ;
  - volet 1, H3 « Ils ont changé » : un joueur qui a changé de matériel en 2026, photographié en 2026 (la photo montre le joueur, pas la marque) ;
  - volet 3 : Melbourne Park ou un joueur à l'Open d'Australie 2026, pour ouvrir sur janvier 2027.
  - Ordre de préférence pour la date : 2026, puis fin 2025 ; une photo plus ancienne se légende avec son année, et ne s'utilise pas pour illustrer un matériel de 2026.
- **Corps, graphiques (voie 2, SVG thémé par `blog-figures.css`)** :
  - **G1, « Du court au commerce »** (le plus utile au lecteur) : pour chaque joueur du H3, l'indice du montage transposé à sa tension et au montage de référence, posés sur l'échelle des paliers (Confortable, Standard, Ferme, Très ferme), les seuils 32 et 35 tracés en constat. Chaque chiffre vient de la base et du dossier ;
  - **G2, facultatif** : RA des générations récentes du commerce face à la valeur remplacée, dans la base, seulement si la vérification F2 (angle n° 3) tient.

Au total : quatre photos de joueurs (couverture comprise) et un ou deux graphiques, en FR comme en EN (mêmes images, `alt` et légendes adaptés).

Piste pour le pigiste : Commons tient des catégories « <Joueur> in 2026 » (vérifié pour un joueur le 03/12/2026 : sept fichiers et une sous-catégorie de match), et des catégories par tournoi. Le nom d'un fichier n'est pas une source : la légende ne reprend que ce que la page de la photo établit (auteur, date, lieu), et un résultat sportif suggéré par un nom de fichier se vérifie en Q1.

---

## 2. Dossier de faits — `tsa-pigiste`

Niveaux : **L0** constructeur · **L1** laboratoire (TWU) · **L2** revendeur ·
**L3** test publié, presse · **L4** forum (signal seulement) · **MÉD** source
médicale ou étude publiée · **BASE** `src/data/`.
Statuts : **confirmé** · **divergent** (→ `tsa-core`) · **introuvable** · **signal**.

Le dossier de faits a été établi le 03/12/2026 par deux passes parallèles de `tsa-pigiste`, versées ici par l'orchestrateur sans retouche de fond : **2a** (préférences des joueurs, FA1-FA46 ; Q1-Q3, Q5, Q6, Q8, Q9, Q15 et joueurs de Q4) et **2b** (sorties, tendances, tournée australienne 2027, FB1-FB44 ; Q4 date, Q7, Q10-Q14). Chaque partie garde ses rubriques « Introuvable », « Divergences avec la base » et « Points glissants ».

### 2a. Volet A — Préférences des joueurs pendant la saison 2026 (dossier de faits)

> Pigiste : `tsa-pigiste` (volet A). Chantier : `bilan-materiel-tennis-2026`. Circuit complet.
> Rédigé le 03/12/2026. Fichier de travail, à reporter au §2 du dossier par l'orchestrateur.
> Questions couvertes (brief §1) : **Q1, Q2, Q3, Q5, Q6, Q8, Q9, Q15** et la partie « joueurs qui la jouent » de **Q4** (date de sortie de la Defyer et lien avec « Python » : pigiste B).
> Chaque ligne vient d'une page ouverte le 03/12/2026 (WebFetch). Aucun fait de saison n'est écrit de mémoire.
> **Extraits.** Ils ont été recopiés de la page par l'outil de lecture. Quand la phrase dépasse 25 mots, seul le fragment utile est cité. Un extrait marqué « (résumé de l'outil) » n'est pas mot pour mot : il est à relire avant toute citation.
> **Le champ `proUsage` de la base n'est pas daté** : il sert de piste, jamais de fait.

Niveaux : **L0** constructeur · **L1** laboratoire (TWU) · **L2** revendeur · **L3** presse, site officiel de circuit ou de tournoi · **L4** forum (signal) · **BASE** `src/data/`.
Statuts : **confirmé** · **divergent** (→ `tsa-core`) · **introuvable** · **signal**.

Réserve « pro stock » (F4), valable pour **toutes** les lignes de cadre : le cadre d'un professionnel est souvent un moule ancien ou personnalisé, peint aux couleurs du modèle courant. L'article ne lui prête jamais les specs de la fiche du commerce. Les valeurs « Base TSA » sont celles de la fiche du commerce, pas celles du cadre joué.

#### 1. Palmarès 2026 (Q1)

| # | Énoncé | Valeur | Niveau | Source (URL ouverte) | Consulté le | Extrait verbatim (25 mots au plus) | Recoupement | Base TSA | Statut |
|---|---|---|---|---|---|---|---|---|---|
| FA1 | Open d'Australie 2026, simple messieurs | Carlos Alcaraz bat Novak Djokovic 2-6, 6-2, 6-3, 7-5, le dimanche 01/02/2026 ; premier titre à Melbourne | L3 (ATP) | https://www.nittoatpfinals.com/en/news/alcaraz-djokovic-australian-open-2026-final | 03/12/2026 | « Alcaraz dents Djokovic's Melbourne final perfection, wins first Australian Open title » ; « overcame a shaky start to defeat Novak Djokovic 2-6, 6-2, 6-3, 7-5 » | Al Jazeera, TSN (résultats de recherche, non ouverts) | sans objet | confirmé |
| FA2 | Open d'Australie 2026, simple dames | Elena Rybakina bat Aryna Sabalenka 6-4, 4-6, 6-4, le samedi 31/01/2026 | L3 (WTA) | https://www.wtatennis.com/news/4442160/rybakina-earns-place-among-games-elites-with-first-australian-open-second-major-title | 03/12/2026 | « outlasted top-ranked Aryna Sabalenka 6-4, 4-6, 6-4 » | la page WTA de FA8 rappelle cette finale | sans objet | confirmé |
| FA3 | Roland-Garros 2026, simple messieurs | Alexander Zverev bat Flavio Cobolli 6-1, 4-6, 6-4, 6-7(5), 6-1, le dimanche 07/06/2026 ; premier titre majeur | L3 (tournoi) | https://www.rolandgarros.com/en-us/article/2026-edition-roland-garros-wrap-sun-june-7 | 03/12/2026 | « Zverev ends long wait for first major title » ; « that he could celebrate a 6-1, 4-6, 6-4, 6-7(5), 6-1 victory » | FA9 (ATP : « his first two major titles ») | sans objet | confirmé |
| FA4 | Roland-Garros 2026, simple dames | Mirra Andreeva bat Maja Chwalinska, qualifiée, 6-3, 6-2, le samedi 06/06/2026 ; plus jeune lauréate à Paris depuis 34 ans | L3 (tournoi) | https://www.rolandgarros.com/en-us/article/2026-edition-roland-garros-wrap-sat-june-6 | 03/12/2026 | « Andreeva is youngest women's champion in Paris for 34 years » ; « Andreeva's comfortable 6-3, 6-2 victory to bring Polish qualifier Maja Chwalinska's fairytale run to an end » | — | sans objet | confirmé |
| FA5 | Wimbledon 2026, simple messieurs | Jannik Sinner bat Alexander Zverev 6-7(7), 7-6(2), 6-3, 6-4, le dimanche 12/07/2026 ; il défend son titre de 2025 | L3 (ATP) | https://www.atptour.com/en/news/sinner-zverev-wimbledon-2026-final-sunday | 03/12/2026 | « Sinner successfully defends Wimbledon crown, defeats Zverev » ; « battled past first-time finalist Alexander Zverev 6-7(7), 7-6(2), 6-3, 6-4 » | — | sans objet | confirmé |
| FA6 | Wimbledon 2026, simple dames | Linda Noskova bat Karolina Muchova 6-2, 5-7, 6-3, le samedi 11/07/2026 ; premier titre majeur, à 21 ans | L3 (WTA) | https://www.wtatennis.com/news/4533700/at-21-linda-noskova-caps-brilliant-fortnight-to-become-youngest-wimbledon-champion-in-15-years-defeats-karolina-muchova | 03/12/2026 | « With a 6-2, 5-7, 6-3 victory over fellow Czech Karolina Muchova, Noskova prevailed at the All England Club » | — | sans objet | confirmé |
| FA7 | US Open 2026, simple messieurs | Alexander Zverev bat Ben Shelton 6-3, 7-6(2), 5-7, 6-2, le dimanche 13/09/2026 | L3 (AP, via PBS) | https://www.pbs.org/newshour/nation/alexander-zverev-beats-ben-shelton-to-win-the-u-s-open-title-and-extend-grand-slam-drought-by-american-men | 03/12/2026 | « beating Shelton 6-3, 7-6 (2), 5-7, 6-2 on Sunday » | FA9 (ATP : Shelton « reaching first major final at the US Open ») ; usopen.org illisible (ECONNRESET) | sans objet | confirmé (vainqueur) ; score du 2e set : voir « Points glissants » |
| FA8 | US Open 2026, simple dames | Elena Rybakina bat Aryna Sabalenka 6-4, 5-7, 6-2, le samedi 12/09/2026 ; troisième titre majeur | L3 (WTA) | https://www.wtatennis.com/news/4575707/rybakina-halts-sabalenkas-three-peat-bid-to-capture-first-us-open-title | 03/12/2026 | « With a 6-4, 5-7, 6-2 victory in 2 hours and 21 minutes on Arthur Ashe Stadium, Rybakina » | FA11 (WTA : « the third major title of her career at the US Open ») | sans objet | confirmé |
| FA9 | Classement ATP de fin de saison 2026, publié le 23/11/2026 | 1 Zverev · 2 Sinner · 3 Alcaraz · 4 Shelton · 5 Medvedev · 6 Cobolli · 7 Fils · 8 Tiafoe · 9 Fritz · 10 Jodar | L3 (ATP, officiel) | https://www.atptour.com/en/news/year-end-pif-atp-rankings-2026-release | 03/12/2026 | « The ATP today published the 2026 year-end PIF ATP Rankings on ATPTour.com » « with Alexander Zverev finishing as ATP Year-End No. 1 presented by PIF. » | officiel | sans objet | confirmé |
| FA10 | Finales ATP 2026 (Turin), simple | Carlos Alcaraz bat Alexander Zverev 6-2, 7-6, le dimanche 22/11/2026 ; Sinner absent, blessé | L3 (ATP) | https://www.atptour.com/en/news/alcaraz-zverev-nitto-atp-finals-2026-sunday | 03/12/2026 | « Alcaraz dispatches Zverev, wins first Nitto ATP Finals crown » ; « with 2025 champion Sinner having missed the event due to injury » | jeu décisif : 7-6(7) dans le texte, 7-6(6) dans le sous-titre de la même page | sans objet | confirmé (vainqueur) ; score du jeu décisif à ne pas citer |
| FA11 | Classement WTA de fin de saison 2026 (article WTA du 19/11/2026) | 1 Rybakina · 2 Andreeva · 3 Sabalenka · 4 Gauff · 5 Pegula · 6 Svitolina · 7 Noskova · 8 Muchova · 9 Swiatek · 10 Kostyuk | L3 (WTA, officiel) | https://www.wtatennis.com/news/4610892/the-2026-year-end-rankings-wrap-milestones-movers-records-and-more | 03/12/2026 | « She's also the 17th year-end WTA World No. 1. » ; « Iga Swiatek (-7 from No. 2) » | un résumé de moteur donnait un autre ordre : non retenu, l'article WTA fait foi | sans objet | confirmé |
| FA46 | Zverev n° 1 mondial : **depuis le 02/11/2026**, pas avant (recoupement demandé par B, FB34) | n° 1 de fin d'année assuré le 12/10/2026 ; n° 1 au classement à partir du lundi 02/11/2026, 30e n° 1 de l'histoire. Le 17/10/2026, il n'était donc **pas** n° 1 | L3 (ATP, officiel) | https://www.atptour.com/en/news/zverev-atp-no-1-club-second-oldest-first-time (02/11/2026) | 03/12/2026 | « Alexander Zverev is the 30th member of the ATP No. 1 Club. » | https://www.atptour.com/en/news/zverev-clinches-year-end-no-1-2026 (12/10/2026) : « Later this year, Zverev will become the 30th player to reach World No. 1 », au plus tôt « 2 November » ; FA9 (n° 1 de fin de saison, 23/11/2026) | sans objet | confirmé ; le « n° 1 » de Tennis Uptodate du 17/10/2026 était prématuré |
| FA12 | Finales WTA 2026, simple, disputées à **Indian Wells** (et non à Riyad) | Mirra Andreeva bat Elina Svitolina 7-5, 6-3, le dimanche 15/11/2026, sans perdre un set | L3 (Reuters, via TimesLIVE) | https://www.timeslive.co.za/sport/2026-11-16-unbeaten-mirra-andreeva-captures-wta-finals-crown-on-debut/ | 03/12/2026 | « Russian teenager Mirra Andreeva beat Ukraine's Elina Svitolina 7-5 6-3 on Sunday to win the WTA Finals » | page WTA de FA11 : « With the conclusion of the FAGE WTA Finals at Indian Wells » | sans objet | confirmé |

#### 2. Matériel des vainqueurs et du haut des classements (Q2, Q8)

| # | Énoncé | Valeur | Niveau | Source (URL ouverte) | Consulté le | Extrait verbatim (25 mots au plus) | Recoupement | Base TSA | Statut |
|---|---|---|---|---|---|---|---|---|---|
| FA13 | Cadre d'Alcaraz en 2026 | Babolat Pure Aero 98 (Finales ATP, novembre 2026) | L3 | https://www.tennisnerd.net/?p=70621 (Tennisnerd, J. Eriksson, 12/11/2026) | 03/12/2026 | « Carlos Alcaraz \| Babolat Pure Aero 98 \| Babolat RPM Team 1.30 25/23 kg » | doittennis.com (L2, octobre 2026) : « He plays the Babolat Pure Aero 98, a 98 square inch frame with a 16x20 string pattern. » | `babolat-pure-aero-98` : RA 66, 305 g, 98 in², 16 × 20 ; génération non précisée dans la fiche | confirmé (réserve pro stock) |
| FA14 | Cordage et tension d'Alcaraz, et **changement de cordage** | Babolat RPM Team 1.30 à 25/23 kg (montants/travers) ; il a quitté le RPM Blast, à une date non établie. 25 kg à l'Open d'Australie 2026 selon Punto de Break | L3 | https://www.tennisnerd.net/?p=68882 (Tennisnerd, 25/08/2026) | 03/12/2026 | « Carlos Alcaraz has moved off RPM Blast onto Babolat RPM Team 1.30, generally strung around 25/23 kg in this data. » | FA13 (même montage le 12/11/2026) ; https://www.puntodebreak.com/en/2026/02/02/this-is-the-tension-to-which-alcaraz-and-sinner-tighten (02/02/2026, source des chiffres non nommée) | `babolat-rpm-team` : 280,6 lb/in ; `babolat-rpm-blast` : 240 lb/in | confirmé (cordage, tension) ; date du changement : introuvable |
| FA15 | Cadre de Sinner en 2026 : **pas la Speed 2026 en tournoi à l'Open d'Australie** ; pro stock TGT 301.4 | à l'Open d'Australie 2026, il a joué un ancien cadre ; HEAD : la nouvelle raquette n'avait « pas encore » servi en match de tournoi. Son cadre est un pro stock TGT 301.4, sur base de l'ancienne Graphene Touch Speed MP | L3 | https://www.si.com/onsi/serve/news/jannik-sinner-has-tennis-racket-drama-after-australian-open (P. Benson, 03/02/2026) | 03/12/2026 | « Sinner ended up playing the Grand Slam tournament with an older racket he is comfortable with using. » | https://www.tennisnerd.net/?p=70689 (16/11/2026) : « Sinner has long played a customized pro stock HEAD TGT 301.4 » ; SI (16/01/2026) : « The racket sucks. » ; doittennis.com (octobre 2026) : vendu au public comme Speed MP | `head-speed-mp` : RA 61, 300 g, 100 in², 16 × 19 ; génération non précisée | confirmé (Open d'Australie 2026, moule) ; peinture de fin de saison : introuvable |
| FA16 | Cordage et tension de Sinner | HEAD Hawk Touch, environ 28 kg (août 2026) ; 29 kg à l'Open d'Australie 2026 selon Punto de Break | L3 | https://www.tennisnerd.net/?p=68882 (25/08/2026) | 03/12/2026 | « Meanwhile Sinner is up at 28 kg with HEAD Hawk Touch » | Punto de Break (02/02/2026) : « The Italian player used a tension of 29 kg, while the world number one won the tournament with a tension of 25 kg. » | `head-hawk-touch` : 215 lb/in | confirmé (28 kg) ; 29 kg = une source sans origine nommée |
| FA17 | Matériel de Zverev en fin de saison, et ses exigences de tension | moule HEAD Gravity Tour **100** ; Hawk Touch en montants, VS Touch (boyau) en travers ; tensions variables. Son cordeur Martin Mann (13/06/2026) : par exemple 20,8 kg d'un côté et 21,8 kg de l'autre, réglages au dixième de kilo | L3 | https://www.tennisnerd.net/?p=70621 (12/11/2026) | 03/12/2026 | « Alexander Zverev \| HEAD Gravity Tour 100 mold \| Hawk Touch mains / VS Touch cross (tensions vary) » | https://www.puntodebreak.com/en/2026/06/13/zverevs-stringer-reveals-amazing-secrets-of-the-german-with-his-racquets : « He may request a racket to be strung at 20.8 kilos on one side and 21.8 kilos on the other. » ; Tennisnerd 15/08/2026 : Gravity = « Alexander Zverev and Andrey Rublev » | `head-gravity-tour` : 98 in², 16 × 19, RA 59 (génération 2025) : **ce n'est pas** le moule 100 joué ; `head-hawk-touch` 215 ; `babolat-touch-vs` 92 | confirmé (réserve pro stock) |
| FA18 | Cadre de Rybakina (n° 1 WTA) | Yonex VCORE (modèle exact non dit par Yonex) ; VCORE 100 selon un revendeur | L0 | https://us.yonex.com/blogs/tennis/team-yonex-excellence-at-the-australian-open (daté « 02.03.2026 », soit le **03/02/2026** au format américain ; l'URL Yonex UK du 09/01 confirme ce format) | 03/12/2026 | « with her VCORE racquet and her powerful, extended swing » | doittennis.com (L2, octobre 2026) : « Rybakina plays the Yonex VCORE 100 » ; Yonex (04/12/2025) la cite parmi les joueurs de la nouvelle VCORE | `yonex-vcore-100` : RA 65, 300 g, 100 in², 16 × 19 ; 8e génération (2026) non établie dans la fiche | confirmé (VCORE) ; « 100 » = L2 seul ; cordage et tension : introuvables |
| FA19 | Cadre d'Andreeva (n° 2 WTA) | Wilson Blade. Le Blade 100 Pro v10 reprend le moule Steam 100 BLX, joué « sous peinture Blade » selon Tennisnerd | L3 | https://www.tennis365.com/tennis-news/mirra-andreeva-racket-roland-garros-glory (K. Palmer, 07/06/2026) | 03/12/2026 | « Mirra Andreeva uses the Wilson Blade racket » | https://www.tennisnerd.net/?p=70289 (01/11/2026) : « It is based on the old Wilson Steam 100 BLX mold » ; Andreeva parmi les joueuses qui l'ont jouée « often disguised under Blade paint jobs » | `wilson-blade-pro-100-v10` : RA 68, 295 g, 100 in², 16 × 20 (Tennisnerd : « 68 RA, strung according to Tennis Warehouse », concordant) | confirmé (Blade) ; moule exact = signal ; cordage et tension : introuvables |
| FA20 | Matériel de Sabalenka (n° 3 WTA) à Roland-Garros 2026 | Wilson Blade v10 ; Luxilon « ALU Power & Ace » | L0 (Luxilon, groupe Wilson) | https://luxilon.be/news/the-paris-heat-wave-inside-the-high-pressure-world-of-the-roland-garros-stringing-room (non datée ; texte sur « the 2026 French Open ») | 03/12/2026 | « Aryna Sabalenka (Blade v10 \| Luxilon ALU Power & Ace): » | https://www.si.com/onsi/serve/news/aryna-sabalenka-debuts-wilson-newest-tennis-racket (16/04/2026), titre : « Aryna Sabalenka Debuts Wilson's Newest Tennis Racket » | 11 fiches Blade v10 (`wilson-blade-*-v10`) : **variante non établie** ; `luxilon-alu-power` 230 ; « Ace » : `luxilon-ace-112` ou `-118`, non établi | confirmé (Blade v10) ; variante, cordage exact et tension : non établis |
| FA21 | Cadre de Gauff (n° 4 WTA) | HEAD Boom 2026, coloris lavande, vue dès la United Cup (janvier 2026) | L3 | https://www.tennisnerd.net/?p=62579 (12/01/2026) | 03/12/2026 | « You might have seen Coco Gauff at the United Cup with a lavender-colored racquet. This is the HEAD Boom 2026. » | head.com refusé (429, F9) | `head-boom-pro-2024` (variante « Pro (2026) ») : RA 64, 310 g, 98 in² ; `head-boom-mp-2024` : RA 62 ; modèle Boom joué non établi | confirmé (Boom 2026) ; modèle, cordage, tension : introuvables |
| FA22 | Cadre de Pegula (n° 5 WTA) | Yonex EZONE 98 (fiche athlète Yonex, saison 2026) | L0 | https://us.yonex.com/pages/ezone | 03/12/2026 | « EZONE 98 » ; « 2026 WTA Finals Semifinalist » | — | `yonex-ezone-98` : RA 63, 305 g, 98 in², 16 × 19 | confirmé (réserve pro stock) ; cordage et tension : introuvables |
| FA23 | Cadre de Noskova (Wimbledon 2026) | Yonex EZONE 98 | L2 | https://doittennis.com/blogs/news/2026-grand-slam-winners-racquets-what-they-play-and-which-one-fits-your-game (octobre 2026) | 03/12/2026 | « She plays the Yonex EZONE 98. » | absente de la page EZONE de Yonex US ; aucun média daté ouvert | `yonex-ezone-98` | signal (revendeur seul) |
| FA24 | Matériel de Shelton | Yonex EZONE 98 ; Poly Tour Rev / Poly Tour Pro à 54/57 lb (Finales ATP). À Halle (juin) : Poly Tour Strike / Poly Tour Pro, mêmes tensions | L3 | https://www.tennisnerd.net/?p=70621 (12/11/2026) | 03/12/2026 | « Ben Shelton \| Yonex EZONE 98 \| Yonex PT Rev / PT Pro (54/57 lbs) » | Yonex US (L0) : « EZONE 98 », « POLYTOUR REV 125 - SET » ; https://www.tennisnerd.net/?p=67211 (18/06/2026) : « Polytour Strike / Polytour Pro » | `yonex-ezone-98` RA 63 ; `yonex-poly-tour-rev` 205 ; `-strike` 215 ; `-pro` 220 | confirmé (cadre, cordages, tensions) ; passage Strike → Rev = signal |
| FA25 | Matériel de Medvedev | Tecnifibre T-Fight 305S ; Razor Soft 1.25 à 21 kg | L3 | https://www.tennisnerd.net/?p=70621 (12/11/2026) | 03/12/2026 | « Daniil Medvedev \| Tecnifibre T-Fight 305S \| Tecnifibre Razor Soft 1.25, 21 kg » | Halle (18/06/2026) : Razor Soft à 21 kg | `tecnifibre-tfight-305s-id` (305S 2025) : RA 63, 98 in², 18 × 19 ; `tecnifibre-razor-soft` 212 | confirmé (réserve pro stock) |
| FA26 | Matériel de Cobolli | HEAD Radical Pro ; Signum Pro Firestorm à 25 kg | L3 | https://www.tennisnerd.net/?p=70621 (12/11/2026) | 03/12/2026 | « Flavio Cobolli \| HEAD Radical Pro \| Signum Pro Firestorm 25 kg » | l'article TSA du 01/10/2026 écrivait « environ 26 kg » (une seule source) : **deux chiffres** | `head-radical-pro` : RA 64, 315 g, 98 in², 16 × 19 ; Firestorm : **absent** | confirmé (réserve pro stock) ; tension : 25 kg (12/11) contre 26 kg (source antérieure) |
| FA27 | Matériel de Fils | Babolat Pure Aero 98 ; RPM Blast à 24/22 kg | L3 | https://www.tennisnerd.net/?p=70621 (12/11/2026) | 03/12/2026 | « Arthur Fils \| Babolat Pure Aero 98 \| Babolat RPM Blast, 24/22 kg » | — | `babolat-pure-aero-98` RA 66 ; `babolat-rpm-blast` 240 | confirmé (réserve pro stock) |
| FA28 | Matériel de Tiafoe | Yonex Percept 97 ; Poly Tour Pro à 19 kg | L3 | https://www.tennisnerd.net/?p=70621 (12/11/2026) | 03/12/2026 | « Frances Tiafoe \| Yonex Percept 97 \| Yonex PolyTour Pro 1.20, 19 kg » | Tennisnerd 25/08/2026 : « around 19 kg with Yonex PolyTour Pro 1.25 » (**jauge différente**) | `yonex-percept-97` : RA 60, 310 g, 97 in², 16 × 19 ; `yonex-poly-tour-pro` 220 | confirmé (cadre, cordage, 19 kg) ; jauge divergente |
| FA29 | Matériel de Jodar | HEAD Speed MP pro stock (« TGT/PT 339 ») ; HEAD Lynx Tour 1.30 à 23 kg | L3 | https://www.tennisnerd.net/?p=70621 (12/11/2026) | 03/12/2026 | « Rafael Jodar \| HEAD Speed MP (pro stock) \| HEAD Lynx Tour 1.30 23 kg » | l'article TSA du 01/10/2026 donnait la tension « NON DOCUMENTÉE » : le 23 kg est nouveau | `head-speed-mp` RA 61 ; `head-lynx-tour` 228,6 | confirmé (réserve pro stock écrite par la source) |
| FA30 | Matériel de Djokovic | hybride boyau / ALU Power Rough, environ 28 kg. Cadre : « un vieux moule Radical, pas une Speed » selon Tennisnerd, qui le compte pourtant parmi les Speed | L3 | https://www.tennisnerd.net/?p=68882 (25/08/2026) | 03/12/2026 | « on his natural gut/Luxilon Alu Power Rough hybrid » ; « Djokovic is right there with him at roughly 28 kg too » | https://www.tennisnerd.net/?p=68641 (15/08/2026) : « Djokovic is playing an old Radical mold and not a Speed. » | `luxilon-alu-power-rough` 230 ; `head-speed-mp` proUsage « Novak Djokovic » (voir Divergences) | confirmé (cordage) ; moule Radical = signal (une source) |
| FA31 | Joueurs Wilson à Roland-Garros 2026 | Tsitsipas : Blade v10 et Luxilon 4G ; de Minaur et Kostyuk : Ultra v5 et Luxilon 4G ; Lehecka : Pro Staff Classic et ALU Power | L0 (Luxilon) | URL de FA20 | 03/12/2026 | « Stefanos Tsitsipas (Blade v10 \| Luxilon 4G) & Alex de Minaur (Ultra v5 \| Luxilon 4G): » ; « Marta Kostyuk (Ultra v5 \| Luxilon 4G): » | de Minaur et Kostyuk ont quitté la Blade 98 pour l'Ultra **en 2025** (tennis.com, 24/08/2025) : ce n'est pas un changement de 2026 | `luxilon-4g` 286,9 ; `wilson-ultra-100-v5` RA 67 ; Pro Staff Classic : **absent** | confirmé (Roland-Garros 2026) |

#### 3. Changements de matériel pendant la saison (Q3, Q4 « joueurs »)

| # | Énoncé | Valeur | Niveau | Source (URL ouverte) | Consulté le | Extrait verbatim (25 mots au plus) | Recoupement | Base TSA | Statut |
|---|---|---|---|---|---|---|---|---|---|
| FA32 | Joueurs de la Wilson Defyer (Q4, partie joueurs) | au lancement (juillet 2026), Wilson cite Khachanov, Rune, Korda, Stearns, Kouamé, plus deux listes ATP et WTA ; décompte Tennisnerd du top 100 ATP au 13/08/2026 : Fery, Khachanov, Atmane, Korda, Tirante, Rune | L0 + L3 | https://www.wilson.com/en-gb/blogs/blog/built-on-tour-introducing-the-wilson-defyer-tennis-racket (FAQ et listes) | 03/12/2026 | (listes de noms, résumé de l'outil) | https://www.tennisnerd.net/?p=68641 (15/08/2026) : « Fery, Khachanov, Atmane, Korda, Tirante and Rune. » ; https://tennisconnected.com/93765-2wilson-launches-new-defyer-racket-collection-engineered-for-maximum-spin/ (09/07/2026) : Rune et Kouamé « new ambassadors for the brand » | `wilson-defyer-98-pro-v1` proUsage : Khachanov, Rune, Korda, Fery ; `-100-v1` : Sakkari, Stearns, Tjen. Khachanov : voir FA34 | confirmé à la date d'août 2026 ; modèle exact de chacun non établi |
| FA33 | **Holger Rune quitte Babolat pour Wilson** (Defyer) | de la Babolat Pure Aero à la Wilson Defyer ; retour annoncé au Canada ou à Cincinnati, après une rupture du tendon d'Achille en octobre 2025 | L3 | https://www.puntodebreak.com/en/2026/07/22/rune-and-comeback-just-around-the-corner-with-new-racket-and-low-expectations (A. T. Rico, 22/07/2026) | 03/12/2026 | « the innovative Wilson Defyer » ; « postponed until Canada or Cincinnati » | tennisconnected (09/07/2026) : ambassadeur Wilson ; Tennisnerd 15/08/2026 : compté parmi les Defyer | `wilson-defyer-98-pro-v1` (proUsage : Rune) ; modèle exact joué non établi | confirmé : **tranche** le « dossier à suivre » de l'article du 17/06 |
| FA34 | Retours en arrière après la Defyer | Khachanov : revenu à son ancien cadre Wilson (« old Wilson Blade » à l'US Open ; « H22 setup », un pro stock) ; Virtanen : revenu à son pro stock H22 | L3 | https://www.tennisnerd.net/?p=70797 (22/11/2026) | 03/12/2026 | « who has also experimented with the Defyer before returning to his H22 setup. » ; « he now appears to have returned to his familiar Wilson H22 pro stock racquet. » | https://www.tennisnerd.net/?p=70122 (22/10/2026) : « we saw something similar with Karen Khachanov at the US Open, where he went back to his old Wilson Blade » | `wilson-defyer-98-pro-v1` proUsage cite encore Khachanov (Divergences) | signal concordant (deux observations datées d'une même source) : **suite** du « switch qui a fonctionné » de l'article du 17/06, exact à sa date, dépassé depuis l'US Open |
| FA35 | Essais d'automne 2026 | Moutet : de la Tecnifibre FIRE à un cadre noir, une HEAD Speed selon l'auteur (Lyon, octobre) ; Medjedovic vu avec une HEAD Speed ; essais Defyer de Cruz Hewitt (venu de la Yonex EZONE), Victoria Mboko, S. Zhang | L3 | https://www.tennisnerd.net/?p=70122 (22/10/2026) | 03/12/2026 | « One of the most interesting recent developments is Corentin Moutet showing up in Lyon with a blacked-out racquet. » | https://www.tennisnerd.net/?p=70797 (22/11/2026) : « Cruz has previously been playing with the Yonex EZONE, but he has now been seen testing the Defyer. » | `head-speed-mp` ; Defyer : 4 fiches | signal (identifications visuelles) |
| FA36 | Raducanu : essai Yonex **avant** la saison, retour à Wilson dès janvier 2026 | essai d'une Yonex EZONE pendant l'intersaison ; à la United Cup (Perth, janvier 2026), elle joue sa Wilson Blade | L3 | https://tennisnow.com/after-play-test-raducanu-returns-to-familiar-racquet/ (R. Pagliaro, 06/01/2026) | 03/12/2026 | « she was playing with her familiar Wilson Blade racquet. » | https://www.puntodebreak.com/en/2025/12/31/raducanu-makes-key-decision-in-her-career-by-changing-racket (31/12/2025) : « switch her racket from the Wilson Blade to a Yonex E-Zone » ; Tennisnerd 01/11/2026 : parmi les joueuses du moule Steam 100 BLX sous peinture Blade | `wilson-blade-pro-100-v10` (moule Steam 100 BLX selon Tennisnerd) | confirmé : antérieur au 17/06 → **Pour le §4** |
| FA37 | Humbert : retour à la Blade **dès avril 2026** | revenu à la Blade 98 après une période en HEAD Speed MP (Monte-Carlo, avril 2026) | L3 | https://www.tennisnerd.net/?p=65030 (08/04/2026) | 03/12/2026 | « Another player who is back to the Blade 98 after a stint with the HEAD Speed MP, is Ugo Humbert. » | un résultat de recherche (non ouvert, sans date) évoque la Speed à Madrid : allers-retours possibles | `wilson-blade-98-16x19-v10`, `-18x20-v10` (plan joué non établi) | confirmé (08/04/2026) : antérieur au 17/06 → **Pour le §4** |
| FA38 | Tensions plus basses : observation d'un auteur | « 20–22 kg » fréquents contre 24–25 kg « il y a quelques années » ; tensions nommées d'Almaty (Khachanov, Tsitsipas, Rublev, Mannarino) : **voir FB24 et FB25 du pigiste B**, non refaites ici | L3 | https://www.tennisnerd.net/?p=70122 (22/10/2026) | 03/12/2026 | « A few years ago, 24–25 kg felt like a standard range for pros using polyester. Now we're seeing quite a few players around 20–22 kg. » | FA41 : moyenne du top 50 ATP vers 23,5 kg ; Q7 relève du pigiste B | sans objet | signal (quelques joueurs nommés ; pas une statistique) |

#### 4. Préférences agrégées : décomptes et cordeurs (Q5, Q6)

| # | Énoncé | Valeur | Niveau | Source (URL ouverte) | Consulté le | Extrait verbatim (25 mots au plus) | Recoupement | Base TSA | Statut |
|---|---|---|---|---|---|---|---|---|---|
| FA39 | Marques du top 100 ATP, compté à la main au 13/08/2026 ; marques des Finales ATP | Wilson 25, Yonex 25, HEAD 21, Babolat 17, Tecnifibre 7, Dunlop 4, Diadem 1 ; familles : Blade 14, Pure Aero 13, VCORE 12, EZONE 8, Defyer 6, Speed 3. Finales ATP (8 joueurs) : HEAD 3, Babolat 2, Yonex 2, Tecnifibre 1, aucune Wilson | L3 | https://www.tennisnerd.net/?p=68641 (J. Eriksson, 15/08/2026) | 03/12/2026 | « I went through the ATP Top 100 as of August 13th 2026 and manually counted which racquet family each player is using. » | l'auteur : « treated as a snapshot rather than a permanent census » ; Finales : https://www.tennisnerd.net/?p=70621 (12/11/2026) « The racquet count: HEAD 3, Babolat 2, Yonex 2, Tecnifibre 1 » | sans objet | confirmé comme décompte daté d'un média ; pas une mesure |
| FA40 | Marques du top 100 WTA (Q5, côté WTA) | Wilson 35, Yonex 33, Babolat 13, HEAD 11 ; familles : Blade 24, EZONE 21, VCORE 11 (tableau) ; la Pure Drive devant la Pure Aero chez Babolat | L3 | https://www.tennisnerd.net/?p=68694 (J. Eriksson, 19/08/2026) | 03/12/2026 | « Wilson edges it at 35, but Yonex is right on its heels with 33. » ; « The Blade is still number one with 24. » | la page ne donne pas la date du classement compté | sans objet | confirmé comme décompte daté d'un média ; date du classement : introuvable |
| FA41 | Cordages du top 50 ATP : relevé non officiel (fiches de cordage, cordeurs, joueurs) | ALU Power 8 joueurs (environ 10 avec l'ALU Power Rough), 4G 7, Hawk Touch 6, Poly Tour Pro 6, RPM Blast 5 ; Luxilon dans 17 montages ; tension moyenne d'environ 23,5 kg (52 lb) ; jauge 1,25 mm la plus courante ; 10 joueurs sur 50 en hybride boyau | L3 | https://www.tennisnerd.net/?p=68882 (25/08/2026) | 03/12/2026 | « the average lands right around 23.5 kg, or about 52 lbs » ; « 10 of the 50 players on this list are playing natural gut in a hybrid. » | l'auteur : « a solid snapshot, not gospel » | `luxilon-alu-power` proUsage « 20% des joueurs ATP Top 50 » (cohérent avec 10 sur 50, Rough comprise ; non daté) | confirmé comme relevé daté ; pas une statistique officielle |
| FA42 | Open d'Australie 2026 : cordage officiel Yonex | 11e année ; 22 cordeurs de 13 pays ; environ 65 000 raquettes cordées depuis le début du partenariat, 7 500 de plus estimées en 2026. **Aucune statistique de cordage ni de tension** | L0 (Yonex) | https://www.yonex.co.uk/blogs/tennis/yonex-to-partner-with-the-australian-open-for-the-11th-consecutive-year-in-2026 (09/01/2026) | 03/12/2026 | « The Yonex Stringing Team for 2026 will bring together 22 expert stringers from 13 countries. » | les chiffres de tennis.com (616 raquettes un jour, ALU Power en tête, Blade cadre le plus vu) datent de **2025** (article du 20/01/2025) : à ne pas reporter sur 2026 | sans objet | confirmé (organisation) ; statistiques 2026 : introuvables |
| FA43 | Wimbledon 2026 : atelier Babolat, avant le tournoi | « well over 6,000 frames » attendus (plus de 6 100 en 2025) ; 20 à 25 cordeurs ; 55 à 60 % des pros en polyester intégral, la plupart des autres en hybride polyester et boyau | L3 (relais d'un partenaire) | https://tennisconnected.com/babolat-and-wimbledon-insight-from-head-stringer-josh-newton/ (26/06/2026) | 03/12/2026 | « 55–60% of professional players use full polyester string beds » | — | sans objet | confirmé comme déclaration du chef cordeur, avant le tournoi (pas un bilan) |
| FA44 | Roland-Garros 2026 : atelier Wilson | environ 40 cordeurs, environ 7 000 raquettes sur la quinzaine ; par forte chaleur, les profils puissants relèvent légèrement leur tension (aucun chiffre) | L0 (Luxilon) | URL de FA20 | 03/12/2026 | « processing approximately 7,000 rackets over the course of the fortnight. » ; « power profiles often choose to slightly increase their baseline tension compared to cooler days » | — | sans objet | confirmé comme déclaration du fabricant |

#### 5. La nouvelle génération après le 01/10/2026 (Q9)

| # | Énoncé | Valeur | Niveau | Source (URL ouverte) | Consulté le | Extrait verbatim (25 mots au plus) | Recoupement | Base TSA | Statut |
|---|---|---|---|---|---|---|---|---|---|
| FA45 | Fonseca : tension publiée (antérieure au 01/10, absente de l'article TSA) | Poly Tour Force à 48/46 lb, Halle, juin 2026 | L3 | https://www.tennisnerd.net/?p=67211 (18/06/2026) | 03/12/2026 | « Fonseca strings his Polytour Force at 48/46 lbs, which feels low given how hard he swings » | l'article TSA du 01/10/2026 ne donnait que l'hypothèse de TennisCompanion (50/48 lb) | Poly Tour Force : **absent** | confirmé (date : 18/06/2026) |

Q9, réponse : **aucun changement de matériel** de Fonseca, Mensík, Cobolli ou Jódar n'a été trouvé après le 01/10/2026 (recherche du 03/12/2026, une requête et les relevés Tennisnerd d'octobre et de novembre). Seules des précisions de réglage sont nouvelles : Cobolli à 25 kg (FA26), Jódar à 23 kg (FA29), Fonseca à 48/46 lb (FA45).

#### 6. Du court au commerce : versions vendues et base (Q15)

| Joueur | Cadre joué (source) | Version du commerce mise en avant | Dans la base | Cordage du joueur dans la base |
|---|---|---|---|---|
| Sinner | pro stock TGT 301.4 (FA15) | HEAD **Speed Sinner** : 304 g, équilibre 324 mm, poutre 22 mm, 299 USD, « coming soon » (Tennisnerd, 16/11/2026, https://www.tennisnerd.net/?p=70689) ; HEAD le décrit comme distinct de la Speed MP 2026 (300 g, 320 mm, 23 mm) | **absente** ; `head-speed-mp` existe | Hawk Touch : `head-hawk-touch` |
| Zverev | moule Gravity Tour 100 (FA17) | édition « Gravity Tour Zverev 2026 », « a cosmetic edition: same Auxetic 2.0 layup underneath » (Tennisnerd, 12/11/2026) | édition absente ; `head-gravity-tour` (génération 2025, 98 in²) | Hawk Touch : présent ; VS Touch : `babolat-touch-vs` |
| Alcaraz | Pure Aero 98 (FA13) | Pure Aero 98 | `babolat-pure-aero-98` (génération non précisée) | RPM Team : `babolat-rpm-team` |
| Rybakina | VCORE (FA18) | VCORE 100 (revendeur seul) | `yonex-vcore-100` (8e génération non établie) | introuvable |
| Andreeva | Blade, moule Steam 100 BLX (FA19) | Blade 100 Pro v10 (Tennisnerd, 01/11/2026 ; « bundle » doittennis) | `wilson-blade-pro-100-v10` | introuvable |
| Sabalenka | Blade v10 (FA20) | variante non établie | 11 fiches Blade v10 | ALU Power présent ; « Ace » non établi |
| Gauff | Boom 2026 (FA21) | modèle non établi | `head-boom-pro-2024` / `head-boom-mp-2024` | introuvable |
| Pegula | EZONE 98 (FA22) | EZONE 98 | `yonex-ezone-98` | introuvable |
| Noskova | EZONE 98, revendeur seul (FA23) | EZONE 98 | `yonex-ezone-98` | introuvable |
| Shelton | EZONE 98 (FA24) | EZONE 98 ; Yonex : « may play with a customized racquet with different specifications to the model displayed » | `yonex-ezone-98` | Poly Tour Rev, Strike, Pro : présents |
| Medvedev | T-Fight 305S (FA25) | T-Fight 305S | `tecnifibre-tfight-305s-id` (305S 2025) | Razor Soft : présent |
| Cobolli | Radical Pro (FA26) | Radical Pro | `head-radical-pro` | Signum Pro Firestorm : **absent** |
| Fils | Pure Aero 98 (FA27) | Pure Aero 98 | `babolat-pure-aero-98` | RPM Blast : présent |
| Tiafoe | Percept 97 (FA28) | Percept 97 | `yonex-percept-97` | Poly Tour Pro : présent |
| Jodar | Speed MP pro stock (FA29) | Speed MP | `head-speed-mp` | Lynx Tour : présent |
| Djokovic | moule Radical selon une source (FA30) | non établi par une source datée ouverte | — | ALU Power Rough : présent ; boyau : marque non établie |
| Rune | Defyer (FA33) | Defyer (modèle non établi) | 4 fiches Defyer | introuvable |
| Lehecka | Pro Staff Classic (FA31) | Pro Staff Classic | **absente** | ALU Power : présent |
| Fonseca | (article du 01/10) | — | — | Poly Tour Force : **absent** |

---

#### Introuvable

- **Tension au moment du titre** pour Rybakina (Open d'Australie, US Open), Andreeva (Roland-Garros, Finales WTA), Noskova (Wimbledon), Zverev (Roland-Garros, US Open : « tensions vary »), Sinner (Wimbledon) et Alcaraz (Finales ATP ; seul le relevé du 12/11 donne 25/23 kg). Q2 n'est donc couverte que pour les cordages et pour des tensions relevées à d'autres dates.
- **Cordage et tension** de Rybakina, Andreeva, Gauff, Pegula et Noskova : aucune source datée ouverte. Le « bundle » doittennis d'Andreeva (Luxilon 4G 125 à 53 lb) est un produit vendu, pas son montage.
- **Peinture du cadre de Sinner en fin de saison** : on sait qu'il n'a pas joué la Speed 2026 en tournoi à l'Open d'Australie (FA15). Aucune page ouverte ne dit s'il l'a jouée ensuite. head.com a refusé l'accès (429).
- **Date du passage d'Alcaraz du RPM Blast au RPM Team.**
- **Learner Tien** : aucune source datée de 2026 n'établit son cadre après le 17/06. Une seule question de lecteur, du 20/01/2026, demande lequel il joue.
- **Statistiques des cordeurs officiels 2026** (Open d'Australie, US Open, Finales) : aucune n'a été publiée par Yonex ni par un organisateur dans les pages ouvertes. L'affirmation de Punto de Break (02/02/2026) : « It is noteworthy that no player now uses 100% natural strings, and 75% use fully monofilament strings. » a pour seule origine un message de @TennisLegende (01/02/2026), intégré à l'article. **Source primaire introuvable** (F3) : ne s'écrit pas.
- **« +2 kg à la chaleur »** (Punto de Break, 02/02/2026 : « On average, players increase their tension by 2kg in the heat. ») : même origine, un message de réseau social. Source primaire introuvable. La page Luxilon de Roland-Garros 2026 dit seulement « slightly increase », sans chiffre.
- **Décompte WTA** : la date du classement compté n'est pas donnée (FA40).
- **Wilson Philippines** (page Defyer) : refus 403. **head.com** : refus 429 sur deux pages. Arrêt, conformément à F9.

#### Divergences et absents (pour `tsa-core`)

Le champ `proUsage` n'est pas daté : ces lignes sont des pistes d'actualisation, pas des erreurs prouvées de la fiche du commerce.

| Produit | Champ | Base | Source externe (niveau, URL) | Écart |
|---|---|---|---|---|
| `head-lynx-tour` | proUsage | « Alexander Zverev » | L3, Tennisnerd 12/11/2026 (FA17) : Hawk Touch / VS Touch | Zverev n'est pas relevé en Lynx Tour fin 2026 |
| `head-speed-mp` | proUsage, description | « Novak Djokovic (customisée) » ; « La série de Novak Djokovic » | L3, Tennisnerd 15/08/2026 (FA30) : « an old Radical mold and not a Speed » ; joueurs Speed : Sinner, Jodar, Djokovic | Sinner et Jodar absents du champ ; le moule de Djokovic est contesté |
| `babolat-pure-aero-standard` | proUsage | « Rafael Nadal, Carlos Alcaraz » | L3, Tennisnerd 12/11/2026 (FA13) : Alcaraz en Pure Aero **98** | Alcaraz relève de `babolat-pure-aero-98` |
| `wilson-defyer-98-pro-v1` | proUsage | Khachanov parmi les joueurs | L3, Tennisnerd 22/10 et 22/11/2026 (FA34) : revenu à la Blade, pro stock H22 | Khachanov à retirer ou à dater |
| `babolat-rpm-blast` | proUsage | « Rafael Nadal » | L3, Tennisnerd 12/11/2026 (FA27) : Fils en RPM Blast ; Alcaraz l'a quitté (FA14) | champ à actualiser (Nadal retraité) |
| `head-boom-pro-2024` | id / variant | id « 2024 », variante « Pro (2026) » | — | incohérence de nommage interne, sans effet sur les valeurs |
| HEAD **Speed Sinner** (2026) | fiche | absente | L3, Tennisnerd 16/11/2026 : 304 g, 324 mm, poutre 22 mm, « coming soon » | à créer ou non (décision `tsa-core`) |
| Wilson **Pro Staff Classic** | fiche | absente | L0, Luxilon (FA31) : cadre de Lehecka | idem |
| **Signum Pro Firestorm** | fiche cordage | absente | L3, Tennisnerd 12/11/2026 (FA26) : Cobolli | idem (déjà signalé par l'article du 01/10) |
| **Yonex Poly Tour Force** | fiche cordage | absente | L3, Tennisnerd 18/06/2026 (FA45) : Fonseca | idem |
| `yonex-vcore-98`, `yonex-vcore-100`, `babolat-pure-aero-98` | génération | non précisée | L0 Yonex (VCORE 8e génération, dès le 09/01/2026) ; Gen 9 de la Pure Aero (article du 17/06) | génération à établir sur la fiche |

Aucune valeur chiffrée de la base (RA, poids, tamis, plan, rigidité) n'a été trouvée en contradiction avec une source ouverte ici. Le RA 68 de `wilson-blade-pro-100-v10` concorde avec Tennisnerd (« 68 RA, strung according to Tennis Warehouse »).

#### Points glissants repérés

- **Tensions de Sinner (28 kg ; 29 kg à Melbourne)** : chiffres surprenants pour un lecteur, une source chacun ; le 29 kg n'a pas d'origine nommée. À citer avec source et date, jamais comme conseil (Tennisnerd lui-même : « Please don't read this and go string your racquet with Hawk Touch at 28 kg because Sinner does it. »).
- **Cadre « de » Sinner** : la Speed 2026 et la Speed Sinner ne sont pas le cadre qu'il joue (TGT 301.4). Ne jamais lui prêter les specs d'une fiche.
- **Zverev** : la fiche `head-gravity-tour` est un 98 in², alors que son moule est un 100. Ne pas afficher la fiche comme sa raquette.
- **Andreeva** : « Blade » en peinture, moule Steam 100 BLX selon une source. Le moule reste un signal.
- **Khachanov** : l'article du 17/06 parlait d'un « switch qui a fonctionné » vers la Python ; les relevés d'octobre et de novembre le montrent revenu à son ancien cadre.
- **Score de la finale de l'US Open messieurs** : la page PBS (AP) donne 7-6(2) au 2e set. Un résumé de moteur attribuait 7-5 au site officiel, illisible ici. Citer le vainqueur et les sets, ou relire usopen.org.
- **Jeu décisif de la finale des Finales ATP** : 7-6(7) ou 7-6(6) sur la même page ATP. Écrire « 6-2, 7-6 ».
- **Lieu des Finales WTA 2026** : Indian Wells, pas Riyad (édition 2025). Piège de mémoire.
- **Décomptes de marques** (FA39 à FA41) : photographies d'un auteur à une date, qu'il présente lui-même comme non définitives. Les écrire comme « au 13/08/2026, selon Tennisnerd ».
- **Statistiques de cordeurs** : les chiffres d'Open d'Australie qui circulent (616 raquettes un jour, ALU Power en tête, Blade cadre le plus vu) datent de 2025 ; les « 75 % » et le « +2 kg à la chaleur » viennent d'un réseau social. Aucun ne passe pour 2026.
- **Wimbledon et Roland-Garros** : chiffres de cordage donnés par la marque qui tient l'atelier. Celui de Wimbledon est une projection d'avant tournoi.
- **Dates Yonex** : les blogs Yonex écrivent les dates au format américain (02.03.2026 = 3 février 2026).
- **Santé** (F7) : aucune source ouverte ici ne lie un montage de joueur à la santé. Ne rien en tirer.

#### Pour le §4 (à l'orchestrateur)

- **Raducanu** (article du 17/06 : « un possible changement d'Emma Raducanu alimente les spéculations ») : le changement avait été tranché **avant** la publication. Elle a essayé une Yonex EZONE pendant l'intersaison (Punto de Break, 31/12/2025), puis elle est revenue à sa Wilson Blade dès la United Cup (Tennis Now, 06/01/2026 ; FA36). Il faut une correction en circuit court de l'article de juin, hors de cette PR.
- **Humbert** (article du 17/06 : « aperçu en test avec une HEAD Speed MP ») : Tennisnerd le donne revenu à la Blade 98 dès le 08/04/2026 (FA37). L'information de juin n'était plus à jour. Même traitement.
- **Khachanov** (article du 17/06 : « Le switch qui a fonctionné ») : c'était exact à la date de l'article, puisque Wilson le comptait parmi ses joueurs Defyer en juillet et Tennisnerd au 13/08. Il est revenu à son ancien cadre ensuite (FA34). C'est une suite pour le bilan, pas une correction.
- **Rune** : le dossier est tranché en juillet 2026 (FA33), une suite pour le bilan.
- **Tien** : aucune suite trouvée.
- **Recoupements demandés par le pigiste B** :
  - (1) **Zverev** : il est n° 1 ATP depuis le 02/11/2026 (FA46), et n° 1 de fin de saison au 23/11/2026 (FA9). Le 17/10/2026, il ne l'était pas encore : à cette date, il avait seulement le titre de n° 1 de fin d'année assuré (ATP, 12/10/2026). Le « n° 1 » de Tennis Uptodate (FB34) est donc inexact à sa date. Il est exact au 03/12/2026.
  - (2) **Khachanov** : Wilson le cite à la sortie de la Defyer (09/07/2026) et Tennisnerd le compte parmi les joueurs Defyer au 13/08/2026 (FA32). Il est revenu à son ancien cadre Wilson à l'US Open : « old Wilson Blade » (Tennisnerd, 22/10/2026) ; « H22 setup », un pro stock (Tennisnerd, 22/11/2026) (FA34). Fin 2026, son cadre est donc un Wilson à peinture Blade, sur moule pro stock H22, et non la Defyer. Ce sont deux observations datées d'une même source : statut « signal concordant ». Aucune annonce du joueur ni de Wilson n'a été trouvée.
  - Les doublons avec B sont retirés : tensions d'Almaty (FB24, FB25), essais Defyer de novembre (FB30, recoupe FA35), date de sortie de la Defyer (FB6).
- **Pour le pigiste B (Q4)** : la FAQ Wilson (L0) donne « Wilson Python was the internal project name used during development and player testing » et « Wilson Defyer rackets launch globally beginning July 9 » (https://www.wilson.com/en-gb/blogs/blog/built-on-tour-introducing-the-wilson-defyer-tennis-racket). Tennisconnected (09/07/2026) détaille les dates : précommande le 09/07, 98 Pro le 23/07, modèles 100 à partir du 21/08. Lu ici en passant, pour recoupement.

### 2b. Faits B — sorties de 2026, tendances, et ce qu'on peut attendre de 2027

> Pigiste B (`tsa-pigiste`), 03/12/2026. Dossier `docs/redaction/bilan-materiel-tennis-2026.md`.
> Fichier de travail ; l'orchestrateur le reporte au §2 du dossier. Questions couvertes :
> **Q4** (date commerciale de la Defyer et lien avec « Python » ; les joueurs relèvent du pigiste A),
> **Q7, Q10, Q11, Q12, Q13, Q14**, plus les sorties du second semestre demandées par la mission.
> Chaque ligne vient d'une page ouverte le 03/12/2026 (WebFetch, ou texte extrait d'un PDF
> officiel téléchargé par WebFetch). Les extraits sont ceux que l'outil de lecture a restitués de la
> page ; aucun n'est reconstitué de mémoire. Une ligne « signal » ne s'écrit jamais comme un fait.

Niveaux : **L0** fabricant ou organisateur officiel · **L1** laboratoire · **L2** revendeur · **L3** presse, test publié · **L4** forum (signal) · **BASE** `src/data/`.
Statuts : **confirmé** · **divergent** · **introuvable** · **signal**.

#### A. Sorties de 2026 : ce qui est sorti, et quand (mission 1 ; Q4 pour la Defyer)

| # | Énoncé | Valeur | Niveau | Source (URL ouverte) | Consulté le | Extrait verbatim (25 mots au plus) | Recoupement | Base TSA | Statut |
|---|---|---|---|---|---|---|---|---|---|
| FB1 | Lancement de la gamme Wilson Blade v10 | 15/04/2026 (premier semestre ; l'article TSA du 17/06 la disait encore « attendue ») | L0 (communiqué Wilson relayé) | https://tennisconnected.com/wilson-introduces-blade-v10-the-most-played-racket-on-tour/ | 2026-12-03 | « CHICAGO (April 15, 2026) – Wilson Sporting Goods today announces the launch of their newest performance racket » | SI.com (L3), 16/04/2026 : « Ranging from $289-$299, the Blade v10 is now available in-store and online at Wilson.com starting today. » https://www.si.com/onsi/serve/news/aryna-sabalenka-debuts-wilson-newest-tennis-racket | 11 fiches : `wilson-blade-98-16x19-v10`, `wilson-blade-98-18x20-v10`, `wilson-blade-100-v10`, `wilson-blade-100l-v10`, `wilson-blade-100ul-v10`, `wilson-blade-104-v10`, `wilson-blade-98s-v10`, `wilson-blade-101-team-v10`, `wilson-blade-pro-98-16x19-v10`, `wilson-blade-pro-98-18x20-v10`, `wilson-blade-pro-100-v10` (commentaire de la base : « sortie le 15/04/2026 ») | confirmé |
| FB2 | Joueuses et joueurs cités par Wilson au lancement de la Blade v10 | Sabalenka, Anisimova, Andreeva, Mboko, Menšík | L0 | https://tennisconnected.com/wilson-introduces-blade-v10-the-most-played-racket-on-tour/ | 2026-12-03 | « Aryna Sabalenka (No. 1), Amanda Anisimova (No. 6), Mirra Andreeva (No. 9), Vicky Mboko (No. 10), Jakub Menšík (No. 25) » | SI.com : Sabalenka étrenne la Blade v10 (titre de l'article) | — | confirmé (classements au 15/04/2026) |
| FB3 | Nouveauté déclarée de la Blade v10 | TurboTaper (avec StableFeel+, X-Loop, FortyFive°, DirectConnect) | L0 (marketing) | https://www.si.com/onsi/serve/news/aryna-sabalenka-debuts-wilson-newest-tennis-racket | 2026-12-03 | « The Wilson Blade v10 will introduce an all-new TurboTaper technology, making it easier to generate power. » | communiqué Wilson (FB1) nomme les mêmes technologies | description de la base : profil effilé 21,5 / 21,5 / 20,5 mm | confirmé (allégation de fabricant, rien de mesuré) |
| FB4 | Yonex lance une nouvelle gamme, MUSE (absente des articles du site) | disponible « fin avril 2026 » ; MUSE 98, 100, 100L, 100SL, 107 ; « Synchro Frame » | L0 | https://us.yonex.com/blogs/tennis/new-tennis-racquet-series-muse-form-follows-fun | 2026-12-03 | « The new tennis racquet series MUSE will be available globally starting in late April 2026. » | Tennis Warehouse (L2) liste les cinq MUSE parmi les « Best Racquets of 2026 » https://www.tennis-warehouse.com/Best_Racquet_Releases_of_2026/catpage-BESTRAC26.html | absent | confirmé |
| FB5 | Prince renouvelle la gamme Tour (absente des articles du site) | lancement « autour de Roland-Garros » 2026 (test publié le 18/05/2026) ; Tour 98 (16 × 19), Tour 100 310 et 290 (16 × 18), Tour 100P (18 × 20) | L3 | https://www.tennisnerd.net/?p=65936 | 2026-12-03 | « The launch is timed around Roland Garros » ; « The new range includes four frames: » | TW (L2) marque les quatre « Tour … 2026 » comme « New » (page FB4) | absent (la base a Ripcord, Ripstick, Warrior) | confirmé (date : une source L3 ; année : L2) |
| FB6 | Wilson annonce la Defyer, nouvelle franchise « spin » (Q4) | annonce le 09/07/2026 ; quatre modèles (98 Pro, 100, 100L, 100UL) ; 279 à 299 $ ; 98 Pro livrée le 23/07, 100 à partir du 21/08 | L0 (communiqué relayé) | https://tennisconnected.com/93765-2wilson-launches-new-defyer-racket-collection-engineered-for-maximum-spin/ | 2026-12-03 | « CHICAGO (July 9, 2026) – Wilson Sporting Goods today announces Defyer » ; « Defyer v1, built for the advanced player, will be available in four models » | Tennisnerd (L3), 29/06/2026 : « Both frames are coming out in July with the official cosmetic. » | `wilson-defyer-98-pro-v1`, `wilson-defyer-100-v1`, `wilson-defyer-100l-v1`, `wilson-defyer-100ul-v1` | confirmé |
| FB7 | La « Python » des articles TSA du 06/01 et du 17/06/2026 est la Defyer (Q4) | « Python » = nom de prototype, abandonné au lancement ; Wilson ne l'emploie pas dans son communiqué | L3 | https://www.tennisnerd.net/gear/racquets/racquet-reviews/wilson-python-review-the-new-spin-weapons-from-wilson/67586 | 2026-12-03 | « The racquets will not be black like these and they will not be called Python when they are released in two weeks. » | la base l'écrit déjà (commentaire : « Développée sur le circuit sous les noms de code Python / Redline ») ; la FAQ Wilson citée par un moteur de recherche n'a pas pu être ouverte (page Wilson vide à la lecture) | commentaire au-dessus de `wilson-defyer-98-pro-v1` | confirmé (L3 + base ; aucune page Wilson ne le dit) |
| FB8 | Allégation de Wilson sur l'effet de la Defyer | qualitative, aucun gain chiffré publié | L0 (marketing) | https://tennisconnected.com/93765-2wilson-launches-new-defyer-racket-collection-engineered-for-maximum-spin/ | 2026-12-03 | « Optimized lateral bending to unleash heavy spin in each model. » | — | technologies notées dans la base : Torq Shaft, Si3D, Airfoil Bumper | confirmé (allégation) |
| FB9 | Specs des prototypes relevées par un testeur, comparées à la base | P98 : 16 × 20, 305 g ; P100 : 16 × 19, 300 g | L3 | https://www.tennisnerd.net/gear/racquets/racquet-reviews/wilson-python-review-the-new-spin-weapons-from-wilson/67586 | 2026-12-03 | « 305g for the 98, 300g for the 100. » | concordant avec la base | `wilson-defyer-98-pro-v1` : 305 g, 16x20 ; `wilson-defyer-100-v1` : 300 g, 16x19 | confirmé (la base fait foi) |
| FB10 | Sortie de la nouvelle HEAD Extreme | 16/07/2026 | L3 | https://www.tennisnerd.net/?p=66459 | 2026-12-03 | « the new HEAD Extreme 2026 series launches July 16 » | TW (L2) : « Engineered for the modern player, the HEAD Extreme returns in 2026 » https://www.tennis-warehouse.com/HEAD_Extreme_2026/catpage-HEADEXTPP.html | `head-extreme-standard` (RA 66, génération non datée : « 2022 et 2024 : 66, TWU »), `head-extreme-tour-mp` ; Extreme 2026 non identifiée comme telle | confirmé (date : une source L3) |
| FB11 | Hy-Bor, matériau de la Speed 2026, étendu à l'Extreme 2026 | « Hy-Bor mis à jour » ; joueurs : Berrettini, Davidovich Fokina (+ Struff, Krejčíková selon TW) | L2 + L3 | https://www.tennis-warehouse.com/HEAD_Extreme_2026/catpage-HEADEXTPP.html | 2026-12-03 | « find it now with an even more stable, responsive feel thanks to updated Hy-Bor technology. » | Tennisnerd : « Endorsed by Matteo Berrettini and Alejandro Davidovich Fokina » | `proUsage` de `head-extreme-standard` : Berrettini | confirmé (allégation de fabricant pour la sensation) |
| FB12 | Cordages : seules nouveautés 2026 datées trouvées, toutes du premier semestre | Solinco Confidential Soft, sortie le 17/02/2026 | L3 | https://www.tennisnerd.net/?p=63442 | 2026-12-03 | « Launching officially on February 17, 2026. » | TW (L2) liste Confidential Soft en 16, 16L, 17, 18 parmi les « New » https://www.tennis-warehouse.com/New_Strings/catpage-ALLNEWSTRIN.html | absent (`solinco-confidential` existe) | confirmé |
| FB13 | Autre cordage marqué « New » par TW au 03/12/2026, sans date | Tecnifibre Razor Spin (18, 17L, 17, 16) | L2 | https://www.tennis-warehouse.com/New_Strings/catpage-ALLNEWSTRIN.html | 2026-12-03 | « Sharp edges and softening agents for easy spin and feel » (description de la fiche 17/1.25 telle que l'outil l'a restituée, mot pour mot non garanti) | page Tecnifibre ouverte, vide à la lecture ; date de sortie non établie | absent (`tecnifibre-razor-soft`, `tecnifibre-razor-code` existent) | confirmé pour l'existence ; date introuvable |

#### B. Annonces et pistes pour début 2027 (Q10)

| # | Énoncé | Valeur | Niveau | Source (URL ouverte) | Consulté le | Extrait verbatim (25 mots au plus) | Recoupement | Base TSA | Statut |
|---|---|---|---|---|---|---|---|---|---|
| FB14 | Dunlop CX 2027 : sortie mondiale | « début janvier 2027 » ; précommandes en Asie (Japon) dès novembre 2026 | L3 (citant Dunlop et les revendeurs) | https://www.tennisnerd.net/?p=70200 (27/10/2026) | 2026-12-03 | « The official global release date for the Dunlop CX 2027 racquet line begins in early January 2027. » | page Dunlop : 403 (F9, arrêt) ; page TW « Dunlop CX 2027 » : 404 ; Merchant of Tennis et Tennis Express listent des CX « 2027 » (résultats de recherche, non ouverts) | `dunlop-cx-200`, `dunlop-cx-200-tour-18x20` = génération **2024** ; CX 2027 absente | confirmé à une source L3 (annonce relayée, pas de page Dunlop lue) |
| FB15 | Dunlop CX 2027 : specs publiées avant la sortie | CX 200 : 98 in², 305 g, 16 × 19, RA 66 ; CX 400 Tour : 100 in², 300 g, 16 × 19, RA 70 | L3 (attribuées à Dunlop) | https://www.tennisnerd.net/?p=70200 | 2026-12-03 | « Stiffness (RA) \| 66 » (CX 200) ; « Stiffness (RA) \| 70 » (CX 400 Tour) | l'auteur : chiffres de la CX 200 pas tous confirmés pour la série, ses cadres d'essai diffèrent un peu | `dunlop-cx-200` (2024) : RA 64 (mesure TWU), 305 g — **autre génération, pas une divergence** | signal (chiffres non définitifs) |
| FB16 | Nouvelle HEAD Radical | attendue au premier trimestre 2027 ; aucune annonce HEAD trouvée ; « annonce en décembre » : introuvable | L3 (attente de l'auteur) | https://www.tennisnerd.net/?p=70210 (28/10/2026) | 2026-12-03 | « I'm sure it will feature Hy-Bor » | aucune ; les « Radical 2026 » de head.com sont des raquettes de padel | `head-radical-mp`, `head-radical-pro` (génération non datée) | signal |
| FB17 | Prochaine Yonex Percept | passe de 97 à 98 in² ; aucune date | L3 | https://www.tennisnerd.net/?p=70210 | 2026-12-03 | « The next Percept is set to be a 98 – no more 97. » | aucune annonce Yonex trouvée | `yonex-percept-97`, `yonex-percept-97d` | signal |
| FB18 | Tecnifibre TFight renouvelée en 2027 | « déjà prévue en 2027 », sans date ; poignée peut-être différente (supposition) | L3 | https://www.tennisnerd.net/?p=70210 | 2026-12-03 | « I think we'll see a different grip shape » | aucune annonce Tecnifibre | `tecnifibre-tfight-305s-id`, `tecnifibre-tfight-300-id`, `tecnifibre-tfight-315s` | signal |
| FB19 | Rumeurs 2027 rapportées par le même testeur | Wilson RF mise à jour (« entendu ») ; moule signature Sinner chez HEAD (« entendu ») ; retour de la Prestige (« je suppose ») | L3 (rumeurs que l'auteur qualifie lui-même) | https://www.tennisnerd.net/?p=70210 | 2026-12-03 | « I've also heard that Wilson will update the RF line. » ; « I've also heard about a Jannik Sinner signature mould from Head » | aucune | — | signal |
| FB20 | Babolat PP01 : prototype montré par Babolat à Lyon | 100 in², plan 18 × 18 ; nom provisoire ; aucune date ; vu chez Dedura-Palomero et Blanchet | L3 | https://www.tennisnerd.net/?p=69758 (03/10/2026) | 2026-12-03 | « The prototype is currently called the Babolat PP01 » ; « The PP01 has a 100 sq inch head and an 18×18 string pattern » | aucune page Babolat trouvée | absent | signal |
| FB21 | Cordages 2027 : nouveautés en préparation | Luxilon (prototype testé) ; Babolat (plus souple, testé à Lyon) | L3 | https://www.tennisnerd.net/?p=70210 | 2026-12-03 | « Luxilon has a new string on the way » | aucune annonce de fabricant | — | signal |

#### C. Tendances (Q7, mission 3)

| # | Énoncé | Valeur | Niveau | Source (URL ouverte) | Consulté le | Extrait verbatim (25 mots au plus) | Recoupement | Base TSA | Statut |
|---|---|---|---|---|---|---|---|---|---|
| FB22 | Tensions plus basses chez les pros : l'affirmation du testeur | « 24-25 kg » il y a quelques années ; « pas mal de joueurs autour de 20-22 kg » aujourd'hui ; aucune donnée chiffrée sur la période antérieure | L3 (opinion, 22/10/2026) | https://www.tennisnerd.net/?p=70122 | 2026-12-03 | « A few years ago, 24–25 kg felt like a standard range for pros using polyester. » ; « Now we're seeing quite a few players around 20–22 kg. » | aucune source indépendante (le second article cité est du même site) | — | signal (Q7 : tendance non mesurée) |
| FB23 | D'où viennent les tensions citées | relevé de cordage du tournoi d'Almaty (octobre 2026), transmis par une lectrice | L3 | https://www.tennisnerd.net/?p=70122 | 2026-12-03 | « Thanks to Danika for sending over some recent stringing information from the Almaty tournament. » | aucune | — | confirmé (provenance du relevé ; relevé non officiel) |
| FB24 | Tensions relevées à Almaty, joueurs nommés (F4 : une source datée) | Khachanov : Tour Bite 1.25, 22,5 / 20,5 kg, sur Wilson Blade ; Tsitsipas : 4G 1.25, 22 / 21 kg ; Rublev : Lynx Tour 1.30, 26 / 25 kg | L3 (22/10/2026) | https://www.tennisnerd.net/?p=70122 | 2026-12-03 | « his reported tension was 22.5 kg in the mains and 20.5 kg in the crosses » ; « Stefanos Tsitsipas was reportedly stringing his Luxilon 4G 1.25 at 22/21 kg » | aucune ; Rublev, plus tendu, est l'exception citée par l'auteur | cordages : `solinco-tour-bite`, `luxilon-4g`, `head-lynx-tour` | confirmé (tension d'un tournoi, pas un réglage permanent : l'auteur le dit) |
| FB25 | Cas extrême du même relevé | Mannarino, ALU Power 1.25, environ 10 kg (environ 22 lb) | L3 | https://www.tennisnerd.net/?p=70122 | 2026-12-03 | « his reported tension was around 10 kg with Luxilon ALU Power 1.25 – roughly 22 lbs! » | aucune | `luxilon-alu-power` | confirmé à une source ; **chiffre surprenant** (voir points glissants) |
| FB26 | Explication avancée par le testeur | courts intérieurs plus lents, balles plus lourdes | L3 (opinion, sans mesure) | https://www.tennisnerd.net/?p=70122 | 2026-12-03 | « many modern indoor courts play significantly slower than they used to. » | aucune mesure de vitesse de surface citée | — | signal |
| FB27 | Passage des cadres 97-98 vers 100 in² | posé **comme une question** par l'auteur (Moutet et Medjedovic vus avec une Speed ; PP01) | L3 | https://www.tennisnerd.net/?p=70122 | 2026-12-03 | « Are more players moving away from traditional 97–98 sq inch control racquets towards 100 sq inch frames? » | deux ou trois joueurs seulement | — | signal |
| FB28 | 2027, « année des raquettes de contrôle » | prévision d'un testeur | L3 (opinion, 28/10/2026) | https://www.tennisnerd.net/?p=70210 | 2026-12-03 | « I think it's going to be a year of control racquets. » | aucune | — | signal (prévision) |
| FB29 | Polyesters plus souples | analyse du même testeur | L3 (opinion) | https://www.tennisnerd.net/?p=70210 | 2026-12-03 | « Brands want players on soft polys that still give good control. » | le seul cordage « Soft » daté de 2026 est Confidential Soft (FB12) ; la phrase de l'auteur sur le cordage Babolat lie souplesse et bras (voir F7 ci-dessous) | — | signal |
| FB30 | Mouvements de cadre en novembre 2026 (pour le pigiste A) | essais de Defyer (C. Hewitt, Mboko, S. Zhang) ; retours au pro stock Wilson H22 (Virtanen, Khachanov) ; Basavareddy vers une Extreme Pro | L3 (22/11/2026) | https://www.tennisnerd.net/?p=70797 | 2026-12-03 | « he now appears to have returned to his familiar Wilson H22 pro stock racquet. » (Virtanen) | l'auteur rappelle qu'un essai n'est pas un changement définitif | — | signal (essais) |

#### D. Tournée australienne 2027 (Q11, Q12, Q13)

| # | Énoncé | Valeur | Niveau | Source (URL ouverte) | Consulté le | Extrait verbatim (25 mots au plus) | Recoupement | Base TSA | Statut |
|---|---|---|---|---|---|---|---|---|---|
| FB31 | United Cup 2027 | 01/01 au 10/01/2027 ; poules à Perth (RAC Arena, 01-05/01) et Sydney (Ken Rosewall Arena, 02-06/01) ; finale le 10/01 à Sydney | L0 | https://www.unitedcup.com/en/about/overview | 2026-12-03 | « The fifth edition of United Cup will be held from Fri 01 Jan 2027 – Sun 10 Jan 2027. » | calendrier WTA 2027 (L0) : United Cup, semaine du 4 janvier, dur | — | confirmé |
| FB32 | Calendrier WTA de janvier 2027, toutes surfaces dures | semaine du 04/01 : United Cup, Brisbane, Auckland ; semaine du 11/01 : Adélaïde, Hobart ; 18/01 : Open d'Australie | L0 (calendrier au 01/10/2026, « sujet à changement ») | https://wtafiles.wtatennis.com/pdf/calendar/WTA_Calendar_2027.pdf (texte extrait du PDF) | 2026-12-03 | « 2 11-JAN Adelaide International \| Adelaide - H Hobart International \| Hobart - H » ; « CALENDAR SUBJECT TO CHANGE » | — | — | confirmé |
| FB33 | Brisbane International 2027 (WTA 500 et ATP 250) | 03/01 au 10/01/2027, Queensland Tennis Centre (Pat Rafter Arena) | L0 (WTA, 20/11/2026) | https://wtatennis.com/news/4612073/iga-swiatek-elena-rybakina-naomi-osaka-will-start-2027-seasons-in-brisbane | 2026-12-03 | « Swiatek will be making her debut at the tournament, which begins on January 3 and will run through January 10. » | Brisbane (ville, L0) : « 3 - 10 JANUARY 2027 » https://visit.brisbane.qld.au/whats-on/southern-suburbs/sporting-events/brisbane-international-presented-by-anz-b171 ; Tennis Uptodate (L3, 17/10/2026) : « The ATP event is a 250, with the WTA being at 500 level. » | — | confirmé |
| FB34 | Engagés annoncés à Brisbane 2027 | Rybakina (n° 1 WTA, « deux majeurs en 2026 »), Świątek, Osaka ; Zverev présenté comme n° 1 ATP par Tennis Uptodate (17/10/2026) | L0 (WTA) + L3 | https://wtatennis.com/news/4612073/iga-swiatek-elena-rybakina-naomi-osaka-will-start-2027-seasons-in-brisbane | 2026-12-03 | « World No. 1 Elena Rybakina, winner of two majors in 2026, will headline the field. » | Zverev n° 1 : une seule source L3, https://tennisuptodate.com/atp/world-no1s-heading-to-brisbane-alexander-zverev-and-elena-rybakina-confirm-first-tournament-of-2027 — **à recouper par le pigiste A** au classement ATP | — | confirmé (Rybakina, au 20/11/2026) ; signal (Zverev n° 1) |
| FB35 | ASB Classic Auckland 2027 | WTA 04-10/01, ATP 11-16/01, Manuka Doctor Arena | L0 (Tennis Auckland, 25/08/2026) | https://tennisauckland.co.nz/news/asb-classic-champion-confirms-return-to-defend-womens-title-in-auckland/ | 2026-12-03 | « The WTA Women's ASB Classic will be staged from 4-10 January, followed by the ATP Men's from 11-16 January » | calendrier WTA (FB32) : Auckland, semaine du 4 janvier | — | confirmé |
| FB36 | Hong Kong Tennis Open 2027 (ATP 250, dur extérieur) | 02-10/01/2027 (tableau final 04-10/01), Victoria Park | L3 (calendrier tiers, mis à jour le 21/11/2026) | https://tennistourcalendar.com/event/atp-hong-kong-tennis-open/ | 2026-12-03 | « The 2027 Bank of China Hong Kong Tennis Open is scheduled for January 2–10 at Victoria Park Tennis Stadium » | aucune page officielle ouverte (le calendrier ATP 2027 en PDF n'a pas pu être lu) | — | signal (une source tierce ; à recouper) |
| FB37 | Open d'Australie 2027 : dates | 11 au 31/01/2027 ; qualifications 11-16/01 ; tableau final 17-31/01 ; « week-end des finales » 30 et 31/01 | L0 (Melbourne Park) | https://www.melbournepark.com.au/event/australian-open-2027/ | 2026-12-03 | « Main Draw action starts on 17 January, before culminating in the finals weekend on 30 and 31 January. » | programme provisoire AO27 (L0, PDF « version current as of August 2026 ») : « Qualifying • 11/01 - 16/01 » https://ausopen.com/sites/default/files/2026-08/ao27-provisional-schedule_final.pdf ; LTA (L3) : « The Australian Open main draw will start on Sunday 17 January through to its conclusion on Sunday 31 January. » | — | confirmé |
| FB38 | Date de la finale messieurs 2027 (Q13) | dimanche 31/01/2027 très probable (clôture du tournoi) ; aucune page officielle ouverte n'attribue nommément le 30 ou le 31 aux messieurs | L0 + L3 | https://www.lta.org.uk/fan-zone/australian-open/news/preview-draws-schedule-order-of-play-uk-times-and-how-to-watch | 2026-12-03 | « through to its conclusion on Sunday 31 January. » | Melbourne Park : finales les 30 et 31/01 (FB37) | — | confirmé pour la fenêtre 30-31/01 ; jour exact : non écrit. **La mise à jour planifiée du 03/02/2027 tombe après dans les deux cas.** |
| FB39 | Annonce de l'Open d'Australie relayée par puntodebreak (Q11) | message officiel sur les réseaux : le format en cinq sets reste ; « plus de détails bientôt » ; le reste est spéculation de l'auteur | L3 (10/09/2026, citant l'AO) | https://www.puntodebreak.com/en/2026/09/10/concern-in-tennis-over-the-latest-announcement-from-the-australian-open-we-will-reveal | 2026-12-03 | « While innovation is part of the AO's DNA, best-of-five sets are here to stay. » | aucune annonce de changement de format du tableau trouvée ensuite ; changements connus pour 2027 : billetterie et gradins (hors matériel) | — | confirmé (le message) ; signal (« petite révolution » : spéculation) |
| FB40 | Balle officielle de l'Open d'Australie (Q11) | Dunlop, contrat « jusqu'en 2028 au moins », renouvelé en janvier 2023 ; aucun changement de balle annoncé pour 2027 trouvé | L3 (23/01/2023) | https://www.sportcal.com/media/australian-open-renews-with-dunlop-despite-complaints-records-highest-daily-attendance/ | 2026-12-03 | « The sports equipment firm will continue as the official ball of the tournament until at least 2028. » | page Dunlop : 403 (F9) ; même article : plaintes de joueurs en 2023 sur l'usure des balles | — | confirmé pour le contrat ; modèle de balle 2027 : introuvable |
| FB41 | Surface de Melbourne Park | « cushion acrylic hard courts prepared by Greenset Worldwide » ; aucune vitesse (CPI) officielle publiée trouvée | L0 (ausopen.com, page « Venue ») | https://ausopen.com/node/6666 | 2026-12-03 | « cushion acrylic hard courts prepared by Greenset Worldwide » | page Tennis Australia sur GreenSet : 403 (F9, arrêt sur tennis.com.au après la lecture du PDF FB42) | — | confirmé (surface) ; vitesse : introuvable |
| FB42 | Protocole chaleur de l'Open d'Australie (Q12) : dernier publié = 2026 | échelle AO-HSS de 1 à 5 (température, rayonnement, humidité, vent) ; à 5, jeu suspendu dehors et toit fermé sur les trois arènes (Rod Laver, Margaret Court, John Cain) ; à 4, pause de 10 min (dames entre 2e et 3e set, messieurs entre 3e et 4e) | L0 (Tennis Australia, PDF « AO26 Extreme Heat Protocols ») | https://www.tennis.com.au/content/dam/tennisaustralia/documents/elite-player/AO26-Extreme-Heat-Protocols.pdf (texte extrait du PDF) | 2026-12-03 | « The EHP is based on the Australian Open Heat Stress Scale (AO-HSS) which has a scale of 1 to 5. » | theScore (L3, janvier 2026) : « Play is automatically suspended when the index hits 5 in women's and men's singles. » https://thescore.com/wta/news/3465184 | — | confirmé pour 2026 ; protocole 2027 : non publié trouvé |
| FB43 | Chaleur à l'Open d'Australie 2026 (précédent) | 40 °C annoncés ; toit de la Rod Laver Arena fermé pour le quart Zverev-Tien | L3 | https://thescore.com/wta/news/3465184 | 2026-12-03 | « Temperatures were forecast to reach 40 Celsius, or 104 Fahrenheit. » | — | — | confirmé (date exacte du jour non affichée par la page : quart de finale, fin janvier 2026) |

##### Renvoi à l'article chaleur (Q12 : lien, pas de redite)

`public/blog/cordage-tennis-chaleur.html` (28/08/2026, mis à jour le 26/10/2026, angle US Open) couvre : la règle chaleur **ATP** 2026 (WBGT 30,1 / 32,2 °C), le fait que les Grands Chelems ont leurs propres protocoles (US Open, Roland-Garros aligné en 2026), les mesures TWU (perte de tension supplémentaire de 30 à 76 % si le cordage chauffe après stabilisation ; rigidité en baisse de 5,0 à 14,6 % entre 20 et 40 °C), la balle plus vive à la chaleur, une correction de « +1 à +2 kg ». **Il ne dit rien de Melbourne ni de l'échelle AO-HSS.** Ce que le bilan peut ajouter sans redite : FB42 et FB43, puis un lien vers l'article pour l'effet sur le cordage. Attention : l'AO-HSS n'est pas un WBGT ; ne pas transposer les seuils ATP à Melbourne.

#### E. Contrats annoncés pour 2027 (Q14)

| # | Énoncé | Valeur | Niveau | Source (URL ouverte) | Consulté le | Extrait verbatim (25 mots au plus) | Recoupement | Base TSA | Statut |
|---|---|---|---|---|---|---|---|---|---|
| FB44 | Changement de marque de raquette annoncé officiellement pour 2027 | aucun trouvé au 03/12/2026 ; seul contrat raquette de 2026 relevé : prolongation Auger-Aliassime–Babolat, le 18/03/2026, durée non publiée (ne concerne pas 2027 expressément) | L3 | https://tennisnow.com/felix-auger-aliassime-and-babolat-extend-partnership/ | 2026-12-03 | « Financial terms of the deal were not disclosed. » | les changements de 2026 (Raducanu, Rune, Defyer) relèvent du pigiste A | — | introuvable (pour 2027) |

---

##### Introuvable

- **Sorties de cordages datées du second semestre 2026** (après le 17/06) : aucune trouvée. La seule nouveauté datée trouvée est de février (Solinco Confidential Soft, 17/02, FB12) ; Yonex Polytour Force apparaît dans les résultats de recherche, page non ouverte, date non établie. Tecnifibre Razor Spin : date non établie (FB13).
- **Annonces de fabricant (L0) pour janvier 2027** chez Babolat, HEAD, Wilson, Yonex, Tecnifibre, Prince, Solinco, Luxilon : aucune page de fabricant trouvée. Seule la Dunlop CX 2027 a une date, relayée par la presse (FB14) ; la page Dunlop répond 403.
- **HEAD Radical « annoncée en décembre »** : aucune source ; Tennisnerd l'attend au premier trimestre 2027 (FB16).
- **Contrats de raquette officiels pour 2027** (Q14) : aucun communiqué trouvé (FB44). Un changement de fournisseur de chaussures (Shelton) est évoqué par la presse ; hors raquette, page non ouverte.
- **Balle de l'Open d'Australie 2027** : modèle et tout changement annoncé ; seul le contrat Dunlop jusqu'en 2028 est sourcé (FB40).
- **Protocole chaleur 2027** de l'Open d'Australie : non publié trouvé ; le dernier est celui de 2026 (FB42).
- **Vitesse de surface** de l'Open d'Australie (indice CPI de l'ITF, 2026 ou 2027) : aucune valeur officielle trouvée.
- **Adélaïde, tableau masculin 2027** : dates seulement sur des calendriers tiers non ouverts ; le calendrier WTA (L0) place Adélaïde la semaine du 11/01 (FB32).
- **Jour exact de la finale messieurs 2027** : la fenêtre 30-31/01 est officielle, l'attribution du dimanche aux messieurs n'est écrite sur aucune page ouverte (FB38).
- **Tendances de plan de cordage** (retour du 18 × 20, ou du 16 × 19) chez les pros en 2026 : aucune source qui la mesure. Seuls signaux : le PP01 en 18 × 18 (FB20), la Prince Tour 100P en 18 × 20 (FB5), la question du passage au 100 in² (FB27).

##### Divergences avec la base (pour `tsa-core`)

| Produit | Champ | Base | Source externe (niveau, URL) | Écart |
|---|---|---|---|---|
| `wilson-defyer-98-pro-v1` | `proUsage` (non daté) | « Karen Khachanov, Holger Rune, Sebastian Korda, Arthur Fery » | Tennisnerd (L3), 22/10/2026 : « Karen Khachanov is still using his Wilson Blade with Solinco Tour Bite 1.25 » https://www.tennisnerd.net/?p=70122 ; 22/11/2026 : retour à son pro stock H22 après un essai de la Defyer https://www.tennisnerd.net/?p=70797 | Khachanov, cité par Wilson le 09/07/2026, ne joue plus la Defyer selon ces deux articles (même auteur, donc une seule source) : champ à dater ou à revoir |
| `head-extreme-standard`, `head-extreme-tour-mp` | génération | non datée (RA 66 « sous toutes les générations mesurées », 2022 et 2024) | Tennisnerd (L3) et TW (L2) : Extreme 2026, sortie le 16/07/2026, Hy-Bor mis à jour (FB10, FB11) | génération à préciser ; aucune spec 2026 relevée, donc pas d'écart chiffré |

**Absents de la base (signalement, aucune fiche à créer dans cette PR)** : Dunlop CX 2027 (sept modèles annoncés, dont CX 200 et CX 400 Tour, FB14-FB15) ; HEAD Extreme 2026 en tant que génération (FB10) ; Yonex MUSE 98, 100, 100L, 100SL, 107 (FB4) ; Prince Tour 98, Tour 100 310, Tour 100 290, Tour 100P 2026 (FB5) ; Babolat PP01 (prototype : rien à créer tant qu'il n'est pas commercialisé) ; cordages Solinco Confidential Soft (FB12), Tecnifibre Razor Spin (FB13). Pas une divergence : la CX 200 de la base (2024, RA 64 mesuré par TWU) et la CX 200 2027 (RA 66 annoncé) sont deux générations.

##### Mise à jour du 04/12/2026 : absents ajoutés à la base (`tsa-core`, PR #185)

> Versé par `tsa-redacteur` le 04/12/2026, à la demande de l'orchestrateur, après la fusion de la PR #185
> (`main` 3446754) dans la branche (commit 8766444). Ces lignes ne viennent pas d'une page ouverte par le
> pigiste : elles reprennent la base (`src/data/racquets-database.ts`), sa provenance
> (`src/data/racquet-additions-provenance.ts`, pages lues le 04/12/2026 par `tsa-core`) et le changelog
> v2.3.47 de `CLAUDE.md`. **À fact-checker par `tsa-pigiste`** (journal du 04/12/2026, A-N1 à A-N6).
> Le paragraphe « Absents de la base » ci-dessus reste tel que le pigiste l'a écrit le 03/12/2026.

| # | Énoncé | Valeur | Niveau | Source | Consulté le | Extrait (base ou provenance) | Recoupement | Base TSA | Statut |
|---|---|---|---|---|---|---|---|---|---|
| FB45 | HEAD Extreme 2026 dans la base | 7 fiches : Pro, MP, MP XL, MP L, MP UL, Team, Elite | BASE ; RA L1 (TWU) pour Pro, MP, MP XL, L2 (TW US et TWE) pour les quatre autres | `src/data/racquets-database.ts` ; provenance `head-extreme-*-2026` | 04/12/2026 (`tsa-core`) | `variant: 'MP (2026)'` ; `addedOn: '2026-12-04'` | FB10 (sortie le 16/07/2026) | `head-extreme-pro-2026`, `head-extreme-mp-2026`, `head-extreme-mp-xl-2026`, `head-extreme-mp-l-2026`, `head-extreme-mp-ul-2026`, `head-extreme-team-2026`, `head-extreme-elite-2026` ; lien de l'article : `head-extreme-mp-2026` | base (F1) |
| FB46 | Yonex MUSE dans la base | 5 fiches : 98, 100, 100L, 100SL, 107 | BASE ; L0 (www.yonex.com) et L2 (TW US, TWE) ; RA de revendeur, aucune mesure TWU (note `N_MUSE`) | provenance `yonex-muse-*` | 04/12/2026 (`tsa-core`) | `variant: '100'` ; `addedOn: '2026-12-04'` | FB4 (fin avril 2026) | `yonex-muse-98`, `yonex-muse-100`, `yonex-muse-100l`, `yonex-muse-100sl`, `yonex-muse-107` ; lien : `yonex-muse-100` | base (F1) |
| FB47 | Prince Tour 2026 dans la base | 4 fiches : 98, 100 310g, 100 290g, 100P | BASE ; RA L1 (TWU) pour les quatre | provenance `prince-tour-*-2026` | 04/12/2026 (`tsa-core`) | `variant: '98 (2026)'` ; note `N_LAB` | FB5 (autour de Roland-Garros) | `prince-tour-98-2026`, `prince-tour-100-310g-2026`, `prince-tour-100-290g-2026`, `prince-tour-100p-2026` ; lien : `prince-tour-98-2026` (premier modèle de la liste de FB5) | base (F1) |
| FB48 | Dunlop CX 2027 dans la base | 6 fiches : 200 16x19, 200 18x20, 200 LS, 200 Tour, 400, 400 Tour ; la CX 200 OS 2027 n'a pas de fiche (FB50) | BASE ; RA L2 (TW US et TWE, même groupe), aucune page d'essai TWU (note `N_CX`) | provenance `dunlop-cx-*-2027` | 04/12/2026 (`tsa-core`) | `variant: '200 16x19 (2027)'` | FB14, FB15 (sept modèles annoncés) | `dunlop-cx-200-16x19-2027`, `dunlop-cx-200-18x20-2027`, `dunlop-cx-200-ls-2027`, `dunlop-cx-200-tour-2027`, `dunlop-cx-400-2027`, `dunlop-cx-400-tour-2027` ; lien : `dunlop-cx-200-16x19-2027` | base (F1) ; le point glissant « CX 200 : 64 contre 66 » tient toujours (F2 : 64 mesuré TWU en 2024, 66 de revendeur en 2027) : l'article ne compare pas |
| FB49 | Dunlop CX 2027 déjà en stock avant sa sortie mondiale | en stock chez Tennis Warehouse US et Tennis Warehouse Europe le 04/12/2026 ; sortie mondiale toujours annoncée pour début janvier 2027 | L2 (constat de `tsa-core` sur les fiches produit) | https://www.tennis-warehouse.com/Dunlop_CX_200_16x19_2027_Racquet/descpageRCDUNLOP-DCX216.html ; https://www.tenniswarehouse-europe.com/Dunlop_CX_200_2027_16X19_Racket/descpageRCDUNHGER-DCX216.html (et les cinq autres fiches CX 2027 de la provenance) | 04/12/2026 (`tsa-core`) | note `N_CX` : « en stock chez TW US et TWE le 04/12/2026 (sortie mondiale annoncée pour début janvier 2027) » ; `CLAUDE.md` v2.3.47 : « en stock chez TW US et TWE le 04/12/2026, sortie mondiale annoncée début janvier 2027 » | FB14 (sortie mondiale début janvier 2027, Tennisnerd 27/10/2026) ; TW US et TWE appartiennent au même groupe : une seule source | six fiches CX 2027 | **à vérifier** : la mention de stock est une note de `tsa-core`, pas un extrait verbatim de la fiche ; le pigiste rouvre une fiche TW US ou TWE et relève la mention (A-N4) |
| FB50 | Restent absentes de la base | HEAD Speed Sinner (poids non cordé publié seulement par head.com, 429 depuis le 10/10/2026, et Merchant of Tennis, 429 le 04/12/2026 ; `tsa-core` la dit en vente chez TW US) ; Dunlop CX 200 OS 2027 (TW US seul, poids cordé seulement) ; Wilson Pro Staff Classic (TWU : « cosmetic only update to the v14 generation », même cadre que `wilson-pro-staff-97-v14`) ; Babolat PP01 (prototype) | BASE (absences motivées) | `CLAUDE.md` v2.3.47, changelog | 04/12/2026 (`tsa-core`) | « Non créées : HEAD Speed Sinner (en vente chez TW US, mais poids non cordé publié seulement par head.com […]) ; Dunlop CX 200 OS 2027 (TW US seul, poids cordé seulement) ; Wilson Pro Staff Classic (TWU : « cosmetic only update to the v14 generation » […]) ; Babolat PP01 (prototype) » | 2a §6 (Speed Sinner, Pro Staff Classic absentes) | — | base ; l'article garde « Notre base ne l'a pas encore » (Speed Sinner), ne nomme ni la CX 200 OS ni la Pro Staff Classic (Lehecka n'est pas cité) |

**Non retenu pour l'article** : la MUSE 100 (RA 55, fiches produit TW US et TWE) porte le RA le plus bas de la
base (`RA_RANGE.min` 57 → 55 le 04/12/2026). Ce n'est pas écrit : ce RA de revendeur se rangerait face à des RA
mesurés par TWU (F2, même motif que le retrait de G2 au §3), et aucune tendance de l'article ne parle de la
souplesse des cadres depuis la suppression du H3 « Des cadres du commerce plus souples ? ».

##### Vérifications du pigiste, 04/12/2026 (passe post-#185)

> `tsa-pigiste`, 04/12/2026, pour le fact-check de la passe 7862df0 (§5b). Pages ouvertes ce jour-là entre 11 h 25 et
> 11 h 45 (heure de Paris) : WebFetch, et pour les sept pages Tennis Warehouse US le HTML brut (curl, une requête par
> page, 4 s d'écart), d'où viennent les attributs de stock par taille de manche. Aucune requête vers un hôte de
> `refused-hosts.json` (head.com, tenniswarehouse-europe.com, tennisexpress.com et les autres). Statut de FB49 tranché
> par FB51 et FB52 : **confirmé pour les États-Unis, introuvable pour l'Europe**.

| # | Énoncé | Valeur | Niveau | Source (URL ouverte) | Consulté le | Extrait verbatim (25 mots au plus) | Recoupement | Base TSA | Statut |
|---|---|---|---|---|---|---|---|---|---|
| FB51 | Dunlop CX 2027 en stock chez Tennis Warehouse (États-Unis) | 6 fiches sur 6 en stock ; 18 tailles de manche sur 19 avec une quantité (« 1 » à « 4+ ») ; la 19ᵉ (CX 200 Tour, 4 1/2) affiche « 12/19 », date estimée d'arrivée (FB58) | L2 (le revendeur, pour son propre stock) | les six URL TW US de la provenance (`P2.dunlopCx*.us`), dont https://www.tennis-warehouse.com/Dunlop_CX_200_16x19_2027_Racquet/descpageRCDUNLOP-DCX216.html | 04/12/2026, 11 h 34 à 11 h 37 (HTML brut des six ; CX 200 16x19, CX 200 Tour et CX 400 lues aussi par WebFetch quelques minutes plus tôt, mêmes valeurs) | CX 200 16x19 : « Dunlop CX 200 (16x19) 2027 Racquet » ; « In Stock: 4+ » (4 1/4, 4 3/8) ; « In Stock: 4 » (4 1/2) ; « Add To Cart » | les cinq autres fiches lues de même : CX 200 18x20 (4+, 4+, 1), CX 200 LS (3, 3, 3), CX 200 Tour (4, 4, « 12/19 »), CX 400 (3, 4+, 4), CX 400 Tour (3, 4+, 4+, 4+) ; aucune mention de précommande ni de date de sortie | six fiches `dunlop-cx-*-2027` | confirmé (le revendeur fait foi pour son propre stock, à la date lue) |
| FB52 | Dunlop CX 2027 en stock chez Tennis Warehouse Europe | non vérifiable par le pigiste | — | www.tenniswarehouse-europe.com : hôte consigné dans `refused-hosts.json` (code 406, 10/10/2026) | 04/12/2026 | aucune requête (F9) | seule trace : la note `N_CX` de `tsa-core`, sans extrait de stock | — | introuvable |
| FB53 | HEAD Speed Sinner chez Tennis Warehouse (États-Unis) | listée à 299 $, **aucune taille en stock** : les deux tailles affichent « In Stock: 3/2 », date estimée d'arrivée (FB58), année non écrite | L2 | https://www.tennis-warehouse.com/Head_Speed_Sinner/descpageRCHEAD-HSPSIN.html (trouvée par moteur de recherche) | 04/12/2026, 11 h 34 | « Head Speed Sinner » ; « $299.00 » ; « In Stock: 3/2 » (4 1/2 et 4 3/8) | HTML brut : les deux offres portent `data-stock-notify data-no-backorders`, attribut qu'aucune taille en stock des six CX 2027 ne porte (seule la taille datée « 12/19 » porte `data-stock-notify`) | absente (FB50) | divergent avec « en vente chez TW US » (`CLAUDE.md` v2.3.47, FB50) |
| FB54 | HEAD Speed Sinner en stock chez un revendeur américain (1) | Midwest Racquet Sports : 4 1/2 en stock, 4 1/4 et 4 3/8 en précommande ; 299 $ | L2 | https://www.midwestracquetsports.com/head-speed-sinner-2026-tennis-racquet-black-white/p/232116/ | 04/12/2026 | « Head Speed Sinner 2026 Tennis Racquet » ; « 4 1/2 (#4) In Stock » ; « 4 1/4 (#2) PreOrder » ; pied de page « United States » | FB55 (autre société) | absente | confirmé |
| FB55 | HEAD Speed Sinner en stock chez un revendeur américain (2) | Ray's Tennis (San Diego) : en stock, une pièce ; 299 $ | L2 | https://www.raystennis.com/products/head-speed-sinner-2026 | 04/12/2026 | « Head Speed Sinner 2026 (304g) » ; « In stock » ; « Only 1 left » ; « Special edition; limited availability. » ; « San Diego, CA 92103 » | FB54 ; troisième page : USTA Pro Shop, « In Stock. », « MSRP: $299.00 », pays non affiché (https://ustaproshop.com/head-speed-sinner-2026-100-2026/) | absente | confirmé (deux revendeurs indépendants) |
| FB56 | HEAD Extreme 2026 : sept raquettes | Pro, MP, MP XL, MP L, MP UL, Team, Elite | L2 | https://www.tennis-warehouse.com/HEAD_Extreme_2026/catpage-HEADEXTPP.html (URL de FB10) | 04/12/2026 | « Engineered for the modern player, the HEAD Extreme returns in 2026 » ; dernier des sept : « Head Extreme Elite 2026 Racquet » | les sept noms sont les sept fiches de FB45 ; aucune raquette junior sur cette page ; head.com fermé (429) | 7 fiches `head-extreme-*-2026` | confirmé (décompte du revendeur ; pas de page HEAD lue) |
| FB57 | Dunlop CX 2027 : sortie mondiale (FB14 relu) | début janvier 2027 ; listes et précommandes chez les revendeurs entre fin novembre et décembre | L3 | https://www.tennisnerd.net/?p=70200 (27/10/2026) | 04/12/2026 | « The official global release date for the Dunlop CX 2027 racquet line begins in early January 2027. » ; « Early listings and pre-orders at major retailers generally go live between late November and December » | FB14 | — | confirmé |
| FB58 | Sens d'une date après « In Stock: » chez Tennis Warehouse | date estimée d'arrivée en stock | L4 (réponse d'un administrateur « TW Staff » sur le forum du revendeur, 20/08/2021, à propos de chaussures) | https://tt.tennis-warehouse.com/index.php?threads/tennis-warehouse-new-website-bugs-post-them-here.706680/ | 04/12/2026 | « the sizes will be visible on the website and show an estimated 'in stock' date. » | balisage des pages (FB53) : `data-stock-notify` sur les seules tailles datées | — | signal (cohérent avec le balisage ; aucune page d'aide officielle lue) |

**Production, 04/12/2026 vers 11 h 35** : les quatre fiches liées par la passe répondent 200 en FR (`/racquets/<id>`)
et en EN (`/en/racquets/<id>.html`) sur tennisstringadvisor.org, titres conformes (« Head Extreme MP (2026) —
caractéristiques et cordage adapté », « Yonex MUSE 100: specs, RA stiffness and string advice | Tennis String
Advisor », « Prince Tour 98 (2026) — caractéristiques et cordage adapté », « Dunlop CX 200 16x19 (2027): specs, RA
stiffness and string advice | Tennis String Advisor »).

##### Points glissants repérés

- **Khachanov et la Defyer.** Wilson le cite au lancement (09/07/2026) ; Tennisnerd le donne revenu à la Blade ou au pro stock H22 en octobre et novembre 2026. Une phrase « Khachanov joue la Defyer » serait fausse à la date de l'article. Source datée obligatoire (F4, F11).
- **Articles du site devenus inexacts** (pour l'orchestrateur, correction en circuit court hors de cette PR) : `actualite-materiel-tennis-2026-guerre-du-spin` (17/06/2026, mis à jour le 26/10) dit la Blade V10 « attendue » alors qu'elle est sortie le 15/04/2026 (FB1), et la « Python » « à venir », sortie le 09/07/2026 sous le nom Defyer (FB6, FB7) ; sa FAQ « La Wilson Python est-elle déjà en vente ? Non » est périmée.
- **Une seule voix pour toutes les tendances.** FB17-FB22 et FB26-FB29 viennent de deux articles du même site (Tennisnerd, même auteur pour la plupart). Ce ne sont pas des sources indépendantes : « tensions plus basses », « polys plus souples », « année du contrôle » s'écrivent comme l'avis d'un testeur, daté, jamais comme un constat.
- **Mannarino à environ 10 kg** (FB25) : chiffre très éloigné des autres, une seule source qui relaie un relevé transmis par une lectrice. S'il est cité : attribué, daté, présenté comme « rapporté ».
- **F7, allégations de tiers à ne pas reprendre.** Tennisnerd, 28/10/2026 : un intertitre « Staying Injury-Free » et, sur le futur cordage Babolat, « It's softer and should be more arm-friendly. » ; Tennisnerd, 06/02/2026, sur Confidential Soft : « a more arm-friendly experience ». Le bilan ne relie jamais un cordage plus souple ou une tension plus basse à une protection du bras ; il qualifie un montage par son palier RCS (charte F7).
- **CX 200 : 64 contre 66.** Ne pas écrire que Dunlop a « rigidifié » la CX 200 : 64 est une mesure TWU de la génération 2024, 66 une valeur annoncée pour 2027, non définitive (F2 : natures différentes).
- **Hy-Bor « venu de l'aérospatiale »** et « plus stable » : allégations de HEAD (L0), reprises par la presse, rien de mesuré.
- **Dates de l'Open d'Australie.** La page « Venue » d'ausopen.com affiche « 10 - 31 Jan 2027 » en en-tête ; Melbourne Park et la LTA disent 11-31. Écrire « du 11 au 31 janvier (tableau final à partir du 17) ».
- **Calendriers provisoires.** Calendrier WTA « subject to change » (au 01/10/2026) ; programme AO27 « version current as of August 2026 ». Les dates de janvier s'écrivent avec leur date de relevé (F11).
- **Zverev n° 1 mondial** (FB34) : affirmation d'une seule source L3 (17/10/2026), à recouper par le pigiste A avant toute mention.
- **Chaleur.** L'échelle AO-HSS (1 à 5) n'est pas le WBGT de la règle ATP traitée dans l'article chaleur : ne pas mélanger les seuils. Le protocole cité est celui de 2026 ; celui de 2027 n'est pas publié.

---

## 3. Iconographie — `tsa-pigiste` (candidats) · `tsa-redacteur` (décision)

Voies (charte §4) : **1** photo à licence explicite · **2** visuel généré par
script · **3** illustration générée par l'outil MCP de Pierre (seulement s'il est
connecté). Le visuel qui sert le mieux le lecteur l'emporte. Pour la voie 3, le
rédacteur note ici le prompt employé, puis le recopie dans `CREDITS.md`.

Candidats établis le 03/12/2026 par `tsa-pigiste` (volet C), versés ici par l'orchestrateur ; fichiers locaux dans `scripts/redaction/tmp-bilan-2026/photos/` (non versionnés). La colonne « Décision du rédacteur » se remplit à l'étape 3.

### 3a. Volet C — Iconographie : photos de joueurs sous licence (bilan matériel 2026)

Pigiste : `tsa-pigiste` · 03/12/2026 · brouillon de travail (non versionné) destiné au §3 du dossier
`docs/redaction/bilan-materiel-tennis-2026.md`. État : **v2, livré**.

#### Méthode

- Catégories Wikimedia Commons « <joueur> in 2025 / in 2026 » et catégories de tournoi (« 2026 Australian
  Open », « 2026 Roland Garros », « 2026 Wimbledon Championships », « 2026 US Open (tennis) », « 2026 Swiss
  Indoors », « 2025 Australian Open », « Rod Laver Arena »), lues par l'API Commons avec un User-Agent
  générique (`TSA-editorial-bot/1.0`). « 2026 French Open », « 2026 ATP Finals », « 2026 WTA Finals » et
  « 2026 Davis Cup Finals » sont vides ou n'existent pas au 03/12/2026.
- Pour chaque candidat : page du fichier lue (licence, auteur, description, date, catégories, **wikitexte**
  pour les modèles : licence exacte, paramètre `attribution=`/`author=`, `Cropped`, `RetouchedPicture`,
  FlickreviewR, « Personality rights »).
- Fichier téléchargé en 1920 px de large (vignette `thumb.wikimedia.org` renvoyée par l'API) ou l'original
  s'il est plus petit, dans `scripts/redaction/tmp-bilan-2026/photos/`, puis **ouvert et regardé** (aperçu
  et, pour I1 et I9, agrandissement du joueur). L'URL de l'original (`upload.wikimedia.org`) est notée
  pour l'intégration.
- **Aucun modèle « Personality rights »** sur les pages retenues (wikitexte lu). La règle de la charte reste :
  aucun joueur présenté comme recommandant TSA ou un produit vendu par nos liens.
- **Le nom du fichier n'est pas une source** : les légendes proposées ne reprennent que la description, la
  date et le lieu écrits sur la page (ou ses coordonnées). Les titres gagnés en 2026 ne figurent pas dans
  les légendes ; je les ai lus dans `faits-A-saison.md` (FA1 à FA12) seulement pour **choisir** les
  joueurs. L'orchestrateur recoupe.
- Avertissement qui vaut pour toute série : dans la série « Jannik Sinner vs Clément Tabur at the 2026
  Roland Garros », le fichier (101) montre l'adversaire, pas Sinner. Un fichier d'une série nommée d'après
  un joueur ne le montre pas forcément : chaque candidat ci-dessous a été regardé.

#### Licences (lues le 03/12/2026)

| Licence | URL | Obligations |
|---|---|---|
| CC BY-SA 4.0 | https://creativecommons.org/licenses/by-sa/4.0/ | crédit de l'auteur tel que la page le demande, lien vers la licence, signaler les modifications (« recadrée »), diffuser l'image modifiée sous la même licence |
| CC BY 4.0 | https://creativecommons.org/licenses/by/4.0/ | crédit, lien de licence, signaler les modifications ; pas de partage à l'identique |
| CC0 1.0 | https://creativecommons.org/publicdomain/zero/1.0/ | aucune ; crédit par politesse |
| Domaine public (PD-USGov) | https://commons.wikimedia.org/wiki/Template:PD-USGov | aucune obligation de droit d'auteur ; crédit d'usage |

#### Tableau (format du §3 du modèle)

Emplacements du brief (§1, « Visuels suggérés ») : **E1** couverture 1200 × 630 ; **E2** second vainqueur de
2026, volet 1 ; **E3** H3 « Ils ont changé » ; **E4** volet 3, Melbourne Park ou Open d'Australie 2026.

| # | Emplacement suggéré | Voie | Page de l'image | Auteur | Licence (lue le 03/12/2026) | Obligations | Risques | Décision du rédacteur |
|---|---|---|---|---|---|---|---|---|
| I1 | **E1 couverture, choix 1** ; sinon E2 | 1 | https://commons.wikimedia.org/wiki/File:Elena_Rybakina_at_the_2026_Wimbledon_Championships_(4).jpg | danielcooper850 (Daniel Cooper, Flickr) | CC BY-SA 4.0 (FlickreviewR : passé, 06/07/2026) | crédit, lien de licence, « recadrée », partage à l'identique | aucun logo au centre ; petit logo du fabricant sur le tamis et les chaussures (incident) ; jambes de spectateurs au bord haut, retirées par le recadrage ; visage de trois quarts dos, peu visible ; photo prise à Wimbledon, pas sur un tournoi gagné en 2026 selon FA2/FA8 | **retenue, couverture** (FR et EN) : `couverture-bilan-materiel-2026.webp`, recadrée 1200 × 630 sur la joueuse (spectateurs hors champ) ; vainqueure de l'Open d'Australie et de l'US Open 2026 (FA2, FA8), photo de Wimbledon légendée comme telle ; crédit « danielcooper850 (Daniel Cooper) », champ auteur relu par l'API Commons |
| I2 | E1 couverture, réserve ; ou E2 | 1 | https://commons.wikimedia.org/wiki/File:Jesper_de_Jong_vs_Alexander_Zverev_at_the_2026_Roland_Garros_(37).jpg | Like tears in rain | CC BY-SA 4.0 | idem I1 | **grand nom d'annonceur (compagnie aérienne) en lettres blanches derrière la tête, au centre** : contraire au critère « sans logo au centre » ; spectateurs assis en haut (corps, visages surtout hors champ) ; logos de l'équipementier sur le vêtement (incidents) | écartée le 03/12 : nom d'annonceur au centre ; le matériel de Zverev est dans le texte et le tableau. **Retenue le 04/12/2026, corps** (H2 « vainqueurs », entre le paragraphe d'ouverture et le tableau), motif : décision de Pierre du 04/12/2026 (PR #184), un panneau d'annonceur du tournoi ne justifie plus l'exclusion, et c'était le seul défaut de la photo (la seconde raison ne disait rien d'elle). Zverev est le n° 1 de fin d'année et le seul des trois vainqueurs masculins de 2026 sans photo ; celle-ci est prise en match, en 2026, sur un tournoi qu'il a gagné (critère du brief). `bilan-2026-zverev-roland-garros.webp`, 1200 × 800, recadrée (spectateurs du bord haut hors champ), original de 4000 px ; aucune marque de raquette lisible, la bâche reste en fond, derrière le joueur ; légende du pigiste, crédit « Like tears in rain » relu par l'API Commons le 04/12/2026 |
| I3 | E2 ou volet 1 (Djokovic) ; couverture de repli seulement si l'exigence « vainqueur de 2026 » est levée | 1 | https://commons.wikimedia.org/wiki/File:Novak_Djokovic_in_action_against_Jan-Lennard_Struff_DSC05049.jpg | Peter Arnold (compte Skyscraper2010 ; licence `attribution=Peter Arnold`) | CC BY-SA 4.0 | crédit **« Peter Arnold »**, idem I1 | aucun ; inscription de poitrine illisible à 1200 px ; aucune autre personne ; photo la plus propre de la sélection | **retenue, corps** (volet 1, « Cordages et tensions » : hybride boyau de Djokovic, FA30) : `bilan-2026-djokovic-bale.webp`, 1200 × 800 ; crédit « Peter Arnold » (`attribution=`) |
| I4 | **E2, choix 1** (Alcaraz) | 1 | https://commons.wikimedia.org/wiki/File:Carlos_Alcaraz_Coppa_Davis_2026.jpg | Asdalol | CC0 1.0 | aucune | logo de l'équipementier sur le maillot de l'équipe (incident) ; **lieu absent de la page** (page sans catégorie) ; identité : joueur aux cheveux longs et barbe, même physionomie que sur I5 et I6, nommé Alcaraz par trois téléverseurs indépendants — à recouper par une photo de presse datée avant publication | **retenue, corps** (volet 1, diptyque avec I8, à gauche) : `bilan-2026-alcaraz-coupe-davis.webp`, 800 × 1333 ; légende recoupée (Bologne, 29/11/2026) ; la photo la plus récente de la saison, sans autre personne |
| I5 | E2 (Alcaraz, en match) | 1 | https://commons.wikimedia.org/wiki/File:Carlos_Alcaraz_(2026_US_Open)_-_05.jpg | Oleg Yunakov | CC BY-SA 4.0 | idem I1 | photo prise des tribunes, accentuation de téléphone visible ; mains et pieds d'un ramasseur en haut à gauche ; logo d'un constructeur automobile sur le poteau du filet, en haut à droite (recadrable) ; identité : voir I4 | écartée : même geste qu'I4, avec ramasseur et logo du poteau à recadrer. Réexaminée le 04/12/2026 (décision de Pierre, PR #184) : l'exclusion ne tenait pas qu'à la marque (doublon d'I4, ramasseur dans le champ), elle reste écartée |
| I6 | E2 (Alcaraz, entraînement, raquette et balle) | 1 | https://commons.wikimedia.org/wiki/File:Alcaraz_-_US_Open_2026.jpg | Nrbelex | CC BY-SA 4.0 | idem I1 | grands panneaux d'annonceurs en fond (nom du tournoi, compagnie aérienne, horloge d'un horloger) ; public en arrière-plan ; identité : voir I4 | écartée : panneaux d'annonceurs en fond. Réexaminée le 04/12/2026 (décision de Pierre, PR #184) : ce motif tombe, mais Alcaraz est déjà montré au service (I4, finale de la Coupe Davis) ; une seconde photo de lui, à l'entraînement, n'apprend rien au lecteur : non retenue |
| I7 | E2 (Zverev, raquette de face) | 1 | https://commons.wikimedia.org/wiki/File:Zverev_BMW_Open_2026.jpg | Partynia | CC BY 4.0 | crédit, lien de licence, « recadrée » | **logo du fabricant peint sur le tamis, lisible** (raquette en jeu, pas un gros plan, mais au centre de l'image) ; panneaux d'annonceurs en haut à gauche ; arrière de la tête d'un spectateur en bas ; photo de téléphone, un peu douce | écartée : sigle du fabricant lisible au centre. Réexaminée le 04/12/2026 (décision de Pierre, PR #184) : la marque sur la raquette d'un joueur en match n'est plus un motif, mais Zverev est désormais montré par I2 (Roland-Garros 2026, tournoi gagné) ; I7 est une photo de téléphone un peu douce, raquette de face au centre de l'image et nuque d'un spectateur en bas : non retenue |
| I8 | E2 (Sinner avec le trophée) | 1 | https://commons.wikimedia.org/wiki/File:Jannik_Sinner_Wimbledon_2026_trophy_(cropped).jpg | Daniel Cooper | CC BY-SA 4.0 (source Flickr) | idem I1 | **remise du trophée : ni match, ni entraînement, ni conférence** (les trois cas de la charte) ; 826 × 1372 seulement, image douce ; pas de raquette ; la page ne nomme le joueur que par son titre et ses catégories (description « DSC04571 ») | **retenue, corps** (diptyque avec I4, à droite) : affichée en demi-largeur (≈ 400 px CSS sur ordinateur, 826 px de source, soit une densité de 2) : la largeur tient ; remise du trophée sur le court juste après la finale (FA5) ; `bilan-2026-sinner-wimbledon.webp`, 800 × 1333 |
| I9 | E2 ou volet 1 (Sinner en match, 2025) | 1 | https://commons.wikimedia.org/wiki/File:P20250907DT-0877_President_Donald_Trump_attends_the_U.S._Open_Men%E2%80%99s_Championship.jpg | Daniel Torok, The White House | Domaine public (PD-USGov ; FlickreviewR passé le 09/09/2025) | aucune ; créditer « Daniel Torok / The White House » | **page et titre politiques** (la description ne nomme que le président, absent de l'image ; seul le recadrage dérivé nomme Sinner) ; restriction non liée au droit d'auteur habituelle des photos de la Maison-Blanche (pas d'usage suggérant un soutien) **non vérifiée sur Flickr** ; horloge floue d'un horloger au centre ; 2025. **Ne jamais prendre le recadrage Commons « Jannik Sinner US Open 2025 (cropped).jpg » : modèle `RetouchedPicture` (fond repeint), interdit par la charte** | écartée (décision de l'orchestrateur, §4 Q-2) |
| I10 | **E3 « Ils ont changé », choix 1** (Rune) | 1 | https://commons.wikimedia.org/wiki/File:Holger_Rune_in_action_at_Swiss_Indoors_Basel_2026_DSC07140.jpg | Peter Arnold (Skyscraper2010 ; licence `author=Peter Arnold`) | CC BY-SA 4.0 | crédit « Peter Arnold », idem I1 | aucun ; marque de la raquette non lisible sur cette vue (sur DSC07048, en réserve, le sigle du fabricant se lit sur le tamis : à éviter pour ce H3) | **retenue, corps** (H3 « Ils ont changé de matériel ») : `bilan-2026-rune-bale.webp`, 1200 × 800 ; aucune marque de raquette lisible ; la légende ne nomme pas la raquette ; crédit « Peter Arnold » (`author=`) |
| I11 | **E4, choix 1** (Rod Laver Arena, Melbourne Park) | 1 | https://commons.wikimedia.org/wiki/File:Rod_Laver_Arena_before_the_2025_Australian_Open_Women%27s_Doubles_Final_-_26_January_2025.jpg | CityBoy777 | CC BY-SA 4.0 | idem I1 | **janvier 2025**, à légender avec l'année ; panneaux d'annonceurs autour du court (petits) ; quelques silhouettes de personnel, non identifiables | écartée le 03/12 : panneaux d'annonceurs lisibles sur tout le pourtour du court (Kia, Emirates, Dunlop…), non recadrable sans perdre le court (charte §4, « un logo ou une marque lisible »). **Retenue le 04/12/2026, corps** (volet 3, fin du H3 « Melbourne en janvier : chaleur et cordage »), motif : décision de Pierre du 04/12/2026 (PR #184), les panneaux d'un stade font partie d'une vraie photo de stade. Préférée à R1 (seule vue de 2026) : sur R1 les joueuses sont minuscules et méconnaissables, et la photo de téléphone porte des nuques et des casquettes de spectateurs au premier plan ; I11 est nette et montre ce dont parle le H3, l'arène et son toit (ouvert ici), quand le paragraphe dit que les toits des trois arènes se ferment au niveau 5. `bilan-2026-rod-laver-arena.webp`, 1200 × 800, recadrée (bord gauche et équipe de télévision hors champ), original de 4128 px ; légende du pigiste avec l'année 2025 et « toit ouvert » (vu sur la photo, fiche I11) ; crédit « CityBoy777 » relu par l'API Commons le 04/12/2026 |
| I12 | volet 2 (jeune joueur : Jódar) ; E2 si un 10e mondial convient | 1 | https://commons.wikimedia.org/wiki/File:Rafa-jodar-roland-garros-2026-profile.jpg | Crosscourt View | CC BY-SA 4.0 | idem I1 | **très grandes lettres du sponsor bancaire du tournoi en fond** ; nom du fabricant lisible sur le haut du cadre ; logo de l'équipementier sur la casquette ; aucune autre personne | écartée : grandes lettres du sponsor en fond et nom du fabricant lisible sur le cadre ; cinq photos de joueurs suffisent. Réexaminée le 04/12/2026 (décision de Pierre, PR #184) : le motif des marques tombe, la photo reste écartée faute d'emplacement qui la serve. L'article ne cite Jódar qu'au H3 « Cordages et tensions », déjà illustré par I3, et dans « Du court au commerce », où sa ligne renvoie à la fiche `head-speed-mp` : avec le nom du fabricant lisible sur son cadre, la photo y collerait un joueur à un lien produit (toujours interdit). Le volet 2 ne parle ni de lui ni de la jeune génération, laissée à `materiel-next-gen-…` (§1, cannibalisation) : elle y serait décorative |

#### Réserve (examinée, fichiers gardés dans `photos/`)

| # | Emplacement | Page | Auteur | Licence | Pourquoi en réserve |
|---|---|---|---|---|---|
| R1 | E4 (Open d'Australie **2026**) | https://commons.wikimedia.org/wiki/File:%C5%9Awi%C4%85tek_Yuan_AO26_R1.jpg | QWisps | CC BY-SA 4.0 | vue générale du stade, 19/01/2026 ; joueuses minuscules ; nom d'un constructeur automobile répété une vingtaine de fois ; nuques de spectateurs au premier plan. Seule vue 2026 exploitable d'un grand court de Melbourne |
| R2 | E4 (Melbourne Park, 2026) | https://commons.wikimedia.org/wiki/File:Renee_Alame_Prepares_Her_Shot_JPG_Original_260127_114302.jpg | Caspia Jackmanson | CC BY 4.0 (FlickreviewR passé) | court 15, 27/01/2026, coordonnées de Melbourne Park ; **la page ne dit pas de quelle épreuve il s'agit** ; logo lisible d'un fabricant de balles et de raquettes au centre droit ; joueuse peu connue |
| R3 | E2 | https://commons.wikimedia.org/wiki/File:Gauff_-_US_Open_2026.jpg | Nrbelex | CC BY-SA 4.0 | excellente (service en l'air, balle sur le tamis), mais joueuse sans titre majeur en 2026 selon FA ; mêmes panneaux d'annonceurs que I6 |
| R4 | volet 1 | https://commons.wikimedia.org/wiki/File:Novak_Djokovic_in_action_against_Jan-Lennard_Struff_DSC05102.jpg | Peter Arnold | CC BY-SA 4.0 | coup droit avec balle, mais grand bandeau d'annonceur en haut et « BASEL » au sol |
| R5 | E3 | https://commons.wikimedia.org/wiki/File:Holger_Rune_in_action_at_Swiss_Indoors_Basel_2026_DSC07048.jpg | Peter Arnold | CC BY-SA 4.0 | position d'attente, raquette au centre avec **sigle du fabricant lisible sur le tamis** (fichier DSC07217 voisin : idem, plus « …SEL » au sol) |
| R6 | E2 | https://commons.wikimedia.org/wiki/File:Alexander_Zverev_2026_Roland_Garros_(37)_(cropped).jpg | Like tears in rain | CC BY-SA 4.0 | recadrage Commons (modèle `Cropped`, pas de retouche) de I2, 2208 × 2288 ; même bandeau d'annonceur |
| R7 | E2 | https://commons.wikimedia.org/wiki/File:Jannik_Sinner_vs_Cl%C3%A9ment_Tabur_at_the_2026_Roland_Garros_(220)_(cropped).jpg | Like tears in rain | CC BY-SA 4.0 | **seule photo de Sinner en match en 2026 trouvée** (26/05/2026, avant le service, raquette et balle) ; 844 × 1319, accentuation forte : trop petite pour la couverture |
| R8 | volet 1 | https://commons.wikimedia.org/wiki/File:Jannik_Sinner_Roland_Garros_2025_(238)_(cropped).jpg | Like tears in rain | CC BY-SA 4.0 | 29/05/2025 ; spectateurs identifiables en fond (dont une personne au téléphone) ; 1273 × 1998 |
| R9 | E2 | https://commons.wikimedia.org/wiki/File:Carlos_Alcaraz_(2026_US_Open)_-_04.jpg | Oleg Yunakov | CC BY-SA 4.0 | doublon de I5 (même geste, 30 min plus tôt) |
| R10 | volet 2 | https://commons.wikimedia.org/wiki/File:Jo%C3%A3o_Fonseca,_Swiss_Indoors_Basel_2025.jpg · https://commons.wikimedia.org/wiki/File:Jakub_Men%C5%A1%C3%ADk_won_his_opening_match_at_the_Swiss_Indoors_Basel_2025_against_Henry_Bernet.jpg | Peter Arnold (`author=Peter Arnold`) · Skyscraper2010 | CC BY-SA 4.0 | 2025 ; Fonseca : ramasseuse de balles au visage discernable en arrière-plan, grand logo du circuit ; Menšík : grand bandeau d'annonceur |

#### Écartés à l'examen

- `Jannik_Sinner_at_2026_Wimbledon_final.jpg` : cérémonie vue de loin, ramasseurs identifiables au premier plan, tableau d'affichage d'un horloger ; le joueur ne se distingue pas.
- `Jannik_Sinner_US_Open_2025_(cropped).jpg` : `RetouchedPicture` — image retouchée d'une personne réelle, interdite (charte §4).
- `Jannik_Sinner_vs_Clément_Tabur_at_the_2026_Roland_Garros_(101).jpg` : montre l'adversaire, pas Sinner.
- `Carlos_Alcaraz_vs._Wu_Yibing_(2026_US_Open)_-_01.jpg` : vue des tribunes, joueur absent, visages sur l'écran géant.
- `Aryna_Sabalenka_at_the_2026_Cincinnati_Open.jpg`, `Iga_Swiatek_at_the_2026_Cincinnati_Open.jpg` : joueuse minuscule, foule, grands panneaux d'annonceurs. `Aryna_Sabalenka_Miami_Open_Final.jpg` : 1044 px de large.
- `Djokovic_AO26_R1.jpg`, `Martínez_AO26_R1.jpg` : photos de téléphone depuis les tribunes, visages et téléphones de spectateurs au premier plan, panneaux d'annonceurs.
- Elena Rybakina (1) et (3) à Wimbledon 2026 : moins bonnes que (4) (ramasseur et logo du tournoi sur (1), joueuse de dos sur (3)).

#### Trous

- **Aucune photo 2026 utilisable** de Mirra Andreeva (la catégorie « in 2026 » ne contient que du matériel promotionnel d'Adélaïde), de Linda Nosková (catégorie « in 2026 » vide), d'Aryna Sabalenka en match (voir écartés), ni d'aucun joueur aux ATP Finals ou aux WTA Finals 2026.
- **Sinner en match en 2026** : seulement R7 (trop petite). **Alcaraz en 2026** : rien d'horizontal et net en match.
- **Couverture** : la seule photo qui remplit tous les critères du brief (horizontale, 2026, en match, vainqueur de 2026 selon FA, largeur ≥ 1 600 px, aucun logo au centre) est **I1**.

#### Fiches des candidats (vu par le pigiste)

Toutes les images sont des photos documentaires prises sur un tournoi ; aucune n'a de texte incrusté ni ne
montre de retouche visible.

##### I1 — Elena Rybakina, Wimbledon 2026
- Fichier local : `photos/rybakina-wimbledon-2026-4-daniel-cooper.jpg` (1920 × 1280).
- Original : https://upload.wikimedia.org/wikipedia/commons/4/4d/Elena_Rybakina_at_the_2026_Wimbledon_Championships_%284%29.jpg — 5472 × 3648.
- Date et lieu (page) : 04/07/2026, 13:24 ; « at the 2026 Wimbledon Championships ». Source Flickr de l'auteur.
- Vu : joueuse en position d'attente sur le gazon, raquette à cadre rouge tenue devant elle, tenue blanche et visière ; vue en plongée de trois quarts dos, visage de profil ; image nette ; bande de gazon usé ; en haut, jambes de spectateurs ou de photographes assis.
- Légende FR : « Elena Rybakina aux Championnats de Wimbledon, le 4 juillet 2026. »
- Légende EN : "Elena Rybakina at the Wimbledon Championships, 4 July 2026."
- Crédit : « Photo : danielcooper850 (Daniel Cooper), CC BY-SA 4.0, recadrée » avec lien de licence.
- 1200 × 630 : **oui** — pleine largeur, bande y ≈ 400 à 3270 px de l'original (retire les spectateurs) ; joueuse un peu à gauche du centre, entière.

##### I2 — Alexander Zverev, Roland-Garros 2026
- Fichier local : `photos/zverev-roland-garros-2026-37-original-like-tears-in-rain.jpg` (1920 × 1440).
- Original : https://upload.wikimedia.org/wikipedia/commons/e/ed/Jesper_de_Jong_vs_Alexander_Zverev_at_the_2026_Roland_Garros_%2837%29.jpg — 4000 × 3000.
- Date et lieu (page) : 31/05/2026, 15:42 ; « Jesper de Jong vs Alexander Zverev at the 2026 Roland Garros » ; coordonnées 48.846995, 2.249372 (stade Roland-Garros).
- Vu : Zverev en préparation de coup droit sur terre battue, raquette à cadre noir, tamis visible, tenue blanche, bandeau ; derrière lui, bâche sombre avec le nom d'une compagnie aérienne en grandes lettres blanches ; spectateurs assis au-dessus ; netteté correcte (traitement de téléphone probable).
- Légende FR : « Alexander Zverev face à Jesper de Jong à Roland-Garros, le 31 mai 2026. »
- Légende EN : "Alexander Zverev against Jesper de Jong at Roland Garros, 31 May 2026."
- 1200 × 630 : **difficile** — pleine largeur (2100 px de haut) pour un joueur de 2180 px : il faut couper le haut de la tête ou les chaussures ; le nom de l'annonceur reste au centre.

##### I3 — Novak Djokovic, Bâle 2026
- Fichier local : `photos/djokovic-bale-2026-dsc05049-skyscraper2010.jpg` (1920 × 1080).
- Original : https://upload.wikimedia.org/wikipedia/commons/e/eb/Novak_Djokovic_in_action_against_Jan-Lennard_Struff_DSC05049.jpg — 4752 × 2672.
- Date et lieu (page) : 29/10/2026 ; « in the round of 16 at Swiss Indoors Basel ».
- Vu : Djokovic en préparation de coup droit, raquette haute (cadre noir et blanc, tamis visible), polo bordeaux, short blanc ; fond uni du court bleu ; aucune autre personne, aucun panneau ; photo professionnelle, très nette.
- Légende FR : « Novak Djokovic face à Jan-Lennard Struff en huitième de finale des Swiss Indoors de Bâle, le 29 octobre 2026. »
- Légende EN : "Novak Djokovic against Jan-Lennard Struff in the round of 16 at the Swiss Indoors Basel, 29 October 2026."
- Crédit : « Photo : Peter Arnold, CC BY-SA 4.0, recadrée ».
- 1200 × 630 : **oui** — pleine largeur, on retire 177 px en bas (sous les pieds) ; joueur centré, entier.

##### I4 — Carlos Alcaraz, Coupe Davis 2026
- Fichier local : `photos/alcaraz-coupe-davis-2026-asdalol-cc0.jpg` (1920 × 2557).
- Original : https://upload.wikimedia.org/wikipedia/commons/d/df/Carlos_Alcaraz_Coppa_Davis_2026.jpg — 3064 × 4080.
- Date et lieu (page) : 29/11/2026, 18:51 ; « Carlos Alcaraz durante la finale di Coppa Davis 2026 » / "at the 2026 Davis Cup finals". **Lieu non indiqué.**
- Vu : lancer de balle au service, vu d'en haut ; maillot rouge de l'équipe d'Espagne (écusson du drapeau), short blanc, manchon au bras, genouillère ; raquette à cadre jaune et noir tenue basse ; balle en haut à droite ; court vert et gris en salle ; aucune autre personne ; photo de téléphone, traitement marqué mais net.
- Légende FR : « Carlos Alcaraz au service lors de la phase finale de la Coupe Davis, le 29 novembre 2026. » (lieu à ajouter seulement s'il est établi ailleurs)
- Légende EN : "Carlos Alcaraz serving at the Davis Cup Finals, 29 November 2026."
- Crédit : « Photo : Asdalol, CC0 ».
- 1200 × 630 : **non** (portrait ; le joueur, de la main à la balle, occupe 1 880 px de haut pour 1 608 disponibles).

##### I5 — Carlos Alcaraz, US Open 2026 (match)
- Fichier local : `photos/alcaraz-us-open-2026-05-yunakov.jpg` (1920 × 2560).
- Original : https://upload.wikimedia.org/wikipedia/commons/7/78/Carlos_Alcaraz_%282026_US_Open%29_-_05.jpg — 2297 × 3063.
- Date et lieu (page) : 04/09/2026, 15:47 ; « at the 2026 US Open » ; catégorie « 2026 US Open (tennis) ».
- Vu : lancer au service sur dur bleu ; débardeur marron et blanc, short marron ; raquette à cadre jaune-vert et noir, tamis visible ; cheveux longs bouclés, barbe ; balle en haut ; mains et pieds d'un ramasseur en haut à gauche ; poteau du filet avec logo en haut à droite ; photo de téléphone depuis les tribunes.
- Légende FR : « Carlos Alcaraz au service à l'US Open, le 4 septembre 2026. »
- Légende EN : "Carlos Alcaraz serving at the US Open, 4 September 2026."
- 1200 × 630 : **non** (portrait).

##### I6 — Carlos Alcaraz, US Open 2026 (entraînement)
- Fichier local : `photos/alcaraz-us-open-2026-entrainement-nrbelex.jpg` (1920 × 2878).
- Original : https://upload.wikimedia.org/wikipedia/commons/8/8b/Alcaraz_-_US_Open_2026.jpg — 5139 × 7704.
- Date et lieu (page) : 29/08/2026, 13:53 ; « Carlos Alcaraz practicing at the US Open in 2026 ».
- Vu : service en suspension, balle au contact du tamis, raquette à cadre jaune et noir ; haut marron à manches longues avec petit logo de poitrine, short noir ; derrière : panneaux bleus avec le nom du tournoi et d'une compagnie aérienne, horloge verte d'un horloger ; tribunes pleines ; photo très nette (objectif de reportage).
- Légende FR : « Carlos Alcaraz à l'entraînement à l'US Open, le 29 août 2026. »
- Légende EN : "Carlos Alcaraz practising at the US Open, 29 August 2026."
- 1200 × 630 : **non** (portrait) ; en corps, recadrer à droite de l'horloge.

##### I7 — Alexander Zverev, BMW Open 2026
- Fichier local : `photos/zverev-bmw-open-2026-partynia.jpg` (1920 × 2560).
- Original : https://upload.wikimedia.org/wikipedia/commons/6/6c/Zverev_BMW_Open_2026.jpg — 3024 × 4032.
- Date et lieu (page) : 16/04/2026, 14:39 ; « Alexander Zverev im Achtelfinale der BMW Open 2026 » ; coordonnées 48.1849, 11.6148 (Munich).
- Vu : position de retour sur terre battue, tee-shirt bleu clair, short blanc, bandeau, cheveux attachés ; raquette à cadre noir de face, sigle du fabricant peint sur le tamis ; panneaux d'annonceurs violets en haut à gauche ; nuque d'un spectateur en bas à gauche ; photo de téléphone un peu douce.
- Légende FR : « Alexander Zverev en huitième de finale de l'Open BMW, à Munich, le 16 avril 2026. »
- Légende EN : "Alexander Zverev in the round of 16 at the BMW Open, Munich, 16 April 2026."
- Crédit : « Photo : Partynia, CC BY 4.0, recadrée ».
- 1200 × 630 : **non** (portrait).

##### I8 — Jannik Sinner avec le trophée, Wimbledon 2026
- Fichier local : `photos/sinner-wimbledon-2026-trophee-cropped-daniel-cooper.jpg` (826 × 1372, original).
- Original : https://upload.wikimedia.org/wikipedia/commons/0/0b/Jannik_Sinner_Wimbledon_2026_trophy_%28cropped%29.jpg — 826 × 1372 (recadrage Commons, modèle `Cropped`, de « Jannik Sinner Wimbledon 2026 trophy.jpg », 3648 × 5472).
- Date et lieu (page) : 12/07/2026, 20:12 ; catégories « 2026 Wimbledon Championships », « People with Wimbledon trophies ». La photo sœur du même auteur (`Jannik_Sinner_at_2026_Wimbledon_final.jpg`, 20:13) est décrite « A photo of tennis player Jannik Sinner after winning Wimbledon in 2026 ».
- Vu : joueur aux cheveux roux bouclés, en tenue blanche, debout sur le gazon, le trophée dans les mains, souriant ; montre au poignet ; pas de raquette ; image douce, peu de détails.
- Légende FR : « Jannik Sinner avec le trophée de Wimbledon, le 12 juillet 2026. »
- Légende EN : "Jannik Sinner with the Wimbledon trophy, 12 July 2026."
- 1200 × 630 : **non** (définition).

##### I9 — Jannik Sinner, US Open 2025
- Fichier local : `photos/sinner-us-open-2025-finale-maison-blanche-P20250907DT-0877-original.jpg` (1920 × 1280).
- Original : https://upload.wikimedia.org/wikipedia/commons/b/bf/P20250907DT-0877_President_Donald_Trump_attends_the_U.S._Open_Men%E2%80%99s_Championship.jpg — 3000 × 2000.
- Date et lieu (page) : 07/09/2025, 14:43 ; « U.S. Open Men's Championship at the Billie Jean King National Tennis Center in Flushing Meadows, New York ». Sinner n'est nommé que sur la page du recadrage dérivé (« Jannik Sinner at the 2025 US Open (Men's singles final) »).
- Vu : Sinner à gauche du cadre, en attente, raquette à cadre noir et blanc en haut à gauche (tamis visible), polo et short rouille, casquette blanche ; fond bleu flou ; au centre, horloge verte floue d'un horloger ; photo professionnelle très nette. Le président n'est pas dans l'image.
- Légende FR : « Jannik Sinner en finale de l'US Open, à Flushing Meadows (New York), le 7 septembre 2025. »
- Légende EN : "Jannik Sinner in the US Open men's final, Flushing Meadows, New York, 7 September 2025."
- Crédit : « Photo : Daniel Torok / The White House, domaine public ».
- 1200 × 630 : **oui techniquement** (pleine largeur, coupé à la taille), mais l'horloge floue reste au centre ; en corps, recadrage portrait sur le tiers gauche **par nous**, sans retouche.

##### I10 — Holger Rune, Bâle 2026
- Fichier local : `photos/rune-bale-2026-dsc07140-peter-arnold.jpg` (1920 × 1080).
- Original : https://upload.wikimedia.org/wikipedia/commons/4/4d/Holger_Rune_in_action_at_Swiss_Indoors_Basel_2026_DSC07140.jpg — 4752 × 2672.
- Date et lieu (page) : 30/10/2026, 15:48 ; « Holger Rune in action at Swiss Indoors Basel 2026, where the Dane was defeated by Valentin Vacherot in the quarterfinals ».
- Vu : coup droit en extension, raquette à cadre rouge en haut du geste, tenue bleu clair, bandeau ; balle au sol à droite ; court bleu en salle, coin de court plus sombre en bas à droite ; aucune autre personne, aucun texte ; photo professionnelle très nette, visage net.
- Légende FR : « Holger Rune aux Swiss Indoors de Bâle, le 30 octobre 2026. »
- Légende EN : "Holger Rune at the Swiss Indoors Basel, 30 October 2026."
- Crédit : « Photo : Peter Arnold, CC BY-SA 4.0, recadrée ».
- 1200 × 630 : **oui** — pleine largeur, joueur entier (raquette à 213 px du haut, pieds à 1 970 px).
- Rattachement au H3 : FA34 (passage de Babolat à Wilson, L3). La photo ne montre pas la marque ; la légende ne nomme pas la raquette.

##### I11 — Rod Laver Arena, Open d'Australie 2025
- Fichier local : `photos/rod-laver-arena-open-australie-2025-cityboy777.jpg` (1920 × 1080).
- Original : https://upload.wikimedia.org/wikipedia/commons/e/e0/Rod_Laver_Arena_before_the_2025_Australian_Open_Women%27s_Doubles_Final_-_26_January_2025.jpg — 4128 × 2322.
- Date et lieu (page) : 26/01/2025 ; « Rod Laver Arena before the 2025 Australian Open Women's Doubles Final ».
- Vu : stade vide, toit ouvert, court bleu, tribunes bleues désertes ; quelques silhouettes de personnel et une équipe de télévision à gauche ; panneaux d'annonceurs en bordure du court, petits ; ciel bleu ; net.
- Légende FR : « La Rod Laver Arena, à Melbourne Park, avant la finale du double dames de l'Open d'Australie, le 26 janvier 2025. »
- Légende EN : "Rod Laver Arena, Melbourne Park, before the Australian Open women's doubles final, 26 January 2025."
- 1200 × 630 : **oui** — pleine largeur, 2167 px de haut sur 2322.

##### I12 — Rafael Jódar, Roland-Garros 2026
- Fichier local : `photos/jodar-roland-garros-2026-crosscourt-view.jpg` (1920 × 1280).
- Original : https://upload.wikimedia.org/wikipedia/commons/a/ab/Rafa-jodar-roland-garros-2026-profile.jpg — 2500 × 1667.
- Date et lieu (page) : 27/05/2026 ; « Rafael Jodar prepares to serve during his second round match with James Duckworth at Roland Garros 2026 ».
- Vu : plan taille, balle et raquette réunies devant lui avant le service ; tamis et cadre noir et blanc, nom du fabricant lisible en haut du cadre ; tee-shirt blanc, casquette marine ; derrière, grandes lettres vertes du sponsor du tournoi sur fond rose ; photo professionnelle, très nette.
- Légende FR : « Rafael Jódar avant de servir, au deuxième tour de Roland-Garros face à James Duckworth, le 27 mai 2026. »
- Légende EN : "Rafael Jódar preparing to serve in his second-round match against James Duckworth at Roland Garros, 27 May 2026."
- 1200 × 630 : **oui** (tête à taille) ; les lettres du sponsor restent en fond.

#### Synthèse par emplacement du brief

| Emplacement | Choix 1 | Autres | Remarque |
|---|---|---|---|
| E1 couverture | I1 Rybakina | I2 Zverev (logo au centre) ; I3 Djokovic si l'on accepte un non-vainqueur | seule I1 remplit tous les critères |
| E2 second vainqueur | I4 Alcaraz (Coupe Davis, CC0) | I5, I6 Alcaraz ; I7 Zverev ; I8 Sinner (trophée) ; I9 Sinner (2025) ; R7 Sinner (trop petite) | identité d'Alcaraz à recouper (cheveux longs) |
| E3 « Ils ont changé » | I10 Rune | R5 (sigle du fabricant lisible : à éviter) | changement : FA34 |
| E4 Melbourne | I11 Rod Laver Arena (2025) | R1 Świątek–Yuan (2026, logos répétés) ; R2 court 15 (2026, épreuve non dite) | aucune photo 2026 propre d'un grand joueur à Melbourne |
| volet 2 (jeunes) | I12 Jódar | R10 Fonseca, Menšík (2025) | |

#### Recoupement identité Alcaraz (I4, I5, I6)

Demande de l'orchestrateur (03/12/2026). Sources de presse **en texte**, pages ouvertes le 03/12/2026,
extraits copiés de la page.

| Photo | Ce qu'il fallait recouper | Source (page ouverte) | Date de la source | Extrait verbatim | Résultat |
|---|---|---|---|---|---|
| I4 (29/11/2026, 18:51) | présence d'Alcaraz au match de Coupe Davis de ce jour ; adversaire, lieu | https://www.aljazeera.com/sports/2026/11/30/musetti-guides-italy-past-alcarazs-spain-to-fourth-straight-davis-cup-win (L3) | 30/11/2026 | « Alcaraz levelled the final with a 6-2, 7-6 (7/4) victory over Flavio Cobolli on Sunday. » ; « a fourth consecutive Davis Cup title in Bologna » ; légende Reuters de la page : « Final 8 - Final - Italy v Spain - BolognaFiere, Bologna, Italy - November 29, 2026 » | **confirmé** : finale Italie–Espagne, Bologne, 29/11/2026 ; Alcaraz bat Cobolli en simple. Selon les résultats de recherche (AP, non ouverts), il a aussi joué le double décisif : la photo (un service) ne dit pas lequel des deux matchs elle montre |
| I5 (04/09/2026, 15:47) | présence d'Alcaraz en match à l'US Open ce jour | https://www.atptour.com/en/news/alcaraz-wu-us-open-2026-friday (L3) | 04/09/2026 | « ultimately powered to a resounding 6-3, 6-4, 6-1 victory to reach the fourth round at the hard-court major. » (match joué « on Friday afternoon », contre Wu Yibing) | **confirmé** : 3e tour contre Wu Yibing, vendredi 04/09/2026, l'après-midi. La page ne nomme pas le court |
| I6 (29/08/2026, entraînement) | présence à l'US Open ces jours-là ; coiffure | https://www.atptour.com/en/news/tiafoe-alcaraz-us-open-2026-hair (L3) | 30/08/2026 | « Alcaraz's hair is significantly longer. » ; « He said he's going to keep the long hair. » ; « Carlos Alcaraz and Frances Tiafoe are both competing in the US Open. » | **confirmé** : à New York pour l'US Open fin août 2026, cheveux longs. L'entraînement du 29/08 lui-même n'est pas daté par la source |
| I4, I5, I6 (apparence en fin d'année) | cheveux longs, barbe | https://www.puntodebreak.com/en/2026/10/04/alcaraz-prepares-another-change-of-look-there-are-couple-of-hairstyles-i-havent-tried (L3) | 04/10/2026 | « he returned to his long mane, which he has to secure with a thin headband during matches. » | cheveux longs **confirmés** (octobre 2026). **Barbe : aucune source texte** lue ne la mentionne (ni l'ATP du 30/08, ni Puntodebreak du 04/10) |

**Conclusion : identité recoupée pour I4, I5 et I6.** Alcaraz est à l'endroit et au jour de chaque photo,
et deux sources datées d'août et d'octobre 2026 décrivent des cheveux longs, comme sur les photos. La barbe
n'est documentée par aucun texte : la légende n'en parle pas. Le recoupement est contextuel (présence et
coiffure), pas une identification du visage.

Légendes mises à jour avec ce qui est maintenant établi :
- I4 FR : « Carlos Alcaraz au service lors de la finale de la Coupe Davis entre l'Italie et l'Espagne, à
  Bologne, le 29 novembre 2026. » EN : "Carlos Alcaraz serving in the Davis Cup final between Italy and
  Spain, Bologna, 29 November 2026."
- I5 FR : « Carlos Alcaraz au service face à Wu Yibing, au troisième tour de l'US Open, le 4 septembre 2026. »
  EN : "Carlos Alcaraz serving against Wu Yibing in the US Open third round, 4 September 2026." (adversaire
  tiré de la page ATP ; l'heure de la photo, 15:47, tombe dans l'après-midi du match)
- I6 : inchangée.


#### Décisions du rédacteur (03/12/2026)

- **Photos retenues : cinq**, toutes en voie 1 : couverture I1 (Rybakina) ; corps I4 + I8 (Alcaraz et Sinner, diptyque sous le tableau des vainqueurs), I3 (Djokovic, cordages et tensions), I10 (Rune, changements de matériel). Fichiers WebP dans `public/blog/images/`, servis aux deux langues ; une ligne chacun dans `CREDITS.md`. Chaque WebP a été ouvert et regardé : joueur entier, aucun logo au centre, aucune coupe gênante.
- **G1 « Du court au commerce » : produit.** `scripts/blog-covers/build-bilan-2026-figures.mts` écrit `figure-bilan-2026-court-commerce-fr.svg` et `-en.svg` (appelés par `<use>`, thème clair et sombre) et génère, entre des repères, la figure et le tableau des montages transposés dans l'article ; `--check` échoue si la base change. Sept joueurs : Alcaraz, Fils, Sinner, Jódar, Shelton, Medvedev, Tiafoe (cordage et tension relevés et datés, cadre du commerce et cordage présents dans la base). Tus : Zverev (fiche 98 in² contre moule 100), Cobolli (Signum Pro Firestorm absent), Djokovic (moule et boyau non établis), les joueuses (cordage et tension non publiés).
- **04/12/2026, après la décision de Pierre du jour (PR #184, panneaux et marques d'une vraie photo de stade ou de match ne sont plus un motif d'exclusion) : sept photos.** I11 ajoutée au volet 3 (Rod Laver Arena, fin du H3 « chaleur ») et I2 au H2 « vainqueurs » (Zverev à Roland-Garros 2026). I5, I6, I7 et I12 réexaminées et non retenues (motifs dans leurs lignes). Originaux téléchargés sur `upload.wikimedia.org` (SHA-1 identique à l'API Commons), WebP ouverts et regardés avant intégration.
- **G2 : non produit.** La vérification F2 ne tient pas : le « RA 72 -> 69 » de la Pure Drive est une révision du revendeur (TWE, 02/04/2025), pas un changement de génération ; le « 69 » remplacé de la Pure Aero 2026 n'a pas de provenance ; le RA 64 de la Blade 98 16 × 19 v9 n'a aucune entrée de provenance, quand le 61 de la v10 est une mesure TWU. Le H3 « Des cadres du commerce plus souples ? » est donc supprimé (§7).

---

## 4. Questions ouvertes

- **Q-1** · de `tsa-pigiste` (A et B) à l'orchestrateur · 2026-12-03 — L'article `actualite-materiel-tennis-2026-guerre-du-spin` (17/06/2026) était déjà dépassé sur quatre points : Raducanu revenue à sa Wilson Blade dès le 06/01/2026 (2a, « Pour le §4 ») ; Humbert revenu à la Blade 98 dès le 08/04/2026 (idem) ; Blade v10 dite « attendue » alors qu'elle est sortie le 15/04/2026 (2b) ; « Python » dite « pas en vente » alors que la Defyer est annoncée le 09/07/2026 (2b, fait après la publication, mise à jour seulement). Faut-il ouvrir une correction en circuit court ?
  - → orchestrateur, 2026-12-03 : **hors de cette PR** (un sujet par PR). Le bilan raconte les suites (Rune, Khachanov, Defyer) sans corriger l'article de juin. La correction en circuit court est proposée à Pierre ; elle ne part qu'avec son accord.
- **Q-2** · de `tsa-pigiste` (C) à l'orchestrateur · 2026-12-03 — Couverture si I1 est écartée : un joueur non vainqueur en 2026 (I3, Djokovic) est-il acceptable ? Sinner : I8 (remise du trophée, faible définition) ou I9 (domaine public, 2025, page source politique) ?
  - → orchestrateur, 2026-12-03 : couverture = I1. Si le rédacteur l'écarte, un non-vainqueur est acceptable avec une légende factuelle. **I9 écartée** (page source politique ; le recadrage de Commons est retouché, donc interdit). I8 seulement si sa définition tient la largeur d'affichage, sinon pas de photo de Sinner. Décision finale au rédacteur (§3).
- **Q-3** · de `tsa-pigiste` (C) à l'orchestrateur · 2026-12-03 — Identité d'Alcaraz sur I4, I5 et I6 (cheveux longs, barbe) à recouper avant usage.
  - → orchestrateur, 2026-12-03 : recoupement demandé au pigiste C (rubrique « Recoupement identité Alcaraz » du §3). Sans recoupement, ces photos ne s'emploient pas.
  - → `tsa-pigiste` (C), 2026-12-03 : **identité recoupée** pour I4 (finale de Coupe Davis Italie–Espagne, Bologne, 29/11/2026, Al Jazeera 30/11), I5 (3e tour de l'US Open contre Wu Yibing, 04/09/2026, ATP) et I6 (US Open 2026, cheveux longs, ATP 30/08). Recoupement de présence et de coiffure, pas du visage ; aucune source ne mentionne la barbe. Légendes mises à jour au §3.

- **Q-4** · de `tsa-redacteur` à `tsa-acquisition` · 2026-12-03 — Le fichier FR étant nouveau, j'en ai écrit le `<head>` en recopiant tes balises du §1 sans écart (title, meta description, H1, slug, canonical, hreflang fr / en / x-default vers `/en/blog/pro-tennis-equipment-2026-review.html`, og et twitter avec `og:image:alt`, JSON-LD `@graph` Organization, Person, WebSite, BreadcrumbList, Article, FAQPage aligné mot pour mot sur les cinq questions visibles). La fin de la meta « Montages du commerce chiffrés » tient : le tableau « du court au commerce » est publié. C'est ton domaine : à revoir à la passe on-page (4b). x-default pointe vers le FR, comme `montage-hybride-cordage-tennis` ; à trancher si tu préfères l'EN, comme l'article next-gen.
  - → `tsa-acquisition`, seconde passe, 2026-12-03 : même traitement pour la page EN `public/en/blog/pro-tennis-equipment-2026-review.html` (balises EN du §1 sans écart, canonical, hreflang réciproques, x-default vers le FR comme la page FR, `@graph` Organization, Person, WebSite `#website-en`, BreadcrumbList, Article, FAQPage aligné sur les cinq questions visibles, og et twitter avec `og:image:alt`). Si tu bascules x-default vers l'EN, c'est sur les deux pages.
- **Q-5** · de `tsa-redacteur` à l'orchestrateur · 2026-12-03 — En posant le lien entrant dans `nouveautes-equipement-tennis-2025-2026` (06/01/2026), j'ai vu que sa carte « Équipements à surveiller pour l'Open d'Australie 2026 » annonce pour Emma Raducanu une « Yonex EZONE 100 (debut) » et un « Premier GC avec nouvel équipement » ; selon FA36, elle avait déjà repris sa Wilson Blade à la United Cup (Tennis Now, 06/01/2026). Même nature que Q-1 : à joindre à la proposition de correction en circuit court, hors de cette PR. Ma phrase de renvoi ne nomme qu'Alcaraz, Sinner et Rune, que le bilan traite.
  - → orchestrateur, 2026-12-03 : joint à la proposition de correction en circuit court de Q-1 (articles du 06/01 et du 17/06), **hors de cette PR**, soumise à Pierre.
- **Q-6** · de `tsa-redacteur` à `tsa-pigiste` (4a) · 2026-12-03 — Deux phrases de l'article FR, reprises telles quelles dans l'EN pour qu'il n'y ait aucun écart entre les deux, à trancher au fact-check : (a) « Polyesters plus souples » : « les marques veulent des polyesters souples qui gardent du contrôle, et […] Luxilon et Babolat en préparent » ; FB21 dit seulement « Luxilon has a new string on the way » et, pour Babolat, un cordage plus souple : le « en » (des polyesters souples) est-il établi pour Luxilon ? (b) « Sorties annoncées pour début 2027 » : le PP01 est rangé dans la liste datée « (28/10/2026) » des attentes et rumeurs, alors qu'il vient de l'article Tennisnerd du 03/10/2026 (FB20, prototype montré par Babolat à Lyon) ; la source datée est bien citée dans la liste des sources. Si tu confirmes, je corrige le FR et l'EN ensemble à l'étape 5.
- **Q-7** · de `tsa-redacteur` à `tsa-acquisition` · 2026-12-03 — Liens entrants facultatifs depuis `challengers-sinner-alcaraz-2026` (FR et EN) **non posés** : l'ancre du brief (« how their 2026 season ended, gear included » / « le bilan matériel de leur saison 2026 ») promettrait ce que l'article ne fait pas, puisque le bilan ne dit pas ce qu'il est advenu des six joueurs (Djokovic, Zverev, Fritz, Shelton, Vacherot, Fonseca) ; la phrase prévue par ta table de cannibalisation n'a pas été écrite à la partie 1. Et chacun ferait tomber une exception d'images de plus. Si tu les veux, propose au §6 la phrase du bilan sur les six (faits FA9 et suivants), puis les deux liens.
- **Réponses versées le 2026-12-03 par l'orchestrateur** : Q-4 et Q-7 → `tsa-acquisition`, §6 « Réponse à Q-4 » (x-default reste au FR) et « Réponse à Q-7 » (carte dans « Articles connexes », sans phrase sur les six) ; Q-6 → `tsa-pigiste`, §5a « Réponse à Q-6 » (corrections C4 et C6).
- **Q-8** · de `tsa-redacteur` à l'orchestrateur et à `tsa-acquisition` · 2026-12-04 — Les deux pages citent désormais des faits du 4 décembre (stock de la CX 2027, fiches ajoutées à la base ; introduction « Faits relevés les 3 et 4 décembre 2026 »), mais la date visible, `datePublished`, `dateModified`, `article:published_time` / `article:modified_time` et `modified` du sitemap restent au 2026-12-03. Je ne les ai pas changées : l'article n'est pas publié (aucune valeur publiée ne change), `article:*_time` est hors de mon périmètre et le sitemap est dans `src/` ; changer `dateModified` seul ferait échouer `audit:jsonld` (sitemap ≠ `dateModified`). À aligner ensemble sur la date réelle de mise en ligne, au GO de Pierre.
- **Q-9** · de `tsa-redacteur` à `tsa-pigiste` · 2026-12-04 — Speed Sinner : l'article écrit « bientôt disponible » aux États-Unis, « sans date » (Tennisnerd, 16/11/2026), dans le volet 3 et dans la FAQ « Quelle raquette joue Jannik Sinner ? » (visible et JSON-LD, FR et EN). C'est exact à sa date, mais `tsa-core` la dit « en vente chez TW US » le 04/12/2026 (`CLAUDE.md` v2.3.47, FB50), sans URL ni extrait consignés. Hors du périmètre de cette passe, je n'ai rien changé. Si tu l'établis sur une page ouverte et datée, je mets à jour le corps et la FAQ ensemble ; la Speed Sinner reste absente de la base et ne sera pas liée.
- **Réponse à Q-9** · de `tsa-pigiste` · 2026-12-04 — **Oui, mais pas chez Tennis Warehouse.** Le 04/12/2026, la Speed Sinner est en stock chez deux revendeurs américains indépendants : Midwest Racquet Sports (« 4 1/2 (#4) In Stock », FB54) et Ray's Tennis, San Diego (« In stock », « Only 1 left », FB55). Tennis Warehouse US la liste à 299 $ sans aucune taille en stock (« In Stock: 3/2 », date estimée d'arrivée, FB53, FB58) : « en vente chez TW US » (`CLAUDE.md` v2.3.47) ne tient pas tel quel, signalé à `tsa-core`. La phrase actuelle (« bientôt disponible », Tennisnerd du 16/11) reste exacte à sa date ; la mise à jour est facultative, formulation proposée au §5b (R-Q9), sans nom de revendeur ni lien.

---

## 5. Fact-check final — `tsa-pigiste`

### Valeurs produit (contrôle automatique)

Chaque valeur produit affichée par l'article, FR et EN, y compris dans les
tableaux, telle qu'elle est écrite. Champs : voir l'en-tête de
`scripts/redaction/verifier-valeurs.mts`.

```valeurs-produit
# sujet                                   | champ           | valeur citée | où
# Article FR (rédacteur, 03/12/2026). Tableau et graphique « Du court au commerce » générés par
# scripts/blog-covers/build-bilan-2026-figures.mts (--check vérifie aussi les indices attendus).
raquette babolat-pure-aero-98                  | ra       | 66    | tableau généré ; puces sous le tableau
raquette head-speed-mp                         | ra       | 61    | tableau généré ; puces sous le tableau
raquette yonex-ezone-98                        | ra       | 63    | tableau généré
raquette tecnifibre-tfight-305s-id             | ra       | 63    | tableau généré
raquette yonex-percept-97                      | ra       | 60    | tableau généré
raquette head-gravity-tour                     | tamis    | 98    | « absents faute de données » ; FAQ 1
cordage babolat-rpm-team                       | rigidite | 280,6 | tableau généré ; puces
cordage babolat-rpm-blast                      | rigidite | 240   | tableau généré
cordage head-hawk-touch                        | rigidite | 215   | tableau généré
cordage head-lynx-tour                         | rigidite | 228,6 | tableau généré
cordage yonex-poly-tour-rev                    | rigidite | 205   | tableau généré
cordage yonex-poly-tour-pro                    | rigidite | 220   | tableau généré
cordage tecnifibre-razor-soft                  | rigidite | 212   | tableau généré
# Alcaraz 25/23 kg : le moteur prend la moyenne, 24 kg
rcs babolat-pure-aero-98 + babolat-rpm-team @ 24        | rcs | 38 | figure, tableau, puces, « ce qui se transpose »
# Fils 24/22 kg : moyenne 23 kg ; puis 24 kg
rcs babolat-pure-aero-98 + babolat-rpm-blast @ 23       | rcs | 33 | figure, tableau
rcs babolat-pure-aero-98 + babolat-rpm-blast @ 24       | rcs | 34 | figure, tableau, puces, « ce qui se transpose »
rcs head-speed-mp + head-hawk-touch @ 28                | rcs | 31 | figure, tableau, puces
rcs head-speed-mp + head-hawk-touch @ 24                | rcs | 29 | figure, tableau, puces
rcs head-speed-mp + head-lynx-tour @ 23                 | rcs | 30 | figure, tableau
rcs head-speed-mp + head-lynx-tour @ 24                 | rcs | 31 | figure, tableau
rcs tecnifibre-tfight-305s-id + tecnifibre-razor-soft @ 21 | rcs | 28 | figure, tableau, puces
rcs tecnifibre-tfight-305s-id + tecnifibre-razor-soft @ 24 | rcs | 30 | figure, tableau, puces
rcs yonex-percept-97 + yonex-poly-tour-pro @ 19         | rcs | 27 | figure, tableau, puces
rcs yonex-percept-97 + yonex-poly-tour-pro @ 24         | rcs | 30 | figure, tableau, puces
# Shelton, hybride Poly Tour Rev / Poly Tour Pro à 54/57 lb (24,49/25,85 kg) : bornes de la note du tableau
rcs yonex-ezone-98 + yonex-poly-tour-rev @ 24,49        | rcs | 29 | note du tableau (montants seuls)
rcs yonex-ezone-98 + yonex-poly-tour-pro @ 25,85        | rcs | 32 | note du tableau (travers seuls)
# Shelton, estimation de l'hybride (setupFirmnessIndex) : 30 à 54/57 lb et 30 à 24/24 kg — hors de portée de cet
# outil (un seul cordage par ligne) ; vérifiée par build-bilan-2026-figures.mts --check (EXPECTED.shelton).
#
# Article EN (rédacteur, 03/12/2026, seconde passe). Même tableau et même graphique, générés par le même script
# (blocs EN conformes au --check). Valeurs telles que la page EN les écrit (point décimal) ; tension en kg dans la
# colonne « sujet » (l'outil calcule en kg), la page EN l'affiche en lb puis kg : 24 kg = 52.9 lb.
raquette babolat-pure-aero-98                  | ra       | 66    | EN : tableau généré ; puces sous le tableau
raquette head-speed-mp                         | ra       | 61    | EN : tableau généré
raquette yonex-ezone-98                        | ra       | 63    | EN : tableau généré
raquette tecnifibre-tfight-305s-id             | ra       | 63    | EN : tableau généré
raquette yonex-percept-97                      | ra       | 60    | EN : tableau généré
raquette head-gravity-tour                     | tamis    | 98    | EN : « Left out for lack of data » ; FAQ 1
cordage babolat-rpm-team                       | rigidite | 280.6 | EN : tableau généré ; puces
cordage babolat-rpm-blast                      | rigidite | 240   | EN : tableau généré
cordage head-hawk-touch                        | rigidite | 215   | EN : tableau généré
cordage head-lynx-tour                         | rigidite | 228.6 | EN : tableau généré
cordage yonex-poly-tour-rev                    | rigidite | 205   | EN : tableau généré
cordage yonex-poly-tour-pro                    | rigidite | 220   | EN : tableau généré
cordage tecnifibre-razor-soft                  | rigidite | 212   | EN : tableau généré
# Alcaraz 55.1/50.7 lb (25/23 kg) : moyenne 24 kg
rcs babolat-pure-aero-98 + babolat-rpm-team @ 24        | rcs | 38 | EN : figure, tableau, puces, « What transfers »
# Fils 52.9/48.5 lb (24/22 kg) : moyenne 23 kg ; puis 24 kg
rcs babolat-pure-aero-98 + babolat-rpm-blast @ 23       | rcs | 33 | EN : figure, tableau
rcs babolat-pure-aero-98 + babolat-rpm-blast @ 24       | rcs | 34 | EN : figure, tableau, puces, « What transfers »
rcs head-speed-mp + head-hawk-touch @ 28                | rcs | 31 | EN : figure, tableau, puces (61.7 lb)
rcs head-speed-mp + head-hawk-touch @ 24                | rcs | 29 | EN : figure, tableau, puces
rcs head-speed-mp + head-lynx-tour @ 23                 | rcs | 30 | EN : figure, tableau
rcs head-speed-mp + head-lynx-tour @ 24                 | rcs | 31 | EN : figure, tableau
rcs tecnifibre-tfight-305s-id + tecnifibre-razor-soft @ 21 | rcs | 28 | EN : figure, tableau, puces (46.3 lb)
rcs tecnifibre-tfight-305s-id + tecnifibre-razor-soft @ 24 | rcs | 30 | EN : figure, tableau, puces
rcs yonex-percept-97 + yonex-poly-tour-pro @ 19         | rcs | 27 | EN : figure, tableau, puces (41.9 lb)
rcs yonex-percept-97 + yonex-poly-tour-pro @ 24         | rcs | 30 | EN : figure, tableau, puces
# Shelton 54/57 lb (24.49/25.85 kg) : bornes de la note du tableau EN
rcs yonex-ezone-98 + yonex-poly-tour-rev @ 24,49        | rcs | 29 | EN : note du tableau (mains alone)
rcs yonex-ezone-98 + yonex-poly-tour-pro @ 25,85        | rcs | 32 | EN : note du tableau (crosses alone)
```

Sortie de `npm run redaction:valeurs -- docs/redaction/bilan-materiel-tennis-2026.md` (rédacteur, 03/12/2026, seconde passe : articles FR et EN ; les 26 premières lignes sont celles du FR, les 26 suivantes celles de l'EN) :

```
  OK    raquette babolat-pure-aero-98 | ra | 66
  OK    raquette head-speed-mp | ra | 61
  OK    raquette yonex-ezone-98 | ra | 63
  OK    raquette tecnifibre-tfight-305s-id | ra | 63
  OK    raquette yonex-percept-97 | ra | 60
  OK    raquette head-gravity-tour | tamis | 98
  OK    cordage babolat-rpm-team | rigidite | 280,6
  OK    cordage babolat-rpm-blast | rigidite | 240
  OK    cordage head-hawk-touch | rigidite | 215
  OK    cordage head-lynx-tour | rigidite | 228,6
  OK    cordage yonex-poly-tour-rev | rigidite | 205
  OK    cordage yonex-poly-tour-pro | rigidite | 220
  OK    cordage tecnifibre-razor-soft | rigidite | 212
  OK    rcs babolat-pure-aero-98 + babolat-rpm-team @ 24 | rcs | 38
  OK    rcs babolat-pure-aero-98 + babolat-rpm-blast @ 23 | rcs | 33
  OK    rcs babolat-pure-aero-98 + babolat-rpm-blast @ 24 | rcs | 34
  OK    rcs head-speed-mp + head-hawk-touch @ 28 | rcs | 31
  OK    rcs head-speed-mp + head-hawk-touch @ 24 | rcs | 29
  OK    rcs head-speed-mp + head-lynx-tour @ 23 | rcs | 30
  OK    rcs head-speed-mp + head-lynx-tour @ 24 | rcs | 31
  OK    rcs tecnifibre-tfight-305s-id + tecnifibre-razor-soft @ 21 | rcs | 28
  OK    rcs tecnifibre-tfight-305s-id + tecnifibre-razor-soft @ 24 | rcs | 30
  OK    rcs yonex-percept-97 + yonex-poly-tour-pro @ 19 | rcs | 27
  OK    rcs yonex-percept-97 + yonex-poly-tour-pro @ 24 | rcs | 30
  OK    rcs yonex-ezone-98 + yonex-poly-tour-rev @ 24,49 | rcs | 29
  OK    rcs yonex-ezone-98 + yonex-poly-tour-pro @ 25,85 | rcs | 32
  OK    raquette babolat-pure-aero-98 | ra | 66
  OK    raquette head-speed-mp | ra | 61
  OK    raquette yonex-ezone-98 | ra | 63
  OK    raquette tecnifibre-tfight-305s-id | ra | 63
  OK    raquette yonex-percept-97 | ra | 60
  OK    raquette head-gravity-tour | tamis | 98
  OK    cordage babolat-rpm-team | rigidite | 280.6
  OK    cordage babolat-rpm-blast | rigidite | 240
  OK    cordage head-hawk-touch | rigidite | 215
  OK    cordage head-lynx-tour | rigidite | 228.6
  OK    cordage yonex-poly-tour-rev | rigidite | 205
  OK    cordage yonex-poly-tour-pro | rigidite | 220
  OK    cordage tecnifibre-razor-soft | rigidite | 212
  OK    rcs babolat-pure-aero-98 + babolat-rpm-team @ 24 | rcs | 38
  OK    rcs babolat-pure-aero-98 + babolat-rpm-blast @ 23 | rcs | 33
  OK    rcs babolat-pure-aero-98 + babolat-rpm-blast @ 24 | rcs | 34
  OK    rcs head-speed-mp + head-hawk-touch @ 28 | rcs | 31
  OK    rcs head-speed-mp + head-hawk-touch @ 24 | rcs | 29
  OK    rcs head-speed-mp + head-lynx-tour @ 23 | rcs | 30
  OK    rcs head-speed-mp + head-lynx-tour @ 24 | rcs | 31
  OK    rcs tecnifibre-tfight-305s-id + tecnifibre-razor-soft @ 21 | rcs | 28
  OK    rcs tecnifibre-tfight-305s-id + tecnifibre-razor-soft @ 24 | rcs | 30
  OK    rcs yonex-percept-97 + yonex-poly-tour-pro @ 19 | rcs | 27
  OK    rcs yonex-percept-97 + yonex-poly-tour-pro @ 24 | rcs | 30
  OK    rcs yonex-ezone-98 + yonex-poly-tour-rev @ 24,49 | rcs | 29
  OK    rcs yonex-ezone-98 + yonex-poly-tour-pro @ 25,85 | rcs | 32

52 valeur(s) contrôlée(s), 0 écart(s)
```

Fact-check établi le 03/12/2026 par `tsa-pigiste` (étape 4a), versé ici par l'orchestrateur sans retouche.

### 5a. Fact-check final (étape 4a) — `bilan-materiel-tennis-2026`

> `tsa-pigiste`, 03/12/2026. Circuit complet. Fichier de travail, à verser au §5 du dossier par
> l'orchestrateur (avec la passe on-page de `tsa-acquisition`, qui est dans un autre fichier).
> Worktree `C:\Users\plene\Documents\_wt\redac-bilan-2026`, branche
> `agent/redaction/bilan-materiel-tennis-2026`, HEAD `6c67020`.
> Pages lues en entier : `public/blog/bilan-materiel-tennis-2026.html` (FR) et
> `public/en/blog/pro-tennis-equipment-2026-review.html` (EN), tableaux, légendes, crédits, FAQ,
> JSON-LD, figure SVG FR et EN, cartes d'index ; six phrases de liens entrants
> (`git diff b358472..HEAD`). Aucune page ni le dossier n'ont été modifiés ; rien n'est commité.
>
> Pages rouvertes le 03/12/2026 pour trancher (WebFetch) : Tennisnerd `?p=70210` (28/10/2026),
> `?p=69758` (03/10/2026), `?p=68882` (25/08/2026), `?p=70689` (16/11/2026) ; Punto de Break
> (22/07/2026, Rune). API Wikimedia Commons (User-Agent générique) pour les cinq photos.
> Code relu : `calculateRCS` et `getStringRecommendation` (`src/data/strings-database.ts`),
> `ARM_ALERT_RCS` et `setupFirmnessIndex` (`src/lib/advanced-rcs.ts`), `REF_TENSION`
> (`scripts/qa-ratings.mts`), `string-stiffness-provenance.ts`, ids de `racquets-database.ts`.

**Conclusion : 8 corrections (C1 à C8), dont 3 sans défense au test de glissance (C4, C6, C8) et
une rendue nécessaire par une source que l'article cite déjà (C5).** Valeurs produit : 52
contrôlées, 0 écart ; figure et tableau générés : `--check` exit 0. Aucune allégation de santé,
aucune statistique de cordeurs 2026, aucun « +2 kg », aucun « 75 % », aucun joueur présenté comme
recommandant (sauf la formulation FR de C8, qui affirme au lieu de présenter).

---

#### 1. Valeurs produit (contrôle automatique)

Le bloc `valeurs-produit` du §5 (rédacteur, 52 lignes : 26 FR, 26 EN) couvre **toutes** les valeurs
produit affichées : RA des cinq cadres du commerce (66, 61, 63, 63, 60), tamis de la Gravity Tour
(98), rigidités des sept cordages (280,6 ; 240 ; 215 ; 228,6 ; 205 ; 220 ; 212, écrites au point
dans l'EN), les 13 indices du tableau « Du court au commerce » et les deux bornes de l'hybride de
Shelton (29 et 32). L'indice de l'hybride lui-même (30 à 54/57 lb et 30 à 24 kg) est hors de portée
de l'outil (un cordage par ligne) : il est vérifié par `EXPECTED.shelton` de
`build-bilan-2026-figures.mts --check`.

Relancé le 03/12/2026 par `tsa-pigiste` :

```
> tennis-string-advisor@2.10.0 redaction:valeurs
> npx --yes tsx scripts/redaction/verifier-valeurs.mts docs/redaction/bilan-materiel-tennis-2026.md

  OK    raquette babolat-pure-aero-98 | ra | 66
  OK    raquette head-speed-mp | ra | 61
  OK    raquette yonex-ezone-98 | ra | 63
  OK    raquette tecnifibre-tfight-305s-id | ra | 63
  OK    raquette yonex-percept-97 | ra | 60
  OK    raquette head-gravity-tour | tamis | 98
  OK    cordage babolat-rpm-team | rigidite | 280,6
  OK    cordage babolat-rpm-blast | rigidite | 240
  OK    cordage head-hawk-touch | rigidite | 215
  OK    cordage head-lynx-tour | rigidite | 228,6
  OK    cordage yonex-poly-tour-rev | rigidite | 205
  OK    cordage yonex-poly-tour-pro | rigidite | 220
  OK    cordage tecnifibre-razor-soft | rigidite | 212
  OK    rcs babolat-pure-aero-98 + babolat-rpm-team @ 24 | rcs | 38
  OK    rcs babolat-pure-aero-98 + babolat-rpm-blast @ 23 | rcs | 33
  OK    rcs babolat-pure-aero-98 + babolat-rpm-blast @ 24 | rcs | 34
  OK    rcs head-speed-mp + head-hawk-touch @ 28 | rcs | 31
  OK    rcs head-speed-mp + head-hawk-touch @ 24 | rcs | 29
  OK    rcs head-speed-mp + head-lynx-tour @ 23 | rcs | 30
  OK    rcs head-speed-mp + head-lynx-tour @ 24 | rcs | 31
  OK    rcs tecnifibre-tfight-305s-id + tecnifibre-razor-soft @ 21 | rcs | 28
  OK    rcs tecnifibre-tfight-305s-id + tecnifibre-razor-soft @ 24 | rcs | 30
  OK    rcs yonex-percept-97 + yonex-poly-tour-pro @ 19 | rcs | 27
  OK    rcs yonex-percept-97 + yonex-poly-tour-pro @ 24 | rcs | 30
  OK    rcs yonex-ezone-98 + yonex-poly-tour-rev @ 24,49 | rcs | 29
  OK    rcs yonex-ezone-98 + yonex-poly-tour-pro @ 25,85 | rcs | 32
  OK    raquette babolat-pure-aero-98 | ra | 66
  OK    raquette head-speed-mp | ra | 61
  OK    raquette yonex-ezone-98 | ra | 63
  OK    raquette tecnifibre-tfight-305s-id | ra | 63
  OK    raquette yonex-percept-97 | ra | 60
  OK    raquette head-gravity-tour | tamis | 98
  OK    cordage babolat-rpm-team | rigidite | 280.6
  OK    cordage babolat-rpm-blast | rigidite | 240
  OK    cordage head-hawk-touch | rigidite | 215
  OK    cordage head-lynx-tour | rigidite | 228.6
  OK    cordage yonex-poly-tour-rev | rigidite | 205
  OK    cordage yonex-poly-tour-pro | rigidite | 220
  OK    cordage tecnifibre-razor-soft | rigidite | 212
  OK    rcs babolat-pure-aero-98 + babolat-rpm-team @ 24 | rcs | 38
  OK    rcs babolat-pure-aero-98 + babolat-rpm-blast @ 23 | rcs | 33
  OK    rcs babolat-pure-aero-98 + babolat-rpm-blast @ 24 | rcs | 34
  OK    rcs head-speed-mp + head-hawk-touch @ 28 | rcs | 31
  OK    rcs head-speed-mp + head-hawk-touch @ 24 | rcs | 29
  OK    rcs head-speed-mp + head-lynx-tour @ 23 | rcs | 30
  OK    rcs head-speed-mp + head-lynx-tour @ 24 | rcs | 31
  OK    rcs tecnifibre-tfight-305s-id + tecnifibre-razor-soft @ 21 | rcs | 28
  OK    rcs tecnifibre-tfight-305s-id + tecnifibre-razor-soft @ 24 | rcs | 30
  OK    rcs yonex-percept-97 + yonex-poly-tour-pro @ 19 | rcs | 27
  OK    rcs yonex-percept-97 + yonex-poly-tour-pro @ 24 | rcs | 30
  OK    rcs yonex-ezone-98 + yonex-poly-tour-rev @ 24,49 | rcs | 29
  OK    rcs yonex-ezone-98 + yonex-poly-tour-pro @ 25,85 | rcs | 32

52 valeur(s) contrôlée(s), 0 écart(s)
```
Exit 0.

`npx --yes tsx scripts/blog-covers/build-bilan-2026-figures.mts --check` (03/12/2026) :

```
  OK    public/blog/images/figure-bilan-2026-court-commerce-fr.svg : conforme à la base
  OK    public/blog/images/figure-bilan-2026-court-commerce-en.svg : conforme à la base
  OK    public/blog/bilan-materiel-tennis-2026.html : bloc « figure » conforme à la base
  OK    public/blog/bilan-materiel-tennis-2026.html : bloc « tableau » conforme à la base
  OK    public/en/blog/pro-tennis-equipment-2026-review.html : bloc « figure » conforme à la base
  OK    public/en/blog/pro-tennis-equipment-2026-review.html : bloc « tableau » conforme à la base
```
Exit 0. Les sept joueurs du script (`PLAYERS`) portent les cordages, tensions et dates de FA13-FA29
(Sinner : 25/08/2026 ; les six autres : 12/11/2026), conformes au dossier.

**Ce que le script ne voit pas, vérifié à la main dans le code le 03/12/2026 :**

| Affirmation de l'article | Vérification | Résultat |
|---|---|---|
| Paliers « confortable de 20 à 24, standard de 25 à 29, ferme de 30 à 34, très ferme dès 35 » | `getStringRecommendation` : `< 20` Très confortable, `< 25` Confortable, `< 30` Standard, `< 35` Ferme, sinon Très ferme | conforme |
| Seuils 32 (« bras sensible ») et 35 ; SVG : « 35 : seuil d'alerte pour tous » / "alert threshold for everyone" | `ARM_ALERT_RCS = { sensitive: 32, standard: 35 }` ; 35 déclenche aussi pour le profil sensible | conforme, écrits en constat |
| « chaque kilo de moins retire un demi-point avant arrondi » ; « La tension, un demi-point par kilo » | `calculateRCS` : `(… + tension/24 × 0,2) × 30`, puis `× 2 − 27` → 0,5 point par kg exactement avant `Math.round` | conforme |
| « 24 kg, la tension de référence du site » | `REF_TENSION = 24` (`scripts/qa-ratings.mts`) | conforme |
| † sur RPM Team, Lynx Tour, Razor Soft (« alignée sur une mesure du laboratoire TWU ») | `string-stiffness-provenance.ts` : `status: 'appliquee'` pour les trois (280,6 ; 228,6 ; 212) ; aucune entrée pour RPM Blast, Hawk Touch, Poly Tour Rev, Poly Tour Pro | conforme |
| « Son RPM Team est le plus rigide des sept cordages (280,6 lb/in) » | 280,6 > 240 > 228,6 > 220 > 215 > 212 > 205 ; valeur † | conforme (avis dans le sens prudent, F7) |
| « Notre base a les onze Blade v10 … et les quatre Defyer » | 11 ids `wilson-blade-*-v10` ; 4 ids `wilson-defyer-*` | conforme |
| Solinco Confidential Soft « absente de notre base » | seul `solinco-confidential` existe | conforme |
| « notre base n'a que la génération précédente, la CX 200 » | `dunlop-cx-200`, `dunlop-cx-200-tour-18x20` (génération 2024, FB14) | conforme |
| Liens produit FR `/racquets/<id>`, `/tennis-strings/<id>` ; EN `/en/racquets/<id>.html`, `/en/strings/<id>.html` | les 9 ids de raquette et 7 ids de cordage cités existent dans la base | conforme |
| FAQPage JSON-LD = FAQ visible | comparaison texte normalisé, 5 questions sur 5, FR et EN | identiques |

---

#### 2. Affirmations

FR · EN : la phrase EN n'est citée que lorsqu'elle diffère en substance ; sinon « id. ».
« relu » = page rouverte le 03/12/2026 pour ce fact-check.

| # | Phrase de l'article (FR · EN) | Fait n° | Conforme | Correction demandée |
|---|---|---|---|---|
| A1 | Chapeau : « Les vainqueurs de Grand Chelem de 2026 jouent Babolat, HEAD, Yonex et Wilson » · id. | FA13, FA15, FA17, FA18, FA19, FA23 | oui | — |
| A2 | « souvent sur des cadres pro stock peints aux couleurs du modèle courant » · id. | F4 ; FA15, FA17, FA19 | oui | — |
| A3 | « les montages publiés sont en polyester, en hybride avec du boyau pour Zverev » · id. | FA13, FA14, FA16, FA17 | oui | — |
| A4 | « La nouvelle ligne qui a gagné des joueurs en cours de saison est la Wilson Defyer, sortie en juillet » · id. | FB6, FA32, FA33, FA39 | oui | — |
| A5 | « 2027 commence le 1er janvier avec la United Cup, et l'Open d'Australie se joue du 11 au 31 janvier » · id. | FB31, FB37 | oui (qualifications comprises ; le tableau précise « tableau final dès le 17 ») | — |
| A6 | « Faits relevés le 3 décembre 2026 ; le matériel de chaque joueur porte la date de sa source » · id. | §2 | oui, sauf A35 | voir C2 |
| A7 | Réserve pro stock en ouverture (« Nous ne lui prêtons jamais les caractéristiques de notre fiche du commerce ») · id. | F4 | oui | — |
| A8 | « Zverev finit l'année n° 1 mondial, rang qu'il occupe depuis le 2 novembre (ATP) » · id. | FA9, FA46 | oui | — |
| A9 | « Rybakina, n° 1 mondiale (WTA, 19/11/2026) » · id. | FA11 | oui | — |
| A10 | Tableau, Alcaraz : Open d'Australie, Finales ATP ; Pure Aero 98 ; RPM Team 1,30, 25 kg / 23 kg ; Tennisnerd, 12/11/2026 · EN 55.1/50.7 lb (25/23 kg) | FA1, FA10, FA13, FA14 | oui (conversion exacte) | — |
| A11 | Tableau, Zverev : Roland-Garros, US Open ; « moule HEAD Gravity Tour de 100 in² » ; Hawk Touch / « Babolat VS Touch (boyau) » ; tensions variables ; 12/11/2026 · id. | FA3, FA7, FA17 ; BASE `babolat-touch-vs` | oui (la source écrit « VS Touch » ; la marque Babolat est celle du produit de la base) | — |
| A12 | Tableau, Sinner : Wimbledon ; pro stock HEAD TGT 301.4 ; Hawk Touch, environ 28 kg ; Tennisnerd, 25/08 et 16/11/2026 · EN « about 62 lb (28 kg) » | FA5, FA15, FA16 | oui (61,7 lb arrondi à « about 62 ») | — |
| A13 | Tableau, Rybakina : Open d'Australie, US Open ; « Yonex VCORE (VCORE 100 selon un revendeur) » ; non publiés ; Yonex, 03/02/2026 · id. | FA2, FA8, FA18 | oui (« 100 » attribué au revendeur) | — |
| A14 | Tableau, Andreeva : Roland-Garros, Finales WTA ; Wilson Blade ; Tennis365, 07/06/2026 · id. | FA4, FA12, FA19 | oui (moule Steam, signal, non écrit) | — |
| A15 | Tableau, Nosková : Wimbledon ; « Yonex EZONE 98, selon un revendeur seulement » ; Do It Tennis, octobre 2026 · id. | FA6, FA23 (signal) | oui : signal écrit comme tel | — (voir glissance G3) |
| A16 | « Les Finales ATP se sont jouées à Turin, les Finales WTA à Indian Wells » · id. | FA10, FA12 | oui | — |
| A17 | « à l'Open d'Australie 2026, il a joué un ancien cadre plutôt que la nouvelle Speed, qui selon HEAD n'avait pas encore servi en match de tournoi (Sports Illustrated, 03/02/2026) » · id. | FA15 | oui | — |
| A18 | « Son TGT 301.4 est bâti sur l'ancienne Graphene Touch Speed MP » · id. | FA15 ; relu `?p=70689` : « based on the older Graphene Touch Speed MP rather than the current retail Speed » | oui | — |
| A19 | Légende : « Carlos Alcaraz au service en finale de la Coupe Davis, Italie–Espagne, à Bologne, le 29 novembre 2026 » · id. | §3 I4 et recoupement (Al Jazeera, 30/11/2026) ; Commons : 2026-11-29 18:51 | oui | — |
| A20 | Légende : « Jannik Sinner avec le trophée de Wimbledon, le 12 juillet 2026 » · id. | §3 I8 ; FA5 ; Commons : 2026-07-12 20:12 | oui | — |
| A21 | « Au 13/08/2026, selon Tennisnerd, qui a compté à la main, le top 100 ATP jouait Wilson (25), Yonex (25), HEAD (21), Babolat (17), Tecnifibre (7), Dunlop (4) et Diadem (1) ; par famille, Blade 14, Pure Aero 13, VCORE 12, EZONE 8, Defyer 6, Speed 3 » · id. | FA39 | oui (somme 100) | — |
| A22 | « Côté WTA (décompte du 19/08/2026), Wilson 35, Yonex 33, Babolat 13, HEAD 11, et la Blade en tête (24) » · EN « count published Aug. 19, 2026 » | FA40 (date du classement compté : introuvable) | **non (FR)** : « décompte du 19/08 » se lit comme la date du classement ; l'EN est juste | **C1** |
| A23 | « Aux Finales ATP de Turin, aucune Wilson : HEAD 3, Babolat 2, Yonex 2, Tecnifibre 1 (12/11/2026) » · id. | FA39 | oui | — |
| A24 | « L'auteur le dit : une photographie, pas un recensement » · id. | FA39 | oui | — |
| A25 | Top 50 ATP (Tennisnerd, 25/08/2026) : ALU Power 8 (une dizaine avec la Rough), 4G 7, Hawk Touch et Poly Tour Pro 6, RPM Blast 5 ; 10 sur 50 en hybride boyau ; moyenne « autour de 23,5 kg » · EN « around 52 lb (23.5 kg) » | FA41 | oui (52 lb donné par la source) | — |
| A26 | « environ 28 kg pour Sinner en Hawk Touch et pour Djokovic en hybride boyau et ALU Power Rough (25/08/2026) » · id. | FA16, FA30 ; relu `?p=68882` : « up at 28 kg », « roughly 28 kg » | oui | — |
| A27 | « 25/23 kg pour Alcaraz, qui a quitté le RPM Blast pour le RPM Team à une date inconnue » · id. | FA13, FA14 | oui | — |
| A28 | Cobolli 25 kg, Fils 24/22, Jódar 23, Medvedev 21, Tiafoe 19, Shelton 54/57 lb (24,5/25,9 kg) (12/11/2026) · EN lb puis kg | FA24-FA29 | oui (conversions EN exactes à 0,1 lb) | — |
| A29 | « Pour Cobolli, notre article d'octobre citait environ 26 kg, d'une source antérieure : deux relevés, deux chiffres » · EN « our next-gen gear article gave about 57 lb (26 kg) » | FA26 ; article FR du 01/10 relu (« environ 26 kg selon une seule source ») | oui | — |
| A30 | « Tennisnerd prévient lui-même : ne cordez pas à 28 kg parce que Sinner le fait » · EN « not to string with Hawk Touch at 28 kg just because Sinner does » | relu `?p=68882` : « Please don't read this and go string your racquet with Hawk Touch at 28 kg because Sinner does it. » | oui | — |
| A31 | Légende : « Novak Djokovic face à Jan-Lennard Struff en huitième de finale des Swiss Indoors de Bâle, le 29 octobre 2026 » · id. | §3 I3 ; Commons : description et date identiques | oui | — |
| A32 | « La « Python » est devenue la Wilson Defyer : c'était le nom du prototype (Tennisnerd), et Wilson a annoncé la Defyer le 9 juillet 2026 » · id. | FB6, FB7 | oui | — |
| A33 | « Holger Rune a quitté Babolat pour Wilson et la Defyer (Punto de Break, 22/07/2026), avec un retour annoncé pour le Canada ou Cincinnati, après une rupture du tendon d'Achille en octobre 2025 » · id. | FA33 ; relu : « switch from Babolat, where he used the Pure Aero model, to Wilson », « out of action since late October when he ruptured his Achilles tendon » (tweet du 18/10/2025 dans la page), « postponed until Canada or Cincinnati » | oui | — |
| A34 | « Karen Khachanov est revenu à son ancien cadre. … un pro stock H22 selon Tennisnerd (22/10 et 22/11/2026) : deux observations d'une même source, pas une annonce » · id. | FA32, FA34 | oui (une source datée suffit, F4 ; la nature est dite) | — |
| A35 | « Le reste de l'automne, ce sont des essais vus par Tennisnerd : Virtanen revenu à son pro stock Wilson H22, Corentin Moutet et Medjedovic avec une HEAD Speed, Cruz Hewitt, Victoria Mboko et S. Zhang avec la Defyer » · id. | FA34, FA35, FB30 (signaux) | **non** : signaux bien attribués, mais **sans date de source** (F4, F11) ; Virtanen est un retour, pas un essai | **C2** |
| A36 | Légende : « Holger Rune aux Swiss Indoors de Bâle, le 30 octobre 2026 » · id. | §3 I10 ; Commons : 2026-10-30 15:48 | oui | — |
| A37 | Définition de l'indice RCS et des paliers · id. | code (§1 ci-dessus) | oui | — |
| A38 | « Faute de caractéristiques publiées pour la raquette d'un pro, nous transposons … » · EN « Since the specs of a pro's racquet are not published » | FA15, FA17 ; relu `?p=70689` : « Tennis Warehouse claims the Speed Sinner has the same specs and mold as the racquet Sinner currently uses » | **non** (absolu contestable : un revendeur affirme publier l'équivalent pour Sinner) | **C3** |
| A39 | « puis nous recalculons à 24 kg, la tension de référence du site » · EN « 52.9 lb (24 kg) » | `REF_TENSION` | oui | — |
| A40 | Figure et tableau « Du court au commerce » : 7 joueurs, version du commerce et RA, cordage et rigidité (†), tension relevée et sa source datée, indice à sa tension et à 24 kg, palier · id. | valeurs-produit (52 OK), `--check` 0, FA13-FA29 | oui ; légende : « ce n'est pas l'indice de sa propre raquette » (F4) | — |
| A41 | « Seuils d'alerte du configurateur : 32 (bras sensible) et 35 » (titre de la figure) ; SVG « 35 : seuil d'alerte pour tous » · id. | `ARM_ALERT_RCS` ; F7 (formule de la charte) | oui, constat | — |
| A42 | « Hybride de Shelton : estimation, entre 29 (montants seuls) et 32 (travers seuls) » · id. | valeurs-produit ; `EXPECTED.shelton` | oui | — |
| A43 | « Le montage d'Alcaraz, sur la Pure Aero 98 du commerce (RA 66), donne 38 : palier très ferme, au-dessus des deux seuils d'alerte du configurateur, 32 et 35 » · id. | valeurs-produit ; `ARM_ALERT_RCS` | oui (constat, montage nommé, sans public ni conseil de santé) | — |
| A44 | « Sur la même raquette, à la même tension moyenne, le RPM Blast de Fils donne 34 : quatre points de moins, par le seul cordage » · id. | valeurs-produit (38 et 34 à 24 kg) | oui | — |
| A45 | « Medvedev et Tiafoe, à 21 et 19 kg, donnent 28 et 27, palier standard ; à 24 kg, 30, palier ferme. Sinner fait l'inverse : 31 à 28 kg, 29 à 24 kg » · id. | valeurs-produit | oui | — |
| A46 | « Absents faute de données : Zverev (… 98 in², son moule un 100), Cobolli (cordage absent de la base), Djokovic (moule et boyau non établis) et les joueuses (cordage et tension non publiés) » · id. | FA17, FA26, FA30 ; 2a « Introuvable » | oui (voir R2 pour « les joueuses ») | — |
| A47 | « Pour Tennisnerd (22/10/2026), 24 à 25 kg semblaient la norme … pas mal de joueurs entre 20 et 22 kg » · id. | FB22 (avis), FA38 | oui (titre : « Un avis, pas une mesure » ; « C'est un signal ») | — |
| A48 | Almaty : Khachanov 22,5/20,5 ; Tsitsipas 22/21 ; Rublev 26/25 ; « environ 10 kg rapportés pour Mannarino » ; « transmis par une lectrice » · EN « around 22 lb (10 kg) reported » | FB23, FB24, FB25 | oui (Mannarino attribué et « rapporté ») | — |
| A49 | « L'explication avancée (courts intérieurs plus lents, balles plus lourdes) n'est pas mesurée. C'est un signal. » · id. | FB26 | oui | — |
| A50 | « Sur notre indice, chaque kilo de moins retire un demi-point avant arrondi » · EN « each kg (about 2.2 lb) less » | `calculateRCS` | oui | — |
| A51 | « Le même site écrit (28/10/2026) que les marques veulent des polyesters souples qui gardent du contrôle » · id. | FB29 ; relu : « Brands want players on soft polys that still give good control without feeling mushy or losing tension too quickly. » | oui | — |
| A52 | « … et que Luxilon et Babolat en préparent » · EN « and that Luxilon and Babolat have some in the works » | FB21 ; relu (voir §3, Q-6 a) | **non** : rien n'établit que le cordage Luxilon soit souple | **C4** (Q-6 a) |
| A53 | « La seule nouveauté « Soft » datée de 2026 que nous ayons trouvée est la Solinco Confidential Soft (17 février), absente de notre base » · id. | FB12 ; BASE | oui | — |
| A54 | « Wilson a lancé la Blade v10 le 15 avril, en citant Aryna Sabalenka, Amanda Anisimova, Mirra Andreeva, Victoria Mboko et Jakub Menšík » · id. | FB1, FB2 | oui | — |
| A55 | « puis la Defyer, nouvelle ligne orientée effet : quatre modèles, la 98 Pro livrée le 23 juillet, les 100 à partir du 21 août » · id. | FB6, FB8 | oui (« orientée effet » = positionnement déclaré par Wilson) | — |
| A56 | « HEAD a renouvelé l'Extreme (16 juillet), Yonex a lancé la gamme MUSE (fin avril), Prince ses nouvelles Tour (autour de Roland-Garros) » · id. | FB10, FB4, FB5 | oui | — |
| A57 | « Notre base a les onze Blade v10, dont la Blade 98 16 × 19 v10, et les quatre Defyer, pas encore les autres » · id. | BASE ; FB « Absents » | oui | — |
| A58 | Calendrier de janvier 2027 (United Cup 1er-10, Perth et Sydney ; Hong Kong 2-10 « selon un calendrier tiers » ; Brisbane 3-10, WTA 500 et ATP 250, Queensland Tennis Centre ; Auckland WTA 4-10, ATP 11-16, Manuka Doctor Arena ; Adélaïde et Hobart semaine du 11 ; Open d'Australie 11-31, tableau final dès le 17, finales les 30 et 31) · id. | FB31-FB37 | oui (Hong Kong : signal attribué) | — |
| A59 | « Calendriers au 3 décembre 2026 ; celui de la WTA, arrêté au 1er octobre, est « sujet à changement » » · id. | FB32 | oui | — |
| A60 | « À Brisbane, la WTA annonce Rybakina, Iga Świątek et Naomi Osaka (20/11/2026), et Tennis Uptodate y annonce Zverev (17/10/2026) » · id. | FB33, FB34 | oui (le « n° 1 » prématuré de Tennis Uptodate n'est pas repris) | — |
| A61 | « La balle de l'Open d'Australie reste une Dunlop, sous contrat jusqu'en 2028 au moins, sans changement annoncé pour 2027 » · id. | FB40 | oui (absence datée par le contexte ; voir G21) | — |
| A62 | « le tournoi a confirmé en septembre que le format en cinq sets reste » · id. | FB39 | oui | — |
| A63 | « la nouvelle gamme Dunlop CX, annoncée pour début janvier 2027 (Tennisnerd, 27/10/2026, d'après Dunlop et les revendeurs), dont les caractéristiques ne sont pas toutes définitives ; notre base n'a que la génération précédente, la CX 200 » · id. | FB14, FB15 ; BASE | oui | — |
| A64 | Attentes et rumeurs (Tennisnerd, 28/10/2026) : HEAD Radical au premier trimestre ; Percept de 97 à 98 in² ; TFight renouvelée ; Wilson RF mise à jour · id. | FB16, FB17, FB18, FB19 | oui | — |
| A65 | … « un moule signature Sinner chez HEAD » rangé parmi les rumeurs du 28/10 · EN « a Jannik Sinner signature mould from HEAD » | FB19 ; 2a §6 (Q15) ; relu `?p=70689` (16/11/2026) : « HEAD has launched the Speed Sinner, a special edition of its Speed racquet built around Jannik Sinner. » | **non** : la source du 16/11, déjà citée par l'article, rapporte un lancement par HEAD | **C5** |
| A66 | … « un prototype Babolat de 100 in² en 18 × 18, le PP01 » rangé parmi les attentes et rumeurs « (28/10/2026) » · id. | FB20 (03/10/2026) ; relu (voir §3, Q-6 b) | **non** : date et nature fausses (prototype déjà en main de joueurs, source du 03/10) | **C6** (Q-6 b) |
| A67 | « Pour l'auteur, 2027 sera « une année de raquettes de contrôle » : une prévision » · id. | FB28 | oui | — |
| A68 | « Sinner, absent des Finales ATP sur blessure » · id. | FA10 | oui | — |
| A69 | « Aucune source ne dit s'il a joué la Speed 2026 en tournoi depuis janvier » · EN « No source says whether … » | FA15 (« peinture de fin de saison : introuvable » ; head.com refusé, 429) ; relu `?p=70689` : ne dit pas la peinture | **non** : un « introuvable » écrit comme un fait négatif absolu | **C7** |
| A70 | « au 3 décembre 2026, aucun changement de marque de raquette n'est annoncé officiellement pour 2027 » · id. | FB44 | oui (absence datée ; voir G22) | — |
| A71 | « En janvier 2026, 40 °C étaient annoncés le jour du quart de finale Zverev–Learner Tien, joué toit fermé » · EN « 40 °C (104 °F) » | FB43 | oui | — |
| A72 | Échelle de stress thermique de 1 à 5 ; « à 5, le jeu s'arrête sur les courts extérieurs et les toits des trois arènes se ferment (protocole 2026, celui de 2027 n'est pas publié) » · id. | FB42 | oui (l'AO-HSS n'est pas mêlée au WBGT de l'ATP) | — |
| A73 | « sur une Pure Aero 98 à 24 kg, 38 avec le RPM Team, 34 avec le RPM Blast. La tension, un demi-point par kilo » · id. | valeurs-produit ; `calculateRCS` | oui | — |
| A74 | « Se transpose / Ne se transpose pas » ; « changez de cordage avant de jouer sur la tension si l'indice dépasse la fermeté que vous cherchez » · id. | F4 ; F7 (condition = préférence de fermeté, pas un état de santé) | oui | — |
| A75 | FAQ 1 (visible et JSON-LD) : « Souvent non : Sinner joue un pro stock HEAD TGT 301.4 (Tennisnerd, 16/11/2026), Zverev un moule Gravity Tour de 100 in² quand la Gravity Tour de notre base est un 98 in² (12/11/2026). Les caractéristiques de ces cadres ne sont pas publiées. » · id. | FA15, FA17 | oui, sauf la dernière phrase | **C3** |
| A76 | FAQ 2 : « Dans les relevés de Tennisnerd d'août et de novembre 2026, de 19 kg (Tiafoe) à environ 28 kg (Sinner, Djokovic) ; moyenne du top 50 ATP autour de 23,5 kg (25/08/2026). Ce sont des réglages de pros, pas des conseils. » · EN lb puis kg | FA16, FA28, FA30, FA41 ; relu `?p=68882` : minimum 19 kg (Tiafoe), maximum 28 kg (Sinner, Djokovic) ; relevé du 12/11 : de 19 à 25,9 kg | oui (portée bornée aux relevés d'août et de novembre) | — (R1) |
| A77 | FAQ 3 : « Un pro stock HEAD TGT 301.4, bâti sur l'ancienne Graphene Touch Speed MP (Tennisnerd, 16/11/2026), cordé en Hawk Touch autour de 28 kg (25/08/2026). HEAD vend au public la Speed MP : ce n'est pas son cadre. » · id. | FA15, FA16 | oui | — (R4, suite de C5) |
| A78 | FAQ 4 : saison 2027 (United Cup le 1er, Brisbane dès le 3, Auckland dès le 4 ; Open d'Australie du 11 au 31) · id. | FB31, FB33, FB35, FB37 | oui | — |
| A79 | FAQ 5 : « Au 3 décembre 2026, seule la nouvelle gamme Dunlop CX a une date, début janvier. Une HEAD Radical, une Yonex Percept de 98 in² et une Tecnifibre TFight renouvelée sont attendues selon Tennisnerd, sans annonce de la marque. » · id. | FB14, FB16, FB17, FB18 | oui (la Speed Sinner, « coming soon », n'a pas de date : la phrase reste vraie après C5) | — |
| A80 | Transparence FR : « aucun joueur cité ne recommande Tennis String Advisor ni un produit » · EN « no player named here is presented as recommending Tennis String Advisor or any product » | charte §1 ; FA32 (Rune et Kouamé « new ambassadors » de Wilson), FB2 (joueurs cités par Wilson au lancement de la Blade v10) | **non (FR)** : affirme un fait faux (des joueurs cités sont ambassadeurs de marque) ; l'EN est juste ; FR ≠ EN | **C8** |
| A81 | « Décomptes et relevés : des photographies à une date, pas des statistiques officielles » · id. | FA39-FA41 | oui | — |
| A82 | « Il décrit la fermeté d'un montage, pas son effet sur un bras ; si une douleur persiste, consultez un professionnel de santé » · id. | F7 (négation, renvoi au professionnel) | oui | — |
| A83 | Sources consultées : URL, dates de page, « Pages consultées le 3 décembre 2026 » · id. | §2a, §2b | oui | — (R3) |
| A84 | Meta, og et twitter : « Montages du commerce chiffrés » / "with the RCS index of their retail setups" ; `og:image:alt` « Elena Rybakina … sur le gazon de Wimbledon, en juillet 2026 » | tableau publié ; §3 I1 | oui | — |
| A85 | Carte d'index FR : « Ce que les vainqueurs ont joué, qui a changé de cadre, les tendances datées et le calendrier de janvier 2027 ; sept montages de pros transposés … » · carte EN id. | article | oui | — |
| A86 | Lien entrant FR `actualite-materiel-tennis-2026-guerre-du-spin` : « La suite, pour Rune, Khachanov et la « Python » : notre bilan matériel de la saison 2026. » | A32-A34 | oui | — |
| A87 | Lien entrant FR `nouveautes-equipement-tennis-2025-2026` : « Ce qu'il en est resté pour Alcaraz, Sinner et Rune, et ce qu'annonce l'Open d'Australie 2027 : … » (après les cartes Alcaraz, Sinner, Raducanu, Rune) | A10, A12, A17, A33, A58 | oui (Raducanu non nommée : Q-5) | — |
| A88 | Lien entrant FR `analyse-setups-atp-top-20` : « Ce qui a changé dans les sacs en 2026, des vainqueurs aux changements de cadre de la saison : … » ; FR `materiel-next-gen-…` : « Des vainqueurs aux changements de cadre, le matériel de toute la saison est dans notre bilan … » | article | oui | — |
| A89 | Lien entrant EN `next-gen-tennis-racquets-…` : « from the Grand Slam champions' setups to the year's racquet switches » ; EN `tennis-strings-heat-tension` : « Next up is Melbourne in January, with its own heat scale: what to expect from the 2027 Australian swing. » | A10-A15, A32-A35 ; FB42 | oui | — |

**89 affirmations vérifiées (FR et EN), dont 81 conformes et 8 à corriger.** Aucune spec de fiche
n'est prêtée à un cadre joué ; chaque cadre porte la réserve pro stock (ouverture, légende de la
figure, « Transparence et limites ») ; les décomptes sont écrits « au JJ/MM/2026, selon Tennisnerd »
(sauf la nuance de C1) ; aucun signal n'est écrit comme un fait (sauf A65 et A66, qui inversent le
problème : un fait et un prototype rangés parmi les rumeurs) ; F5, F6 et F7 respectés.

##### Corrections demandées

Chaque correction vaut pour le FR **et** l'EN quand les deux portent la phrase, JSON-LD compris.

- **C1** (FR seulement) — « Côté WTA (décompte du 19/08/2026) » → « Côté WTA (décompte publié le
  19/08/2026) ». Fait : FA40 (la page ne date pas le classement compté). L'EN dit déjà « count
  published Aug. 19, 2026 ».
- **C2** — « Le reste de l'automne, ce sont des essais vus par Tennisnerd : » → « Le reste de
  l'automne, ce sont des essais et des retours vus par Tennisnerd (22/10 et 22/11/2026) : ». EN :
  « The rest of the autumn was testing, as spotted by Tennisnerd: » → « The rest of the autumn
  brought tests and returns, as spotted by Tennisnerd (Oct. 22 and Nov. 22, 2026): ». Faits : FA34,
  FA35, FB30 ; règles F4 et F11 (une date de source par matériel de joueur).
- **C3** — (a) « Faute de caractéristiques publiées pour la raquette d'un pro » → « Faute de
  caractéristiques publiées par les marques pour la raquette d'un pro » ; EN « Since the specs of a
  pro's racquet are not published » → « Since brands do not publish the specs of a pro's racquet ».
  (b) FAQ 1, visible **et** JSON-LD : « Les caractéristiques de ces cadres ne sont pas publiées. » →
  « Les marques ne publient pas les caractéristiques de ces cadres. » ; EN « The specs of these
  frames are not published. » → « Brands do not publish the specs of these frames. » Motif :
  Tennisnerd (16/11/2026, relu) rapporte que Tennis Warehouse affirme que la Speed Sinner a « the
  same specs and mold as the racquet Sinner currently uses » ; HEAD ne le dit pas (« as close as
  possible »). Faits : FA15, FA17, 2a §6 (Q15).
- **C4 (Q-6 a)** — « … que les marques veulent des polyesters souples qui gardent du contrôle, et
  que Luxilon et Babolat en préparent. » → « … que les marques veulent des polyesters souples qui
  gardent du contrôle, que Babolat prépare un cordage plus souple et que Luxilon a un nouveau
  cordage en route, sans en dire la nature. » EN : « … and that Luxilon and Babolat have some in
  the works. » → « …, that Babolat has a softer string in the works, and that Luxilon has a new
  string on the way, without saying what kind. » Faits : FB21, FB29 (relus). Ne pas reprendre la
  suite de la phrase Babolat (« should be more arm-friendly ») : F7.
- **C5** — Retirer « un moule signature Sinner chez HEAD » de la liste des attentes et rumeurs du
  28/10, et écrire à la place, à part : « Le 28/10, Tennisnerd évoquait un « moule signature
  Sinner » chez HEAD ; le 16/11, il rapporte que HEAD a lancé la Speed Sinner, une édition spéciale
  de la Speed, affichée à 299 $ et « bientôt disponible » aux États-Unis, sans date : la marque
  promet d'approcher le montage du joueur « d'aussi près que possible », sans dire que c'est son
  cadre. Notre base ne l'a pas encore. » EN : « On Oct. 28, Tennisnerd mentioned a "Jannik Sinner
  signature mould" from HEAD; on Nov. 16, it reported that HEAD has launched the Speed Sinner, a
  special edition of the Speed, listed at $299 and "coming soon" in the US, with no date: the brand
  promises to get you "as close as possible" to his setup, without saying it is his frame. It is not
  in our database yet. » Faits : FB19 ; 2a §6 (Q15, Tennisnerd 16/11/2026 : 299 USD, « coming
  soon ») ; extraits relus le 03/12 (§3 ci-dessous). Aucune spec de la Speed Sinner (304 g, 324 mm,
  22 mm) ne doit être prêtée au cadre de Sinner (F4) ; le « même moule » est une affirmation de
  revendeur, à ne pas écrire comme un fait. La FAQ 5 reste vraie (la Speed Sinner n'a pas de date).
- **C6 (Q-6 b)** — Retirer « un prototype Babolat de 100 in² en 18 × 18, le PP01 » de la liste
  « attente ou rumeur (28/10/2026) », et écrire à part : « Babolat, lui, a déjà un prototype entre
  les mains de joueurs comme Diego Dedura-Palomero et Hugo Blanchet : le PP01, 100 in² en
  18 × 18, sans date de sortie (Tennisnerd, 03/10/2026). » EN : « Babolat already has a prototype in
  the hands of players such as Diego Dedura-Palomero and Hugo Blanchet: the PP01, a 100 sq in, 18x18
  frame, with no release date (Tennisnerd, Oct. 3, 2026). » Fait : FB20 (relu).
- **C7** — « Aucune source ne dit s'il a joué la Speed 2026 en tournoi depuis janvier. » → « Nous
  n'avons trouvé aucune source qui dise s'il a joué la Speed 2026 en tournoi depuis janvier. » EN :
  « No source says whether he has played the Speed 2026 in a tournament since January. » → « We
  found no source saying whether he has played the Speed 2026 in a tournament since January. »
  Fait : FA15 (introuvable ; head.com refusé, 429).
- **C8** (FR seulement) — « Aucun lien rémunéré, et aucun joueur cité ne recommande Tennis String
  Advisor ni un produit. » → « Aucun lien rémunéré, et aucun joueur cité n'est présenté comme
  recommandant Tennis String Advisor ni un produit. » Faits : charte §1 ; FA32 (« new ambassadors
  for the brand »), FB2. Aligne le FR sur l'EN.

##### Recommandations (non bloquantes)

- **R1** — FAQ 2 : la fourchette « de 19 à 28 kg » est juste pour les relevés d'août et de novembre,
  mais l'article cite plus haut « environ 10 kg rapportés pour Mannarino » (Almaty, 22/10). Un lecteur
  peut y voir une contradiction ; ajouter, si la longueur le permet : « (un relevé d'Almaty, en
  octobre, rapporte environ 10 kg pour Mannarino) ».
- **R2** — « et les joueuses (cordage et tension non publiés) » → « et les trois lauréates
  (cordage et tension non publiés) » : le cordage de Sabalenka à Roland-Garros 2026 est publié par
  Luxilon (FA20), même si elle n'est pas dans le tableau.
- **R3** — Trois sources de la liste ne soutiennent aucune phrase : Tennis Connected, « atelier de
  cordage de Wimbledon » (FA43, volontairement non repris, et le seul lien qui renvoie à des
  chiffres de cordeurs 2026) ; ausopen.com, « les courts » (FB41) ; Tennisnerd `?p=70289`, « Blade
  100 Pro v10 » (moule d'Andreeva, signal non écrit). Je recommande de retirer au moins la première.
- **R4** — Après C5, la FAQ « Quelle raquette joue Jannik Sinner ? » peut ajouter une phrase sur la
  Speed Sinner, dans les mêmes termes (attribuée, sans spec prêtée au cadre du joueur), visible et
  JSON-LD ensemble.
- **R5** (dossier, pour l'orchestrateur) — FB20 du §2b dit « prototype montré par Babolat à Lyon » :
  la page du 03/10/2026 ne parle pas de Lyon ; Lyon vient de la page du 28/10/2026. Sans effet sur
  l'article, qui ne dit pas « Lyon ». FB19 (rumeur d'un « moule signature Sinner ») et la ligne
  Sinner du tableau Q15 du §2a (Speed Sinner, 16/11) décrivent probablement le même produit sans
  que le dossier les relie.

---

#### 3. Réponse à Q-6 (de `tsa-redacteur`)

Pages rouvertes le 03/12/2026 ; extraits tels que l'outil de lecture les a restitués de la page.

**(a) « Luxilon et Babolat en préparent » (des polyesters souples) : non établi pour Luxilon.**

Tennisnerd, « Tennis Racquets in 2027 and Beyond », https://www.tennisnerd.net/?p=70210, daté du
28/10/2026 :
- dans la liste « The Big Trends: Comfort, Softer Polys and Staying Injury-Free », point « Softer
  polyester strings. » : « Brands want players on soft polys that still give good control without
  feeling mushy or losing tension too quickly. » ;
- sous « New Strings and Shoes for 2027 », rubrique « Luxilon » : « Luxilon has a new string on the
  way, and I'm curious about it. » ; « When Luxilon releases a new string, it's a big deal, because
  they don't release many. » L'auteur dit en avoir essayé un prototype ; **la page ne dit pas que ce
  cordage est souple** ;
- pour Babolat : « Babolat already has RPM Blast and RPM Team as firmer control strings, … » puis
  « It's softer and should be more arm-friendly. » : seul le cordage Babolat est dit plus souple.

Verdict : le « en » est faux pour Luxilon. Correction **C4**. La seconde moitié de la phrase Babolat
(« arm-friendly ») est une allégation de tiers : elle ne s'écrit pas (F7).

**(b) PP01 rangé sous « (28/10/2026) » parmi les attentes et rumeurs : date et nature à corriger.**

- Tennisnerd, https://www.tennisnerd.net/?p=69758, daté du 03/10/2026 (J. Eriksson) : « The prototype
  is currently called the Babolat PP01 » ; « The PP01 has a 100 sq inch head and an 18×18 string
  pattern » ; « You might already have spotted this unusual-looking racquet in the hands of players
  such as Diego Dedura-Palomero and Hugo Blanchet ». Aucune date de sortie ; Lyon n'est pas nommé.
- L'article du 28/10/2026 (`?p=70210`) parle bien du PP01 (rubrique « The Babolat PP01 » sous
  « Where Is Pro Tennis Heading? »), comme « a future-looking racquet », avec « a bit more power from
  its 100 sq. in. head », au retour d'un séjour au siège de Babolat à Lyon ; il **ne l'appelle pas
  prototype et ne donne pas le plan 18 × 18**.

Verdict : « prototype » et « 18 × 18 » viennent de la page du 03/10/2026 ; et le PP01 n'est ni une
attente ni une rumeur, puisque des joueurs le jouent déjà. Il sort de la liste datée du 28/10 et
reçoit sa propre phrase datée du 03/10/2026 : correction **C6**. La liste des sources porte déjà
« Babolat PP01 (03/10/2026) ».

---

#### 4. Crédits photo

Comparaison, pour chaque photo, de la légende et du crédit affichés (FR, EN), de la ligne de
`public/blog/images/CREDITS.md` et du §3 du dossier ; champs relus par l'API Commons le 03/12/2026.

| Fichier | Légende FR / EN | Crédit affiché (FR · EN) | `CREDITS.md` | Page Commons (API, 03/12/2026) | §3 | Conforme |
|---|---|---|---|---|---|---|
| `couverture-bilan-materiel-2026.webp` (1200 × 630) | « Photo : Elena Rybakina aux Championnats de Wimbledon, le 4 juillet 2026. » / « Photo: … July 4, 2026. » (commence par « Photo », charte §4) | « danielcooper850 (Daniel Cooper) / Wikimedia Commons, licence CC BY-SA 4.0 [lien deed.fr], recadrée » · « … licensed CC BY-SA 4.0 [lien], cropped » ; lien vers la page du fichier | auteur « danielcooper850 (Daniel Cooper, Flickr ; champ auteur … « danielcooper850 ») », CC BY-SA 4.0, page, recadrage 1200 × 630 | Artist « danielcooper850 » ; CC BY-SA 4.0 ; 2026-07-04 13:24:15 ; FlickreviewR passé le 06/07/2026 | I1 | oui |
| `bilan-2026-alcaraz-coupe-davis.webp` (800 × 1333) | « … au service en finale de la Coupe Davis, Italie–Espagne, à Bologne, le 29 novembre 2026 » / « … Davis Cup final between Italy and Spain, Bologna, November 29, 2026 » | « Asdalol / Wikimedia Commons, CC0, recadrée » · « … CC0, cropped » (CC0 : aucun lien exigé) | Asdalol, CC0, page, recadrage portrait, lieu recoupé | Artist « Asdalol » ; CC0 ; 2026-11-29 18:51:26 ; lieu absent de la page (recoupé : Al Jazeera, 30/11/2026) | I4 + recoupement | oui |
| `bilan-2026-sinner-wimbledon.webp` (800 × 1333) | « … avec le trophée de Wimbledon, le 12 juillet 2026 » / « … July 12, 2026 » | « Daniel Cooper / Wikimedia Commons, licence CC BY-SA 4.0 [lien], recadrée » · « … cropped » | « Daniel Cooper (Flickr) », CC BY-SA 4.0, fichier déjà recadré sur Commons (« Cropped »), recadrage léger 823 × 1372 puis 800 × 1333 | Artist « Daniel Cooper » (lien vers le compte Flickr 203620772@N07, le même que « danielcooper850 » de la couverture) ; CC BY-SA 4.0 ; 2026-07-12 20:12 ; modèle `{{Cropped}}` | I8 | oui. Les deux crédits du même photographe diffèrent de forme, mais chacun reprend le champ auteur de sa page |
| `bilan-2026-djokovic-bale.webp` (1200 × 800) | « … face à Jan-Lennard Struff en huitième de finale des Swiss Indoors de Bâle, le 29 octobre 2026 » / id. | « Peter Arnold / Wikimedia Commons, licence CC BY-SA 4.0 [lien], recadrée » · « … cropped » | Peter Arnold (`attribution=Peter Arnold`), CC BY-SA 4.0, page, recadrage 1200 × 800 | Artist « Skyscraper2010 », Attribution « Peter Arnold » ; CC BY-SA 4.0 ; description « … in the round of 16 at Swiss Indoors Basel on 29 October 2026 » | I3 | oui |
| `bilan-2026-rune-bale.webp` (1200 × 800) | « Holger Rune aux Swiss Indoors de Bâle, le 30 octobre 2026 » / id. | « Peter Arnold / Wikimedia Commons, licence CC BY-SA 4.0 [lien], recadrée » · « … cropped » | Peter Arnold (`author=Peter Arnold`), CC BY-SA 4.0, page, recadrage 1200 × 800 | Artist « Skyscraper2010 », Attribution « Peter Arnold » ; CC BY-SA 4.0 ; 2026-10-30 15:48:12 | I10 | oui |

Les `alt` décrivent ce que montrent les images (couverture et Rune regardées : raquette rouge,
tenue blanche et visière ; tenue bleu clair, bandeau blanc). Aucun joueur n'est présenté comme
recommandant un produit ; aucune marque de raquette lisible sur la photo de Rune. Le graphique a sa
ligne dans `CREDITS.md`.

---

#### 5. Test de glissance

| # | Affirmation contestable | Par qui | Défense (fait n°) ou « sans défense » |
|---|---|---|---|
| G1 | Les vainqueurs jouent « souvent » des pro stock peints aux couleurs du modèle courant | fabricant | F4 ; FA15 (Sinner), FA17 (Zverev), FA19 (Andreeva, signal) |
| G2 | Sinner n'a pas joué la Speed 2026 à l'Open d'Australie ; son cadre est un TGT 301.4 | fabricant (HEAD) | FA15 : HEAD cité par SI (03/02/2026) ; Tennisnerd (16/11/2026, relu) |
| G3 | Nosková en EZONE 98 | fabricant, lecteur | FA23 : revendeur seul, écrit « selon un revendeur seulement » ; défense faible mais honnête |
| G4 | Zverev joue un moule de 100 in², pas la Gravity Tour 98 de la base | fabricant, lecteur | FA17 (Tennisnerd, 12/11/2026) |
| G5 | Khachanov est revenu à son ancien cadre après la Defyer | fabricant (Wilson), joueur | FA34 : deux observations datées, nature dite (« pas une annonce ») |
| G6 | Moutet et Medjedovic avec une HEAD Speed ; essais Defyer | fabricants | FA35, FB30 : signaux attribués ; **dates à ajouter (C2)** |
| G7 | Aux Finales ATP, aucune Wilson | fabricant (Wilson) | FA39 (décompte daté du 12/11/2026) |
| G8 | Tensions des pros (19 à 28 kg ; Cobolli 25 ou 26) | cordeur, joueur | FA14-FA30, FA41 ; les deux chiffres de Cobolli sont dits |
| G9 | Mannarino à environ 10 kg | cordeur | FB25 : une source, « rapportés » |
| G10 | « Chaque kilo de moins retire un demi-point » | lecteur | `calculateRCS` (exact avant arrondi) |
| G11 | Montage d'Alcaraz transposé : 38, très ferme, au-dessus des deux seuils | fabricant (Babolat), cordeur | valeurs-produit, `ARM_ALERT_RCS` ; la légende dit que ce n'est pas l'indice de sa raquette ; constat sans conseil (F7) |
| G12 | RPM Team « le plus rigide des sept cordages » (280,6 lb/in) | fabricant (Babolat) | BASE, valeur † alignée sur TWU ; avis dans le sens prudent (F7) |
| G13 | « Quatre points de moins, par le seul cordage » | cordeur | valeurs-produit (38 et 34, même raquette, 24 kg) |
| G14 | Tensions plus basses chez les pros | cordeur | FB22, FB26 : écrit comme un avis et un signal |
| G15 | « Luxilon et Babolat en préparent » (des polyesters souples) | fabricant (Luxilon) | **sans défense** → C4 |
| G16 | Defyer « nouvelle ligne orientée effet » | fabricant | FB6, FB8 : positionnement déclaré par Wilson |
| G17 | « Un moule signature Sinner » rangé parmi les rumeurs | fabricant (HEAD) | **sans défense** au 03/12 : Tennisnerd (16/11) rapporte le lancement de la Speed Sinner → C5 |
| G18 | PP01 rangé parmi les rumeurs du 28/10 | fabricant (Babolat) | **sans défense** tel qu'écrit → C6 |
| G19 | « Faute de caractéristiques publiées » ; « ne sont pas publiées » | revendeur, lecteur | défense partielle (FA15, FA17) : vraie pour les marques, contestée par un revendeur pour Sinner → C3 |
| G20 | « Aucune source ne dit » si Sinner a joué la Speed 2026 | lecteur, fabricant | défense partielle (FA15, introuvable) ; absolu → C7 |
| G21 | Balle Dunlop « sans changement annoncé pour 2027 » | fabricant | FB40 : rien trouvé ; contrat jusqu'en 2028 au moins (source de 2023, datée dans les sources) |
| G22 | « Au 3 décembre 2026, aucun changement de marque de raquette n'est annoncé officiellement pour 2027 » | joueur, fabricant | FB44 : rien trouvé ; absence datée |
| G23 | « Aucun joueur cité ne recommande … un produit » (FR) | fabricant, lecteur | **sans défense** : des joueurs cités sont ambassadeurs (FA32, FB2) → C8 |
| G24 | Identité d'Alcaraz sur la photo de Bologne | lecteur | §3, recoupement de présence et de coiffure (Al Jazeera, ATP, Punto de Break), pas du visage ; légende sans barbe ni match précis |
| G25 | Rupture du tendon d'Achille de Rune, octobre 2025 | médecin, lecteur | FA33, relu (« out of action since late October when he ruptured his Achilles tendon » ; tweet du 18/10/2025) ; fait sur le joueur, aucun lien avec le matériel |
| G26 | « Il décrit la fermeté d'un montage, pas son effet sur un bras » ; « bras sensible » dans la légende des seuils | médecin | F7 : négation, seuil en constat (formule de la charte), renvoi au professionnel de santé ; aucun « arm-friendly », aucun « injury-free », aucun effet du palier sur le bras |

**26 affirmations contestables, 4 sans défense (G15, G17, G18, G23), 2 à défense partielle
(G19, G20) ; toutes ont leur correction (C3 à C8).**

---

#### 6. Ce qui n'est pas vérifié, et pourquoi

- Le visage des joueurs sur les photos n'est pas identifié : seules la page Commons et les
  recoupements de présence du §3 tiennent les légendes.
- head.com, Dunlop et usopen.org restent fermés (429, 403, ECONNRESET au 03/12) : les faits qui en
  dépendent viennent de la presse, comme l'écrit le dossier.
- Les autres faits du §2 n'ont pas été rouverts : ils l'ont été le jour même par les pigistes A et B,
  avec extraits ; seuls les cinq points de doute ci-dessus ont justifié une nouvelle lecture.

---

### 5b. Fact-check de la passe post-#185 (circuit court) — 04/12/2026

> `tsa-pigiste`, 04/12/2026. Circuit court : les phrases modifiées par le commit 7862df0 et leur voisinage
> immédiat, FR et EN. Worktree `C:\Users\plene\Documents\_wt\redac-bilan-2026-suite`, branche
> `agent/redaction/bilan-2026-fiches-185`, HEAD `7862df0`. Lu : `git show 7862df0` (introduction, « Nouvelles
> franchises », « Les sorties annoncées pour début 2027 », FAQ visible et JSON-LD, ligne des sources de la base),
> FB45 à FB50, Q-8 et Q-9, journal du 04/12. Base relue : `src/data/racquets-database.ts` (id, variantes, 162 fiches)
> et `src/data/racquet-additions-provenance.ts` (sources par champ, note `N_CX`). Pages ouvertes : FB51 à FB58 (§2b,
> « Vérifications du pigiste, 04/12/2026 »). Aucune page HTML modifiée ; seul ce dossier l'est.

**Conclusion : 3 corrections (C9 à C11) et 1 recommandation (R-Q9).** A-N1, A-N2, A-N3, A-N5 et A-N6 sont
conformes ; A-N4 est conforme pour les États-Unis et **introuvable pour l'Europe** (C9). C10 répare une balise de
l'EN ; C11 applique F11 aux dates, puisque l'article est en ligne. Aucune valeur produit nouvelle :
`redaction:valeurs` 52 contrôlées, 0 écart. Aucune allégation de santé, aucun lien commercial ajouté.

#### 1. Affirmations nouvelles (A-N1 à A-N6)

| # | Phrase (FR · EN) | Ce qui a été vérifié | Source, date de lecture, extrait | Verdict | Correction |
|---|---|---|---|---|---|
| A-N1 | « depuis le 4 décembre 2026, elle a aussi les sept Extreme de 2026, les cinq MUSE et les quatre Tour de 2026 » · "since December 4, 2026, it also has the seven 2026 Extremes, the five MUSE models and the four 2026 Tours" | Base : 7 `head-extreme-*-2026` (l. 182 à 278), 5 `yonex-muse-*` (l. 1318 à 1382), 4 `prince-tour-*-2026` (l. 697 à 745), une occurrence par id ; aucune autre fiche de ces gammes millésimée 2026 (`head-extreme-standard` et `head-extreme-tour-mp` sont sans millésime) ; 22 entrées `addedOn: '2026-12-04'` dans la provenance ; 162 fiches. Date : commit a221531 (04/12/2026, 09 h 23), fusion de la #185 3446754 (04/12/2026, 11 h 17). Gammes complètes : recoupées hors base | BASE, lue le 04/12/2026 ; FB56 (TW US, sept Extreme 2026 : « the HEAD Extreme returns in 2026 ») ; FB4 (Yonex, L0, cinq MUSE) ; FB5 (Tennisnerd : « The new range includes four frames: ») | conforme | — |
| A-N2 | Liens « Extreme » → `head-extreme-mp-2026`, « MUSE » → `yonex-muse-100`, « Tour » → `prince-tour-98-2026`, « CX 200 16 × 19 (2027) » → `dunlop-cx-200-16x19-2027` ; lien `dunlop-cx-200` gardé · EN `/en/racquets/<id>.html` | Les quatre id existent, une occurrence chacun (variantes « MP (2026) », « 100 », « 98 (2026) », « 200 16x19 (2027) ») ; en production, les huit URL FR et EN répondent 200 avec le bon titre | BASE ; production, 04/12/2026 vers 11 h 35 (§2b) | conforme | — (ancre de gamme vers un modèle : un lien par gamme, choix documenté au journal) |
| A-N3 | « dont la sortie mondiale est annoncée pour début janvier 2027 (Tennisnerd, 27/10/2026, d'après Dunlop et les revendeurs) » · "whose global release is announced for early January 2027 (Tennisnerd, Oct. 27, 2026, citing Dunlop and retailers)" | Tennisnerd relu | FB57, 04/12/2026 : « The official global release date for the Dunlop CX 2027 racquet line begins in early January 2027. » | conforme | — (« d'après Dunlop et les revendeurs » est inchangé depuis A63, validé le 03/12 : la page qualifie la date d'« official » et appuie la gamme sur « Retailer listings and Dunlop's official information ») |
| A-N4 | Corps : « Elle était pourtant déjà en stock chez Tennis Warehouse, aux États-Unis et en Europe, le 4 décembre 2026 » ; FAQ visible et JSON-LD : « le 4 décembre, elle était déjà en stock chez Tennis Warehouse (États-Unis et Europe) » · EN id. | États-Unis : les six fiches CX 2027 de TW US rouvertes, stock relevé taille par taille ; Europe : hôte refusé, non lu | FB51, 04/12/2026, 11 h 34 à 11 h 37 : « In Stock: 4+ », « In Stock: 4 » (CX 200 16x19) ; six fiches sur six en stock, 18 tailles de manche sur 19 ; FB52 : Tennis Warehouse Europe consigné dans `refused-hosts.json` (406, 10/10/2026), aucune requête | **États-Unis : conforme. Europe : introuvable** | **C9** |
| A-N5 | « notre base a ajouté ce jour-là six de ses modèles, dont la CX 200 16 × 19 (2027), à côté de la génération précédente, la CX 200 » · id. | 6 `dunlop-cx-*-2027` (l. 1901 à 1981), tous `addedOn: '2026-12-04'` ; sept modèles annoncés (FB14, FB15) ; CX 200 OS 2027 sans fiche (FB50) ; `dunlop-cx-200` est la CX 200 de 2024 (commentaire de la base : « génération exacte de la fiche (CX 200 2024, code CX200-24) ») | BASE ; FB14, FB15, FB57 | conforme | — |
| A-N6 | Ligne des sources de la base : « fiches des HEAD Extreme et Prince Tour de 2026, des Yonex MUSE et des Dunlop CX de 2027 ajoutées le 4 décembre 2026, d'après les fiches produit de Tennis Warehouse (États-Unis et Europe), les mesures de son laboratoire (Tennis Warehouse University) et les pages de Yonex, consultées ce jour-là » · id. | Provenance : extraits L2 TW US et TWE pour les 22 fiches ; 14 extraits L1 TWU (RA et swingweight des Extreme Pro, MP, MP XL et des quatre Tour) ; 25 extraits L0 de www.yonex.com (MUSE) ; en-tête « pages lues le 04/12/2026 » | BASE (`racquet-additions-provenance.ts`), lue le 04/12/2026 | conforme sur le fond : la ligne décrit ce que la provenance consigne ; **balise EN cassée** | **C10** ; signal F9 au point 4 |

#### 2. Corrections demandées

Chaque correction vaut pour le FR et l'EN quand les deux portent la phrase. Le texte de la FAQ visible et celui du
JSON-LD `FAQPage` restent identiques mot pour mot (`audit:jsonld`).

- **C9** (A-N4) — retirer l'Europe, que rien d'ouvert ne soutient (FB52) ; garder les États-Unis (FB51).
  - FR, corps (« Les sorties annoncées pour début 2027 ») : « Elle était pourtant déjà en stock chez Tennis
    Warehouse, aux États-Unis et en Europe, le 4&nbsp;décembre 2026&nbsp;; » → « Elle était pourtant déjà en stock
    chez Tennis Warehouse aux États-Unis le 4&nbsp;décembre 2026&nbsp;; ».
  - FR, FAQ « Quelles raquettes sortent début 2027 ? », visible : « le 4&nbsp;décembre, elle était déjà en stock chez
    Tennis Warehouse (États-Unis et Europe). » → « le 4&nbsp;décembre, elle était déjà en stock chez Tennis Warehouse
    aux États-Unis. » ; JSON-LD : la même phrase, espaces ordinaires.
  - EN, body: "Yet it was already in stock at Tennis Warehouse, in the US and in Europe, on December 4, 2026;" →
    "Yet it was already in stock at Tennis Warehouse in the US on December 4, 2026;".
  - EN, FAQ "Which racquets come out in early 2027?", visible and JSON-LD: "on December 4, it was already in stock at
    Tennis Warehouse (US and Europe)." → "on December 4, it was already in stock at Tennis Warehouse in the US.".
  - L'Europe ne se rétablit que par un extrait verbatim et daté d'une page que le pigiste peut ouvrir ; Tennis
    Warehouse Europe ne l'est pas (F9).
- **C10** (A-N6, EN seulement) — la ligne « Tennis String Advisor database: … and Yonex's pages, consulted that
  day. » (l. 535 de `pro-tennis-equipment-2026-review.html`) a perdu son `</li>` dans 7862df0 : `</ul>` suit
  directement. Rétablir `</li>` en fin de ligne. Le navigateur ferme l'élément de lui-même, mais le balisage diffère
  du FR et de la version en ligne.
- **C11** (F11, FR et EN ; lié à Q-8) — l'article est en ligne depuis le 04/12/2026 (PR #183), et cette passe change
  des chiffres (fiches de la base) et ajoute une disponibilité datée. F11 : « Toute mise à jour d'un chiffre change
  la date de mise à jour visible et le `dateModified` du JSON-LD. » La prémisse de Q-8 (« l'article n'est pas
  publié ») ne tient plus. À la mise en ligne de cette passe : date visible (FR l. 202 « 3 décembre 2026 », EN
  l. 195 « December 3, 2026 ») complétée d'une date de mise à jour, et `dateModified` (`tsa-redacteur`) ;
  `article:modified_time` et `modified` du sitemap (`tsa-acquisition`) ; tous à la date réelle de mise en ligne, que
  l'orchestrateur fixe au GO de Pierre. `datePublished` (2026-12-03) face à une mise en ligne le 04/12 : à trancher
  par les mêmes, hors de mon périmètre.

#### 3. Réponse à Q-9 et recommandation R-Q9 (non bloquante)

La Speed Sinner est en stock le 04/12/2026 chez deux revendeurs américains indépendants (FB54, FB55), pas chez
Tennis Warehouse US, qui la liste sans aucune taille en stock (FB53). La phrase actuelle reste exacte à sa date
(16/11/2026). Si le rédacteur la complète (offre de Q-9), formulation proposée, sans nom de revendeur ni lien (F8),
et sans « Tennis Warehouse » pour ce modèle :

- FR, corps (volet 3) : « … sans dire que c'est son cadre. Notre base ne l'a pas encore. » → « … sans dire que c'est
  son cadre. Le 4&nbsp;décembre 2026, deux revendeurs américains l'affichaient en stock. Notre base ne l'a pas
  encore. »
- FR, FAQ « Quelle raquette joue Jannik Sinner ? » (visible et JSON-LD) : « La marque a aussi lancé une Speed Sinner,
  édition spéciale de la Speed «&nbsp;bientôt disponible&nbsp;» aux États-Unis (Tennisnerd, 16/11/2026), sans dire
  que c'est son cadre. » → « La marque a aussi lancé une Speed Sinner, édition spéciale de la Speed, sans dire que
  c'est son cadre&nbsp;: annoncée «&nbsp;bientôt disponible&nbsp;» aux États-Unis (Tennisnerd, 16/11/2026), elle y
  était en stock chez deux revendeurs le 4&nbsp;décembre 2026. »
- EN, body: "… without saying it is his frame. It is not in our database yet." → "… without saying it is his frame.
  On December 4, 2026, two US retailers listed it as in stock. It is not in our database yet."
- EN, FAQ "What racquet does Jannik Sinner use?" (visible and JSON-LD): "The brand has also launched a Speed Sinner,
  a special edition of the Speed "coming soon" in the US (Tennisnerd, Nov. 16, 2026), without saying it is his
  frame." → "The brand has also launched a Speed Sinner, a special edition of the Speed, without saying it is his
  frame: announced as "coming soon" in the US (Tennisnerd, Nov. 16, 2026), it was in stock at two US retailers on
  December 4, 2026."
- « Notre base ne l'a pas encore » reste vrai : aucun id `*speed-sinner*` le 04/12/2026.

#### 4. Divergences pour `tsa-core`, signal pour l'orchestrateur

- **Speed Sinner, `CLAUDE.md` v2.3.47** : « en vente chez TW US » ne tient pas tel quel le 04/12/2026. TW US la
  liste à 299 $ sans taille en stock (FB53) ; elle est en stock chez d'autres revendeurs américains (FB54, FB55). Le
  motif de non-création (poids non cordé publié par head.com seul) n'est pas en cause.
- **Note `N_CX`** (« en stock chez TW US et TWE le 04/12/2026 ») : TW US confirmé (FB51) ; TWE non vérifiable par le
  pigiste (FB52).
- **Signal F9, pour l'orchestrateur** : `refused-hosts.json` (copie non versionnée,
  `C:\Users\plene\Documents\_wt\_tsa-scraper-out\refused-hosts.json`) consigne Tennis Warehouse Europe (406,
  10/10/2026). La provenance des fiches ajoutées les 03 et 04/12 cite des pages TWE lues ces jours-là (en-tête :
  « une requête par page, robot nommé, agents.md, llms.txt et robots.txt de chaque hôte lus avant »). Je ne tranche
  pas si cette relecture respecte F9 (« au premier 403, 406 ou 429 […] pas de nouvelle tentative ») ; je n'ai fait
  aucune requête vers TWE. Si l'orchestrateur ou Pierre juge que non, la ligne des sources (A-N6) et les valeurs L2
  de TWE dans la base sont à revoir par `tsa-core`, pas par la chaîne éditoriale.

#### 5. Test de glissance (passe post-#185)

| # | Affirmation contestable | Par qui | Défense (fait n°) ou « sans défense » |
|---|---|---|---|
| G27 | CX 2027 « déjà en stock chez Tennis Warehouse » aux États-Unis le 4 décembre | fabricant (Dunlop), revendeur | FB51 : six fiches sur six, 18 tailles sur 19, lues le 04/12/2026 ; un stock change d'heure en heure, d'où la date dans la phrase (F11) |
| G28 | … « et en Europe » | revendeur, lecteur | **sans défense** (FB52) → C9 |
| G29 | Sortie mondiale « annoncée pour début janvier 2027 » alors que la gamme est déjà en stock (« pourtant ») | fabricant | FB57 : « official global release date » ; la même page annonce des listes et précommandes de fin novembre à décembre, et le stock précède la date officielle |
| G30 | « les sept Extreme de 2026 » (gamme complète) | fabricant (HEAD) | FB56 : sept raquettes chez TW US ; head.com fermé (429) : décompte d'un revendeur, pas de HEAD |
| G31 | « les cinq MUSE », « les quatre Tour de 2026 » | fabricants | FB4 (Yonex, L0), FB5 (Tennisnerd) ; BASE |
| G32 | « six de ses modèles » | lecteur | FB48, FB14 et FB15 (sept annoncés), FB50 (CX 200 OS sans fiche) |
| G33 | Si R-Q9 est appliquée : Speed Sinner « en stock chez deux revendeurs » américains | fabricant (HEAD), revendeur | FB54, FB55 ; date dans la phrase |

**7 affirmations contestables, 1 sans défense (G28 → C9).**

#### 6. Contrôle et non vérifié

```
$ npm run redaction:valeurs -- docs/redaction/bilan-materiel-tennis-2026.md
  OK    rcs yonex-ezone-98 + yonex-poly-tour-pro @ 25,85 | rcs | 32
52 valeur(s) contrôlée(s), 0 écart(s)            (dernière ligne OK et total ; dossier de ce commit)
exit 0
```

La passe ne cite aucune valeur produit nouvelle (des comptes de fiches et une disponibilité) : le bloc
`valeurs-produit` du §5 reste celui du 03/12.

**Non vérifié** : Tennis Warehouse Europe (F9) ; head.com (429) ; la disponibilité ailleurs que sur les pages lues,
et après l'heure de lecture ; le sens de « 3/2 » et « 12/19 » au-delà du balisage et de la réponse de TW Staff
(FB58), sans effet sur les verdicts (les autres tailles portent des quantités) ; le rendu des pages après C9 à C11
(au rédacteur et à l'orchestrateur).

---

## 6. Revue SEO — `tsa-acquisition`

Revue établie le 03/12/2026 par `tsa-acquisition` (étape 4b), versée ici par l'orchestrateur sans retouche.

### Contrôle on-page

- [x] **title, meta, H1 et slug FR et EN conformes au brief** (§1 « Balises proposées »), sans écart.
  - FR : title « Bilan matériel tennis 2026&nbsp;: choix des pros et cap sur 2027 » (59 caractères, `&nbsp;` compté 1) ; meta (152) ; H1 unique, identique au brief ; slug `bilan-materiel-tennis-2026`.
  - EN : title « Pro Tennis Gear 2026: Season Review and What 2027 Brings » (56) ; meta (147) ; H1 unique, identique au brief ; slug `pro-tennis-equipment-2026-review`.
  - La fin de meta « Montages du commerce chiffrés » / « with the RCS index of their retail setups » est tenue : le tableau et la figure « Du court au commerce » sont publiés (sept montages).
  - Aucun title en double sur le blog (`<title>` des 43 pages FR et EN comparés).
  - **Nom d'un vainqueur dans le title** (laissé ouvert au brief) : **non**. Les vainqueurs sont six, trois hommes et trois femmes ; deux noms d'hommes dans 60 caractères écarteraient Rybakina, Andreeva et Nosková, que l'article traite. Les noms portent déjà le tableau, la FAQ (« Quelle raquette joue Jannik Sinner&nbsp;? ») et `about` du JSON-LD.
  - **Un écart proposé pour le title EN** (P6, dans mon périmètre) : y mettre « Racquets & Strings ». C'est le mot de la requête principale EN et de toutes les secondaires, et c'est le titre de la page EN la plus lue sur les pros.
- [x] **canonical** : FR → `https://tennisstringadvisor.org/blog/bilan-materiel-tennis-2026.html`, EN → `https://tennisstringadvisor.org/en/blog/pro-tennis-equipment-2026-review.html` ; `og:url` et `mainEntityOfPage` identiques à la canonical.
- [x] **hreflang réciproques sur la paire FR/EN** : les deux pages portent le même trio `fr` → FR, `en` → EN, `x-default` → FR. Les deux URL existent dans `public/`. Valeurs `fr` / `en` et non `fr-FR` / `en-US` : c'est la convention de tout le blog (45 `hreflang="en"`, 43 `hreflang="fr"`, aucune variante régionale). Elle est valide, et je ne la change pas pour une seule paire. Le lien visible « 🇫🇷 FR » de l'en-tête EN porte `hreflang="fr" lang="fr"`. La page FR n'a pas de lien visible vers l'EN (P3). x-default : voir Q-4.
- [x] **JSON-LD** : un `@graph` par page, à la structure de la paire `montage-hybride-cordage-tennis` / `hybrid-tennis-string-setup` :
  - `Article` porte `image` (couverture), `datePublished` et `dateModified` (2026-12-03, égaux à `article:published_time` et `article:modified_time`). Auteur : `#pierre-fermanian`, comme sur le blog. Éditeur : `#organization`. `isPartOf` : `#website` (FR) ou `#website-en` (EN). `inLanguage` : `fr-FR` ou `en`.
  - `BreadcrumbList` : Accueil › Blog › page, et Home › Blog › page en EN, aligné sur le fil d'Ariane visible.
  - `FAQPage` : cinq questions en FR et en EN. `audit:jsonld` établit que chaque question et chaque réponse figurent en entier dans le texte visible.
  - Observation sans suite : l'`Organization` n'a pas de `logo`. C'est le cas de `montage-hybride` ; le guide du matériel (#182) en a un. Le blog est partagé (14 pages sur 43 en ont un), et ce n'est pas bloquant.
- [x] **og:image et twitter:image** : `https://tennisstringadvisor.org/blog/images/couverture-bilan-materiel-2026.webp` sur les deux pages.
  - Taille réelle **1200 × 630** (en-tête VP8 lu, 207 310 octets), égale à `og:image:width` et `og:image:height`.
  - `og:image:alt` et `twitter:image:alt` présents : FR 87 caractères, EN 77.
  - `twitter:card` = `summary_large_image` ; `og:locale` `fr_FR` / `en_US`.
  - La couverture montre une vainqueure de 2026 (Rybakina, Wimbledon, 04/07/2026), comme le brief le voulait.
- [x] **index du blog FR et EN** ; [ ] **placement EN à corriger** (P5).
  - FR : carte en tête de « Tous nos articles » (`public/blog/index.html`, l. 646), comme `montage-hybride` en novembre. Titre = H1, « 11 min », « Décembre 2026 ».
  - EN : la carte existe (`public/en/blog/index.html`, l. 524), mais elle est rangée dans la grille « **More Articles (French)** », sous quatre articles français. Un article anglais sous une étiquette « French », en bas de page, alors que les EN récents ouvrent la page en grandes cartes : P5. `how-to-choose-tennis-equipment` (#182) a le même défaut.
- [x] **sitemap** : `src/app/sitemap.ts` n'a plus `BLOG_SLUGS` / `EN_BLOG_SLUGS` (libellés périmés de la liste de contrôle) mais `BLOG_ARTICLES` / `EN_BLOG_ARTICLES`. Les deux slugs y sont, avec `modified: '2026-12-03'` = `dateModified`. Le sitemap construit (`.next/server/app/sitemap.xml.body`, build de 22 h 33) contient les deux URL avec `<lastmod>2026-12-03</lastmod>`.
- [x] **maillage**
  - **Entrants posés** (six, une phrase chacun, `dateModified` des pages d'accueil inchangé) :
    - FR `actualite-materiel-tennis-2026-guerre-du-spin` ;
    - FR `nouveautes-equipement-tennis-2025-2026` ;
    - FR `analyse-setups-atp-top-20` ;
    - FR `materiel-next-gen-fonseca-mensik-cobolli-jodar` ;
    - EN `next-gen-tennis-racquets-fonseca-mensik-cobolli-jodar`, le lien prioritaire du brief, posé ;
    - EN `tennis-strings-heat-tension` (« its own heat scale » : FB42, AO-HSS).
    Les quatre FR ont la même ancre, « bilan matériel de la saison 2026 » (P4). `challengers-sinner-alcaraz-2026` FR et EN : à poser (Q-7, P1).
  - **Sortants FR** : les dix articles du brief (neuf de la table de cannibalisation et le guide des tensions), dans le corps ou dans « À lire aussi ». S'y ajoutent 15 liens produit `/racquets/<id>` et `/tennis-strings/<id>` ; les 15 id existent dans `racquets-database.ts` et `strings-database.ts`, et les routes `[slug]` résolvent par `id`.
  - **Sortants EN** : sept articles EN. Les trois FR sans EN (guerre du spin, top 20, nouveautés) sont retirés à bon droit. Les liens produit `/en/racquets/<id>.html` et `/en/strings/<id>.html` existent tous comme fichiers.
  - **Configurateur dans le corps (A3)** : FR `href="/configurator"` deux fois dans le corps, à l'encadré « Et votre montage&nbsp;? », qui clôt « Du court au commerce » (« Calculer l'indice de mon montage »), et dans « Ce qui se transpose ». S'y ajoutent l'en-tête et le pied de page. EN : `href="/en/configurator"` aux mêmes endroits. Aucune ancienne URL `/en/configurator.html`.
  - **Attributs des liens** : aucun `rel="noreferrer"` ni `referrerpolicy` sur aucun lien, configurateur compris. 59 liens externes par page : 50 en `rel="noopener"` (sources), 9 sans `rel` (crédits Commons et licences, sans `target="_blank"`). Rien à ajouter.
- [x] **audits verts** (lancés le 03/12/2026 sur `6c67020` + fichiers non suivis de `scripts/redaction/tmp-bilan-2026/`) :

```
npm run audit:blog-funnel   → sortie 0
  OK    public/blog : 23 pages contrôlées (GA4 unique, referrer intact)
  AVERT public/en/blog/next-gen-tennis-racquets-fonseca-mensik-cobolli-jodar.html : aucun lien vers le configurateur EN — l'article est hors entonnoir A3 (à traiter par tsa-acquisition)
  OK    public/en/blog : 20 pages contrôlées (GA4 unique, referrer intact)
  OK    public/js/analytics.js : un seul gtag('config')
  OK    src/app/layout.tsx : send_page_view:false + <Analytics> montés
  OK    /en/configurator : route Next sous le layout mesuré (point 5), ancienne URL redirigée
  1 avertissement(s) — instrument A3 intact

npm run audit:blog-images   → sortie 0
  OK    public/blog : 22 articles FR + index — couverture, partage, JSON-LD et provenance conformes ; 6 en exception (visuel de corps)
  OK    public/en/blog : 19 articles EN + index — couverture, partage, JSON-LD et provenance conformes ; 5 en exception (visuel de corps)
  11 avertissement(s) — exceptions en cours (dont trois renouvelées le 2026-12-03 pour les liens entrants) ; aucune ne vise le bilan

npm run audit:jsonld        → sortie 0
  OK    JSON-LD : 704 blocs lisibles dans 373 pages
  OK    FAQPage : 37 FAQ, 179 questions, chaque question et chaque réponse figurent en entier dans le texte visible
  OK    sitemap : 41 articles, chaque date `modified` est le dateModified de l'article
  OK    sitemap construit : 41 <lastmod>, tous sur des articles et à leur vraie date
  OK    tests négatifs : 27 altérations détectées, 16 témoins acceptés, 1 cas en AVERT
  Conforme — 0 échec(s), 0 avertissement(s)
```

  L'AVERT du funnel est antérieur à cette PR. Il vise l'EN next-gen, que la PR touche déjà : P2.

### Réponse à Q-4 — x-default de la paire

**Tranché : x-default vers le FR, sur les deux pages (état actuel, rien à changer).**

Motifs :
1. **Convention dominante du blog.** Sur les 14 paires qui déclarent un x-default (le bilan exclu), 12 le pointent vers le FR, dont `montage-hybride`, `guide-materiel-tennis` / `how-to-choose-tennis-equipment` (#182), `cordage-tennis-chaleur` et les deux classements 2026. Deux le pointent vers l'EN :
   - la paire next-gen, **née en anglais** (EN du 18/06/2026, FR adapté le 01/10/2026). Le x-default y suit la langue d'origine ;
   - `raquette-point-fort-ou-point-faible` / `racquet-strengths-or-weaknesses`, dont l'EN est pourtant « adapté du FR » selon le commentaire de `sitemap.ts`. C'est une **incohérence à relever hors de cette PR** (chantier A4), pas un précédent.
2. **Langue d'origine** : le bilan naît d'une demande en français de Pierre ; le FR est écrit d'abord, l'EN « adapté du FR » (commentaire du sitemap). Règle de mon rôle : x-default vers le FR.
3. Argument contraire, pesé : un visiteur ni francophone ni anglophone comprendrait plus souvent l'EN. Il vaut pour tout le site ou pour rien. Basculer une paire isolée rendrait la règle illisible ; si on le veut, c'est une décision d'ensemble à proposer à Pierre (A4), pas un choix d'article.

### Réponse à Q-7 — liens entrants depuis `challengers-sinner-alcaraz-2026`

**Tranché : poser les deux liens, FR et EN, sous forme de carte dans « Articles connexes » / « Related Articles ». Pas de phrase de conclusion, et pas de phrase sur les six ajoutée au bilan.**

Motifs :
1. **Le lecteur de janvier a une suite à lire.** L'article du 07/01/2026 parle de ceux qui chassaient Sinner et Alcaraz. Le bilan dit qui a gagné en 2026 (Alcaraz, Zverev, Sinner), que **Zverev, l'un des six, finit l'année n°&nbsp;1 mondial**, et donne le matériel de 2026 de Djokovic (tensions, photo) et de Shelton (tableau « Du court au commerce »). Il ne dit rien de Fritz ni de Vacherot, et seulement un lien pour Fonseca.
2. **Une ancre qui ne promet que ce que le bilan contient.** Le rédacteur a raison : « how their 2026 season ended » promettrait le sort des six. Une carte « Articles connexes » porte le **titre du bilan** et une description de son contenu réel : les vainqueurs et leur matériel, les changements de cadre, 2027. Elle ne promet rien sur les six.
3. **Pas de nouveau fait dans un article daté du 07/01/2026.** Une phrase de conclusion du type « Zverev a fini n°&nbsp;1 » ajouterait un fait, donc une date de modification et un fact-check. La carte n'en ajoute aucun : `dateModified` inchangé, comme pour les six liens déjà posés.
4. **Pas de phrase sur les six dans le bilan.** Elle demanderait des faits à établir pour Fritz, Vacherot et Fonseca (FA9 ne donne que des rangs) et allongerait un article déjà au-dessus de la cible.
5. **Coût** : deux exceptions d'images à renouveler (FR et EN, empreinte et motif daté), comme les trois de la seconde passe. Côté EN, la carte remplace une fausse carte (voir P1) : le lien sert le lecteur au-delà du bilan.

Réciprocité : le bilan renvoie déjà à `challengers-sinner-alcaraz-2026` dans « À lire aussi », en FR et en EN.

### Propositions au rédacteur

P1 à P4 relèvent du corps : le rédacteur les accepte ou les refuse. P5 et P6 relèvent de mon périmètre (index EN, `<head>`) : je les signale ici parce que ma consigne de cette étape est de n'écrire que dans ce fichier. Elles sont à appliquer par l'orchestrateur, ou par moi sur relais.

| # | Où | Proposition | Motif SEO | Réponse du rédacteur |
|---|---|---|---|---|
| P1 | `public/blog/challengers-sinner-alcaraz-2026.html`, « 📚 Articles Connexes » (l. 538 et suivantes) ; `public/en/blog/challengers-sinner-alcaraz-2026.html`, « 📚 Related Articles » (l. 505 et suivantes) | **FR** : ajouter en **première** carte `<a href="/blog/bilan-materiel-tennis-2026.html">` avec `<h3>` « Bilan matériel de la saison 2026 » et `<p>` « Les vainqueurs de la saison et leur matériel, les changements de cadre, et ce qu'annonce la tournée australienne 2027. » (même gabarit que les deux cartes voisines). **EN** : remplacer la première carte, « ATP Top 20 Setup Analysis », qui pointe vers `/en/blog/` faute d'EN, par `<a href="/en/blog/pro-tennis-equipment-2026-review.html">`, `<h3>` = titre EN retenu (P6, ou l'actuel « Pro Tennis Gear 2026: Season Review »), `<p>` « The season's champions and their gear, the frame switches, and what the 2027 Australian swing should bring. ». Dans la même grille, corriger le `href` de la seconde carte, « Complete Guide: String Tension » : `/en/blog/` → `/en/blog/tennis-string-tension-guide.html` (l'article existe). Renouveler les deux exceptions de `scripts/qa-blog-images.exceptions.json` (empreinte, motif daté « lien entrant du bilan 2026, carte Articles connexes, aucun chiffre changé, dateModified inchangé »). | Q-7 : lien entrant depuis l'article qui précède le bilan dans le temps, sans promesse sur le sort des six. Côté EN, deux cartes annoncent un article et mènent à l'index : la correction donne au lecteur ce que la carte promet. | **Acceptée, appliquée.** FR : carte en tête de « Articles Connexes », titre et texte proposés, sans retouche. EN : la carte « ATP Top 20 Setup Analysis » (vers `/en/blog/`) est remplacée par celle du bilan, `<h3>` « Pro Tennis Racquets &amp; Strings 2026: Season Review » (titre de carte de P6), `<p>` proposé ; le `href` de « Complete Guide: String Tension » mène à `/en/blog/tennis-string-tension-guide.html`. La carte ne promet rien sur les six. Aucun fait ajouté, `dateModified` inchangés ; les deux exceptions sont renouvelées (empreinte, `depuis` 2026-12-03, motif daté). |
| P2 | `public/en/blog/next-gen-tennis-racquets-fonseca-mensik-cobolli-jodar.html`, conclusion, l. 548 (« …run the retail version of any of these setups through the RCS calculator… ») — **dans cette PR** | Remplacer ce second lien `href="/en/rcs-calculator.html"` (« RCS calculator ») par `href="/en/configurator"` (« configurator »), sans `rel` ; garder le premier lien vers le calculateur (l. 519). La phrase reste vraie : le configurateur EN donne l'indice RCS du montage. Mettre à jour l'empreinte de l'exception de cette page (renouvelée ce jour) ; `dateModified` inchangé (aucun fait changé). | C'est la page la plus lue sur les pros (32 utilisateurs de juillet à septembre). Elle est hors entonnoir A3 : un passage par `/en/rcs-calculator.html` puis le configurateur arrive avec le calculateur comme referrer, invisible pour A3. Le fichier est déjà touché et son exception renouvelée dans cette PR : le coût marginal est nul, et le seul AVERT de `audit:blog-funnel` tombe. | **Acceptée, appliquée.** Second lien → `/en/configurator` (« configurator »), sans `rel` ; le premier lien (l. 519) reste. La phrase reste vraie : le configurateur EN donne l'indice du montage, comme l'écrit le bilan EN. Empreinte de l'exception mise à jour et motif complété ; `dateModified` inchangé. L'AVERT de `audit:blog-funnel` est tombé. |
| P3 | `public/blog/bilan-materiel-tennis-2026.html`, en-tête, `<nav>` (entre « Configurateur » et le bouton de thème) | Ajouter `<a href="/en/blog/pro-tennis-equipment-2026-review.html" hreflang="en" lang="en" class="text-blue-600 dark:text-blue-400 hover:text-blue-700 transition">🇬🇧 EN</a>`, sur le modèle de `cordage-tennis-chaleur.html` (l. 168). Il fait pendant au « 🇫🇷 FR » de l'en-tête EN. | Réciprocité visible de la paire : le lecteur anglophone qui arrive sur le FR trouve l'EN. Bing, notre moteur, découvre surtout par les liens : il voit l'EN depuis le FR par un vrai lien, pas seulement par la balise `hreflang`. | **Acceptée, appliquée avec une retouche** : lien posé entre « Configurateur » et le bouton de thème, avec `hreflang="en" lang="en"`, mais en `hidden sm:inline`, comme le « 🇫🇷 FR » de l'en-tête EN. C'est la symétrie de la paire, et l'en-tête FR ne risque pas de déborder à 390 px (nom du site, Blog, Configurateur, EN, thème). Le lien reste dans le HTML, donc visible des robots. À confirmer au rendu de l'orchestrateur. |
| P4 | Ancres des liens entrants FR posés : `nouveautes-equipement-tennis-2025-2026` et `analyse-setups-atp-top-20` | Varier deux des quatre ancres identiques (« bilan matériel de la saison 2026 »), phrases inchangées hors ancre. **nouveautés** : « Ce qu'il en est resté pour Alcaraz, Sinner et Rune, et <a…>ce qu'annonce l'Open d'Australie 2027</a>&nbsp;: notre bilan matériel de la saison 2026. » **top 20** : « <a…>Ce qui a changé dans les sacs en 2026</a>, des vainqueurs aux changements de cadre de la saison&nbsp;: notre bilan matériel de la saison 2026. » Garder l'ancre actuelle dans la guerre du spin et dans le next-gen FR. Si le placement du lien en début de phrase déplaît, garder l'actuel : la proposition est mineure. | Quatre fois la même ancre ne donne qu'un signal. Deux ancres sur les requêtes secondaires du brief (« Open d'Australie 2027 matériel », « joueurs qui ont changé de raquette 2026 ») disent aux moteurs ce que couvrent les volets 3 et 1, et au lecteur ce qu'il trouvera. | **Acceptée, appliquée telle quelle** : nouveautés, ancre « ce qu'annonce l'Open d'Australie 2027 » ; top 20, ancre « Ce qui a changé dans les sacs en 2026 ». Phrases inchangées hors ancre. Chaque ancre ne promet que ce que le bilan contient (volet 3, volet 1). Ces deux pages n'ont pas d'exception d'images ; `dateModified` inchangés. |
| P5 | `public/en/blog/index.html` — **périmètre `tsa-acquisition`** | Sortir la carte « Article 6 » (bilan) de la grille « More Articles (French) ». La placer **en tête** de la liste des articles EN, sous « 🆕 Featured Article », au gabarit des grandes cartes (`border-2`, date « December 3, 2026 »), avant `hybrid-tennis-string-setup` (23/11). Faire de même pour « Article 5 » (`how-to-choose-tennis-equipment`, même date, même défaut depuis #182), juste après. | Un article anglais rangé sous l'étiquette « French », en bas de page, sous quatre articles français : le lecteur EN ne le voit pas comme une nouveauté, et le lien interne le plus fort vers la page vient de l'index EN. Le bilan prolonge la veine qui tire le blog EN. | **Décidée par `tsa-acquisition`, appliquée sur relais de l'orchestrateur.** Cartes « Article 6 » (bilan) et « Article 5 » (`how-to-choose-tennis-equipment`) retirées de « More Articles (French) » et placées en tête, sous « 🆕 Featured Article », au gabarit des grandes cartes : `border-2`, badge « 🇬🇧 ENGLISH », « December 3, 2026 », temps de lecture (12 et 16 min), quatre étiquettes tirées des H2 de chaque article. Le bilan vient d'abord, le guide ensuite, avant `hybrid-tennis-string-setup`. Descriptions inchangées ; `<h3>` : P6 pour le bilan, `<title>` de l'article pour le guide. |
| P6 | `public/en/blog/pro-tennis-equipment-2026-review.html`, `<title>`, `og:title`, `twitter:title` (et l'`<h3>` de la carte d'index EN, P5) — **périmètre `tsa-acquisition`**, écart au brief motivé | Remplacer « Pro Tennis Gear 2026: Season Review and What 2027 Brings » (56) par **« Pro Tennis Racquets & Strings 2026: Review and 2027 Preview »** (59 ; `&amp;` dans le HTML). Rien d'autre ne change : H1, meta, slug et JSON-LD `headline` (= H1) restent. Carte d'index : « Pro Tennis Racquets & Strings 2026: Season Review » (49). | La requête principale EN du brief (« what racquets do the pros use 2026 ») et presque toutes les secondaires (« Grand Slam winners racquets », « new tennis racquets 2027 », « Australian Open 2027 racquets ») portent « racquets ». Le title actuel ne contient ni « racquets » ni « strings ». La page EN la plus lue sur les pros a pour title « What Racquets & Strings Do Fonseca, Mensík, Cobolli & Jódar Use? ». C'est un indice faible (32 utilisateurs), mais le seul dont on dispose. La promesse reste tenue : cadres et cordages de 2026, puis ce qui s'annonce pour 2027. | **Décidée par `tsa-acquisition`, appliquée sur relais de l'orchestrateur.** `<title>`, `og:title` et `twitter:title` = « Pro Tennis Racquets &amp; Strings 2026: Review and 2027 Preview ». H1, meta et slug inchangés. `headline` JSON-LD inchangé : il reprend le H1, comme sur les pages EN récentes (hybrid, how-to-choose, compare, clay, heat, tension guide). Carte d'index EN et carte de `challengers-sinner-alcaraz-2026` EN : « Pro Tennis Racquets &amp; Strings 2026: Season Review ». |

### Hors de cette PR (pour mémoire, à proposer à Pierre ou à l'orchestrateur)

- **`/en/configurator.html` encore écrit dans 13 articles EN** (3 à 7 occurrences chacun : en-tête, CTA, pied de page, dont `challengers-sinner-alcaraz-2026`, `tennis-strings-heat-tension`, les deux classements 2026). L'URL redirige en 301 depuis #160 et le funnel reste valide. Mais la règle A3 dit de ne plus l'écrire, et chaque passage coûte un saut de redirection. À balayer en une PR dédiée, pas article par article.
- **x-default de `racquet-strengths-or-weaknesses` / `raquette-point-fort-ou-point-faible`** vers l'EN alors que le FR est l'original (Q-4, motif 1) : à aligner dans le chantier A4.
- **Date de publication** : `datePublished`, `article:published_time`, la date visible, les cartes d'index et le `modified` du sitemap disent tous 03/12/2026. Si le GO de Pierre tombe un autre jour, les déplacer **ensemble** ou les laisser **ensemble** (`audit:jsonld` contrôle l'égalité sitemap = `dateModified`). « Faits relevés le 3 décembre 2026 » reste vrai dans les deux cas.

### Vérification en production (après fusion)

- À faire à l'étape 8 : URL FR et EN en 200, images en 200 (`node scripts/qa-blog-images.mjs --url https://tennisstringadvisor.org`), canonical et hreflang servis, les deux URL dans `/sitemap.xml`. Aucune soumission à Bing Webmaster Tools ni à Search Console sans le consentement explicite de Pierre (charte §6).

#### 2026-12-04 · vérification en production — `tsa-acquisition`

Relevé le 04/12/2026 de 10 h 51 à 10 h 54 UTC, sur `https://tennisstringadvisor.org`, avec un client HTTP ordinaire : `fetch` de Node, redirections non suivies, 300 ms entre deux requêtes, 97 requêtes en tout. Aucun 403, 406 ni 429. La version servie est celle de `main` `ada9dcb` (PR #183 en 455170f), **avant** la correction de la branche `agent/redaction/bilan-2026-fiches-185`.

- [x] **URL** : FR `/blog/bilan-materiel-tennis-2026.html` 200 et EN `/en/blog/pro-tennis-equipment-2026-review.html` 200, `text/html`, servies par Netlify Edge.
- [x] **Contenu servi = `origin/main`.** Une fois les balises `<a>` normalisées, le fichier servi est identique ligne pour ligne au fichier de `origin/main` : 580 lignes en FR, 573 en EN.
  - Le seul écart est la réécriture des liens internes par la production : `href="/x.html"` y devient `href='/x'`.
  - Cet écart est connu et antérieur. Il est consigné pour A1 au §6 de `montage-hybride-cordage-tennis.md` (« Vérification en production »), et la décision revient à Pierre. Rien de neuf ici.
- [x] **canonical** : FR → `…/blog/bilan-materiel-tennis-2026.html`, EN → `…/en/blog/pro-tennis-equipment-2026-review.html`. `og:url` et `mainEntityOfPage` sont égaux à la canonical.
- [x] **hreflang**, identiques et croisés sur les deux pages : `fr` → FR, `en` → EN, `x-default` → FR. Les trois cibles répondent 200.
  - Les valeurs sont `fr` et `en`, la convention des 40 articles du blog : aucun n'est en `fr-FR` / `en-US`. `inLanguage` du JSON-LD : `fr-FR` et `en`, conformes à la convention.
- [x] **JSON-LD.** Un bloc par page, JSON valide : `Organization`, `Person`, `WebSite`, `BreadcrumbList`, `Article`, `FAQPage`.
  - `Article` : `datePublished` 2026-12-03, `dateModified` 2026-12-03 (version en ligne), `image` = la couverture.
  - Métas : `article:published_time` et `article:modified_time` à 2026-12-03.
  - `FAQPage` : cinq questions par page. Le contrôle FAQ de `scripts/qa-jsonld.mjs`, appliqué à la page servie, ne relève aucun écart : chaque question et chaque réponse figurent en entier dans le texte visible.
- [x] **Images.** Huit par page, neuf fichiers distincts, tous en 200 :
  - la couverture `couverture-bilan-materiel-2026.webp`, qui sert aussi d'`og:image` et de `twitter:image` ;
  - six photos : `bilan-2026-zverev-roland-garros`, `-alcaraz-coupe-davis`, `-sinner-wimbledon`, `-djokovic-bale`, `-rune-bale`, `-rod-laver-arena` (`image/webp`) ;
  - les figures `figure-bilan-2026-court-commerce-fr.svg` et `-en.svg` (`image/svg+xml`).

  Le contrôle est fait sur les seules images du bilan ; `qa-blog-images.mjs --url`, qui parcourt tout le blog, n'a pas été lancé.
- [x] **Sitemap** : `/sitemap.xml` 200, 742 URL. Les deux URL y figurent, chacune avec `lastmod` 2026-12-03. Elles passeront au 2026-12-04 avec la correction.
- [x] **Index du blog.**
  - FR `/blog/` 200 : la carte du bilan est la première de « Tous nos articles », sous les onze grandes cartes thématiques.
  - EN `/en/blog/` 200 : la carte du bilan est en tête de page, premier des 19 liens d'articles.
- [x] **Liens internes.** 29 en FR et 26 en EN, soit 55 adresses distinctes, testées sous la forme servie (sans `.html`).
  - Résultat : 55 réponses 200, aucun 308, **aucun 4xx ni 5xx**.
  - Configurateur : FR `/configurator` 200, EN `/en/configurator` 200.
- [x] **Liens entrants de la #183.** Les huit pages répondent 200 et portent chacune un lien vers le bilan :

  | Page | Ancre |
  |---|---|
  | guerre du spin (FR) | « bilan matériel de la saison 2026 » |
  | nouveautés 2025-2026 (FR) | « ce qu'annonce l'Open d'Australie 2027 » |
  | setups ATP top 20 (FR) | « Ce qui a changé dans les sacs en 2026 » |
  | next-gen (FR) | « bilan matériel de la saison 2026 » |
  | challengers (FR) | carte « Articles connexes » |
  | next-gen (EN) | « our 2026 pro gear season review » |
  | challengers (EN) | carte « Articles connexes » |
  | chaleur (EN) | « what to expect from the 2027 Australian swing » |
- [x] **Pour la correction en cours.** Les quatre fiches que lie 7862df0 répondent déjà 200 en production, puisque la #185 est déployée. FR : `/racquets/head-extreme-mp-2026`, `yonex-muse-100`, `prince-tour-98-2026`, `dunlop-cx-200-16x19-2027`. EN : `/en/racquets/<id>.html`, mêmes id.
- **Non vérifié** :
  - le rendu visuel, faute de navigateur dans cette passe ;
  - l'indexation par Bing et Google : les accès ne sont pas ouverts, et aucune soumission ne se fait sans le consentement de Pierre ;
  - les dates du 04/12, qui ne sont pas encore en ligne.

---

## 7. Journal

- AAAA-MM-JJ · `<agent>` — ce qui a été fait. RELAIS → …
- 2026-12-03 · `tsa-acquisition` — brief SEO (§1) rempli ; en-tête : slugs FR/EN tranchés (`bilan-materiel-tennis-2026` / `pro-tennis-equipment-2026-review`), mise à jour planifiée au 03/02/2027. Bing et Google ont refusé l'accès automatisé (F9, arrêt au premier refus) : SERP relevée avec l'outil de recherche de l'agent seulement, à titre d'indice. Cannibalisation : neuf articles revus, aucune fusion ; risque principal `analyse-setups-atp-top-20` (pas de tableau du top 20 dans le bilan). Angle : « du court au commerce » à l'indice RCS, faisabilité vérifiée avec `calculateRCS` (aucun chiffre du brief à publier). Q1 à Q16 pour le pigiste ; quatre photos de joueurs (voie 1) et un ou deux graphiques. Aucun fichier de `scripts/redaction/tmp-bilan-2026/` lu ni modifié (un fichier vide créé par erreur dans ce dossier à 21 h 33, par une commande de l'agent, a été supprimé aussitôt ; rien d'autre n'y a été touché). RELAIS → `tsa-pigiste`.
- 2026-12-03 · orchestrateur — versé au §2 les faits des deux passes parallèles de `tsa-pigiste` (2a : FA1-FA46 ; 2b : FB1-FB44) et au §3 les candidats photo du volet C (I1-I12, réserve R1-R10, recoupement d'identité d'Alcaraz) ; questions Q-1 à Q-3 tranchées au §4 (correction de l'article du 17/06 hors PR, proposée à Pierre). Statut : rédaction. RELAIS → tsa-redacteur.
- 2026-12-03 · `tsa-redacteur` — étape (3), partie 1 : visuels et article FR. **Photos** : cinq retenues (I1 couverture ; I4 + I8 en diptyque ; I3 ; I10), décisions et motifs au §3, lignes dans `public/blog/images/CREDITS.md` ; I11 écartée (panneaux d'annonceurs lisibles), le volet 3 n'a donc pas de photo. **G1** : `scripts/blog-covers/build-bilan-2026-figures.mts` (modes écriture, `--check`, `--facts`, `--preview`) écrit `figure-bilan-2026-court-commerce-fr.svg` / `-en.svg` et génère la figure et le tableau de l'article entre repères ; sept joueurs, `setupFirmnessIndex`, seuils 32 et 35 en constat. **G2** : non produit, F2 ne tient pas (§3). **Article** `public/blog/bilan-materiel-tennis-2026.html` : 2 073 mots de texte courant, 2 616 avec tableaux, légendes et FAQ (hors sources) ; configurateur dans le corps (encadré et « Ce qui se transpose ») ; aucun marqueur `À SOURCER`. **Écarts au plan du brief** : H3 « Des cadres du commerce plus souples ? » supprimé (G2) ; H3 facultatif « Ce qui n'a pas bougé » retiré pour tenir la longueur (sa phrase utile est dans « Polyesters » et le tableau des familles) ; « Cordages et tensions » sans aucune statistique de cordeur 2026 (consigne ; la déclaration Babolat de Wimbledon, FA43, n'est pas reprise) ; Raducanu et Humbert non cités (seules les suites Rune, Khachanov, Defyer, Q-1) ; Tien non cité (rien trouvé) ; intitulés de H2 « Volet 1 · Ce que les joueurs ont préféré en 2026 » et « Volet 3 · 2027 : ce qu'annonce la tournée australienne » (même contenu). **Contrôles** : `build-bilan-2026-figures.mts --check` 0 ; `audit:blog-images` et `audit:blog-funnel` verts ; `redaction:valeurs` 26 valeurs, 0 écart (§5) ; rendu Playwright (chrome, interception des requêtes vers `public/`, aucun serveur) FR à 1280 et 390 px, clair et sombre : aucun débordement, toutes les images chargées. Rien n'est commité. RELAIS → seconde passe (adaptation EN, index, sitemap, liens entrants), puis `tsa-pigiste` (4a) et `tsa-acquisition` (4b).
- 2026-12-03 · `tsa-redacteur` — étape (3), partie 2 : adaptation EN, index, sitemap, liens entrants. **Page EN** `public/en/blog/pro-tennis-equipment-2026-review.html` : balises EN du §1 sans écart (title, meta, H1, slug) ; `<head>` complet sur délégation de l'orchestrateur (Q-4) ; mêmes faits, mêmes réserves, même plan que le FR ; 1 902 mots de texte courant, 2 767 avec tableaux, légendes et FAQ (hors sources), contre 1 831 et 2 630 pour le FR au même compteur (l'écart vient des tensions écrites en lb puis kg). Mêmes cinq photos, `alt` et légendes en anglais, crédits et licences identiques, « cropped » partout où le FR dit « recadrée » ; la figure et le tableau « From court to shop » sont générés entre repères par le même script (`--check` : 0). Configurateur EN dans le corps (encadré, « What transfers »), liens produit EN seulement (`/en/racquets/…`, `/en/strings/…`, générés au build pour chaque id de la base). **Adaptations** : tensions en lb, kg entre parenthèses (lb convertis par nous, sauf quand la source les donne : 52 lb du top 50, 22 lb de Mannarino, 54/57 lb de Shelton) ; « sq in » ; 40 °C suivi de 104 °F (donné par la source, FB43) ; H3 « la suite des dossiers de juin » devenu « Who switched during the season, and who switched back » (le lecteur EN ne connaît pas l'article FR du 17/06) ; liens vers des pages FR sans EN retirés (point du 17/06, top 20 sous le tableau, nouveautés 2025-2026 dans « À lire aussi », remplacé par `how-to-choose-tennis-equipment`) ; en-tête EN (Blog, FR, Configurator), sans le bouton de thème du FR, qui n'est relié à aucun script ; thème sombre conservé (système), rendu vérifié. Aucun fait ajouté ni retiré. **Index** : carte FR en tête de « Tous nos articles » (`public/blog/index.html`), carte EN « Article 6 » après `how-to-choose-tennis-equipment` (`public/en/blog/index.html`). **Sitemap** : `src/app/sitemap.ts` n'a pas de `BLOG_SLUGS` / `EN_BLOG_SLUGS` mais `BLOG_ARTICLES` / `EN_BLOG_ARTICLES` (`{ slug, modified }`) : FR et EN ajoutés avec `modified: '2026-12-03'` (= `dateModified`). **Liens entrants** (une phrase chacun, rien d'autre de modifié) : FR `actualite-materiel-tennis-2026-guerre-du-spin` (fin de « Les mouvements du circuit » : la suite pour Rune, Khachanov et la « Python ») ; FR `nouveautes-equipement-tennis-2025-2026` (fin de « Équipements à surveiller pour l'Open d'Australie 2026 » : Alcaraz, Sinner, Rune et l'Open d'Australie 2027) ; FR `analyse-setups-atp-top-20` (conclusion) ; FR `materiel-next-gen-fonseca-mensik-cobolli-jodar` (conclusion) ; EN `next-gen-tennis-racquets-fonseca-mensik-cobolli-jodar` (conclusion) ; EN `tennis-strings-heat-tension` (fin de « What the Pros Do at Flushing Meadows »). Facultatifs `challengers-sinner-alcaraz-2026` FR et EN non posés (Q-7). **Exceptions d'images renouvelées** (motif daté « renouvelée le 03/12/2026, lien entrant du bilan 2026 ») : `actualite-materiel-tennis-2026-guerre-du-spin`, `materiel-next-gen-fonseca-mensik-cobolli-jodar` (FR), `next-gen-tennis-racquets-fonseca-mensik-cobolli-jodar` (EN). **Contrôles** : `build-bilan-2026-figures.mts` puis `--check` 0 ; `audit:blog-images` conforme (0 manquement, 11 exceptions en AVERT) ; `audit:blog-funnel` intact (1 AVERT antérieur : l'EN next-gen ne renvoie qu'au calculateur RCS, pas au configurateur EN, pour `tsa-acquisition`) ; `audit:jsonld` 0 échec (41 articles au sitemap, dates justes ; FAQ EN conforme ; AVERT : build absent) ; `redaction:valeurs` 52 valeurs (26 FR, 26 EN), 0 écart (§5) ; rendu Playwright (chrome, requêtes servies depuis `public/`, aucun serveur) EN à 1280 et 390 px, clair et sombre, plus les deux index à 390 px : aucun débordement, toutes les images chargées, figure lisible en sombre. Questions ouvertes : Q-5 (orchestrateur), Q-6 (`tsa-pigiste`), Q-7 et suite de Q-4 (`tsa-acquisition`). Rien n'est commité. RELAIS → `tsa-pigiste` (4a), puis `tsa-acquisition` (4b).
- 2026-12-03 · `tsa-pigiste` — étape (4a), fact-check final FR et EN : 89 affirmations rattachées au
  §2 (81 conformes, 8 corrections C1-C8) ; Q-6 tranchée (a : Luxilon non établi ; b : PP01 daté du
  03/10/2026, prototype déjà joué, hors des rumeurs) ; `redaction:valeurs` 52 valeurs, 0 écart ;
  `build-bilan-2026-figures.mts --check` 0 ; crédits des cinq photos conformes (API Commons) ;
  glissance : 26 affirmations, 4 sans défense. Pages rouvertes : Tennisnerd `?p=70210`,
  `?p=69758`, `?p=68882`, `?p=70689`, Punto de Break (Rune). Aucune page modifiée, rien de commité.
  RELAIS → `tsa-redacteur` (passe finale, C1-C8 sur FR et EN).
- 2026-12-03 · `tsa-acquisition` — étape (4b), passe on-page FR et EN. Contrôles : balises conformes au brief ; canonical et hreflang réciproques (`fr` / `en` / x-default FR, convention du blog) ; JSON-LD `Article` (image, dates), `BreadcrumbList`, `FAQPage` alignée (audit) ; og et twitter en 1200 × 630 avec `alt` ; carte d'index FR en place, carte EN mal rangée (P5) ; sitemap source et construit à jour ; six liens entrants posés ; sortants du brief présents, 15 id produit vérifiés ; configurateur deux fois dans le corps de chaque page, aucun `noreferrer`. `audit:blog-funnel` 0 (1 AVERT antérieur, traité par P2), `audit:blog-images` 0 (11 exceptions en AVERT), `audit:jsonld` 0 échec. Q-4 : x-default reste au FR. Q-7 : liens posés en carte « Articles connexes », sans phrase sur les six. Propositions P1 à P6 (P5 et P6 dans mon périmètre). Hors PR : balayage de `/en/configurator.html` (13 articles EN), x-default de la paire « point fort ou point faible ». Aucun fichier du dépôt modifié, rien commité. RELAIS → `tsa-redacteur` (passe finale).
- 2026-12-03 · `tsa-redacteur` — étapes (5) passe finale et (6) contrôles, FR et EN. Statut de l'en-tête : « vérification ».
  - **Fact-check soldé.** C1 à C8 appliquées avec le texte exact du §5a :
    - C1 et C8 en FR seulement (l'EN était déjà juste) ;
    - C3 (b) dans la FAQ visible **et** le JSON-LD `FAQPage`, FR et EN ;
    - C5 et C6 dans un paragraphe à part, après la liste des attentes et rumeurs du 28/10, qui ne garde que Radical, Percept, TFight et RF, puis la prévision de l'auteur.

    Les quatre affirmations sans défense (G15, G17, G18, G23) sont réécrites ; les deux à défense partielle (G19, G20) sont reformulées par C3 et C7. Aucun fait nouveau : prix (299 dollars), « bientôt disponible », « d'aussi près que possible », Dedura-Palomero et Blanchet viennent tous de C5 et C6, relus par le pigiste. Aucune spec de la Speed Sinner n'est écrite.
  - **Recommandations.**
    - **R1 refusée.** La FAQ borne déjà sa portée (« relevés d'août et de novembre ») et le relevé d'Almaty est d'octobre : la fourchette ne contredit rien. Le chiffre de Mannarino est un relevé isolé, « rapporté », signalé comme surprenant (FB25, points glissants). Le mettre dans une réponse que les moteurs reprennent hors contexte lui donnerait un poids que le corps lui refuse.
    - **R2 acceptée** : « les trois lauréates » / « the three women's champions ».
    - **R3 acceptée en entier.** Trois sources retirées de la liste, FR et EN : Tennis Connected (atelier de Wimbledon) ; ausopen.com (les courts) ; Tennisnerd `?p=70289` (Blade 100 Pro v10). Aucune ne soutient une phrase, et la première renvoyait aux chiffres de cordeurs 2026 que l'article s'interdit.
    - **R4 acceptée.** La FAQ sur la raquette de Sinner, FR et EN, visible et JSON-LD, prend une phrase : HEAD a aussi lancé une Speed Sinner, « bientôt disponible » aux États-Unis (Tennisnerd, 16/11/2026), sans dire que c'est son cadre. Mêmes termes que C5, sans prix ni spec.
  - **SEO.** P1 à P4 acceptées (réponses au §6 ; P3 avec `hidden sm:inline`, comme le lien FR de l'en-tête EN). P5 et P6 appliquées sur décision de `tsa-acquisition`. Les trois exceptions d'images touchées sont renouvelées : `challengers` FR et EN (P1), next-gen EN (P2).
  - **Hors liste.** Dans les sources EN, « ATP top 100 racquets » et « WTA top 100 racquets » deviennent « racquets in the ATP top 100 » et « … WTA top 100 ». `audit:comptages` les lisait comme « 100 racquets » face aux 140 du catalogue (2 AVERT), et un lecteur peut les lire ainsi. Le FR dit déjà « raquettes du top 100 ATP ».
  - **Temps de lecture**, recalculé au compteur de la partie 1 (article avec tableaux, légendes et FAQ, sans les sources ni le SVG, 250 mots par minute, arrondi) :
    - FR : 2 760 mots (2 629 avant), 11 min, inchangé ;
    - EN : 2 907 mots (2 766 avant), 11,6 → **12 min**, dans l'en-tête de l'article et sur la grande carte de l'index EN.
  - **Fichiers modifiés** (rien d'autre) :
    - `public/blog/bilan-materiel-tennis-2026.html` ;
    - `public/en/blog/pro-tennis-equipment-2026-review.html` ;
    - `public/blog/challengers-sinner-alcaraz-2026.html`, `public/en/blog/challengers-sinner-alcaraz-2026.html` (P1) ;
    - `public/en/blog/next-gen-tennis-racquets-fonseca-mensik-cobolli-jodar.html` (P2) ;
    - `public/blog/nouveautes-equipement-tennis-2025-2026.html`, `public/blog/analyse-setups-atp-top-20.html` (P4) ;
    - `public/en/blog/index.html` (P5) ;
    - `scripts/qa-blog-images.exceptions.json` ;
    - ce dossier (statut, §6, §7).
  - **Contrôles** du 03/12/2026, sur `fab8ec9` plus les fichiers ci-dessus, non commités. `redaction:valeurs` : 52 valeurs, 0 écart, lignes identiques à la sortie collée au §5, donc non remplacée. Aucune valeur produit nouvelle : le prix de la Speed Sinner et le tamis du PP01 ne sont pas des valeurs de la base. Sorties :

```
$ npx --yes tsx scripts/blog-covers/build-bilan-2026-figures.mts --check
  OK    public/blog/images/figure-bilan-2026-court-commerce-fr.svg : conforme à la base
  OK    public/blog/images/figure-bilan-2026-court-commerce-en.svg : conforme à la base
  OK    public/blog/bilan-materiel-tennis-2026.html : bloc « figure » conforme à la base
  OK    public/blog/bilan-materiel-tennis-2026.html : bloc « tableau » conforme à la base
  OK    public/en/blog/pro-tennis-equipment-2026-review.html : bloc « figure » conforme à la base
  OK    public/en/blog/pro-tennis-equipment-2026-review.html : bloc « tableau » conforme à la base
exit 0

$ npm run redaction:valeurs -- docs/redaction/bilan-materiel-tennis-2026.md
  (52 lignes OK, identiques au §5)
52 valeur(s) contrôlée(s), 0 écart(s)
exit 0

$ npm run audit:blog-funnel
  OK    public/blog : 23 pages contrôlées (GA4 unique, referrer intact)
  OK    public/en/blog : 20 pages contrôlées (GA4 unique, referrer intact)
  OK    public/js/analytics.js : un seul gtag('config')
  OK    src/app/layout.tsx : send_page_view:false + <Analytics> montés
  OK    /en/configurator : route Next sous le layout mesuré (point 5), ancienne URL redirigée
instrument A3 intact : la lecture GA4 referrer -> configurateur reste valide
exit 0        (l'AVERT du next-gen EN est tombé avec P2)

$ npm run audit:blog-images
  OK    public/blog : 22 articles FR + index — couverture, partage, JSON-LD et provenance conformes ; 6 en exception (visuel de corps)
  OK    public/en/blog : 19 articles EN + index — couverture, partage, JSON-LD et provenance conformes ; 5 en exception (visuel de corps)
11 avertissement(s) — exceptions en cours, à résorber   (challengers FR et EN, next-gen EN : « exception du 2026-12-03 ») ; aucune ne vise le bilan
images du blog conformes à la règle du 10/10/2026
exit 0

$ npm run audit:jsonld
  OK    JSON-LD : 704 blocs lisibles dans 373 pages
  OK    FAQPage : 37 FAQ, 179 questions, chaque question et chaque réponse figurent en entier dans le texte visible
  OK    sitemap : 41 articles, chaque date `modified` est le dateModified de l'article, aucun new Date() sans argument
  OK    sitemap construit : 41 <lastmod>, tous sur des articles et à leur vraie date
Conforme — 0 échec(s), 0 avertissement(s)
exit 0

$ npm run audit:claims
  OK    index du blog FR et EN : 2 fichiers lus, aucune allégation ni claim faux
  10 AVERT, tous antérieurs et hors de cette PR (cordage-polyester-tennis-elbow, cordage-tennis-elbow,
  materiel-next-gen FR l. 720 « sans risque », best-tennis-strings-for-tennis-elbow, polyester-strings-tennis-elbow,
  tennis-strings-heat-tension) ; aucun sur le bilan FR ni EN
Conforme — 0 échec(s), 10 avertissement(s)
exit 0

$ npm run audit:comptages
Catalogue (src/data, chargeur de catalog.json) : 140 raquettes, 180 cordages
  OK    blog : 43 pages lues, aucun total divergent
Conforme — 0 échec(s), 0 avertissement(s)
exit 0

$ grep -rn "À SOURCER" public/blog public/en/blog
(aucune ligne, exit 1)
```

  - **Non vérifié** : build et rendu (FR et EN à 1280 et 390 px, clair et sombre, en-tête FR avec le lien EN, grandes cartes de l'index EN, cartes `challengers`). Ils reviennent à l'orchestrateur, avec un serveur ; `audit:jsonld` a relu le sitemap construit du build précédent.
  - Rien n'est commité ; aucun `git add`. RELAIS → orchestrateur (build, rendu, commit par chemins explicites, PR ; GO de Pierre avant toute fusion).
- 2026-12-03 · orchestrateur — build 0 ; rendu Playwright (Chrome) sur `next start` (port 3417, arrêté par PID) : FR et EN à 1280 et 390 px, clair et sombre, index FR et EN, challengers FR et EN : aucun débordement, aucune image cassée, aucune 4xx ; 55 liens internes testés (200, trois 308 de barre finale). PR #183 ouverte vers `main`, en attente du GO de Pierre.
- 2026-12-04 · `tsa-redacteur` — photos, circuit court, sur décision de Pierre du 04/12/2026 (« je n'ai rien contre les panneaux publicitaires dans les stades de tennis » ; règle amendée par la PR #184, non fusionnée). **Ajoutées, FR et EN** : I11 (Rod Laver Arena, 26/01/2025), à la fin du H3 « Melbourne en janvier : chaleur et cordage », préférée à R1 (joueuses minuscules, spectateurs au premier plan) parce qu'elle montre l'arène et son toit dont parle le paragraphe ; I2 (Zverev face à Jesper de Jong, Roland-Garros, 31/05/2026), au H2 « vainqueurs » entre le paragraphe d'ouverture et le tableau : n° 1 de fin d'année, seul vainqueur masculin de 2026 sans photo, son exclusion ne tenait qu'au nom d'annonceur. **Réexaminées, non retenues** : I12 Jódar (aucune section qui la serve : le volet 2 ne traite pas de la jeune génération, et dans « Du court au commerce » elle collerait le joueur à la fiche `head-speed-mp`), I6 (Alcaraz déjà montré), I7 (Zverev déjà montré, photo douce), I5 (motif autre que la marque). Fichiers `public/blog/images/bilan-2026-rod-laver-arena.webp` et `bilan-2026-zverev-roland-garros.webp`, 1200 × 800, depuis les originaux de `upload.wikimedia.org` (SHA-1 identique à l'API Commons, licence et auteur relus le 04/12/2026), sans métadonnées, ouverts et regardés avant intégration ; `alt` dans la langue de la page, légende « qui, où, quand » avec l'année, crédit, lien de licence, « recadrée » / « cropped » ; deux lignes et la note du bilan mises à jour dans `CREDITS.md`. Aucun fait ajouté : légendes du pigiste (§3), « toit ouvert » vu sur la photo. Temps de lecture inchangé (environ 60 mots de légende de plus : FR 11 min, EN 12 min) ; aucun chiffre changé, donc ni date visible ni `dateModified` touchées. **Contrôles** : `audit:blog-images` 0 (11 exceptions en AVERT, aucune sur le bilan) ; `audit:blog-funnel` 0 ; `audit:jsonld` 0 échec, 0 avertissement ; `redaction:valeurs` 52 valeurs, 0 écart ; `build-bilan-2026-figures.mts --check` 0 ; `npm run build` 0 ; rendu (`rendu-bilan.cjs` sur `next start`, port 3417, arrêté par PID) : 16 captures, aucun débordement, aucune image cassée, aucune 4xx ; FR et EN regardés à 390 et 1280 px autour des deux photos, clair et sombre. Dans les captures pleine page à 1280 px, la Rod Laver Arena, plus bas sur la page, reste grise ; le script la donne chargée (1200 × 800, `decode()` résolu) et une capture de la fenêtre, faite à sa hauteur, la montre dans les quatre cas : défaut de la capture pleine page, pas de la page. Commit sans push. RELAIS → orchestrateur (push et mise à jour de la PR #183 ; GO de Pierre avant toute fusion, après celle de la PR #184).
- 2026-12-04 · `tsa-redacteur` — circuit court après la fusion de la PR #185 (22 raquettes ajoutées par `tsa-core`, base 140 → 162 ; `main` 3446754, fusionnée dans la branche par l'orchestrateur, commit 8766444). Les 22 id vérifiés un à un dans `src/data/racquets-database.ts` (une occurrence chacun) ; routes FR `/racquets/<id>` (`generateStaticParams` sur toute la base) et EN `/en/racquets/<id>.html` (`build-en-product-pages.mjs`, tout le catalogue). Faits versés au §2b (FB45 à FB50), questions Q-8 et Q-9 au §4.
  - **Modifié, FR et EN** (avant → après) :
    1. Introduction : « Faits relevés le 3 décembre 2026 » → « Faits relevés les 3 et 4 décembre 2026 » (EN « December 3 and 4, 2026 »).
    2. « Nouvelles franchises » : liens posés sur « Extreme » (`head-extreme-mp-2026`), « MUSE » (`yonex-muse-100`) et « Tour » (`prince-tour-98-2026`), un par gamme ; « et les quatre Defyer, pas encore les autres » → « et les quatre Defyer ; depuis le 4 décembre 2026, elle a aussi les sept Extreme de 2026, les cinq MUSE et les quatre Tour de 2026 » (FB45 à FB47).
    3. « Les sorties annoncées pour début 2027 » : « la nouvelle gamme Dunlop CX, annoncée pour début janvier 2027 (Tennisnerd, 27/10/2026, d'après Dunlop et les revendeurs), dont les caractéristiques ne sont pas toutes définitives ; notre base n'a que la génération précédente, la CX 200 » → « la nouvelle gamme Dunlop CX, dont la sortie mondiale est annoncée pour début janvier 2027 (Tennisnerd, 27/10/2026, d'après Dunlop et les revendeurs). Elle était pourtant déjà en stock chez Tennis Warehouse, aux États-Unis et en Europe, le 4 décembre 2026 ; notre base a ajouté ce jour-là six de ses modèles, dont la CX 200 16 × 19 (2027), à côté de la génération précédente, la CX 200 » (FB14, FB48, FB49 ; lien `dunlop-cx-200-16x19-2027`, lien `dunlop-cx-200` gardé).
    4. FAQ « Quelles raquettes sortent début 2027 ? », visible et JSON-LD `FAQPage`, mot pour mot identiques : « … seule la nouvelle gamme Dunlop CX a une date, début janvier. » → « … a une date, début janvier, pour sa sortie mondiale ; le 4 décembre, elle était déjà en stock chez Tennis Warehouse (États-Unis et Europe). » (FB49). « Au 3 décembre 2026 » reste en tête : l'absence d'autre annonce datée est le constat du pigiste à cette date (FB « Introuvable »).
    5. Sources, ligne de la base : « … au 3 décembre 2026 » + « ; fiches des HEAD Extreme et Prince Tour de 2026, des Yonex MUSE et des Dunlop CX de 2027 ajoutées le 4 décembre 2026, d'après les fiches produit de Tennis Warehouse (États-Unis et Europe), les mesures de son laboratoire (Tennis Warehouse University) et les pages de Yonex, consultées ce jour-là ». Aucun lien vers une fiche revendeur, aucun lien commercial ajouté.
  - **Retiré délibérément, FR et EN** : « dont les caractéristiques ne sont pas toutes définitives » / « whose specs are not all final » (FB15, 27/10/2026). Périmé depuis que la base porte des fiches revendeur des six modèles, et l'article ne cite aucune caractéristique de la CX 2027 ; le point glissant « 64 contre 66 » (F2) reste respecté.
  - **Affirmations nouvelles, à fact-checker par `tsa-pigiste`** (FR et EN) :
    - **A-N1** « depuis le 4 décembre 2026, [notre base] a aussi les sept Extreme de 2026, les cinq MUSE et les quatre Tour de 2026 » · FB45, FB46, FB47.
    - **A-N2** les quatre liens produit : Extreme → `head-extreme-mp-2026`, MUSE → `yonex-muse-100`, Tour → `prince-tour-98-2026`, « CX 200 16 × 19 (2027) » → `dunlop-cx-200-16x19-2027` · FB45 à FB48.
    - **A-N3** « dont la sortie mondiale est annoncée pour début janvier 2027 (Tennisnerd, 27/10/2026, d'après Dunlop et les revendeurs) » : « sortie mondiale » reprend « official global release date » (extrait de FB14) · FB14 et note `N_CX`.
    - **A-N4** « Elle était pourtant déjà en stock chez Tennis Warehouse, aux États-Unis et en Europe, le 4 décembre 2026 » (corps) et « le 4 décembre, elle était déjà en stock chez Tennis Warehouse (États-Unis et Europe) » (FAQ visible et JSON-LD) · FB49. **Point faible** : la mention de stock est une note de `tsa-core`, sans extrait verbatim ; rouvrir une fiche TW US ou TWE. Si elle ne tient pas, je reviens à « annoncée pour début janvier 2027 » partout (corps, FAQ, JSON-LD).
    - **A-N5** « notre base a ajouté ce jour-là six de ses modèles […] à côté de la génération précédente, la CX 200 » · FB48 (sept modèles annoncés selon FB14-FB15, CX 200 OS sans fiche, FB50).
    - **A-N6** la ligne des sources ci-dessus (nature des sources : Yonex L0, TWU L1, TW US et TWE L2) · provenance de `tsa-core`.
  - **Non changé, et pourquoi** :
    - **Figure et tableau « Du court au commerce »** : les cadres du commerce des sept pros sont `babolat-pure-aero-98`, `head-speed-mp`, `yonex-ezone-98`, `tecnifibre-tfight-305s-id` et `yonex-percept-97`, aucune des nouvelles fiches ; `--check` 0 après la fusion (le passage de `RA_RANGE.min` de 57 à 55 ne touche pas l'indice). Script et SVG non touchés ; leur « base au 3 décembre 2026 », comme la ligne « Limites » sur l'indice, reste exacte (indices inchangés sur la base du 4).
    - **Zverev** : aucune Gravity ajoutée, « absents faute de données » inchangé.
    - **Speed Sinner** : toujours absente de la base ; « Notre base ne l'a pas encore » reste vrai, aucun lien. « Bientôt disponible » (16/11/2026) reste exact à sa date ; `tsa-core` la dit en vente chez TW US le 04/12 sans extrait : Q-9.
    - **CX 200 OS 2027** : ni nommée ni liée. **Pro Staff Classic** : absente de l'article (Lehecka n'est pas cité), rien à écrire.
    - **MUSE 100 à RA 55, plus bas RA de la base** : non écrit (F2 et aucune tendance écrite sur la souplesse des cadres, §2b « Non retenu »). Aucune allégation de santé.
    - **Dates** visible, `datePublished`, `dateModified`, `article:*_time`, sitemap : laissées au 2026-12-03 (Q-8).
    - **Temps de lecture** : environ 70 mots de corps de plus par langue (FR environ 2 830, EN environ 2 970) : 11 et 12 min, inchangés.
  - **Hors périmètre, signalé** : `audit:comptages` donne 12 AVERT « 140 raquettes » / « 140 racquets » dans `guide-materiel-tennis.html` (l. 483, 514, 518, 581, 1112, 1148) et `how-to-choose-tennis-equipment.html` (l. 289, 340, 371, 375, 438, 792), dont trois sans date (FR 518, EN 289 et 375) ; plus `.next` et `public/data/catalog.json` antérieurs à la base de 162. Aucun ne vise le bilan ; non corrigés ici.
  - **Contrôles** (04/12/2026, sur 8766444 plus les trois fichiers de cette passe) :

```
$ npx tsc --noEmit
exit 0

$ npm run redaction:valeurs -- docs/redaction/bilan-materiel-tennis-2026.md
52 valeur(s) contrôlée(s), 0 écart(s)            (aucune valeur produit nouvelle citée : bloc du §5 inchangé)
exit 0

$ npm run audit:blog-funnel
  OK    public/blog : 23 pages contrôlées (GA4 unique, referrer intact)
  OK    public/en/blog : 20 pages contrôlées (GA4 unique, referrer intact)
instrument A3 intact : la lecture GA4 referrer -> configurateur reste valide
exit 0

$ npm run audit:blog-images
11 avertissement(s) — exceptions en cours, à résorber   (aucune sur le bilan)
images du blog conformes à la règle du 10/10/2026
exit 0

$ npm run audit:jsonld
  OK    FAQPage : 37 FAQ, 179 questions, chaque question et chaque réponse figurent en entier dans le texte visible
  OK    sitemap : 41 articles, chaque date `modified` est le dateModified de l'article, aucun new Date() sans argument
Conforme — 0 échec(s), 0 avertissement(s)
exit 0

$ npm run audit:claims
Conforme — 0 échec(s), 10 avertissement(s)      (les 10 antérieurs, aucun sur le bilan FR ni EN)
exit 0

$ npm run audit:comptages
Catalogue (src/data, chargeur de catalog.json) : 162 raquettes, 180 cordages
        (blog : 43 pages lues, 12 divergence(s) signalée(s) au rédacteur, jamais bloquantes)
Conforme — 0 échec(s), 14 avertissement(s)      (12 « 140 » des deux guides, .next, catalog.json ; aucun sur le bilan)
exit 0

$ npx tsx scripts/blog-covers/build-bilan-2026-figures.mts --check
  OK    (six lignes : deux SVG, blocs « figure » et « tableau » FR et EN conformes à la base)
exit 0

$ grep -rn "À SOURCER" public/blog public/en/blog
(aucune ligne, exit 1)
```

  - **Non vérifié** : `npm run build` et rendu (à l'orchestrateur) ; en particulier, les quatre liens EN `/en/racquets/<id>.html` n'existent qu'après le prebuild. Commit par chemins explicites, sans push. RELAIS → `tsa-pigiste` (A-N1 à A-N6, Q-9), puis orchestrateur (Q-8, build, rendu, push ; GO de Pierre avant toute fusion).
- 2026-12-04 · `tsa-pigiste` — fact-check de la passe post-#185 (circuit court, commit 7862df0), worktree `redac-bilan-2026-suite`. Verdicts au §5b : A-N1, A-N2, A-N3, A-N5, A-N6 conformes ; A-N4 conforme pour les États-Unis (six fiches CX 2027 de TW US en stock, 18 tailles sur 19, lues le 04/12/2026 entre 11 h 34 et 11 h 37), introuvable pour l'Europe (Tennis Warehouse Europe consigné refusé, 406, 10/10/2026 : aucune requête). Corrections C9 (retirer « et en Europe », corps, FAQ visible et JSON-LD, FR et EN), C10 (`</li>` manquant, ligne des sources EN), C11 (F11 : date de mise à jour visible, `dateModified`, `article:modified_time`, sitemap, l'article étant en ligne ; lié à Q-8). Réponse à Q-9 au §4 : Speed Sinner en stock chez deux revendeurs américains le 04/12/2026, pas chez TW US (aucune taille en stock) ; mise à jour facultative R-Q9. Faits FB51 à FB58 au §2b. Divergences pour `tsa-core` et signal F9 (pages TWE lues les 03 et 04/12 malgré le refus consigné) à l'orchestrateur, §5b point 4. Aucune page HTML ni `src/` modifiés ; `redaction:valeurs` 52/0. Commit du seul dossier, sans push. RELAIS → `tsa-redacteur` (C9, C10, C11 pour sa part, R-Q9 s'il la retient), `tsa-acquisition` (C11 : `article:modified_time`, sitemap), orchestrateur (Q-8, signal F9, GO de Pierre avant toute fusion).
- 2026-12-04 · `tsa-redacteur` — corrections du fact-check post-#185 (§5b), worktree `redac-bilan-2026-suite`, branche `agent/redaction/bilan-2026-fiches-185`, sur e523edd. Contexte : la PR #183 a été fusionnée par Pierre à 10 h 26 UTC dans sa version 455170f, avant la passe du matin ; l'article est en ligne depuis le 04/12/2026 vers 10 h 27 UTC avec la phrase fausse sur la CX 200, que 7862df0 corrige. Texte du §5b appliqué tel quel, FR et EN ; FAQ visible et JSON-LD identiques mot pour mot.
  - **C9 appliquée** (Europe retirée de la phrase de stock, trois endroits par langue) :
    - corps FR : « en stock chez Tennis Warehouse, aux États-Unis et en Europe, le 4 décembre 2026 » → « en stock chez Tennis Warehouse aux États-Unis le 4 décembre 2026 » ; EN « at Tennis Warehouse, in the US and in Europe, on December 4, 2026 » → « at Tennis Warehouse in the US on December 4, 2026 » ;
    - FAQ « Quelles raquettes sortent début 2027 ? », visible et JSON-LD : « chez Tennis Warehouse (États-Unis et Europe). » → « chez Tennis Warehouse aux États-Unis. » ; EN « at Tennis Warehouse (US and Europe). » → « at Tennis Warehouse in the US. ».
    - **Gardée** : la ligne des sources de la base, « fiches produit de Tennis Warehouse (États-Unis et Europe) », qui décrit la provenance des fiches et non un stock (A-N6 jugée conforme au §5b ; le signal F9 sur les pages TWE reste à l'orchestrateur, §5b point 4). Si l'orchestrateur ou Pierre écarte les valeurs TWE, elle se corrige avec la base.
  - **C10 appliquée** (EN) : `</li>` rétabli en fin de ligne des sources de la base, avant `</ul>`. Erreur de ma passe 7862df0 (le remplacement avait omis la balise).
  - **R-Q9 retenue** (FB54, FB55 ; sans nom de revendeur ni lien, F8 ; constat Tennisnerd du 16/11/2026 gardé) :
    - volet 3, FR : « … sans dire que c'est son cadre. Notre base ne l'a pas encore. » → « … sans dire que c'est son cadre. Le 4 décembre 2026, deux revendeurs américains l'affichaient en stock. Notre base ne l'a pas encore. » ; EN « … without saying it is his frame. It is not in our database yet. » → « … without saying it is his frame. On December 4, 2026, two US retailers listed it as in stock. It is not in our database yet. » ;
    - FAQ « Quelle raquette joue Jannik Sinner ? », visible et JSON-LD : « La marque a aussi lancé une Speed Sinner, édition spéciale de la Speed « bientôt disponible » aux États-Unis (Tennisnerd, 16/11/2026), sans dire que c'est son cadre. » → « La marque a aussi lancé une Speed Sinner, édition spéciale de la Speed, sans dire que c'est son cadre : annoncée « bientôt disponible » aux États-Unis (Tennisnerd, 16/11/2026), elle y était en stock chez deux revendeurs le 4 décembre 2026. » ; EN, même changement (« announced as "coming soon" in the US (Tennisnerd, Nov. 16, 2026), it was in stock at two US retailers on December 4, 2026 »).
  - **C11, ma part** (décision de l'orchestrateur sur Q-8 : article publié, chiffres changés) : date visible « 3 décembre 2026 » → « 3 décembre 2026 · mis à jour le 4 décembre 2026 » (EN « December 3, 2026 · updated December 4, 2026 », convention des articles mis à jour) ; `dateModified` 2026-12-03 → 2026-12-04, FR et EN. **Non touchés, à `tsa-acquisition`** : `datePublished` (l. 83 des deux pages), `article:published_time` (l. 27), `article:modified_time` (l. 28), et `modified` dans `src/app/sitemap.ts` (l. 87 pour le FR, l. 147 pour l'EN), tous au 2026-12-03.
  - **Temps de lecture** : une vingtaine de mots de plus par langue, 11 et 12 min inchangés. Aucune valeur produit nouvelle ; aucun lien ajouté ; aucune allégation de santé.
  - **Contrôles** (04/12/2026, sur e523edd plus les trois fichiers de cette passe) :

```
$ npx tsc --noEmit
exit 0

$ npm run redaction:valeurs -- docs/redaction/bilan-materiel-tennis-2026.md
52 valeur(s) contrôlée(s), 0 écart(s)
exit 0

$ npm run audit:blog-funnel
instrument A3 intact : la lecture GA4 referrer -> configurateur reste valide
exit 0

$ npm run audit:blog-images
11 avertissement(s) — exceptions en cours, à résorber   (aucune sur le bilan)
images du blog conformes à la règle du 10/10/2026
exit 0

$ npm run audit:jsonld
  OK    FAQPage : 37 FAQ, 179 questions, chaque question et chaque réponse figurent en entier dans le texte visible
  ECHEC sitemap.ts:87 BLOG_ARTICLES : « bilan-materiel-tennis-2026.html » déclare modified 2026-12-03, son JSON-LD dit dateModified 2026-12-04
  ECHEC sitemap.ts:147 EN_BLOG_ARTICLES : « pro-tennis-equipment-2026-review.html » déclare modified 2026-12-03, son JSON-LD dit dateModified 2026-12-04
  AVERT .next/server/app/sitemap.xml.body absent (npm run build) : sitemap construit non vérifié
NON CONFORME — 2 échec(s), 1 avertissement(s)
exit 1        (attendu : le sitemap revient à tsa-acquisition, C11)

$ npm run audit:claims
Conforme — 0 échec(s), 10 avertissement(s)      (les 10 antérieurs, aucun sur le bilan)
exit 0

$ npm run audit:comptages
Conforme — 0 échec(s), 14 avertissement(s)      (12 « 140 » des deux guides ; .next et catalog.json absents dans ce worktree)
exit 0

$ npx tsx scripts/blog-covers/build-bilan-2026-figures.mts --check
  OK    (six lignes : deux SVG, blocs « figure » et « tableau » FR et EN conformes à la base)
exit 0

$ grep -rn "À SOURCER" public/blog public/en/blog
(aucune ligne, exit 1)
```

  - **Non vérifié** : build et rendu (orchestrateur). Commit par chemins explicites, sans push. RELAIS → `tsa-acquisition` (C11 : `article:modified_time`, sitemap, et `datePublished` / `article:published_time` à trancher), puis orchestrateur (build, rendu, push ; signal F9 ; GO de Pierre avant toute fusion).
- 2026-12-04 · `tsa-acquisition` — deux tâches.
  - **C11, ma part**, branche `agent/redaction/bilan-2026-fiches-185`, sur décision de l'orchestrateur. `datePublished` et `article:published_time` restent au 2026-12-03, comme la date visible de publication. Passent au 2026-12-04 :
    - `article:modified_time`, l. 28 des pages FR et EN ;
    - `modified` dans `src/app/sitemap.ts`, l. 87 (FR) et l. 147 (EN).

    Rien d'autre n'est touché dans les articles. `npm run audit:jsonld` donne 0 échec, avec un seul avertissement : sitemap construit absent, faute de build. Les deux échecs sitemap du rédacteur sont levés. `npx tsc --noEmit` sort en 0.
  - **Étape 8, vérification en production** de la version en ligne (`ada9dcb`), détail au §6. Les deux URL répondent 200, et le contenu servi est celui de `main` à la réécriture des liens près (écart A1 connu). Le reste est conforme :
    - canonical et hreflang croisés ;
    - JSON-LD valide et FAQ visible = JSON-LD ;
    - neuf images en 200 ;
    - les deux URL au sitemap (`lastmod` 2026-12-03) ;
    - les cartes en tête des index FR (« Tous nos articles ») et EN ;
    - 55 liens internes en 200, aucun 4xx ni 5xx ;
    - les huit liens entrants présents.

    Au total, 97 requêtes, sans aucun refus. Aucune soumission externe. Commit par chemins explicites, sans push. RELAIS → orchestrateur (build, rendu, push ; GO de Pierre avant toute fusion ; nouvelle vérification en production après déploiement : dates du 04/12, `lastmod` du sitemap, liens des quatre fiches).
