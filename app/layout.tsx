import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'APPLIX',
  description: 'APPLIX — AI Suite + NFC Studio'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
