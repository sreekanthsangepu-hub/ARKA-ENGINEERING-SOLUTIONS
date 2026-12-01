import type { Metadata } from 'next';
import { Sora, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ArkaHeader } from '@/components/chrome/ArkaHeader';
import { ArkaFooter } from '@/components/chrome/ArkaFooter';
import { ARKA_BRAND } from '@/lib/arka-data';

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
  title: 'Arka Engineering Solutions | Mechanical CAD Outsourcing, FEA & DFM (USA & Europe)',
  description:
    'Native SolidWorks, Autodesk Inventor, Creo, Siemens NX, AutoCAD & Ansys FEA/CFD outsourcing backed by Assigned USA & European On-Ground Partners.',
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
    email: ARKA_BRAND.email,
    telephone: ARKA_BRAND.phoneE164,
    description: ARKA_BRAND.tagline,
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
        <main>{children}</main>
        <ArkaFooter />
      </body>
    </html>
  );
}
