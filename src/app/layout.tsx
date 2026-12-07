import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Motion } from '@/components/Motion';
import { BASE_PATH, SITE_URL, site } from '@/data/locales';
import { display, text, mono, arabic } from './fonts';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL.endsWith('/') ? SITE_URL : `${SITE_URL}/`),
  title: { default: `${site.name} | ${site.subtitle}`, template: `%s | ${site.name}` },
  description: site.description,
  alternates: {
    canonical: './',
    languages: {
      tr: '/',
      en: '/en/',
      ar: '/ar/',
    },
  },
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: 'tr_TR',
    images: ['/og.png'],
  },
  twitter: { card: 'summary_large_image' },
};

const flags = `document.documentElement.classList.add('js','is-loaded');if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion');var b=${JSON.stringify(BASE_PATH)};var p=location.pathname;if(b&&p.indexOf(b)===0)p=p.slice(b.length)||'/';if(p==='/ar'||p.indexOf('/ar/')===0){document.documentElement.lang='ar';document.documentElement.dir='rtl';}else if(p==='/en'||p.indexOf('/en/')===0){document.documentElement.lang='en';document.documentElement.dir='ltr';}`;

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CreativeWork',
  name: `${site.name}: ${site.subtitle}`,
  description: site.description,
  inLanguage: ['tr', 'en', 'ar'],
  url: site.url,
  creator: {
    '@type': 'Organization',
    name: site.studioName,
    email: `mailto:${site.email}`,
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="tr"
      className={`${display.variable} ${text.variable} ${mono.variable} ${arabic.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: flags }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          İçeriğe geç<span className="sr-only"> (Skip to #main)</span>
        </a>
        <div id="gl" aria-hidden="true" />
        <div id="curtain" aria-hidden="true">
          <div className="curtain__panel" />
        </div>
        <div id="cursor" aria-hidden="true">
          <span data-cursor-label />
        </div>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
        <Motion />
      </body>
    </html>
  );
}
