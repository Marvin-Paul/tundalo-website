import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { siteUrl } from '@/data/site';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Tundalo — Offline sales & receipts for Ugandan shops',
    template: '%s — Tundalo',
  },
  description:
    'Run your shop with confidence. Tundalo is an offline-first sales and receipts app for small businesses in Uganda, with PDF receipts by email or WhatsApp, five themes and clear UGX plans.',
  keywords: ['Tundalo', 'offline sales app', 'Uganda small business', 'POS app', 'PDF receipts', 'WhatsApp receipts'],
  applicationName: 'Tundalo',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Tundalo',
    locale: 'en_UG',
    title: 'Tundalo — Run your shop with confidence',
    description:
      'Sales, records and receipts in one beautiful offline app for small businesses in Uganda.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Tundalo — offline sales and receipts for Ugandan shops',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tundalo — Run your shop with confidence',
    description:
      'Sales, records and receipts in one beautiful offline app for small businesses in Uganda.',
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true },
  icons: { icon: '/favicon.svg' },
};

const themeScript = `try{var t=localStorage.getItem('tundalo.theme');if(t&&['indigo','ocean','forest','sunset','midnight'].indexOf(t)>-1){document.documentElement.setAttribute('data-theme',t)}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="indigo" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <div className="scroll-progress" aria-hidden="true" />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-[var(--on-accent)]">
          Skip to content
        </a>
        <div className="grain" aria-hidden="true" />
        <ThemeProvider>
          <Header />
          <main id="main" className="relative z-10">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
