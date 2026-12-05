import type { Metadata } from 'next';
import { Big_Shoulders } from 'next/font/google';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { sitioIndexable, urlSitio } from '@/lib/sitio';
import './globals.css';

// Títulos: Big Shoulders (cartel grueso y condensado). Texto: General Sans (Fontshare, licencia de uso comercial gratuita).
const cartel = Big_Shoulders({ subsets: ['latin'], weight: ['800', '900'], variable: '--font-cartel', display: 'swap' });

const general = localFont({
  src: [
    { path: './fuentes/GeneralSans-Regular.woff2', weight: '400' },
    { path: './fuentes/GeneralSans-Medium.woff2', weight: '500' },
  ],
  variable: '--font-general',
  display: 'swap',
});

const descripcion =
  'Hamburguesas artesanales, perros y Papas Montana en Sogamoso, Duitama y Tunja. Mira la carta y pide por WhatsApp a tu sede.';

export const metadata: Metadata = {
  metadataBase: new URL(urlSitio()),
  title: {
    default: 'The Burger Bistro · Hamburguesas artesanales en Sogamoso, Duitama y Tunja',
    template: '%s · The Burger Bistro',
  },
  description: descripcion,
  openGraph: { type: 'website', locale: 'es_CO', siteName: 'The Burger Bistro', description: descripcion },
  icons: { icon: '/marca/logo-tbb.svg' },
  ...(sitioIndexable() ? {} : { robots: { index: false, follow: false } }),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-CO" className={`${cartel.variable} ${general.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
