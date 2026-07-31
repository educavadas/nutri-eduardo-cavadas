import type {Metadata} from 'next';
import {Figtree, JetBrains_Mono} from 'next/font/google';
import './globals.css';
import {Providers} from './providers';

const figtree = Figtree({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-figtree',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  title: 'Nutricionista Eduardo Cavadas — Método ASCENSO',
  description:
    'Acompanhamento nutricional contínuo para emagrecimento, performance na corrida e nutrição comportamental. Planos de 3, 6 e 12 meses. Presencial em Botafogo e Tijuca ou online de qualquer lugar do mundo.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${figtree.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
