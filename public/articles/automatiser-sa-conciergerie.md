---
title: "Automatiser sa conciergerie : par où commencer après le PMS"
metaDescription: "Automatiser sa conciergerie : ce que le PMS laisse à la main et par où commencer, de la facture prestataire au relevé du propriétaire."
date: "2026-11-23"
keywords: ["automatiser sa conciergerie", "automatisation facturation conciergerie", "automatisation conciergerie", "logiciel conciergerie airbnb"]
essentiel:
  - "Configurez d'abord à fond ce que votre PMS sait déjà faire, comme les messages aux voyageurs, les tâches de ménage et les codes d'accès."
  - "Ce qui reste à la main se loge entre les outils, dans les règles de chaque contrat, le rattachement des factures des prestataires et, si votre PMS ne la produit pas ou la produit sans les dépenses saisies ailleurs, la facture de commission."
  - "Commencez par une seule fiche par logement et par propriétaire, puis rattachez les factures des prestataires, puis facturez tous les propriétaires en un seul traitement, en brouillon, relu avant envoi."
faq:
  - q: "Peut-on automatiser la facturation des propriétaires d'une conciergerie ?"
    a: "Oui, à condition que les règles de chaque contrat (taux de commission, postes refacturés) soient écrites à un seul endroit et que chaque facture de prestataire soit rattachée à son logement. Un même traitement lit alors les réservations et les dépenses du mois et prépare toutes les factures en brouillon. Une personne les relit avant l'envoi."
  - q: "Un PMS suffit-il pour automatiser une conciergerie ?"
    a: "Il suffit pour la partie voyageurs si vous le configurez entièrement. Certains PMS proposent aussi une facturation des propriétaires, et Léa en fait une fonction. Faites trois tests sur votre compte (une réservation annulée, un propriétaire fictif, l'export de fin de mois) pour voir ce qui reste à la main chez vous."
  - q: "Que faut-il garder humain dans une conciergerie automatisée ?"
    a: "La relecture des factures avant l'envoi, la réponse au propriétaire qui conteste une ligne, les litiges avec les voyageurs et les gestes commerciaux. Ce sont des décisions qui engagent la relation avec le propriétaire, et une automatisation ne fait que les préparer."
  - q: "Les frais de ménage refacturés au propriétaire sont-ils soumis à la TVA ?"
    a: "Cela dépend de la façon dont la dépense est engagée. Le BOFiP (BOI-TVA-BASE-10-10-30, § 200) exclut de la base de TVA d'un intermédiaire les sommes engagées au nom et pour le compte de son mandant, avec reddition de compte précise, justification de leur nature ou de leur montant exact et comptes de passage. Faites qualifier vos frais de ménage par votre expert-comptable avant de régler le traitement."
  - q: "La facture électronique change-t-elle quelque chose pour une conciergerie ?"
    a: "Oui. Depuis le 1er septembre 2026, toute entreprise doit pouvoir recevoir des factures électroniques, et les petites et micro-entreprises devront les émettre au plus tard le 1er septembre 2027, selon impots.gouv.fr. Le traitement qui produit vos factures de commission devra donc passer par une plateforme agréée. Selon le statut de chaque propriétaire, il s'agira de facture électronique ou d'e-reporting, à voir avec votre comptable."
---

*Catégorie : Méthode — Lecture : 9 minutes — Auteur : Enzo Monnier, Opus Advisor*

Le 1er du mois, dans une conciergerie de vingt propriétaires, les séjours viennent de l'export du PMS, les ménages du fichier du prestataire, le linge d'une facture de blanchisserie qui mélange six logements. Le PMS a fait son travail, et les relevés se recomposent à la main entre les outils.

Configurez d'abord entièrement ce que votre PMS sait faire (messages, ménage, accès). Puis, dans cet ordre, une seule fiche par logement et par propriétaire, le rattachement des factures des prestataires, et la facturation de tous les propriétaires en un seul traitement, relu avant envoi. Nous ne vendons aucun logiciel, sans partenariat ni commission avec un éditeur, et ceux cités ici sont des exemples consultés en novembre 2026.

## Ce que votre PMS fait déjà, et où il s'arrête

