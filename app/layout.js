import './globals.css';
import { Space_Grotesk, Space_Mono } from 'next/font/google';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space-mono',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://www.aiboffins.co.uk'),
  title: 'AI Consultancy, Automation & Training for UK SMEs | AI Boffins',
  description:
    'Human-reviewed AI workflows, MCP connectors, and ChatGPT & Copilot training for UK SMEs. Operated by Cyber Essentials certified IT Boffins Ltd in Milton Keynes.',
  keywords: [
    'AI consultancy UK',
    'AI training for UK SMEs',
    'AI workflow automation Milton Keynes',
    'ChatGPT training for teams',
    'Microsoft Copilot training UK',
    'MCP AI connectors',
    'UK GDPR AI consultancy',
    'AI Boffins',
    'IT Boffins Ltd',
  ],
  authors: [{ name: 'IT Boffins Ltd', url: 'https://itboffins.com' }],
  creator: 'IT Boffins Ltd',
  publisher: 'IT Boffins Ltd',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'AI Consultancy, Automation & Training for UK SMEs | AI Boffins',
    description:
      'Practical, human-reviewed AI workflows, MCP connectors, and ChatGPT & Copilot crash courses for UK SMEs. Operated by IT Boffins Ltd in Milton Keynes.',
    type: 'website',
    url: '/',
    siteName: 'AI Boffins',
    locale: 'en_GB',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Consultancy, Automation & Training for UK SMEs | AI Boffins',
    description:
      'Human-reviewed AI workflows, MCP connectors, and ChatGPT & Copilot crash courses for UK SMEs. Milton Keynes, UK.',
  },
};

export const viewport = {
  themeColor: '#06202d',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://www.aiboffins.co.uk/#website',
      url: 'https://www.aiboffins.co.uk/',
      name: 'AI Boffins',
      description:
        'Practical AI consultancy, workflow automation, MCP connectors, and team training for UK SMEs.',
      inLanguage: 'en-GB',
      publisher: { '@id': 'https://www.aiboffins.co.uk/#organization' },
    },
    {
      '@type': 'ProfessionalService',
      '@id': 'https://www.aiboffins.co.uk/#organization',
      name: 'AI Boffins',
      legalName: 'IT Boffins Ltd',
      url: 'https://www.aiboffins.co.uk/',
      telephone: '+441908410917',
      email: 'info@aiboffins.co.uk',
      priceRange: '££',
      identifier: {
        '@type': 'PropertyValue',
        propertyID: 'UK Company Number',
        value: '12408554',
        url: 'https://find-and-update.company-information.service.gov.uk/company/12408554',
      },
      description:
        'Dedicated AI consultancy, human-reviewed workflow automation, MCP AI connectors, and ChatGPT & Copilot training for UK SMEs. Operated by IT Boffins Ltd in Milton Keynes.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Unit 20, Tanners Drive, Blakelands',
        addressLocality: 'Milton Keynes',
        addressRegion: 'Buckinghamshire',
        postalCode: 'MK14 5BN',
        addressCountry: 'GB',
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '09:00',
          closes: '17:30',
        },
      ],
      areaServed: {
        '@type': 'Country',
        name: 'United Kingdom',
      },
      parentOrganization: {
        '@type': 'Organization',
        name: 'IT Boffins Ltd',
        url: 'https://itboffins.com',
      },
      sameAs: [
        'https://itboffins.com',
        'https://linkedin.com/company/aiboffins',
        'https://www.facebook.com/aiboffins',
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Practical AI Services for UK SMEs',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Customer Enquiry Assistant',
              description:
                'AI-assisted website FAQs, lead capture, email triage, and human handoff for UK SMEs.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Lead & Quote Follow-Up',
              description:
                'Automated quote chasers, CRM pipeline tidy-up, and draft-first follow-up workflows.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Admin & Document Assistant',
              description:
                'Draft-first inbox triage, meeting notes, supplier PDF-to-Xero draft bills, and permission-scoped MCP AI connectors.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'AI Consultancy & Crash Course',
              description:
                'Hands-on ChatGPT and Microsoft Copilot team training with UK GDPR safe-use rules and a 30-day action plan.',
            },
          },
        ],
      },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB" className={`${spaceGrotesk.variable} ${spaceMono.variable}`}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-boffin-deep text-white min-h-screen">
        {children}
      </body>
    </html>
  );
}
