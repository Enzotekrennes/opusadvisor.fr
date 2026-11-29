import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { PageHero } from '@/components/sections/PageHero';
import { Section } from '@/components/sections/Section';
import { Window } from '@/components/sections/Window';
import sections from '@/components/sections/sections.module.css';
import inner from '@/components/sections/inner.module.css';

const PAGE_URL = 'https://opusadvisor.fr/mentions-legales/';
const PAGE_TITLE = 'Mentions légales';
const PAGE_DESCRIPTION =
  "Mentions légales d'opusadvisor.fr : éditeur (Opus Advisor, entreprise individuelle d'Enzo Monnier), hébergeur, propriété intellectuelle, données personnelles.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
};

interface Block {
  id: string;
  title: string;
  rows: { label: string; value: React.ReactNode }[];
  paragraphs?: React.ReactNode[];
}

const blocks: Block[] = [
  {
    id: 'editeur-title',
    title: 'Éditeur du site',
    rows: [
      { label: 'Raison sociale', value: 'Opus Advisor — Enzo Monnier (entrepreneur individuel)' },
      { label: 'Statut', value: 'Auto-entrepreneur' },
      { label: 'SIRET', value: '982 515 751 00013' },
      { label: 'Création', value: '2023' },
      { label: 'Adresse du siège', value: "25 allée du petit domaine, 35590 L'Hermitage, France" },
      { label: 'Lieu de travail', value: 'Vannes (Morbihan)' },
      {
        label: 'Équipe',
        value:
          "Enzo Monnier signe les contrats et en répond. Gwendoline travaille avec lui en soutien, avec sa propre entreprise individuelle.",
      },
      {
        label: 'Homonyme',
        value: 'Aucun lien avec la société OPUS ADVISOR immatriculée à Neuilly-sur-Seine.',
      },
      {
        label: 'E-mail',
        value: (
          <a href="mailto:enzo@opusadvisor.fr" className={sections.textLink}>
            enzo@opusadvisor.fr
          </a>
        ),
      },
      { label: 'Directeur de la publication', value: 'Enzo Monnier' },
      {
        label: 'TVA',
        value: 'TVA non applicable, article 293 B du CGI (franchise en base)',
      },
    ],
  },
  {
    id: 'hebergeur-title',
    title: 'Hébergeur',
    rows: [
      { label: 'Société', value: 'OVH SAS (OVHcloud)' },
      { label: 'Forme', value: 'SAS au capital de 50 000 000 €' },
      { label: 'RCS', value: 'Lille Métropole 424 761 419' },
      { label: 'Adresse', value: '2 rue Kellermann, 59100 Roubaix, France' },
      { label: 'Téléphone', value: '+33 9 72 10 10 07' },
      {
        label: 'Site web',
        value: (
          <a
            href="https://www.ovhcloud.com/fr/"
            target="_blank"
            rel="noopener noreferrer"
            className={sections.textLink}
          >
            ovhcloud.com
          </a>
        ),
      },
      { label: 'Serveurs', value: 'Datacenter OVHcloud de Beauharnois (Québec, Canada)' },
    ],
  },
];

