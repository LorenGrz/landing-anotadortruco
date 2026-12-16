import type { Metadata, Viewport } from 'next';
import { Instrument_Sans, Young_Serif } from 'next/font/google';
import { KitMotion } from '@/components/KitMotion';
import { BASE, SITE_URL } from '@/lib/base';
import './globals.css';

// The game's own type: Young Serif for names and numbers, Instrument Sans for text.
const young = Young_Serif({ variable: '--font-young', subsets: ['latin'], weight: '400' });
const instrument = Instrument_Sans({ variable: '--font-instrument', subsets: ['latin'] });

const title = 'Anotador de truco con fósforos, a 15 o a 30';
const description =
  'Anotador de truco para el celular: fósforos en cuadrados de a cinco, partidos a 15 o a 30 con malas y buenas, y el reglamento completo. Anda sin internet.';
const shareImage = `${SITE_URL}og.jpg`;

export const metadata: Metadata = {
  title,
  description,
  icons: { icon: `${BASE}/icon.svg`, apple: `${BASE}/icon-192.png` },
  openGraph: {
    title,
    description,
    type: 'website',
    locale: 'es_AR',
    url: SITE_URL,
    images: [{ url: shareImage, width: 1200, height: 630, alt: 'Anotador de truco en un celular: Nos 18, Ellos 12, en un partido a 30.' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [shareImage] },
  other: { 'page-type': 'software', 'site-kind': 'gaming' },
};

export const viewport: Viewport = {
  themeColor: '#211812',
};

// The hero's words wait for motion.js instead of flashing (taste motion layer, hero entrance).
const ENTER = "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)";
// The moment's CSS shows its finished state if its module never arrives.
const MOMENTS = "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      data-type="software"
      data-motion=""
      className={`${young.variable} ${instrument.variable}`}
      // the head scripts and motion.js add classes to <html> before React hydrates
      suppressHydrationWarning
    >
      <head>
        {/* The kit adds a pause button to every looping card and diagram; Loren asked for none. */}
        <style>{'.loop-pause{display:none!important}'}</style>
        <link rel="stylesheet" href={`${BASE}/assets/motion/motion.css`} />
        <script dangerouslySetInnerHTML={{ __html: ENTER }} />
        <script dangerouslySetInnerHTML={{ __html: MOMENTS }} />
      </head>
      <body className="bg-fondo font-sans text-texto antialiased">
        {children}
        <KitMotion />
      </body>
    </html>
  );
}
