import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Parseltongue Translator',
  description: 'A high-fidelity English and Parseltongue translator with visible grammar and phonology.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
