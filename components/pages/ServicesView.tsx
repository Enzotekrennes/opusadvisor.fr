'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { Check, ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/sections/PageHero';
import { Section, SectionHead } from '@/components/sections/Section';
import { Window } from '@/components/sections/Window';
import { PointsPanel } from '@/components/sections/PointsPanel';
import { WindowCards } from '@/components/sections/WindowCards';
import { HomeClose } from '@/components/sections/HomeClose';
import sections from '@/components/sections/sections.module.css';
import inner from '@/components/sections/inner.module.css';
import { pilotPrice, priceExample } from '@/lib/method';

interface ServiceData {
  id: string;
  tag: string;
  title: string;
  hook: string;
  description: string;
  deliverables: string[];
  price: string;
  priceNote?: string;
  duration: string;
  cta?: string;
}

const services: ServiceData[] = [
  {
    id: 'pre-audit',
    tag: 'Sans engagement',
    title: 'Pré-audit gratuit',
    hook: 'Vous voyez ce que ça donne avant de décider quoi que ce soit.',
    description:
      "30 minutes en visio. Vous partagez votre écran et vous me montrez vos outils. Je repère 3 points de friction dans votre boîte et je vous montre en direct comment les régler. On travaille sur vos vrais outils, sans présentation.",
    deliverables: [
      'Un tour rapide de vos outils actuels',
      '3 points de friction repérés en direct',
      '1 automatisation montrée sur vos propres données',
      'Une recommandation honnête : continuer ou en rester là',
    ],
    price: 'Gratuit',
    duration: '30 min · Visio',
    cta: 'Réserver le pré-audit gratuit',
  },
  {
    id: 'audit-stack',
    tag: 'Indépendant de tout éditeur',
    title: 'Audit Stack',
    hook: '990 €, 10 jours, et vous savez où vous en êtes.',
    description:
      "On cartographie vos outils et on repère les points de friction. Pour chaque outil, vous recevez une recommandation claire : l'ajouter, le remplacer ou le relier aux autres. Vous savez aussi de quel système vous avez besoin : des automatisations, une application centrale ou un système complet. On ne revend aucun logiciel, donc on n'a aucun intérêt à vous en placer un.",
    deliverables: [
      'La carte complète de vos outils actuels',
      'Les points de friction, par ordre de priorité',
      'Une recommandation pour chaque outil : ajouter, remplacer ou relier',
      'Le coût estimé de chaque chantier à mener',
    ],
    price: '990 €',
    priceNote: 'TVA non applicable · art. 293 B CGI · peut être financé, voir plus bas',
    duration: '10 jours ouvrés',
    cta: 'Demander un Audit Stack',
  },
  {
    id: 'diagnostic',
    tag: 'Prix fixe',
    title: 'Diagnostic opérationnel',
    hook: 'On cartographie votre boîte et on chiffre ce que vous allez gagner.',
    description:
      "Deux à trois semaines pour comprendre comment tourne votre boîte : entretiens avec l'équipe, circuit des devis et des factures, outils en place. Vous recevez un plan précis et chiffré, avec le gain attendu. Si vous voulez qu'on l'applique, on s'en charge. Sinon, le plan vous appartient.",
    deliverables: [
      "La carte complète de l'existant",
      'Les 5 à 10 chantiers prioritaires',
      'La cible à 12 mois',
      "Le plan d'exécution chiffré, coûts et gains estimés",
      'Une restitution en direct avec votre équipe',
    ],
    price: '2 500 €',
    priceNote: '1 000 € déduits si vous signez la mise en œuvre · TVA non applicable, art. 293 B CGI',
    duration: '2 à 3 semaines',
  },
  {
    id: 'implementation',
    tag: 'Un système qui tourne',
    title: 'Mise en œuvre',
    hook: 'On installe le système, puis on forme vos équipes dessus.',
    description:
      "On construit le système défini au diagnostic, à votre image : selon les cas, les automatisations seules (Make ou n8n), une application centrale qui réunit vos logiciels (base Airtable ou outil développé pour vous), ou tout le système de A à Z. On teste sur vos vrais dossiers, on forme l'équipe et on vous laisse une documentation écrite.",
    deliverables: [
      "L'application centrale, si le diagnostic la prévoit",
      'Votre logiciel métier paramétré et exploité à fond',
      'Les automatisations en service : relances, rapports, synchronisations',
      'Les documents partagés, au même endroit pour toute l’équipe',
      "La formation de l'équipe, en français, sur vos données",
      'La documentation et les schémas du système',
    ],
    price: 'À partir de 5 500 €',
    priceNote: 'Selon le périmètre · chiffré précisément après le diagnostic',
    duration: '4 à 10 semaines',
  },
  {
    id: 'suivi',
    tag: 'Optionnel',
    title: 'Gardien du système',
    hook: 'Votre système suit les changements de votre boîte.',
    description:
      "Quelqu'un qui connaît votre système reste disponible. On fait un point chaque mois, on surveille les automatisations, on répare si quelque chose casse et on ajoute ce qui manque au fil de l'eau. Vous m'écrivez directement, sans ticket ni centre d'appel.",
    deliverables: [
      'La surveillance des automatisations, avec une alerte en cas de panne',
      'Une réponse sous un jour ouvré si quelque chose casse',
      'Un point par mois, en visio de 30 minutes ou par écrit',
      "2 à 4 heures d'évolutions comprises chaque mois, le reste sur devis",
      'Un accès direct par mail et WhatsApp',
      'La documentation tenue à jour',
    ],
    price: '400 à 1 500 €/mois',
    priceNote: 'Selon la taille du système · sans engagement (formule Premium : engagement de 12 mois)',
    duration: 'Mensuel',
  },
];

