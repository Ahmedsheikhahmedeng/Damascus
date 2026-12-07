import type { Metadata } from 'next';
import { HomeView } from '@/components/HomeView';
import { bundles } from '@/data/locales';

const t = bundles.en;

export const metadata: Metadata = {
  title: { absolute: `${t.brand} | ${t.subtitle}` },
  description: t.description,
  alternates: { canonical: '/en/' },
  openGraph: {
    title: `${t.brand} | ${t.subtitle}`,
    description: t.description,
    locale: 'en_US',
    images: ['/og.png'],
  },
};

export default function HomeEn() {
  return <HomeView locale="en" />;
}