Léa, éditeur de PMS, liste parmi les automatisations utiles [les messages de confirmation, l'alerte de ménage et la génération de code d'accès](https://lea.immo/blog/pms-conciergerie-automatisations-utiles), et ajoute dans son propre logiciel « le bilan du mois, envoyé à chaque propriétaire le 1er ». Votre PMS couvre peut-être une partie de la facturation. Le tableau ci-dessous est une grille à vérifier sur votre compte, il ne décrit aucun logiciel en particulier.

| Dans le PMS, à configurer à fond | Entre les outils, à vérifier chez vous |
| :- | :- |
| Calendriers synchronisés entre plateformes | La fiche propriétaire et les règles de son contrat |
| Messages programmés aux voyageurs | Les factures de ménage, de linge et de maintenance |
| Tâches et planning de ménage | Le rattachement de chaque dépense au logement et au séjour |
| Codes d'accès, livret d'accueil | La facture de commission quand le PMS ne la fait pas, et les frais refacturés qui n'y sont pas saisis |
| Relances d'avis | L'envoi des pièces au comptable |
| Bilan propriétaire, si l'éditeur le propose | Le numéro d'enregistrement, les tarifs de taxe de séjour |

Situation type, une réservation est annulée la veille. Le ménage disparaît du planning, mais le linge était déjà préparé, et la facture de blanchisserie arrive quand même en fin de mois. Elle doit trouver son logement, et quelqu'un doit décider si elle est refacturée au propriétaire.

Faites trois tests sur votre compte. Annulez une réservation de test, ajoutez un propriétaire fictif en comptant ce qu'il faut dupliquer, et notez ce qui manque à l'export de fin de mois pour produire un relevé.

Au-delà, les données doivent sortir du PMS. [La documentation de l'API Smoobu](https://docs.smoobu.com/), par exemple, prévoit des webhooks à la création, la modification, l'annulation et la suppression d'une réservation, de quoi faire suivre les annulations à une base externe. L'accès à l'API varie selon l'éditeur et la formule.

## Par quoi commencer, selon le risque pour l'argent des propriétaires

Avant tout, chronométrez une fin de mois réelle. Les gains de temps annoncés par plusieurs pages d'éditeurs lues pour ce guide viennent de leurs propres études ou n'ont pas de source, et nous n'en reprenons aucun.

Notre ordre, une méthode non mesurée, suit le coût d'une erreur. Un message mal parti s'excuse, une ligne fausse sur le relevé d'un propriétaire peut coûter un mandat.

1. Configurer ce que le PMS sait faire. Sinon, vous automatisez autour d'un outil sous-employé.
2. Une seule fiche par logement et par propriétaire. Sans elle, chaque automatisation copie sa propre version du contrat.
3. Le rattachement des factures des prestataires. Sans lui, la facturation tourne sur des dépenses incomplètes.
4. La facturation de tous les propriétaires en un seul traitement, en brouillon. Sans le brouillon, une erreur part chez vingt propriétaires à la fois.
5. L'envoi au comptable et les alertes d'échec. Sans alerte, un traitement arrêté passe inaperçu jusqu'à la réclamation.

## Une seule fiche par logement et par propriétaire

La fiche contient ce que le contrat fixe et les données réglementaires du logement. Le taux de commission, les postes refacturés, le rythme de facturation, le numéro d'enregistrement, la commune. Chaque information y est saisie une fois, et tous les traitements la lisent.

Autre situation type, un propriétaire renégocie sa commission en juin. Le taux change dans le tableur de facturation et reste l'ancien dans le fichier des relevés, et c'est le propriétaire qui remarque l'écart en septembre.

Le numéro d'enregistrement y a sa place, puisqu'il [devra figurer sur l'annonce de location](https://www.service-public.gouv.fr/particuliers/actualites/A18880). C'est la [loi n° 2024-1039 du 19 novembre 2024](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000050612711), dite loi Le Meur, qui impose à chaque loueur une déclaration enregistrée par un téléservice national (article L. 324-1-1 du code du tourisme). Au 23 novembre 2026, service-public.gouv.fr (actualité du 27 juillet) et [la DGE](https://www.entreprises.gouv.fr/espace-entreprises/s-informer-sur-la-reglementation/lapi-meubles-guichet-unique-de-centralisation) (page mise à jour le 23 juillet) annonçaient toujours le téléservice national d'enregistrement pour le quatrième trimestre 2026, sans date précise. Les numéros délivrés par les communes devront y être renouvelés pendant une période transitoire. Une fiche unique évite de corriger chaque numéro dans chaque outil.

La même page de la DGE cite les conciergeries de meublés de tourisme parmi les intermédiaires de meublés. Elle précise que l'inscription à l'API meublés, en version bêta, est obligatoire pour un intermédiaire qui gère au moins un meublé dans une commune déjà inscrite, et elle rattache au numéro d'enregistrement le nombre de jours de location, l'adresse et les URL des annonces. Le détail de ce que cela vous impose se vérifie avec un avocat, et un numéro faux dans la fiche se propage partout.

Les [tarifs de taxe de séjour](/articles/declarer-taxe-de-sejour-airbnb/) changent chaque année. Une mise à jour par commune, à un seul endroit, suffit.

## Les factures des prestataires, rattachées au bon logement

Chaque facture de ménage, de linge ou de maintenance doit être rattachée au logement et, quand c'est possible, au séjour qui l'a causée. Elle doit aussi dire si la dépense est refacturée au propriétaire, et la facture de blanchisserie qui couvre six logements se ventile une fois, à son arrivée.

Cette séparation compte aussi pour la TVA. Le BOFiP (BOI-TVA-BASE-10-10-30, [§ 200](https://bofip.impots.gouv.fr/bofip/488-PGP.html)) exclut de la base de TVA d'un intermédiaire les sommes que lui rembourse son mandant, si elles correspondent à des dépenses « engagées au nom et pour le compte de leurs mandants », donnent lieu à une « reddition de compte précise », sont justifiées dans leur nature ou leur montant exact, et passent par des comptes de passage. Un ménage que vous achetez en votre nom pour l'inclure dans votre prestation ne remplit pas la première condition, et ce n'est donc pas un débours au sens du § 200. Savoir comment vos propres frais de ménage sont engagés, c'est la question à poser à votre expert-comptable. Quelle que soit la réponse, le circuit garde séparées commission et dépenses refacturées, chaque ligne reliée à sa pièce.

Côté réception, toutes les entreprises doivent [« être en capacité de recevoir des factures électroniques »](https://www.impots.gouv.fr/professionnel/je-decouvre-la-facturation-electronique) depuis le 1er septembre 2026, selon impots.gouv.fr. Les petites et micro-entreprises, comme un prestataire de ménage auto-entrepreneur, émettront au plus tard le 1er septembre 2027. Une facture reçue en données structurées se rattache plus facilement, si le circuit va la chercher. Le calendrier est détaillé dans notre article sur [la facturation électronique en 2026](/articles/facturation-electronique-2026/), écrit pour le BTP mais valable sur ce point.

## Facturer tous les propriétaires en un seul traitement

Nous avons repris en entier le système existant d'une conciergerie, fait d'applications Softr et d'automatisations (applications refaites, automatisations revues), et [nous en assurons la maintenance et les évolutions](/services/) chaque mois depuis septembre 2025. La facturation reposait sur une automatisation par propriétaire. Elle passe désormais par une seule pour tous, et un nouveau propriétaire ne demande plus de nouvelle automatisation. Selon le schéma simplifié [publié avec ce cas](/cas-clients/), le traitement part chaque 1er du mois, lit dans Airtable les propriétaires à facturer et leurs réservations, calcule la commission, les débours de ménage et la blanchisserie, ne retient que les postes facturables et crée la facture en brouillon dans Qonto. Ce sont les outils de ce cas, cités sans recommandation.

Voici une facture mensuelle fictive de ce type, sans taux de TVA, qui dépend de la qualification de chaque ligne.

```facture
Facture de commission et frais refacturés, exemple fictif
Période : octobre 2026
Logement : T2 fictif, n° d'enregistrement repris de la fiche logement

Revenus des séjours du mois    1 920,00 €
  Base de calcul de la commission, 4 séjours
Commission    384,00 €
  20 % fictif, lu dans la fiche propriétaire
Ménages de fin de séjour, 4 passages    240,00 €
  Factures du prestataire rattachées une à une aux séjours
Blanchisserie, 4 jeux de linge    96,00 €
  Part de ce logement sur la facture de blanchisserie du mois

Commission HT    384,00 €
Frais refacturés    336,00 €
Total hors taxes    720,00 €

TVA : traitement de chaque ligne à valider avec votre expert-comptable
```

Ce que la conciergerie facture, et ce qu'elle rend au propriétaire à côté de la facture, peut changer selon le montage retenu. Notre article sur [la carte G en conciergerie et ses montages](/articles/carte-g-conciergerie/) les compare, avec les textes.

Chaque ligne renvoie à sa source. Une ligne sans pièce doit être signalée par le traitement, jamais complétée par lui. C'est le type de système que [nous mettons en place pour les conciergeries](/secteurs/immobilier/), relié au PMS en place quand il fait l'affaire.

Petite ou micro-entreprise, votre conciergerie devra émettre ses factures de commission par une plateforme agréée au plus tard le 1er septembre 2027, avec un e-reporting au même calendrier, selon [la même page d'impots.gouv.fr](https://www.impots.gouv.fr/professionnel/je-decouvre-la-facturation-electronique). Le statut du propriétaire (particulier, SCI, loueur en meublé) décide si sa facture relève de l'une ou de l'autre. Votre comptable tranche, et notre [diagnostic facture électronique](/diagnostic-facture-electronique/), gratuit, vous situe en quelques questions. Si vous dirigez une agence de transaction, la réception des factures de vos agents commerciaux est traitée dans notre article sur [la facturation électronique en agence immobilière](/articles/facturation-electronique-agence-immobiliere/).

## Ce qui reste à une personne

Relire les brouillons avant l'envoi. Répondre au propriétaire qui conteste une ligne de blanchisserie. Trancher un litige avec un voyageur, décider d'un geste commercial. Léa le résume dans la page déjà citée, « Un bon PMS automatise les répétitions, pas la responsabilité. » Décidez donc qui, chez vous, relit les brouillons, et avant quelle date ils partent.

Les données des voyageurs et des propriétaires transitent par des outils tiers, ne faites circuler que ce dont chaque traitement a besoin.

## Un circuit automatisé se surveille

Un nouveau propriétaire, un contrat renégocié, un changement de PMS touchent le circuit, et les éditeurs changent aussi leurs outils. Smoobu a annoncé dans [sa documentation](https://docs.smoobu.com/) que les requêtes faites avec une ancienne clé d'API cesseraient de fonctionner après le 31 octobre 2026, date d'abord fixée au 25 septembre. Sans alerte d'échec, c'est le propriétaire sans relevé qui vous le signale.

Nommez la personne qui reçoit les alertes d'échec, et suivez l'ouverture du téléservice national d'enregistrement et l'échéance de septembre 2027. C'est pour cette raison que le système de la conciergerie citée plus haut est suivi chaque mois.

Cette fin de mois, notez chaque export, copier-coller et fichier ouvert pour produire vos relevés. Cette liste vous dira par où commencer.

---

**Vous voulez savoir ce qui peut partir seul dans votre fin de mois ?** Pré-audit gratuit en visio, 30 minutes, sans engagement. Vous nous montrez votre PMS et vos fichiers de facturation, nous repérons les trois points où l'information se ressaisit.

[Réserver le pré-audit gratuit](/contact/)

---

*Sources : [impots.gouv.fr, je découvre la facturation électronique (page modifiée le 26 mai 2026)](https://www.impots.gouv.fr/professionnel/je-decouvre-la-facturation-electronique), [BOFiP, BOI-TVA-BASE-10-10-30, § 200](https://bofip.impots.gouv.fr/bofip/488-PGP.html), [service-public.gouv.fr, actualité du 27 juillet 2026 sur les meublés de tourisme](https://www.service-public.gouv.fr/particuliers/actualites/A18880), [Légifrance, loi n° 2024-1039 du 19 novembre 2024](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000050612711), [DGE, l'API meublés (mise à jour du 23 juillet 2026)](https://www.entreprises.gouv.fr/espace-entreprises/s-informer-sur-la-reglementation/lapi-meubles-guichet-unique-de-centralisation), [documentation de l'API Smoobu, consultée le 23 novembre 2026](https://docs.smoobu.com/), [Léa, automatisations utiles en conciergerie](https://lea.immo/blog/pms-conciergerie-automatisations-utiles).*
