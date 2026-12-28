export interface Faq {
  question: string;
  answer: string;
}

// FAQ de l'accueil, valable pour tous les secteurs.
export const faqs: Faq[] = [
  {
    question: 'Avec quels types d’entreprises travaillez-vous ?',
    answer: `Surtout avec des organismes de formation, des entreprises de l'immobilier (agences, conciergeries) et le BTP second œuvre.

Le point commun : du travail sur le terrain ou auprès des clients, et un administratif qui déborde. Dossiers, factures, relances, plannings, le tout ressaisi dans plusieurs outils.

Si votre entreprise ne correspond pas à ce profil, on vous le dit dès le pré-audit.`,
  },
  {
    question: "Dans quels cas n'a-t-on pas besoin de vous ?",
    answer: `Quand un logiciel de votre métier couvre déjà l'essentiel et que votre équipe ne ressaisit presque rien. Dans ce cas, bien le paramétrer suffit, et l'éditeur peut vous y aider.

Pareil si vous avez peu de dossiers, ou une seule tâche pénible par mois : le temps gagné ne rembourserait pas la mission.

On regarde ça ensemble au pré-audit, et on vous dit franchement si on peut vous être utile.`,
  },
  {
    question: 'Faut-il changer de logiciel ?',
    answer: `Pas forcément. Si vos logiciels font l'affaire, on les garde : on corrige leur paramétrage, on les relie au reste (tableurs, mails, banque, planning) et, si besoin, on ajoute une application centrale plus simple à utiliser.

S'ils sont inadaptés, ou si vous partez de zéro, on construit le système complet avec vous.

On ne revend aucun logiciel. Si on vous conseille d'en changer, on n'y gagne rien.`,
  },
  {
    question: 'Combien ça coûte ?',
    answer: `Chaque étape a son prix, affiché sur la [page Services et tarifs](/services/) :

- **Pré-audit** : gratuit ;
- **Diagnostic** : 2 500 €, dont 1 000 € déduits si vous signez la mise en œuvre ;
- **Mise en œuvre** : à partir de 5 500 € ;
- **Gardien du système** : 400 à 1 500 € par mois, sans engagement.

La même page donne [le total sur un an et sur deux ans](/services/#total) pour une entreprise d'une dizaine de personnes.

Avant la mise en œuvre, le diagnostic chiffre ce que le système doit vous faire gagner : vous comparez, puis vous décidez. Pour voir clair avant même le diagnostic, commencez par le pré-audit : si une mission ne vaut pas le coup pour vous, on vous le dit. Si vous voulez seulement un avis écrit et chiffré sur vos outils, l'Audit Stack coûte 990 €.

L'Audit Stack peut aussi être financé. Avec notre partenaire Calipso Formation, organisme certifié Qualiopi, il se déroule sous forme de formation : selon votre statut, l'AGEFICE, le FAFCEA ou votre OPCO peut en prendre tout ou partie en charge. [Voir comment](/services/#financement).`,
  },
  {
    question: 'Combien de temps avant de voir des résultats ?',
    answer: `L'objectif : vous rendre 10 heures par semaine une fois le système en place. Le diagnostic chiffre le gain attendu pour votre entreprise, et on le mesure ensuite avec vous, sur vos chiffres.

Dans le détail :
- le diagnostic est livré 2 à 3 semaines après le cadrage ;
- la mise en œuvre prend 4 à 10 semaines selon ce qu'il y a à installer ;
- les premiers gains se mesurent dès la deuxième semaine de mise en œuvre.

Si on ne peut pas chiffrer le gain au départ, on ne s'engage pas.`,
  },
  {
    question: "Je ne suis pas à l'aise avec l'informatique. Il va falloir apprendre 10 outils ?",
    answer: `Non, on fait le contraire.

Le système est construit pour les personnes qui l'utilisent. Ce que vous savez déjà utiliser reste (votre logiciel, Excel, vos mails, WhatsApp), et ce qu'on ajoute est fait pour être simple : un seul écran à ouvrir au lieu de cinq.

On forme la personne qui gère l'administratif en 2 heures, et les équipes en 1 heure. La documentation reste chez vous.`,
  },
  {
    question: 'Et la facturation électronique, vous gérez ?',
    answer: `Oui, on l'aborde à chaque mission.

Depuis septembre 2026, toutes les entreprises doivent pouvoir recevoir des factures électroniques. En septembre 2027, les PME devront aussi les émettre. Un système propre se prépare en 2 à 3 mois : plus vous attendez, plus la mise en conformité coûtera cher dans l'urgence.

Pour savoir où vous en êtes, faites le [diagnostic gratuit](/diagnostic-facture-electronique/) : 7 questions, 2 minutes, sans laisser votre email.

La veille réglementaire de votre secteur est comprise dans le Gardien du système.`,
  },
  {
    question: "Et si Enzo n'est pas disponible, ou si vous disparaissez dans 2 ans ?",
    answer: `Votre système continue de tourner. Gwendoline, associée, est en appui sur tous les projets : si vous l'acceptez, elle a aussi accès aux sauvegardes de votre système.

Et pour qu'il tienne même sans nous, on prend quatre engagements :
- des scénarios simples, documentés un par un, qui envoient une alerte quand ils échouent, et qu'un autre prestataire peut reprendre ;
- une documentation complète remise à votre équipe à la fin de la mise en œuvre ;
- la formation des personnes qui utilisent le système au quotidien ;
- tous les comptes et tous les outils restent à votre nom, jamais au nôtre.

Avec le Gardien, on répond sous un jour ouvré en cas de panne. Il est sans engagement, sauf la formule Premium (12 mois) : vous le gardez tant qu'il vous sert.`,
  },
  {
    question: 'Vous pouvez travailler avec mon expert-comptable ?',
    answer: `Oui, et c'est même souvent une bonne idée.

On se partage le travail : votre expert-comptable garde la comptabilité et le pilotage financier, on s'occupe des outils et de la façon dont ils s'enchaînent au quotidien.`,
  },
];

