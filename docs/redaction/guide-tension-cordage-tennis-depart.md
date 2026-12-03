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
| Mise à jour planifiée | à fixer par `tsa-acquisition` si des générations de raquettes (Blade 100 V10, Pure Drive 2024) entrent dans le texte |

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

### Requête et intention

- Requête principale FR : …
- Requête principale EN : …
- Requêtes secondaires : …
- Intention, en une phrase (ce que le lecteur veut savoir ou décider) : …

### Durée de vie (evergreen d'abord, charte §1)

- Durée de vie attendue : … (des années · une saison · quelques semaines)
- Pourquoi : … (intention durable, ou raison qui justifie l'exception d'actualité)
- Année dans le titre ou le slug : non · oui, parce que … → date de mise à jour planifiée en en-tête

### SERP observée

Un relevé est un indice (personnalisation, localisation), pas une mesure : moteur, date et requête exacte.

| Moteur | Date | Rang | Résultat | Ce qu'il couvre | Ce qu'il rate |
|---|---|---|---|---|---|
| Bing | | | | | |
| Google | | | | | |

### Angle différenciant

Ce que TSA peut dire et que les résultats ci-dessus ne disent pas (le bras, l'indice RCS, les données de la base) : …

### Cannibalisation

| Article existant | Requête proche | Décision (lier · fusionner · différencier) |
|---|---|---|
| | | |

### Balises proposées

| | FR | EN |
|---|---|---|
| title (60 caractères au plus) | | |
| meta description (155 au plus) | | |
| H1 | | |
| slug | | |

### Plan proposé (H2, H3)

1. …

### Maillage

- Entrants (articles existants qui pointeront vers celui-ci, avec l'ancre envisagée) : …
- Sortants (lien vers le configurateur dans le corps, obligatoire ; fiches produit ; articles) : …

### Questions de faits pour le pigiste

- Q1. …

### Visuels suggérés

- Couverture : …
- Corps : … (schéma, graphique tiré de la base, photo légendée)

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
