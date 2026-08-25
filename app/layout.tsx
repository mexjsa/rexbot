import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://rexbot.org'),
  title: 'REXBOT | Aprende a tu ritmo',
  description: 'Capacitación a distancia con tareas, sesiones, grabaciones y calificaciones en un solo lugar.',
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title: 'REXBOT | Tu aprendizaje, todo en un solo lugar',
    description: 'Tareas, sesiones, grabaciones y calificaciones en una experiencia que se adapta a ti.',
    url: 'https://rexbot.org',
    siteName: 'REXBOT',
    locale: 'es_MX',
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'REXBOT — Tu aprendizaje, todo en un solo lugar.' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'REXBOT | Tu aprendizaje, todo en un solo lugar',
    description: 'Tareas, sesiones, grabaciones y calificaciones en una experiencia que se adapta a ti.',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