// FAQ de la page Services et tarifs : ce qu'on se demande une fois les prix lus.
export const faqsServices: Faq[] = [
  {
    question: 'Audit Stack ou diagnostic : lequel choisir ?',
    answer: `L'Audit Stack (990 €, 10 jours ouvrés) porte sur vos outils : vous recevez une recommandation pour chacun, l'ajouter, le remplacer ou le relier.

Le diagnostic (2 500 €, 2 à 3 semaines) porte sur toute l'entreprise : entretiens avec l'équipe, circuit des devis et des factures, puis un plan chiffré présenté en direct.

Si vous comptez faire construire un système, prenez le diagnostic : 1 000 € sont déduits de la mise en œuvre si vous la signez.`,
  },
  {
    question: "Peut-on s'arrêter après le diagnostic ?",
    answer: `Oui. Chaque étape se décide séparément.

Le plan vous appartient : vous pouvez l'appliquer vous-même ou le confier à quelqu'un d'autre.`,
  },
  {
    question: 'Que comprend le prix de la mise en œuvre ?',
    answer: `La construction du système prévu au diagnostic, les tests sur vos vrais dossiers, la formation de l'équipe et la documentation.

Les abonnements aux outils (Make, Airtable…) sont en plus : ils sont à votre nom et vous les payez à l'éditeur, sans marge de notre part.`,
  },
  {
    question: 'Faut-il ajouter la TVA à ces prix ?',
    answer: `Non. La TVA ne s'applique pas (article 293 B du CGI) : le prix affiché est le prix payé.`,
  },
  {
    question: 'Le Gardien est-il obligatoire ?',
    answer: `Non. Sans lui, votre système continue de tourner, les comptes restent à votre nom et la documentation permet à un autre prestataire de le reprendre.

Avec lui, on surveille les automatisations, on répare en cas de panne, et 2 à 4 heures d'évolutions sont comprises chaque mois, à partir de 400 €. En cas de panne, on vous répond sous un jour ouvré.

Une demande qui dépasse ces heures fait l'objet d'un devis à part, que vous validez avant qu'on commence.`,
  },
  {
    question: 'Qui signe le contrat, et qui fait le travail ?',
    answer: `Enzo Monnier, pour les deux. Il signe le contrat avec son entreprise individuelle, il en répond, et c'est lui qui construit votre système.

Gwendoline, associée, est en appui sur tous les projets, avec sa propre entreprise individuelle. Votre interlocuteur reste Enzo du pré-audit au Gardien.`,
  },
  {
    question: 'Où sont stockées nos données ?',
    answer: `Dans vos outils, sur vos comptes. Les systèmes qu'on installe (Airtable, Make, Softr, Supabase…) sont ouverts au nom de votre entreprise, et vos données y restent.

Aucune donnée de client n'est stockée sur le serveur de ce site. Le pays où chaque outil héberge vos données dépend de son éditeur : on le vérifie avec vous avant de le choisir.`,
  },
];

