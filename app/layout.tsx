import './globals.css';
import type { Metadata, Viewport } from 'next';
import { blackletter, cormorant, silvex } from '@/app/fonts/fonts';
import { site, skills } from '@/data/content';


const title = `${site.name} | ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.description,
  alternates: { canonical: '/' },
  openGraph: { title, description: site.description, url: site.url, siteName: site.name, locale: 'en_US', type: 'website' },
  twitter: { card: 'summary', title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: '#f2ebdb' };

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: 'Content Designer',
  worksFor: { '@type': 'Organization', name: 'Range of View Studios' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Georgia' },
  address: { '@type': 'PostalAddress', addressLocality: 'Atlanta', addressRegion: 'GA' },
  knowsLanguage: ['English', 'Hindi', 'Marathi', 'Spanish'],
  knowsAbout: skills,
  sameAs: site.linkedin ? [site.linkedin] : [],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${silvex.variable} ${cormorant.variable} ${blackletter.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        {children}
      </body>
    </html>
  );
}
