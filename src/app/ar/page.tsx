import type { Metadata } from 'next';
import { HomeView } from '@/components/HomeView';
import { bundles } from '@/data/locales';

const t = bundles.ar;

export const metadata: Metadata = {
  title: { absolute: `${t.brand} | ${t.subtitle}` },
  description: t.description,
  alternates: { canonical: '/ar/' },
  openGraph: {
    title: `${t.brand} | ${t.subtitle}`,
    description: t.description,
    locale: 'ar_SY',
    images: ['/og.png'],
  },
};

export default function HomeAr() {
  return <HomeView locale="ar" />;
}