// FAQ de la page Secteurs > BTP.
export const faqsBtp: Faq[] = [
  {
    question: 'Quel logiciel de gestion choisir pour une entreprise du second œuvre ?',
    answer: `Celui qui supprime vos ressaisies, quel que soit son nom. Batappli, Tolteck, Obat, EBP Bâtiment, Onaya ou Sage Batigest font des devis et des factures. Pour vous, la différence se joue sur le reste : suivi de chantier, planning, pointage des heures, lien avec la comptabilité.

Avant de choisir, listez ce que votre équipe refait à la main chaque semaine : situations, relances, marge réelle par chantier, heures. Le bon outil fait disparaître ces tâches, seul ou relié aux autres.

On ne touche aucune commission sur les logiciels. Pendant le pré-audit, on regarde avec vous si le vôtre suffit ou s'il faut en changer.`,
  },
  {
    question: 'Vous travaillez avec des boîtes comme la mienne ?',
    answer: `Oui. Dans le BTP, on travaille avec le second œuvre : électricité, plomberie, chauffage-clim et multi-technique, de 8 à 60+ collaborateurs. Ça va de l'artisan bien organisé à la PME qui a plusieurs agences.

On connaît votre vocabulaire (CCTP, DPGF, situation, retenue de garantie, MaPrimeRénov', RGE, autoliquidation de TVA) et vos logiciels (Batappli, Tolteck, Obat, EBP Bâtiment, Onaya, Sage Batigest).

Si votre boîte ne correspond pas à ce profil, on vous le dit dès le premier appel.`,
  },
  {
    question: 'Qui signe le contrat, et qui fait le travail ?',
    answer: `Enzo Monnier, pour les deux. Il signe le contrat avec son entreprise individuelle, il en répond, et c'est lui qui construit votre système.

Gwendoline, associée, est en appui sur tous les projets, avec sa propre entreprise individuelle. Votre interlocuteur reste Enzo du pré-audit au Gardien.`,
  },
  {
    question: "J'utilise déjà Batappli (ou Tolteck, Obat, EBP). Il faut que je change ?",
    answer: `Pas forcément. Si votre logiciel fait l'affaire, on le garde : on corrige son paramétrage, on le relie au reste (Excel, WhatsApp, la banque, le planning) et, si besoin, on ajoute une application centrale où se retrouvent vos chantiers.

S'il est inadapté, ou si vous partez de zéro, on construit le système complet avec vous.

On ne revend aucun logiciel. Si on vous conseille d'en changer, on n'y gagne rien.`,
  },
  {
    question: 'Combien ça coûte, au total, de refaire mon système ?',
    answer: `Ça dépend surtout de la taille de votre boîte. Trois cas typiques, une fois déduits les 1 000 € du diagnostic qu'on retire de la mise en œuvre :

- **8 à 12 personnes** : Diagnostic 2 500 € + Mise en œuvre 5 500 € + Gardien 400 €/mois sans engagement. Sur deux ans, comptez environ 16 600 € au total.
- **15 à 25 personnes** : Diagnostic 2 500 € + Mise en œuvre 9 000 € + Gardien 600 €/mois. Sur deux ans, environ 25 000 €.
- **PME de 30 à 60+ personnes, plusieurs agences** : Diagnostic Premium 4 500 € + Mise en œuvre 25 000 € + Gardien Premium 1 500 €/mois, avec engagement de 12 mois. Sur deux ans, environ 64 500 €.

Pour voir clair avant de vous engager, commencez par le pré-audit, gratuit. Si vous voulez seulement un avis écrit et chiffré sur vos outils, l'Audit Stack coûte 990 €. Si vous êtes artisan, il peut être financé par le FAFCEA, avec notre partenaire Calipso Formation, organisme certifié Qualiopi : [voir comment](/services/#financement).`,
  },
  {
    question: 'Combien de temps avant de voir des résultats ?',
    answer: `L'objectif : vous rendre 10 heures par semaine une fois le système en place. Le diagnostic chiffre le gain attendu pour votre entreprise, et on le mesure ensuite avec vous, sur vos chiffres.

Dans le détail :
- le diagnostic est livré 2 à 3 semaines après le cadrage ;
- la mise en œuvre prend 4 à 10 semaines selon ce qu'il y a à installer ;
- les premiers gains se mesurent dès la deuxième semaine de mise en œuvre.

Si on ne peut pas chiffrer le gain au départ, on ne s'engage pas.`,
  },
  {
    question: "Je suis nul en informatique. Vous allez m'obliger à apprendre 10 outils ?",
    answer: `Non, on fait le contraire.

Le système est construit pour les personnes qui l'utilisent. Ce que vous savez déjà utiliser reste (Batappli, Excel, WhatsApp, vos mails), et ce qu'on ajoute est fait pour être simple : un seul écran à ouvrir au lieu de cinq, ou une appli sur le téléphone pour les équipes sur le terrain.

On forme votre secrétaire en 2 heures et vos chefs d'équipe en 1 heure. La documentation reste chez vous.`,
  },
  {
    question: 'Et la facturation électronique, vous gérez ?',
    answer: `Oui, on l'aborde à chaque mission.

Depuis septembre 2026, toutes les entreprises doivent pouvoir recevoir des factures électroniques. En septembre 2027, les PME devront aussi les émettre. Un système propre se prépare en 2 à 3 mois : plus vous attendez, plus la mise en conformité coûtera cher dans l'urgence.

Pour savoir où vous en êtes, faites le [diagnostic gratuit](/diagnostic-facture-electronique/) : 7 questions, 2 minutes, sans laisser votre email.

La veille réglementaire (RE2020, MaPrimeRénov', facturation électronique, autoliquidation de TVA) est comprise dans le Gardien du système.`,
  },
  {
    question: "Et si Enzo n'est pas disponible, ou si vous disparaissez dans 2 ans ?",
    answer: `Votre système continue de tourner. Gwendoline, associée, est en appui sur tous les projets : si vous l'acceptez, elle a aussi accès aux sauvegardes de votre système.

Et pour qu'il tienne même sans nous, on prend quatre engagements :
- des scénarios simples, documentés un par un, qui envoient une alerte quand ils échouent, et qu'un autre prestataire peut reprendre ;
- une documentation complète remise à votre équipe à la fin de la mise en œuvre ;
- la formation de vos collaborateurs (secrétaire, chefs d'équipe, chargé d'affaires) ;
- tous les comptes et tous les outils restent à votre nom, jamais au nôtre.

Avec le Gardien, on répond sous un jour ouvré en cas de panne. Il est sans engagement, sauf la formule Premium (12 mois) : vous le gardez tant qu'il vous sert.`,
  },
  {
    question: 'Vous pouvez travailler avec mon expert-comptable ?',
    answer: `Oui, et c'est même souvent une bonne idée.

On se partage le travail : votre expert-comptable garde la comptabilité et le pilotage financier, on s'occupe des outils et de la façon dont ils s'enchaînent au quotidien.

Les experts-comptables repèrent souvent des fuites chez leurs clients : situations oubliées, retenues de garantie jamais récupérées, marges chantier illisibles. C'est exactement le genre de problème qu'on règle.`,
  },
];

