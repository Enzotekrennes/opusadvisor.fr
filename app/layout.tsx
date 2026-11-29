import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { ClickTracker } from '@/components/analytics/ClickTracker';
import { RevealProvider } from '@/components/motion/RevealProvider';
import { UMAMI_WEBSITE_ID } from '@/lib/analytics';

// Fonts are stored in the repository (app/fonts/, see its README): the build no longer
// downloads them from Google Fonts, and browsers never contact Google (GDPR).
// Each file is a variable font; one face per weight mirrors the previous next/font/google output.
// next/font only accepts literal values here, hence the repeated paths.
const inter = localFont({
  src: [
    { path: './fonts/inter-latin.woff2', weight: '300', style: 'normal' },
    { path: './fonts/inter-latin.woff2', weight: '400', style: 'normal' },
    { path: './fonts/inter-latin.woff2', weight: '500', style: 'normal' },
    { path: './fonts/inter-latin.woff2', weight: '600', style: 'normal' },
    { path: './fonts/inter-latin.woff2', weight: '700', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-inter',
});

const SITE_URL = 'https://opusadvisor.fr';
const SITE_NAME = 'Opus Advisor';
const DEFAULT_TITLE = 'Opus Advisor : automatisation de la gestion des PME';
const DEFAULT_DESCRIPTION =
  'Un système de gestion complet et automatisé, à votre image : dossiers, factures et relances se font seuls. Formation, immobilier, BTP. Pré-audit gratuit.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    'automatisation gestion PME',
    'consultant organisation entreprise Rennes',
    'automatisation organisme de formation',
    'automatisation conciergerie',
    'automatisation agence immobilière',
    'automatisation BTP second œuvre',
    'relance automatique impayés',
    'automatisation Make n8n',
  ],
  robots: { index: true, follow: true },
  icons: {
    icon: '/images/opus-icon.png',
    apple: '/images/opus-icon.png',
  },
  manifest: '/manifest.json',
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    images: [
      {
        url: `${SITE_URL}/images/Logo_1200x630.png`,
        width: 1200,
        height: 630,
        alt: 'Opus Advisor',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: `${SITE_URL}/images/Logo_1200x630.png`,
        alt: 'Opus Advisor',
      },
    ],
  },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: 'Opus Advisor',
      description:
        "Organisation et automatisation de la gestion des petites entreprises (organismes de formation, immobilier et conciergerie, BTP second œuvre) : des systèmes construits à l'image de chaque entreprise, des automatisations entre les logiciels existants jusqu'au système complet monté de A à Z. Diagnostic chiffré, mise en œuvre, formation de l'équipe, suivi.",
      url: SITE_URL,
      foundingDate: '2023',
      // Trade name of a sole proprietorship whose registry entry is not public: the SIRET lets search
      // engines and assistants tell it apart from the unrelated OPUS ADVISOR company in Neuilly-sur-Seine.
      legalName: 'Enzo Monnier (entrepreneur individuel)',
      identifier: { '@type': 'PropertyValue', propertyID: 'SIRET', value: '98251575100013' },
      logo: `${SITE_URL}/images/opus-icon.png`,
      image: `${SITE_URL}/images/Logo_1200x630.png`,
      email: 'enzo@opusadvisor.fr',
      telephone: '+33615756549',
      founder: {
        '@type': 'Person',
        '@id': `${SITE_URL}/equipe/#enzo-monnier`,
        name: 'Enzo Monnier',
        jobTitle: 'Consultant en organisation et automatisation',
        image: `${SITE_URL}/images/enzo-monnier.jpg`,
        url: 'https://www.linkedin.com/in/enzo-monnier/',
      },
      // City only: the street address is not published in structured data.
      address: {
        '@type': 'PostalAddress',
        addressLocality: "L'Hermitage",
        addressRegion: 'Bretagne',
        addressCountry: 'FR',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: 'enzo@opusadvisor.fr',
        telephone: '+33615756549',
        areaServed: 'FR',
        availableLanguage: ['French'],
      },
      areaServed: { '@type': 'Country', name: 'France' },
      serviceType: [
        'Automatisation de la gestion administrative',
        'Automatisation pour organismes de formation',
        'Automatisation pour conciergeries et agences immobilières',
        'Automatisation pour le BTP second œuvre',
        'Mise en conformité facturation électronique 2027',
        'Automatisation Make et n8n',
        "Formation de l'équipe",
      ],
      knowsAbout: [
        'organismes de formation',
        'Qualiopi',
        'conciergerie',
        'location courte durée',
        'agences immobilières',
        'second œuvre',
        'électricité',
        'plomberie',
        'chauffage-climatisation',
        'Batappli',
        'Obat',
        'Tolteck',
        'EBP Bâtiment',
        'facturation électronique 2027',
        'Make',
        'n8n',
        'Notion',
        'WhatsApp Business',
      ],
      // The company's own profiles. The founder's personal LinkedIn stays on `founder.url`.
      sameAs: [
        'https://www.linkedin.com/company/opusadvisor-fr/',
        'https://www.instagram.com/opus_enzo/',
        'https://www.lafabriquedunet.fr/agences/agence/opus-advisor',
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {/* Mesure d'audience Umami, sans cookie, servie par notre serveur ; inactive hors de opusadvisor.fr. */}
        <script defer src="/s.js" data-website-id={UMAMI_WEBSITE_ID} data-domains="opusadvisor.fr" />
      </head>
      <body>
        {children}
        <ClickTracker />
        <RevealProvider />
      </body>
    </html>
  );
}
