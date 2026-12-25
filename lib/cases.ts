// Missions réelles. Calipso Formation (partenaire, accord d'Enzo du 2026-12-14) et Madame Conciergerie (accord d'Enzo du 2026-12-25)
// sont nommées ; l'équipe d'agents immobiliers (mission en sous-traitance) reste sans nom.
// Pas de chiffre de résultat (heures gagnées, euros) tant qu'on n'a pas l'accord et les mesures ;
// les chiffres techniques déjà publiés par Enzo (modules, tests) sont acceptés.
// Source unique pour l'accueil, la page Cas clients et les pages Secteurs.
export type SectorSlug = 'formation' | 'immobilier' | 'btp';

export interface ClientCase {
  slug: string;
  sector: SectorSlug;
  client: string;
  title: string;
  before: string;
  done: string;
  result: string;
  /** Which of the three starting points named in the hero this mission used (automations, central app, full system). */
  level: string;
  /** One line for the home page cards, drawn from `done`. */
  summary: string;
  /** Légende du visuel animé de la page Cas clients (components/motion/CaseVisual). */
  visual?: { caption: string };
}

export const cases: ClientCase[] = [
  {
    slug: 'organisme-de-formation',
    sector: 'formation',
    client: 'Calipso Formation · organisme de formation près de Rennes',
    title: 'Les dossiers de financement se préparent et partent tout seuls',
    before:
      "Calipso Formation travaille avec plus de 70 formateurs. Chaque dossier se montait à la main : les documents à générer pour chaque stagiaire, puis l'envoi aux financeurs, un par un. Ça prenait beaucoup de temps à l'équipe.",
    done:
      "On a construit Calipso Hub, leur application de gestion (Next.js, Airtable). Chaque dossier y est suivi, de l'opportunité au certificat de réalisation. Les documents exigés par Qualiopi et les financeurs se génèrent automatiquement, les dossiers partent aux financeurs, et formateurs comme stagiaires ont leur propre espace.",
    result:
      "Calipso Hub est en production, avec 11 modules et 6 370 tests : l'équipe ne monte plus les dossiers à la main. L'outil continue d'évoluer chaque semaine à partir de ses retours.",
    level: 'une application centrale',
    summary: "Calipso Hub suit chaque dossier, de l'opportunité au certificat de réalisation.",
    visual: {
      caption: 'Le scénario, en représentation simplifiée.',
    },
  },
  {
    slug: 'conciergerie',
    sector: 'immobilier',
    client: 'Madame Conciergerie · location courte durée à Rennes',
    title: 'Tout le système de gestion repris, puis suivi chaque mois',
    before:
      "Madame Conciergerie avait déjà un système : des applications sur Softr et des automatisations. La facturation, par exemple, reposait sur une automatisation par propriétaire. Chaque nouveau propriétaire en ajoutait une, et chaque changement devait être reporté partout.",
    done:
      "On a repris l'ensemble du système. Les applications Softr ont été refaites et les automatisations revues : la facturation de tous les propriétaires passe maintenant par une seule automatisation. Depuis septembre 2025, on en assure la maintenance et les évolutions.",
    result: "Un système plus simple à surveiller et à faire évoluer, suivi chaque mois. Un nouveau propriétaire ne demande plus de nouvelle automatisation.",
    level: 'le système complet, repris et maintenu',
    summary: 'Applications refaites, facturation de tous les propriétaires en une seule automatisation.',
    visual: {
      caption: 'Une partie du système : le scénario de facturation, en représentation simplifiée. Les factures sont créées en brouillon et validées avant envoi.',
    },
  },
  {
    slug: 'equipe-agents-immobiliers',
    sector: 'immobilier',
    client: "Équipe d'agents immobiliers · mission en sous-traitance",
    title: 'Un manager qui suit toute son équipe depuis un seul outil',
    before: "Le manager devait pouvoir suivre le travail de chacun de ses agents immobiliers.",
    done:
      "On a construit l'outil de suivi : les dossiers de chaque agent, la gestion de chaque bien et l'avancement des ventes, au même endroit.",
    result: "Le manager revoit les dossiers de son équipe et voit où en sont les ventes, sans courir après l'information.",
    level: 'une application centrale',
    summary: "Les dossiers de chaque agent, les biens et l'avancement des ventes, au même endroit.",
    visual: {
      caption: "Maquette de l'outil, avec des données d'exemple.",
    },
  },
];

export const casesFor = (sector: SectorSlug) => cases.filter((c) => c.sector === sector);
