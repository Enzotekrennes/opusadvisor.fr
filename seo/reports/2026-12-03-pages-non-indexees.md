# Pages non indexées : diagnostic du 3 décembre 2026

Source : Search Console, propriété `sc-domain:opusadvisor.fr`, rapport Indexation → Pages (dernière mise à jour Google : 30/11/2026). 19 pages non indexées, 42 indexées.

Chaque URL a été retestée le 3 décembre avec `curl` pour voir ce qu'elle renvoie aujourd'hui (colonne « Réponse actuelle »).

## Résumé

| Raison Google | Pages | Verdict |
| :- | :-: | :- |
| Page avec redirection | 6 | Normal, rien à faire |
| Introuvable (404) | 3 | Normal, rien à faire (2 sont déjà redirigées depuis) |
| Explorée, actuellement non indexée | 10 | 7 normales, 1 déjà traitée (PR #69), 1 à corriger (`/services/`), 1 à trancher (`enzo.opusadvisor.fr`) |
| Autre page avec balise canonique correcte | 0 | — |
| Détectée, actuellement non indexée | 0 | — |

Sur les 19 pages, une seule demande un vrai travail : `/services/`. Le sous-domaine `enzo.opusadvisor.fr` dépend d'une décision de ta part. Les autres sont des variantes d'URL, des fichiers techniques ou des pages supprimées, que Google a raison de ne pas indexer.

## 1. Page avec redirection (6) : normal

| URL | Dernière exploration | Réponse actuelle | Diagnostic | Action |
| :- | :- | :- | :- | :- |
| `https://opusadvisor.fr/contact` | 1 déc. 2026 | 301 → `/contact/` | Variante sans barre finale (`trailingSlash: true`) | Aucune |
| `https://opusadvisor.fr/consultant-rennes` | 1 déc. 2026 | 301 → `/consultant-rennes/` | Variante sans barre finale | Aucune |
| `https://opusadvisor.fr/articles` | 27 nov. 2026 | 301 → `/articles/` | Variante sans barre finale | Aucune |
| `https://opusadvisor.fr/articles/facturation-electronique-2026` | 25 nov. 2026 | 301 → `.../facturation-electronique-2026/` | Variante sans barre finale | Aucune |
| `http://opusadvisor.fr/` | 20 nov. 2026 | 301 → `https://opusadvisor.fr/` | Variante http | Aucune |
| `https://opusadvisor.fr/outils` | 20 nov. 2026 | 301 → `/outils/` | Variante sans barre finale | Aucune |

Le bouton « Valider la correction » de ce motif affiche « Échec ». C'est attendu : ces URL redirigent et redirigeront toujours. Inutile de relancer la validation.

## 2. Introuvable (404) (3) : normal

| URL | Dernière exploration | Réponse actuelle | Diagnostic | Action |
| :- | :- | :- | :- | :- |
| `https://opusadvisor.fr/_next/static/media/9d5a263311222317-s.p.woff2` | 26 nov. 2026 | 404 | Police d'un ancien build : le nom de fichier change à chaque build Next.js | Aucune |
| `https://opusadvisor.fr/article/ia-pme-par-ou-commencer/` | 7 juin 2026 | 301 → `/articles/ia-btp-donnees-propres/` | Article supprimé. La 301 de `docs/nginx-redirects.conf` est arrivée après l'exploration | Aucune. Google mettra la raison à jour au prochain passage |
| `https://opusadvisor.fr/article/ia-pme-par-ou-commencer` | 5 juin 2026 | 301 → `/articles/ia-btp-donnees-propres/` | Même cas, sans barre finale | Aucune |

## 3. Explorée, actuellement non indexée (10)

| URL | Dernière exploration | Réponse actuelle | Diagnostic | Action proposée |
| :- | :- | :- | :- | :- |
| `https://opusadvisor.fr/articles/marge-chantier-suivi-reel/` | 25 nov. 2026 | 200 | Doublon d'intention avec `/outils/calcul-marge-chantier/` et contenu faible. Réécrit dans la PR #69, réindexation déjà demandée | Attendre. Revérifier vers le 17 décembre |
| `https://opusadvisor.fr/articles/organisation-avant-developpement/` | 18 nov. 2026 | 301 → `/articles/automatiser-sans-erp/` | Fusionné le 29/11 dans `automatiser-sans-erp` (même sujet). Google l'a vu avant la fusion | Aucune. Il passera en « Page avec redirection » |
| `https://opusadvisor.fr/_next/static/media/e4af272ccee01ff0-s.p.woff2` | 13 nov. 2026 | 200 | Fichier de police. N'a pas vocation à être indexé | Aucune |
| `https://opusadvisor.fr/manifest.json` | 13 nov. 2026 | 200 | Manifeste PWA. N'a pas vocation à être indexé | Aucune |
| `https://enzo.opusadvisor.fr/` | 30 oct. 2026 | 200 | Portfolio personnel, site séparé sur un sous-domaine compris dans la propriété Domaine. Canonique propre, sitemap et robots.txt corrects. Peu de liens entrants : le site principal ne le cite que dans `app/layout.tsx`, `llms.txt`, les mentions légales et la page contact | **À trancher** (voir plus bas) |
| `https://enzo.opusadvisor.fr/mentions-legales.html` | 2 août 2026 | 200 | Mentions légales du portfolio. Page faible par nature | Aucune |
| `https://opusadvisor.fr/services/` | 28 août 2026 | 200 | **À corriger** (voir plus bas) | Demander l'indexation, puis renforcer la page |
| `http://opusadvisor.fr/articles/temps-administratif-artisans-btp` | 22 août 2026 | 301 → https, puis 301 → barre finale | Variante http sans barre finale. Elle fait deux redirections au lieu d'une | Aucune pour l'indexation. Optionnel : une seule 301 dans le vhost http (voir plus bas) |
| `https://opusadvisor.fr/services` | 22 août 2026 | 301 → `/services/` | Variante sans barre finale, vue avant la 301 | Aucune |
| `https://opusadvisor.fr/articles/relances-automatiques-impayes-btp` | 14 juin 2026 | 301 → `.../relances-automatiques-impayes-btp/` | Variante sans barre finale, vue avant la 301 | Aucune |

## Pages à corriger

### `/services/` : explorée le 28 août, jamais indexée

Ce que montre l'inspection d'URL : page découverte par le sitemap et par des liens depuis `/articles/` et `/outils/calcul-penalites-de-retard/`. Exploration réussie, aucune canonique sélectionnée par Google, dernière exploration le **28 août 2026**.

Ce qui l'explique, probablement :

1. **Google ne l'a pas revue depuis trois mois.** La page a beaucoup changé depuis (`f80bbcc` design lot 2, `ba8bd79` audit de cohérence, `e900f19` barre finale). Le jugement porte sur une ancienne version.
2. **Doublon partiel avec l'accueil.** L'accueil (environ 6 300 mots rendus) reprend la méthode en quatre étapes et le prix de l'Audit Stack (`HomeMethod.tsx`, `HomeClose.tsx`). `/services/` (environ 1 700 mots) n'apporte que la grille des prix en plus. Pour une requête de marque, Google peut considérer l'accueil suffisant.
3. **Contenu peu distinctif.** La page reste une liste d'offres. Elle n'a ni FAQ, ni exemple chiffré de livrable, ni réponse aux questions qu'un patron se pose avant d'acheter (combien de temps ça prend chez moi, ce que je dois préparer, ce qui se passe si le diagnostic conclut qu'il n'y a rien à faire).
4. **Peu de liens dans le contenu.** Les liens viennent du menu, de l'accueil, de `/articles/` et d'un outil. Aucun article ne renvoie vers une offre précise (par exemple vers `#diagnostic` depuis `diagnostic-operationnel-pme`).

Actions proposées, dans l'ordre :

1. **Tout de suite :** Inspection de l'URL → « Demander une indexation » sur `https://opusadvisor.fr/services/`. C'est gratuit et ça suffit peut-être.
2. **Si elle n'est toujours pas indexée dans 3 semaines :** ajouter à `/services/` une FAQ courte (4 à 5 questions avant achat), un exemple de livrable par offre (extrait anonymisé de diagnostic, carte d'outils) et un lien vers `/cas-clients/`. Réduire en contrepartie le détail des offres sur l'accueil, pour que `/services/` reste la seule page complète sur les tarifs.
3. **Maillage :** depuis `diagnostic-operationnel-pme`, `automatiser-sans-erp` et `/consultant-rennes/`, un lien contextuel vers l'offre concernée (`/services/#diagnostic`, `/services/#audit-stack`).

