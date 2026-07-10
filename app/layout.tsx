import type { Metadata } from 'next';
import { Poppins, Lora } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  variable: '--font-poppins',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
});

const lora = Lora({
  variable: '--font-lora',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const description =
  'Yoga real, para personas reales que buscan conocerse más y acercarse a Dios a través de esta práctica de autoconocimiento. Clases en vivo, grabadas y personalizadas con Stefi, online desde donde estés.';

export const metadata: Metadata = {
  title: 'Sâdhak.Holistic — Yoga, meditación y bienestar integral',
  description,
  keywords: [
    'yoga online',
    'meditación',
    'bienestar integral',
    'clases de yoga en vivo',
    'yoga en español',
    'autoconocimiento',
    'Sâdhak.Holistic',
    'Stefi yoga',
  ],
  openGraph: {
    title: 'Sâdhak.Holistic — Yoga, meditación y bienestar integral',
    description,
    locale: 'es',
    images: [
      {
        url: '/images/hero/hero.jpg',
        width: 1200,
        height: 630,
        alt: 'Sâdhak.Holistic — Yoga, meditación y bienestar integral',
      },
    ],
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${poppins.variable} ${lora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-page text-body font-body">
        {children}
      </body>
    </html>
  );
}