const comparisons = [
  {
    vs: 'Face à un éditeur de logiciel',
    text: "Un éditeur vend le même outil à tout le monde, puis passe à l'entreprise suivante. On ne revend aucun logiciel : on construit un système à votre image, qui reprend vos logiciels quand ils font l'affaire.",
  },
  {
    vs: 'Face à un cabinet de conseil',
    text: "Un cabinet livre une feuille de route et vous laisse l'appliquer. On l'applique avec vous, jusqu'à ce que le système tourne dans votre boîte.",
  },
  {
    vs: 'Face à un freelance Make ou Zapier',
    text: 'Un freelance facture des journées. On livre un système complet, avec sa documentation et la formation de vos équipes, puis le Gardien à partir de 400 €/mois si quelque chose casse.',
  },
  {
    vs: 'Face à un programme France Num gratuit',
    text: 'Un programme financé accompagne 1 500 entreprises avec la même méthode. On part de vos outils et de la façon dont votre boîte tourne vraiment.',
  },
];

const summary = [
  'Des missions réelles en formation et en immobilier, des outils dédiés au BTP',
  'Un système à votre image, des automatisations au système complet',
  'On reste après la mise en œuvre, avec le Gardien',
  'On mesure le temps gagné, sur vos chiffres',
  'Indépendants de tous les éditeurs de logiciels',
  'Les automatisations tournent chez vous dès la mise en œuvre',
];

/** The four steps of a mission, in order; the Audit Stack is a standalone written review beside them. */
const STEPS = services.filter((s) => s.id !== 'audit-stack');
const ALTERNATIVE = services.find((s) => s.id === 'audit-stack') as ServiceData;

/** Height to leave above a section reached by its anchor, for the fixed menu bar. */
const BAR_OFFSET = 80;

/** The four steps and the Audit Stack with their prices, linking to each offer below: shown beside the hero. */
const PriceList: React.FC = () => (
  <Window title="Tarifs">
    <ul className={inner.priceList}>
      {[...STEPS, ALTERNATIVE].map((s) => (
        <li key={s.id}>
          <a href={`#${s.id}`}>
            <b>{s.title}</b>
            <em>{s.price}</em>
            <small>{s.duration}</small>
          </a>
        </li>
      ))}
    </ul>
  </Window>
);

/** One offer in its window: tag, name, promise and price on the left, what it is and what you receive on the right. */
const OfferBody: React.FC<{ s: ServiceData }> = ({ s }) => (
  <div className={inner.offerBody}>
    <div>
      <span className={sections.pill}>{s.tag}</span>
      <h3 className={inner.offerTitle}>{s.title}</h3>
      <p className={inner.offerHook}>{s.hook}</p>
      <p className={inner.offerPrice}>
        <small>{s.duration}</small>
        <b>{s.price}</b>
        {s.priceNote && <span>{s.priceNote}</span>}
      </p>
    </div>
    <div>
      <p className={inner.offerText}>{s.description}</p>
      <p className={inner.offerListTitle}>Ce que vous recevez</p>
      <ul className={inner.ticks}>
        {s.deliverables.map((d) => (
          <li key={d}>
            <Check size={16} strokeWidth={2.6} aria-hidden="true" />
            <span>{d}</span>
          </li>
        ))}
      </ul>
      {s.cta && (
        <p className={inner.offerCta}>
          <Link href="/contact" className={sections.button}>
            {s.cta}
            <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
          </Link>
        </p>
      )}
    </div>
  </div>
);