Aucune de ces réécritures n'est faite dans cette PR : elles attendent ton accord.

### `enzo.opusadvisor.fr` : décision à prendre

Le portfolio est un site à part, mais il apparaît ici parce que la propriété Domaine couvre tous les sous-domaines. Deux options :

- **Il doit sortir dans Google** (recherche sur ton nom) : ajouter un lien visible vers le portfolio depuis `/equipe/`, puis demander l'indexation de `https://enzo.opusadvisor.fr/`. Le site lui-même est techniquement propre (canonique, sitemap, robots.txt).
- **Il ne sert qu'en lien direct** (envoyé à un prospect) : ne rien faire. Il ne gêne pas le site principal.

## Remarques annexes

- **Double redirection http.** `http://opusadvisor.fr/articles/<slug>` passe par `https://…/<slug>` avant `https://…/<slug>/`. Ça ne bloque pas l'indexation. Une règle dans le vhost http qui redirige directement vers la version https avec barre finale économiserait un saut. À faire côté nginx sur le VPS, pas dans ce dépôt.
- **Autre chiffre sans source sur le calculateur de marge.** `app/outils/calcul-marge-chantier/page.tsx` indique aussi qu'« un compagnon n'est productif que 70 à 75 % du temps payé ». Je n'ai pas de source pour ce chiffre. Il faut le sourcer ou le reformuler, comme celui des petites dépenses. Pas corrigé ici, car hors du périmètre demandé.

## Correctif inclus dans cette PR

`app/outils/calcul-marge-chantier/page.tsx`, bloc « Les petites dépenses oubliées » : le chiffre « 5 à 15 % du déboursé sec » est retiré. Aucune source vérifiable ne donne ce ratio pour les petites fournitures. Les références trouvées (Habitatpresto, Obat, EBP, supports BTS) rangent ces dépenses tantôt dans le matériel, tantôt dans les frais de chantier, sans pourcentage type. La phrase dit désormais ce qui est vérifiable : ces dépenses s'additionnent sur la durée du chantier et sortent de la marge si elles ne sont ni prévues au devis ni rattachées au chantier. L'exemple chiffré de la page (600 € de petites dépenses) est fictif et présenté comme tel. Il reste inchangé.
