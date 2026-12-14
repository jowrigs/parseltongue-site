import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://parseltongue.solusfive.dev'),
  title: 'Parseltongue Translator',
  description: 'A high-fidelity English and Parseltongue translator with visible grammar and phonology.',
  icons: { icon: [{ url: '/serpent.svg', type: 'image/svg+xml', sizes: 'any' }] },
  openGraph: {
    title: 'Parseltongue Translator',
    description: 'Say precisely what a serpent would say.',
    type: 'website',
    url: 'https://parseltongue.solusfive.dev/',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Parseltongue Translator' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Parseltongue Translator',
    description: 'Say precisely what a serpent would say.',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
