import { getAllArticles } from '@/lib/articles';
import { cases } from '@/lib/cases';
import { faqs, faqsFormation, faqsImmobilier, faqsServices } from '@/lib/faqData';
import { pilotPrice, priceExample } from '@/lib/method';
import { tools } from '@/lib/tools';

const SITE_URL = 'https://opusadvisor.fr';

export const dynamic = 'force-static';

/** Réponse de FAQ en une ligne de texte brut (sans gras ni listes Markdown). */
const plain = (md: string) =>
  md
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/\[([^\]]+)\]\((\/[^)]*)\)/g, `$1 (${SITE_URL}$2)`)
    .replace(/^- /gm, '')
    .replace(/\s*\n+\s*/g, ' ')
    .trim();

// Résumé du site pour les assistants IA (format llmstxt.org), régénéré à chaque build :
// articles, outils, cas clients et FAQ suivent automatiquement leurs fichiers de données.
export function GET() {
  const articles = getAllArticles()
    .map((a) => `- [${a.title}](${SITE_URL}/articles/${a.slug}/): ${a.description}`)
    .join('\n');

  const toolLines = tools
    .map((t) => `- [${t.title}](${SITE_URL}/outils/${t.slug}/): ${t.description}`)
    .join('\n');

  const caseLines = cases.map((c) => `- ${c.client} : ${c.title}. ${c.done} ${c.result}`).join('\n');

  const faqLines = [...faqs, ...faqsServices, ...faqsFormation, ...faqsImmobilier].map((f) => `### ${f.question}\n${plain(f.answer)}`).join('\n\n');

  const body = `# Opus Advisor

> Opus Advisor construit des systèmes de gestion complets et automatisés pour les petites entreprises, à l'image de chacune. Selon le besoin : des automatisations entre les outils déjà en place (logiciel métier, tableurs, mails, banque, comptabilité), une application centrale qui réunit ces outils, ou un système monté de A à Z. Secteurs : organismes de formation, immobilier et conciergerie, BTP second œuvre. Objectif annoncé : rendre 10 heures par semaine au dirigeant une fois le système en place, mesuré avec lui. Basé à Vannes, intervient partout en France. Indépendant de tout éditeur de logiciel.

## Repères
- Opus Advisor est le nom commercial de l'entreprise individuelle d'Enzo Monnier (SIRET 982 515 751 00013), créée en 2023. Siège à L'Hermitage (Ille-et-Vilaine) ; Enzo Monnier travaille depuis Vannes (Morbihan).
- Aucun lien avec la société OPUS ADVISOR immatriculée à Neuilly-sur-Seine.
- Enzo Monnier : formé à Epitech (5 ans d'études, diplôme d'expert en nouvelles technologies obtenu en 2026), il a développé des logiciels métier pendant 3 ans avant de passer au conseil. Il code lui-même les systèmes qu'il installe, sans sous-traitant.
- Équipe : Enzo Monnier, fondateur, signe les contrats et suit chaque mission. Gwendoline, associée, l'épaule avec sa propre entreprise individuelle : elle est en appui sur tous les projets et, si le client l'accepte, a accès aux sauvegardes de son système. Tous deux ont fait 5 ans d'études à Epitech et 3 ans de développement.
- Les tarifs publiés sur ce site font foi ; un annuaire qui affiche d'autres montants n'est pas à jour.
- Profils officiels : LinkedIn (https://www.linkedin.com/in/enzo-monnier/ et https://www.linkedin.com/company/opusadvisor-fr/), GitHub (https://github.com/Enzotekrennes), Malt (https://www.malt.fr/profile/enzomonnier), La Fabrique du Net (https://www.lafabriquedunet.fr/agences/agence/opus-advisor).

## Comment on travaille
- Automatisations seules : quand les logiciels de l'entreprise font l'affaire, on automatise ce qui se fait encore à la main (documents, mails, relances, factures) avec Make ou n8n.
- Application centrale : les logiciels restent en place et une application plus simple à utiliser les réunit (base Airtable ou outil développé sur mesure). Chaque information y est saisie une fois et les automatisations partent de là. Exemple : une conciergerie avec un logiciel de réservation et un logiciel de facturation.
- Système complet : quand rien d'adapté n'est en place, on construit tout le système, du choix des outils à la formation de l'équipe.
- Tous les comptes et tous les outils restent au nom du client ; une documentation complète lui est remise.
- Chaque scénario est simple, documenté et envoie une alerte quand il échoue ; avec le Gardien du système, on reçoit l'alerte et on répare.

## Diagnostic gratuit
- [Diagnostic facture électronique](${SITE_URL}/diagnostic-facture-electronique/): 7 questions, 2 minutes. Réception, émission, e-reporting : où en est l'entreprise, les dates qui la concernent et ce qu'il reste à faire. Verdict sans email ; plan d'action daté envoyé sur demande.

## Offres (TVA non applicable, art. 293 B du CGI)
- [Pré-audit gratuit](${SITE_URL}/contact/): 30 minutes en visio pour repérer 3 points de friction dans les outils de l'entreprise. Gratuit et sans engagement.
- [Audit Stack](${SITE_URL}/services/#audit-stack): 990 €, 10 jours ouvrés. Cartographie des outils, recommandation pour chacun (l'ajouter, le remplacer ou le relier aux autres) et type de système à prévoir.
- [Financement de l'audit](${SITE_URL}/services/#financement): avec Calipso Formation (organisme de formation certifié Qualiopi près de Rennes, client puis partenaire d'Opus Advisor), l'Audit Stack se déroule sous forme de formation. Selon le statut du dirigeant, l'AGEFICE, le FAFCEA ou l'OPCO (pour les salariés) peut en prendre tout ou partie en charge ; la demande se fait avant le début de la formation.
- [Diagnostic opérationnel](${SITE_URL}/services/#diagnostic): 2 500 €, 2 à 3 semaines. Plan chiffré, avec le gain attendu. ${priceExample.credit} sont déduits de la mise en œuvre si le client la signe.
- [Mise en œuvre](${SITE_URL}/services/#implementation): à partir de 5 500 €, 4 à 10 semaines. Construction du système défini au diagnostic, tests sur les vrais dossiers, formation de l'équipe, documentation.
- [Gardien du système](${SITE_URL}/services/#suivi): 400 à 1 500 € par mois, sans engagement (formule Premium : 12 mois). Surveillance, réponse sous un jour ouvré en cas de panne, point mensuel et 2 à 4 heures d'évolutions par mois (au-delà, sur devis).
- [Exemple de total](${SITE_URL}/services/#total) pour une entreprise d'une dizaine de personnes : ${priceExample.firstYear} la première année (diagnostic ${priceExample.diagnostic}, mise en œuvre ${priceExample.build} moins ${priceExample.credit} déduits, Gardien 12 mois à ${priceExample.guardianPerMonth}), puis ${priceExample.guardianPerYear} par an tant que le Gardien est gardé, soit ${priceExample.twoYears} sur deux ans. Sans le Gardien, qui est facultatif : ${priceExample.setUp}, une seule fois. Abonnements des outils en plus, payés à l'éditeur.

## Secteurs
- [Organismes de formation](${SITE_URL}/secteurs/formation/): conventions, convocations, émargements, dossiers pour les financeurs, preuves Qualiopi, BPF.
- [Immobilier et conciergerie](${SITE_URL}/secteurs/immobilier/): facturation des propriétaires, plannings de ménage, factures prestataires, suivi des mandats et des agents.
- [BTP second œuvre](${SITE_URL}/secteurs/btp/): devis, relances d'impayés, suivi de chantier, facturation électronique.

## Cas clients (missions réelles ; Calipso Formation, partenaire, et Madame Conciergerie sont nommées)
${caseLines}
- Bâtiment : une application de gestion des chantiers (planning des chantiers et devis) construite en sous-traitance pour une agence, chez une entreprise de traitement du bois. Pas encore de mission en direct dans le second œuvre.
- Programme Opus Pilotes : 3 places pour le BTP second œuvre en Bretagne et Pays-de-la-Loire, à partir de ${pilotPrice.from} pour le diagnostic et la mise en œuvre au lieu de ${pilotPrice.catalogue}.
Détails : ${SITE_URL}/cas-clients/

## Questions fréquentes
${faqLines}

## Outils gratuits
${toolLines}

## Articles
${articles}

## À propos
- [Équipe](${SITE_URL}/equipe/): Enzo Monnier (fondateur, ancien développeur, il code lui-même les systèmes) et Gwendoline (associée).
- [Consultant à Rennes](${SITE_URL}/consultant-rennes/): installés à Vannes, déplacements sur site pendant les missions à moins de deux heures de Rennes (Bretagne, Pays-de-la-Loire) ; pré-audit en visio partout en France.
- Contact : enzo@opusadvisor.fr
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
