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

const title = 'Sâdhak.Holistic — Yoga, meditación y bienestar integral';

// Production URL: set NEXT_PUBLIC_SITE_URL (e.g. https://sadhakholistic.com).
// On Vercel it falls back to the project's production domain automatically.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: '%s — Sâdhak.Holistic',
  },
  description,
  alternates: {
    canonical: '/',
  },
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
    title,
    description,
    url: '/',
    siteName: 'Sâdhak.Holistic',
    locale: 'es_AR',
    images: [
      {
        url: '/images/image-metadata.jpg',
        width: 1035,
        height: 845,
        alt: title,
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/images/image-metadata.jpg'],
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
