import type { Metadata } from 'next';
import { Sora, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ArkaHeader } from '@/components/chrome/ArkaHeader';
import { ArkaFooter } from '@/components/chrome/ArkaFooter';
import { ARKA_BRAND } from '@/lib/arka-data';

const SITE_URL = 'https://www.arkaengineeringsolutions.com';

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      'Arka Engineering Solutions | Mechanical Design & CAD Outsourcing (USA & Europe)',
    template: '%s | Arka Engineering Solutions',
  },
  description:
    'Outsource 3D parametric CAD modelling, plastic & sheet metal design, GD&T production drawings, and Ansys FEA/CFD simulation inside SolidWorks, Inventor, Creo, NX, and AutoCAD under Mutual NDA.',
  keywords: [
    'CAD outsourcing',
    'mechanical design outsourcing',
    '3D CAD modelling services',
    'plastic and sheet metal design',
    'GD&T manufacturing drawings',
    'SolidWorks outsourcing',
    'Ansys FEA CFD simulation',
    'CAD drafting company Hyderabad',
    'offshore mechanical engineering USA Europe',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: ARKA_BRAND.name,
    title: 'Arka Engineering Solutions | Mechanical Design & CAD Outsourcing',
    description:
      'Native SolidWorks, Inventor, Creo, Siemens NX, AutoCAD & Ansys FEA/CFD outsourcing backed by Assigned USA & European On-Ground Partners.',
    images: [
      {
        url: '/images/hero-gearbox-cad.jpg',
        width: 1200,
        height: 630,
        alt: 'Arka Engineering Solutions — Precision Mechanical Design & CAD Outsourcing',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Arka Engineering Solutions | Mechanical Design & CAD Outsourcing',
    description:
      'Native 3D CAD, plastic & sheet metal design, GD&T drawings, and Ansys FEA/CFD simulation under Mutual NDA.',
    images: ['/images/hero-gearbox-cad.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  verification: {
    other: {
      'msvalidate.01': '20644C22CC799B82568EF17DB0855EF6',
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    name: ARKA_BRAND.name,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.png`,
    email: ARKA_BRAND.email,
    telephone: ARKA_BRAND.phoneE164,
    description: ARKA_BRAND.tagline,
    address: {
      '@type': 'PostalAddress',
      streetAddress:
        'The District Building, 12th Floor, The District, Myscape Road, Financial District, Nanakramguda',
      addressLocality: 'Hyderabad',
      addressRegion: 'Telangana',
      postalCode: '500032',
      addressCountry: 'IN',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: ARKA_BRAND.leadershipRole,
        telephone: ARKA_BRAND.phoneE164,
        email: ARKA_BRAND.email,
        areaServed: ['US', 'EU', 'GB', 'IN'],
        availableLanguage: ['English'],
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${sora.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#FFFFFF] text-[#0F172A] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ArkaHeader />
        <main className="pt-16">{children}</main>
        <ArkaFooter />
      </body>
    </html>
  );
}
