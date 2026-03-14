import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'SALVI Transporte de Personal | Seguro y Puntual en Monterrey',
  description:
    'SALVI ofrece transporte corporativo de personal con flotilla de vans modernas para empresas en Monterrey, Nuevo León. Rutas optimizadas, conductores profesionales y servicio confiable. Solicita tu cotización.',
  keywords:
    'transporte de personal monterrey, transporte corporativo monterrey, transporte empresarial nuevo leon, transporte empleados monterrey, servicio de camionetas empresas',
  authors: [{ name: 'SALVI Transporte de Personal' }],
  creator: 'SALVI Transporte de Personal',
  openGraph: {
    type: 'website',
    locale: 'es_MX',
    title: 'SALVI Transporte de Personal | Seguro y Puntual en Monterrey',
    description:
      'Transporte corporativo profesional con flotilla de vans para empresas en Monterrey y Nuevo León.',
    siteName: 'SALVI Transporte de Personal',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'SALVI Transporte de Personal',
  description: 'Servicio de transporte corporativo de personal para empresas en Monterrey, Nuevo León',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Monterrey',
    addressRegion: 'Nuevo León',
    addressCountry: 'MX',
  },
  areaServed: [
    'Monterrey', 'San Pedro Garza García', 'Santa Catarina', 'Apodaca',
    'Guadalupe', 'General Escobedo', 'García',
  ],
  serviceType: ['Transporte de Personal', 'Transporte Corporativo', 'Transporte Empresarial'],
  telephone: '+52-81-0000-0000',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${poppins.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body style={{ fontFamily: 'var(--font-inter, Inter, sans-serif)' }}>
        {children}
      </body>
    </html>
  );
}