// FAQ de la page Secteurs > Formation.
export const faqsFormation: Faq[] = [
  {
    question: 'Les dossiers de financement partent-ils vraiment tout seuls ?',
    answer: `Leur préparation, oui : la convention, le programme et le certificat de réalisation se remplissent avec les informations déjà saisies.

L'envoi dépend du financeur. S'il accepte les dossiers par mail, le système les envoie. Les dossiers OPCO se déposent sur l'extranet de chaque OPCO : votre équipe les y dépose, déjà complets.`,
  },
  {
    question: 'Est-ce que ça aide pour Qualiopi et pour le BPF ?',
    answer: `Oui, pour la préparation. Émargements, évaluations et certificats se rangent dans le dossier de la session au moment où ils sont produits. Les heures, les stagiaires et les produits se comptent au fil de l'année.

La déclaration du BPF et les réponses à l'auditeur restent à votre charge. Pour les préparer : [les documents demandés à l'audit Qualiopi](/articles/documents-obligatoires-qualiopi/) et [le BPF, cadre par cadre](/articles/bilan-pedagogique-et-financier/).`,
  },
  {
    question: 'Qui garde les données de nos stagiaires ?',
    answer: `Vous. Les outils qu'on installe (Airtable, Make…) sont ouverts au nom de votre organisme, et les données y restent.

Si on arrête de travailler ensemble, vous gardez les comptes, les données et la documentation.`,
  },
];

