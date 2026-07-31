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

const TITLE = 'Nutricionista Eduardo Cavadas — Método ASCENSO';
const DESCRIPTION =
  'Acompanhamento nutricional contínuo para emagrecimento, performance na corrida e nutrição comportamental. Planos de 3, 6 e 12 meses. Presencial em Botafogo e Tijuca ou online de qualquer lugar do mundo.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  /*
   * The funnel is WhatsApp-only, where every shared link renders as a preview
   * card. Without these the link arrives as a bare URL — the least persuasive
   * form the page can take, on its primary distribution channel.
   *
   * TODO: set metadataBase to the production domain once it exists, and add an
   * `images` entry (1200x630) so the card carries a picture rather than text.
   */
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Nutricionista Eduardo Cavadas',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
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
