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
    'Mechanical engineering & CAD outsourcing from Hyderabad, India: plastic component design, injection moulding DFM, product development, and 2D/BOM documentation in SolidWorks & Siemens NX under Mutual NDA.',
  keywords: [
    'CAD outsourcing',
    'mechanical design outsourcing',
    'plastic product design',
    'plastic component design',
    'injection moulding DFM',
    'SolidWorks outsourcing',
    'Siemens NX CAD',
    'CAD drafting company Hyderabad',
    'engineering documentation GD&T BOM',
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
      'Plastic component design, injection moulding DFM, and manufacturing-ready 2D/BOM documentation in SolidWorks & Siemens NX under Mutual NDA.',
    images: [
      {
        url: '/images/arka-hero-poster.jpg',
        width: 1376,
        height: 768,
        alt: 'Arka Engineering Solutions — Plastic Product Design & CAD Outsourcing',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Arka Engineering Solutions | Mechanical Design & CAD Outsourcing',
    description:
      'Plastic component design, injection moulding DFM, and native SolidWorks & Siemens NX CAD delivery under Mutual NDA.',
    images: ['/images/arka-hero-poster.jpg'],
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