export default function MentionsLegalesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main id="contenu" className="flex-grow">
        <PageHero
          titleId="legal-title"
          chips={[{ label: 'Informations légales' }]}
          title="Mentions légales"
          lede="Dernière mise à jour : novembre 2026."
        />

        {/* Who publishes the site and who hosts it, each in a window. */}
        <Section tone="ground" labelledBy="editeur-title" narrow>
          <div className={inner.legalBlocks}>
            {blocks.map((block) => (
              <div key={block.title} data-reveal>
                <h2 id={block.id} className={sections.subtitle}>
                  {block.title}
                </h2>
                <Window className={inner.legalWindow}>
                  <dl>
                    {block.rows.map((row) => (
                      <div key={row.label} className={inner.legalRow}>
                        <dt>{row.label}</dt>
                        <dd>{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </Window>
              </div>
            ))}
          </div>
        </Section>

        {/* The rest reads as a document. */}
        <Section tone="white" labelledBy="propriete-title" narrow>
          <div className={inner.legalText}>
            <div>
              <h2 id="propriete-title" className={sections.subtitle}>
                Propriété intellectuelle
              </h2>
              <div>
                <p>
                  L'ensemble du contenu du site opusadvisor.fr (textes, articles, logo, identité
                  visuelle, mise en page) est la propriété d'Opus Advisor, sauf mention contraire.
                  Toute reproduction ou réutilisation sans autorisation écrite préalable est
                  interdite.
                </p>
                <p>
                  Les marques et logos tiers cités sur le site (Batappli, Obat, Tolteck, EBP, Make,
                  n8n, Notion, etc.) restent la propriété de leurs détenteurs respectifs. Opus
                  Advisor n'est affilié à aucun de ces éditeurs.
                </p>
              </div>
            </div>

            {/* Données personnelles */}
            <div id="donnees-personnelles" className="scroll-mt-24">
              <h2 className={sections.subtitle}>Données personnelles</h2>
              <div>
                <p>
                  Le site ne collecte aucune donnée personnelle à votre insu. En dehors de la mesure
                  d'audience anonyme décrite ci-dessous, les seules données recueillies sont celles
                  que vous transmettez volontairement, par e-mail, via le
                  formulaire de contact, via la prise de rendez-vous (pré-audit) ou via le diagnostic
                  facture électronique. Elles servent uniquement à répondre à votre demande et ne sont
                  ni vendues, ni cédées à des tiers.
                </p>
                <p>
                  Diagnostic facture électronique : si vous demandez votre plan d'action, nous
                  enregistrons votre prénom, votre adresse e-mail, le nom de votre entreprise, vos
                  réponses au questionnaire et le lien par lequel vous êtes arrivé. Ces données servent à
                  vous envoyer votre plan d'action et des rappels avant vos échéances, et à vous
                  recontacter au sujet de la facturation électronique. Ce traitement repose sur votre
                  consentement, donné en cochant la case du formulaire. Les données restent sur notre
                  serveur et sont supprimées 3 ans après votre demande. Les e-mails partent par notre
                  messagerie Google Workspace. Chacun contient un lien de désinscription en un clic, et
                  vous pouvez retirer votre consentement à tout moment en nous écrivant.
                </p>
                <p>
                  Le site est hébergé par OVHcloud, société française, sur un serveur situé au Canada.
                  Le Canada est reconnu par la Commission européenne comme assurant un niveau de
                  protection adéquat des données personnelles (décision d'adéquation) : les données
                  peuvent y être transférées sans garantie supplémentaire. Pour ce site, le serveur ne
                  garde que deux choses : les statistiques de visite et les demandes du diagnostic
                  facture électronique.
                </p>
                <p>
                  Les données de nos clients n'y sont pas. Les systèmes que nous installons (Airtable,
                  Make, Softr, Supabase…) sont ouverts au nom de chaque client, sur ses propres comptes,
                  et ses données y restent.
                </p>
                <p>
                  Conformément au RGPD, vous disposez d'un droit d'accès, de rectification,
                  d'opposition et de suppression de vos données. Pour l'exercer, écrivez à{' '}
                  <a href="mailto:enzo@opusadvisor.fr" className={sections.textLink}>
                    enzo@opusadvisor.fr
                  </a>
                  . Vous pouvez aussi adresser une réclamation à la CNIL (cnil.fr).
                </p>
                <p>
                  La prise de rendez-vous s'appuie sur un service tiers (Cal.com), et le formulaire de
                  contact sur le service Web3Forms, qui transmet votre message par e-mail. Les
                  informations que vous y saisissez sont traitées selon la politique de
                  confidentialité de ces prestataires.
                </p>
              </div>
            </div>

            {/* Prospection : what outbound e-mails rely on, linked from each first message. */}
            <div id="prospection" className="scroll-mt-24">
              <h2 className={sections.subtitle}>Prospection</h2>
              <div>
                <p>
                  Nous écrivons parfois à des entreprises qui ne nous ont rien demandé, pour leur
                  présenter nos services : par e-mail ou par le formulaire de contact de leur site, et
                  parfois sur LinkedIn. Nous ne contactons que des professionnels, sur leurs coordonnées
                  professionnelles, et pour un sujet lié à leur métier.
                </p>
                <p>
                  Nous utilisons pour cela le nom de l'entreprise, son numéro SIREN, son activité, sa
                  taille, le nom et la fonction de ses dirigeants, et ses coordonnées professionnelles
                  (adresse e-mail, téléphone, site). Elles viennent de sources publiques : l'Annuaire
                  des Entreprises de l'État, la liste publique des organismes de formation, la liste des
                  entreprises RGE de l'ADEME, le site de l'entreprise et sa page LinkedIn. Le premier
                  message dit d'où vient l'adresse utilisée. Nous ne contactons pas les entreprises qui
                  se sont opposées à la prospection au Registre national des entreprises.
                </p>
                <p>
                  Ce traitement repose sur notre intérêt légitime à faire connaître nos services aux
                  entreprises qu'ils peuvent aider (article 6.1.f du RGPD). Nos e-mails de prospection
                  ne contiennent ni pixel ni lien de suivi : nous ne savons pas si vous les avez
                  ouverts.
                </p>
                <p>
                  Ces données sont rangées dans notre compte Google Workspace, et ne sont ni vendues ni
                  cédées. Nous les gardons 3 ans après leur collecte ou après votre dernier contact avec
                  nous (une réponse, une demande de rendez-vous), puis nous les supprimons.
                </p>
                <p>
                  Vous pouvez vous opposer à tout moment, sans vous justifier : répondez « stop » à
                  notre message, ou écrivez à{' '}
                  <a href="mailto:enzo@opusadvisor.fr" className={sections.textLink}>
                    enzo@opusadvisor.fr
                  </a>
                  . Nous effaçons alors vos coordonnées et ne vous recontactons plus. Pour ne pas vous
                  réécrire par erreur, nous gardons seulement le nom de votre entreprise, votre adresse
                  e-mail et la date de votre demande, pendant 3 ans. Vos autres droits (accès,
                  rectification, effacement, réclamation auprès de la CNIL) s'exercent comme indiqué
                  plus haut.
                </p>
              </div>
            </div>

            {/* Mesure d'audience */}
            <div>
              <h2 className={sections.subtitle}>Mesure d'audience</h2>
              <div>
                <p>
                  Pour savoir quelles pages sont lues et quels outils servent, le site utilise Umami,
                  un outil de mesure d'audience installé sur notre propre serveur. Il ne dépose aucun
                  cookie et ne suit pas les visiteurs d'un site à l'autre.
                </p>
                <p>
                  Sont enregistrés : la page consultée, le site d'où vous venez, le type de navigateur,
                  de système et d'appareil, la langue, ainsi que le pays, la région et la ville de
                  connexion. Votre adresse IP sert à déduire cette localisation, puis elle n'est pas
                  conservée. Nous comptons aussi certains clics (demande de pré-audit, téléphone,
                  e-mail) et l'utilisation des calculateurs, sans jamais enregistrer les montants
                  saisis.
                </p>
                <p>
                  Ces statistiques restent sur notre serveur et ne sont partagées avec personne. Ce
                  dispositif, limité à la mesure d'audience, ne nécessite pas votre consentement. Vous
                  pouvez néanmoins le bloquer avec un bloqueur de publicités ou de traceurs.
                </p>
              </div>
            </div>

            {/* Cookies */}
            <div>
              <h2 className={sections.subtitle}>Cookies</h2>
              <p>
                Le site n'utilise pas de cookies publicitaires ni de traceurs de profilage, et la
                mesure d'audience fonctionne sans cookie. Seuls des éléments techniques strictement
                nécessaires à son affichage peuvent être déposés.
              </p>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