// FAQ de la page Secteurs > Immobilier.
export const faqsImmobilier: Faq[] = [
  {
    question: 'On garde notre channel manager ou notre logiciel de transaction ?',
    answer: `Oui, s'il fait l'affaire. Beds24, Smoobu, Lodgify, Apimo, Hektor ou Netty continuent de gérer vos réservations ou vos mandats, et le système part de leurs données.

Un point à vérifier au départ : l'accès à ces données dépend de l'éditeur et de votre abonnement.

On ne revend aucun logiciel. Si on vous conseille d'en changer, on n'y gagne rien.`,
  },
  {
    question: 'Un logiciel de conciergerie ne suffit-il pas ?',
    answer: `Si, tant que vous gérez peu de logements et que vos contrats se ressemblent. Gardez alors votre logiciel et paramétrez-le bien.

On devient utile quand vous ressaisissez d'un outil à l'autre : des contrats différents selon les propriétaires, des factures de prestataires à répartir, des plannings de ménage tenus à part.`,
  },
  {
    question: 'Chaque propriétaire a son contrat. Un seul traitement peut-il tous les facturer ?',
    answer: `Oui. Le taux de commission et les règles de chaque contrat sont notés dans la fiche du propriétaire, et le traitement les applique. Les factures se créent en brouillon : quelqu'un les valide avant l'envoi.

C'est en place chez [Madame Conciergerie](/cas-clients/#conciergerie), qui avait une automatisation par propriétaire. Il n'en reste qu'une pour tous.`,
  },
  {
    question: "On a déjà un système, monté par quelqu'un d'autre. Vous le reprenez ?",
    answer: `Oui. On l'a fait pour [Madame Conciergerie](/cas-clients/#conciergerie) : ses applications Softr ont été refaites et ses automatisations revues.

Depuis septembre 2025, on en assure la maintenance et les évolutions.`,
  },
];

// Texte aplati (sans markdown) pour le schema FAQPage.
const plainText = (md: string): string =>
  md.replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/^- /gm, '• ').trim();

export const faqPageJsonLd = (items: Faq[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: plainText(faq.answer),
    },
  })),
});

export const faqJsonLd = faqPageJsonLd(faqs);
