import type { Metadata, Viewport } from 'next';
import './globals.css';
import SmoothScrollProvider from '@/components/providers/SmoothScrollProvider';
import CookieGovernanceBanner from '@/components/compliance/CookieGovernanceBanner';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://triplemotive.net';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'TRIPLE MOTIVE // Brand Strategy & Relational Architecture Consultancy',
    template: '%s',
  },
  description:
    'Triple Motive is an independent U.S. brand strategy, market positioning, and digital architecture consultancy headquartered in Denver, Colorado, serving enterprise leadership across North America and Europe.',
  keywords: [
    'Triple Motive',
    'Brand Strategy Consultancy',
    'Relational Brand Architecture',
    'Enterprise Market Positioning',
    'Denver Brand Consultancy',
    'Corporate Identity Systems',
    'Digital Flagship Engineering',
  ],
  authors: [{ name: 'Triple Motive', url: SITE_URL }],
  creator: 'Triple Motive',
  publisher: 'Triple Motive',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'Triple Motive',
    title: 'TRIPLE MOTIVE // Brand Strategy & Relational Architecture',
    description:
      'U.S.-headquartered brand strategy and digital architecture consultancy in Denver, Colorado. Engineering durable brand equity, pricing inelasticity, and institutional trust.',
    images: [
      {
        url: '/logo.png',
        width: 512,
        height: 512,
        alt: 'Triple Motive Monogram Emblem',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'TRIPLE MOTIVE // Brand Strategy & Relational Architecture',
    description:
      'Independent U.S. brand strategy, market positioning, and digital architecture consultancy headquartered in Denver, Colorado.',
    images: ['/logo.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#F2EFE9',
};

const corporateJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Triple Motive',
  legalName: 'Triple Motive',
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  description:
    'Independent U.S. brand strategy, market positioning, and digital experience consultancy headquartered in Denver, Colorado.',
  naics: '541613',
  telephone: '+1-303-242-2757',
  email: 'lisa@triplemotive.net',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Denver',
    addressRegion: 'CO',
    addressCountry: 'US',
  },
  areaServed: [
    { '@type': 'Country', name: 'United States' },
    { '@type': 'Country', name: 'United Kingdom' },
  ],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:30',
      closes: '17:30',
    },
  ],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'executive consultation and corporate inquiries',
      telephone: '+1-303-242-2757',
      email: 'lisa@triplemotive.net',
      availableLanguage: ['English'],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=JetBrains+Mono:wght@400;500;700&family=Oswald:wght@500;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(corporateJsonLd) }}
        />
      </head>
      <body className="bg-canvas text-ink antialiased selection:bg-cobalt selection:text-canvas">
        {/* WCAG 2.1 AA Skip-to-Content Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:bg-ink focus:text-canvas focus:font-mono focus:text-xs focus:uppercase"
        >
          Skip to main content
        </a>

        {/* Physical Paper Grain Texture Overlay */}
        <div className="editorial-grain print:hidden" aria-hidden="true" />

        <SmoothScrollProvider>
          <div id="main-content">{children}</div>
          <CookieGovernanceBanner />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