/** Who can fund the Audit Stack once it runs as a training through Calipso Formation, by the reader's status. */
const FUNDERS = [
  "L'AGEFICE, si vous dirigez une entreprise du commerce, de l'industrie ou des services",
  "Le FAFCEA, si vous êtes artisan, comme beaucoup d'entreprises du second œuvre",
  'Votre OPCO, pour la formation de vos salariés',
  'La demande se fait avant le début : au pré-audit, on regarde avec vous à quel fonds vous avez droit',
];

/**
 * The funding window under the Audit Stack: the partnership with Calipso Formation (a Qualiopi-certified
 * training organisation, first a client) lets the audit run as a training paid for by the reader's fund.
 */
const FundingBody: React.FC = () => (
  <div className={inner.offerBody}>
    <div>
      <span className={sections.pill}>Avec Calipso Formation</span>
      <h3 className={inner.offerTitle}>L'audit, financé par votre fonds de formation</h3>
      <p className={inner.offerHook}>Selon votre statut, une partie ou la totalité de l'Audit Stack peut être prise en charge.</p>
    </div>
    <div>
      <p className={inner.offerText}>
        <a href="https://calipsoformation.fr/" target="_blank" rel="noopener noreferrer" className={sections.textLink}>
          Calipso Formation
        </a>
        , organisme de formation certifié Qualiopi près de Rennes, est d'abord un client : on a construit Calipso Hub,
        l'application qui gère ses formations. C'est aujourd'hui aussi notre partenaire. Avec elle, l'Audit Stack se
        déroule sous forme de formation, que votre fonds de formation peut financer.
      </p>
      <p className={inner.offerListTitle}>Qui peut le financer</p>
      <ul className={inner.ticks}>
        {FUNDERS.map((line) => (
          <li key={line}>
            <Check size={16} strokeWidth={2.6} aria-hidden="true" />
            <span>{line}</span>
          </li>
        ))}
      </ul>
      <p className={inner.offerCta}>
        <Link href="/cas-clients#organisme-de-formation" className={sections.more}>
          Voir ce qu'on a construit pour Calipso Formation
          <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
        </Link>
      </p>
    </div>
  </div>
);

/** The worked example over two years: each step's price, then what the company pays each year. */
const TotalTable: React.FC = () => (
  <Window title="Exemple sur deux ans">
    <table className={inner.totals}>
      <caption className="sr-only">
        Ce que paie une entreprise d'une dizaine de personnes la première et la deuxième année, étape par étape
      </caption>
      <thead>
        <tr>
          <th scope="col">Étape</th>
          <th scope="col">Première année</th>
          <th scope="col">Deuxième année</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Diagnostic opérationnel</th>
          <td>{priceExample.diagnostic}</td>
          <td>0&nbsp;€</td>
        </tr>
        <tr>
          <th scope="row">Mise en œuvre</th>
          <td>{priceExample.build}</td>
          <td>0&nbsp;€</td>
        </tr>
        <tr>
          <th scope="row">Part du diagnostic déduite</th>
          <td>−{priceExample.credit}</td>
          <td>0&nbsp;€</td>
        </tr>
        <tr>
          <th scope="row">
            Gardien du système
            <small>12 mois à {priceExample.guardianPerMonth}</small>
          </th>
          <td>{priceExample.guardianPerYear}</td>
          <td>{priceExample.guardianPerYear}</td>
        </tr>
      </tbody>
      <tfoot>
        <tr>
          <th scope="row">Total</th>
          <td>{priceExample.firstYear}</td>
          <td>{priceExample.guardianPerYear}</td>
        </tr>
      </tfoot>
    </table>
  </Window>
);

/**
 * Services page: the four steps with their prices, the Audit Stack apart with its funding, what it all adds
 * up to, how they compare with the other options, a short summary, the questions on prices, two links to go
 * further, and the close. An anchor in the address (#diagnostic…) scrolls to its offer once the page is loaded.
 *
 * @param faq the page's questions, rendered by the server: the Markdown reader stays out of the page's script.
 */
export const ServicesView: React.FC<{ faq: React.ReactNode }> = ({ faq }) => {
  useEffect(() => {
    const id = window.location.hash.replace('#', '');
    const element = id ? document.getElementById(id) : null;
    if (!element) return;
    const timer = setTimeout(() => {
      window.scrollTo({ top: element.getBoundingClientRect().top + window.scrollY - BAR_OFFSET, behavior: 'smooth' });
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main id="contenu" className="flex-grow">
      <PageHero
        titleId="services-title"
        title="Quatre étapes, avec leur prix."
        lede="Vous connaissez le prix de chaque étape avant de signer, et vous pouvez vous arrêter à la fin de chacune."
        aside={<PriceList />}
      />

      <Section tone="ground" labelledBy="offers-title">
        <h2 id="offers-title" className="sr-only">
          Les quatre étapes
        </h2>
        <ol className={inner.offers}>
          {STEPS.map((s, i) => (
            <li key={s.id} id={s.id} className={inner.offer} data-reveal>
              <Window title={`Étape ${i + 1} sur ${STEPS.length}`}>
                <OfferBody s={s} />
              </Window>
            </li>
          ))}
        </ol>
        {/* Not a step: a written review on its own, for those who only want an outside opinion on their tools. */}
        <div id={ALTERNATIVE.id} className={`${inner.offer} mt-7`} data-reveal>
          <Window title="En alternative">
            <OfferBody s={ALTERNATIVE} />
          </Window>
        </div>
        <div id="financement" className={`${inner.offer} mt-7`} data-reveal>
          <Window title="Financement">
            <FundingBody />
          </Window>
        </div>
      </Section>

      <Section id="total" tone="white" labelledBy="total-title">
        <div className={inner.totalGrid}>
          <div>
            <SectionHead
              id="total-title"
              title="Combien ça fait au total ?"
              lede="Un exemple pour une entreprise d'une dizaine de personnes, aux prix affichés sur cette page."
            />
            <p className={inner.totalText}>
              Sur deux ans, elle paie <strong>{priceExample.twoYears}</strong>. Sans le Gardien, qui est facultatif, elle
              paie {priceExample.setUp}, une seule fois.
            </p>
            <p className={inner.totalNote}>
              La mise en œuvre est chiffrée précisément après le diagnostic. Les abonnements de vos outils (Make,
              Airtable…) sont en plus, à payer directement à l'éditeur.
            </p>
          </div>
          <div data-reveal data-reveal-delay="1">
            <TotalTable />
          </div>
        </div>
      </Section>

      <PointsPanel
        id="compare-title"
        title="Par rapport aux autres options"
        items={comparisons.map((c) => ({ title: c.vs, desc: c.text }))}
        tone="ground"
      />

      <Section id="identite" tone="white" labelledBy="summary-title">
        <SectionHead id="summary-title" title="En résumé" />
        <ul className={inner.tickPanel} data-reveal data-reveal-delay="1">
          {summary.map((line) => (
            <li key={line}>
              <Check size={18} strokeWidth={2.6} aria-hidden="true" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </Section>

      {faq}

      <Section tone="white" labelledBy="further-title">
        <SectionHead id="further-title" title="Avant de décider, prenez deux minutes" />
        <WindowCards
          items={[
            {
              key: 'pilotes',
              label: 'Programme pilote · 3 places',
              title: 'Opus Pilotes : construisez la première version avec nous',
              text: `Pour le BTP : trois entreprises du second œuvre, à partir de ${pilotPrice.from} au lieu de ${pilotPrice.catalogue}, avec un accès direct. En échange, on documente ensemble ce qui marche.`,
              href: '/cas-clients#programme-pilote',
            },
            {
              key: 'articles',
              label: 'Conseils et retours terrain',
              title: 'Nos articles, pour voir comment on travaille',
              text: 'Obligations, facturation, dossiers à tenir : des guides sourcés pour la formation, l’immobilier et le bâtiment.',
              href: '/articles',
            },
          ]}
        />
      </Section>

      <HomeClose
        title="Vous hésitez sur l'offre qui colle à votre boîte ?"
        lede="Commencez par le pré-audit. C'est gratuit, ça dure 30 minutes, et vous repartez avec 3 points de friction identifiés. Ensuite, on décide ensemble si on continue."
        auditStack={false}
      />
    </main>
  );
};
